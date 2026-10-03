const assert = require("node:assert/strict")
const { test } = require("node:test")
const fs = require("node:fs")
const path = require("node:path")
const vm = require("node:vm")
const ts = require("typescript")

test("development and production use separate Next.js manifest directories", () => {
  const source = fs.readFileSync(path.join(__dirname, "../next.config.js"), "utf8")
  const module = { exports: {} }
  vm.runInNewContext(source, {
    module,
    __dirname: path.join(__dirname, ".."),
    process: { env: {} },
    require: (id) => {
      if (id === "./check-env-variables") return () => {}
      if (id === "path") return path
      if (id === "next/constants") return { PHASE_DEVELOPMENT_SERVER: "phase-development-server" }
      throw new Error(`Unexpected import: ${id}`)
    },
  })
  assert.equal(module.exports("phase-development-server").distDir, ".next-dev")
  assert.equal(module.exports("phase-production-build").distDir, ".next")
  assert.equal(module.exports("phase-production-server").distDir, ".next")
})

function loadSource(file, imports, globals = {}) {
  const source = fs.readFileSync(path.join(__dirname, "../src", file), "utf8")
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2021 },
  })
  const exports = {}
  vm.runInNewContext(outputText, {
    exports,
    require: (id) => {
      if (!(id in imports)) throw new Error(`Unexpected import: ${id}`)
      return imports[id]
    },
    process: { env: { NODE_ENV: "test" } },
    console,
    URL,
    crypto: require("node:crypto"),
    ...globals,
  }, { filename: file })
  return exports
}

function productData(products) {
  const calls = []
  const data = loadSource("lib/data/products.ts", {
    "@lib/config": { sdk: { client: { fetch: async (_url, { query }) => {
      calls.push(query)
      return { products: products.slice(query.offset, query.offset + query.limit), count: products.length }
    } } } },
    "@lib/util/sort-products": { sortProducts: (items) => items },
    "./cookies": { getAuthHeaders: async () => ({}), getCacheOptions: async () => ({}) },
    "./regions": { getRegion: async () => ({ id: "reg_pk" }) },
  })
  return { data, calls }
}

test("product lists preserve the backend total across pages", async () => {
  const products = Array.from({ length: 225 }, (_, i) => ({ id: `p${i}`, handle: `watch-${i}` }))
  const { data } = productData(products)
  const result = await data.listProducts({ countryCode: "pk", queryParams: { limit: 12 } })
  assert.equal(result.response.products.length, 12)
  assert.equal(result.response.count, 225)
  assert.equal(result.nextPage, 2)
})

test("verification confirms the email without retrieving or reusing a password", async () => {
  let confirmed = false
  let loggedIn = false
  const data = loadSource("lib/data/customer.ts", {
    react: { cache: (fn) => fn },
    "@lib/config": { sdk: { auth: {
      verification: { confirm: async () => { confirmed = true } },
      login: async () => { loggedIn = true },
    } } },
    "@lib/util/medusa-error": {},
    "next/cache": {},
    "next/navigation": {},
    "./cookies": { getPendingCustomer: async () => ({ email: "client@example.com", password: "legacy-secret" }), setEmailVerified: async () => {} },
    "@lib/util/auth-rate-limit": {},
    "./email": {},
  })
  const result = await data.confirmEmailVerification("valid-code", "client@example.com")
  assert.equal(result.success, true)
  assert.equal(confirmed, true)
  assert.equal(loggedIn, false)
})

test("signup passes the password to authentication without including it in the saved profile", async () => {
  let profile
  let registration
  const data = loadSource("lib/data/customer.ts", {
    react: { cache: (fn) => fn },
    "@lib/config": { sdk: { auth: { register: async (_actor, _provider, input) => {
      registration = input
      return "registration-token"
    } } } },
    "@lib/util/medusa-error": {},
    "next/cache": {},
    "next/navigation": { redirect: () => { throw new Error("redirect-to-verification") } },
    "./cookies": { setPendingCustomer: async (input) => { profile = input } },
    "@lib/util/auth-rate-limit": {},
    "./email": {},
  }, { fetch: async () => ({ ok: true }) })
  const fields = { email: "client@example.com", password: "secret-password", first_name: "Client", last_name: "Name", phone: "03001234567" }
  await assert.rejects(data.signup(null, { get: (key) => fields[key] }), /redirect-to-verification/)
  assert.equal(registration.password, fields.password)
  assert.equal(profile.first_name, "Client")
  assert.equal(profile.password, undefined)
})

test("sign-in after verification creates the customer and establishes the session", async () => {
  let customer
  let session
  let cleared = false
  const data = loadSource("lib/data/customer.ts", {
    react: { cache: (fn) => fn },
    "@lib/config": { sdk: {
      auth: { login: async () => "customer-token" },
      store: { customer: {
        retrieve: async () => { throw new Error("Customer not created yet") },
        create: async (input) => { customer = input },
      } },
    } },
    "@lib/util/medusa-error": {},
    "next/cache": { revalidateTag: () => {} },
    "next/navigation": {},
    "./cookies": {
      getPendingCustomer: async () => ({ email: "client@example.com", first_name: "Client", last_name: "Name", phone: "03001234567" }),
      isEmailVerified: async () => true,
      removePendingCustomer: async () => { cleared = true },
      setAuthToken: async (token) => { session = token },
      getCacheTag: async () => "customer-cache",
      getCartId: async () => null,
    },
    "@lib/util/auth-rate-limit": {
      getAuthClientIp: async () => "127.0.0.1",
      checkLoginLockout: () => ({ isLocked: false }),
      recordSuccessfulLogin: () => ({ notifySuspiciousLogin: false }),
    },
    "./email": {},
  })
  const fields = { email: "client@example.com", password: "secret-password" }
  const result = await data.login(null, { get: (key) => fields[key] })
  assert.equal(result.state, "success")
  assert.equal(customer.first_name, "Client")
  assert.equal(customer.password, undefined)
  assert.equal(session, "customer-token")
  assert.equal(cleared, true)
})

test("middleware removes the legacy password cookie while preserving routing", async () => {
  const removed = []
  const response = { cookies: { delete: (name) => removed.push(name) } }
  const { middleware } = loadSource("middleware.ts", {
    "next/server": { NextResponse: { next: () => response } },
  })
  const result = await middleware({
    nextUrl: { pathname: "/pk/store" },
    cookies: { get: () => ({ value: "cache-id" }), has: (name) => name === "_medusa_pending_customer" },
  })
  assert.equal(result, response)
  assert.deepEqual(removed, ["_medusa_pending_customer"])
})

function appointmentRoute(fetch) {
  return loadSource("app/api/appointments/route.ts", {
    "next/server": { NextResponse: { json: (body, options) => ({ body, status: options?.status || 200 }) } },
    "@lib/config": { sdk: { client: { fetch } } },
    resend: {},
    "@lib/util/email-logo": {},
    "@lib/util/env": {},
  })
}

test("appointment confirmation uses the booking committed by the backend", async () => {
  const route = appointmentRoute(async (url) => {
    assert.equal(url, "/store/appointments")
    return { appointment: {
      booking_id: "DC-APT-persisted", name: "Client", phone: "+923001234567", email: "",
      watch_handle: "general", watch_title: "Consultation", watch_image: "", watch_price: "",
      appointment_type: "call", date: "2099-01-01", time: "03:30 PM PKT", notes: "",
      created_at: "2098-01-01T00:00:00Z", status: "confirmed",
    } }
  })
  const result = await route.POST({ headers: { get: () => null }, json: async () => ({ name: "Client" }) })
  assert.equal(result.body.success, true)
  assert.equal(result.body.appointment.bookingId, "DC-APT-persisted")
  assert.equal(result.body.appointment.appointmentType, "call")
})

test("appointment storage failures never return a booking confirmation", async () => {
  const route = appointmentRoute(async () => { throw new Error("database unavailable") })
  const result = await route.POST({ headers: { get: () => null }, json: async () => ({}) })
  assert.equal(result.status, 503)
  assert.equal(result.body.success, undefined)
  assert.equal(result.body.appointment, undefined)
})

test("duplicate appointments retain the backend conflict response", async () => {
  const route = appointmentRoute(async () => { throw Object.assign(new Error("Already booked"), { status: 409 }) })
  const result = await route.POST({ headers: { get: () => null }, json: async () => ({}) })
  assert.equal(result.status, 409)
  assert.equal(result.body.error, "Already booked")
})

test("sorted catalog reaches later batches even when a batch contains demo products", async () => {
  const products = Array.from({ length: 225 }, (_, i) => ({ id: `p${i}`, handle: `watch-${i}` }))
  products[0].handle = "t-shirt"
  const { data, calls } = productData(products)
  const result = await data.listProductsWithSort({ countryCode: "pk", page: 19, queryParams: { limit: 12 } })
  assert.equal(calls.length, 3)
  assert.equal(result.response.count, 224)
  assert.equal(result.response.products.length, 8)
  assert.equal(result.response.products[7].id, "p224")
  assert.equal(result.nextPage, null)
})

test("pending signup cookies never serialize a password", async () => {
  const stored = new Map()
  const cookies = loadSource("lib/data/cookies.ts", {
    "server-only": {},
    "next/headers": { cookies: async () => ({
      set: (name, value) => stored.set(name, value),
      get: (name) => stored.has(name) ? { value: stored.get(name) } : undefined,
    }) },
  })
  await cookies.setPendingCustomer({ email: "client@example.com", first_name: "Client", password: "secret-password" })
  assert.ok(![...stored.values()].some((value) => value.includes("secret-password")))
  const pending = await cookies.getPendingCustomer()
  assert.equal(pending.email, "client@example.com")
  assert.equal(pending.password, undefined)
})
