module.exports = [
"[project]/apps/storefront/.next-internal/server/app/api/appointments/route/actions.js [app-rsc] (server actions loader, ecmascript)", ((__turbopack_context__, module, exports) => {

}),
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/fs/promises [external] (fs/promises, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("fs/promises", () => require("fs/promises"));

module.exports = mod;
}),
"[externals]/path [external] (path, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("path", () => require("path"));

module.exports = mod;
}),
"[project]/apps/storefront/src/lib/util/email-logo.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Dial Calibre Official Email Logo Asset
// Uses high-speed direct HTTPS URL to guarantee 100% reliable rendering in Gmail, Outlook, Apple Mail & mobile devices.
__turbopack_context__.s([
    "DIAL_CALIBRE_EMAIL_HEADER",
    ()=>DIAL_CALIBRE_EMAIL_HEADER,
    "DIAL_CALIBRE_LOGO_URL",
    ()=>DIAL_CALIBRE_LOGO_URL
]);
const DIAL_CALIBRE_LOGO_URL = "https://iili.io/nT4lLKl.png";
const DIAL_CALIBRE_EMAIL_HEADER = `
  <div style="text-align: center; margin-bottom: 28px; padding-bottom: 20px; border-bottom: 2px solid #000000;">
    <img src="${DIAL_CALIBRE_LOGO_URL}" alt="Dial Calibre" width="160" style="height: auto; width: 160px; max-width: 160px; margin: 0 auto 10px; display: block; border: 0; outline: none; text-decoration: none;" />
    <p style="font-size: 11px; letter-spacing: 0.2em; color: #000000; text-transform: uppercase; margin: 0; font-weight: 800;">Fine Watch Specialists</p>
  </div>
`;
}),
"[project]/apps/storefront/src/lib/util/env.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getBaseURL",
    ()=>getBaseURL
]);
const getBaseURL = ()=>{
    return ("TURBOPACK compile-time value", "https://localhost:8000") || "https://localhost:8000";
};
}),
"[project]/apps/storefront/src/app/api/appointments/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "POST",
    ()=>POST
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$fs$2f$promises__$5b$external$5d$__$28$fs$2f$promises$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/fs/promises [external] (fs/promises, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/path [external] (path, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$resend$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/resend/dist/index.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$storefront$2f$src$2f$lib$2f$util$2f$email$2d$logo$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/storefront/src/lib/util/email-logo.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$storefront$2f$src$2f$lib$2f$util$2f$env$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/storefront/src/lib/util/env.ts [app-route] (ecmascript)");
;
;
;
;
;
;
// Rate-limiting: Max 5 appointment bookings per 10 minutes per IP in production (relaxed to 50 on localhost/dev for testing)
const rateLimitMap = new Map();
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000 // 10 minutes
;
const PROD_MAX_REQUESTS = 5;
const DEV_MAX_REQUESTS = 50;
function isRateLimited(ip) {
    const now = Date.now();
    const entry = rateLimitMap.get(ip);
    const isLocalhost = ip === "127.0.0.1" || ip === "::1" || ip === "localhost";
    const isDev = ("TURBOPACK compile-time value", "development") !== "production" || isLocalhost;
    const maxAllowed = ("TURBOPACK compile-time truthy", 1) ? DEV_MAX_REQUESTS : "TURBOPACK unreachable";
    if (!entry || now > entry.expiresAt) {
        rateLimitMap.set(ip, {
            count: 1,
            expiresAt: now + RATE_LIMIT_WINDOW_MS
        });
        return false;
    }
    if (entry.count >= maxAllowed) {
        return true;
    }
    entry.count += 1;
    return false;
}
const DATA_DIR = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(process.cwd(), "data");
const APPOINTMENTS_FILE = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(DATA_DIR, "appointments.json");
async function readAppointments() {
    try {
        await __TURBOPACK__imported__module__$5b$externals$5d2f$fs$2f$promises__$5b$external$5d$__$28$fs$2f$promises$2c$__cjs$29$__["default"].mkdir(DATA_DIR, {
            recursive: true
        });
        const content = await __TURBOPACK__imported__module__$5b$externals$5d2f$fs$2f$promises__$5b$external$5d$__$28$fs$2f$promises$2c$__cjs$29$__["default"].readFile(APPOINTMENTS_FILE, "utf-8");
        const parsed = JSON.parse(content);
        return Array.isArray(parsed) ? parsed : [];
    } catch  {
        return [];
    }
}
async function saveAppointment(appointment) {
    await __TURBOPACK__imported__module__$5b$externals$5d2f$fs$2f$promises__$5b$external$5d$__$28$fs$2f$promises$2c$__cjs$29$__["default"].mkdir(DATA_DIR, {
        recursive: true
    });
    const existing = await readAppointments();
    existing.push(appointment);
    // Atomic write via temp file
    const tempFile = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(DATA_DIR, `appointments.${Date.now()}.${Math.random().toString(36).substring(7)}.tmp`);
    await __TURBOPACK__imported__module__$5b$externals$5d2f$fs$2f$promises__$5b$external$5d$__$28$fs$2f$promises$2c$__cjs$29$__["default"].writeFile(tempFile, JSON.stringify(existing, null, 2), "utf-8");
    await __TURBOPACK__imported__module__$5b$externals$5d2f$fs$2f$promises__$5b$external$5d$__$28$fs$2f$promises$2c$__cjs$29$__["default"].rename(tempFile, APPOINTMENTS_FILE);
}
async function POST(request) {
    try {
        const forwardedFor = request.headers.get("x-forwarded-for");
        const clientIp = forwardedFor ? forwardedFor.split(",")[0].trim() : "127.0.0.1";
        if (isRateLimited(clientIp)) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: "Too many appointment requests. Please wait a few moments before trying again."
            }, {
                status: 429
            });
        }
        let body;
        try {
            body = await request.json();
        } catch  {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: "Invalid JSON request payload."
            }, {
                status: 400
            });
        }
        const name = typeof body.name === "string" ? body.name.trim() : "";
        const phone = typeof body.phone === "string" ? body.phone.trim() : "";
        const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
        const date = typeof body.date === "string" ? body.date.trim() : "";
        const time = typeof body.time === "string" ? body.time.trim() : "";
        const watchHandle = typeof body.watchHandle === "string" ? body.watchHandle.trim() : "general";
        const watchTitle = typeof body.watchTitle === "string" ? body.watchTitle.trim() : "General Horological Consultation";
        const watchImage = typeof body.watchImage === "string" ? body.watchImage.trim() : "/assets/editorial-watchmaker.jpg";
        const watchPrice = typeof body.watchPrice === "string" ? body.watchPrice.trim() : "";
        const appointmentType = typeof body.appointmentType === "string" ? body.appointmentType.trim() : "video";
        const notes = typeof body.notes === "string" ? body.notes.trim() : "";
        // 1. Validation: Required fields
        if (!name || name.length < 2) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: "Please provide your full name (minimum 2 characters)."
            }, {
                status: 400
            });
        }
        // Pakistani / International phone validation: digits, optional leading +, spaces or hyphens (7-20 chars)
        const phoneRegex = /^\+?[0-9\s-]{7,20}$/;
        if (!phone || !phoneRegex.test(phone)) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: "Please provide a valid phone number (e.g. +92 300 1234567)."
            }, {
                status: 400
            });
        }
        // Email validation if provided
        if (email) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                    error: "Please provide a valid email address or leave blank."
                }, {
                    status: 400
                });
            }
        }
        // Date validation: must be valid ISO date and not in the past
        if (!date) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: "Please select an appointment date."
            }, {
                status: 400
            });
        }
        const appointmentDate = new Date(`${date}T00:00:00`);
        if (isNaN(appointmentDate.getTime())) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: "Invalid appointment date format."
            }, {
                status: 400
            });
        }
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        if (appointmentDate < today) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: "Appointment date cannot be in the past."
            }, {
                status: 400
            });
        }
        if (!time) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: "Please select an appointment time slot."
            }, {
                status: 400
            });
        }
        // 2. Duplicate Detection: Same phone + date + time
        const existingAppointments = await readAppointments();
        const isDuplicate = existingAppointments.some((apt)=>apt.phone === phone && apt.date === date && apt.time === time && apt.status !== "canceled");
        if (isDuplicate) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: "You already have an active appointment scheduled for this date and time slot."
            }, {
                status: 409
            });
        }
        // 3. Generate unique Booking Reference
        const randomSuffix = Math.floor(1000 + Math.random() * 9000);
        const bookingId = `DC-APT-${randomSuffix}`;
        const createdAt = new Date().toISOString();
        const appointmentRecord = {
            bookingId,
            name,
            phone,
            email,
            watchHandle,
            watchTitle,
            watchImage,
            watchPrice,
            appointmentType,
            date,
            time,
            notes,
            createdAt,
            status: "confirmed"
        };
        // 4. Persist to durable store
        await saveAppointment(appointmentRecord);
        // Diagnostic logging without sensitive personal data
        console.log(`[Appointments] Booked: ${bookingId} | Type: ${appointmentType} | Date: ${date} ${time} | Watch: ${watchHandle}`);
        // 5. Email Notification via Resend (if configured and valid non-dummy email)
        const apiKey = process.env.RESEND_API_KEY;
        if (apiKey && email && !email.endsWith("@example.com") && !email.endsWith("@test.com")) {
            try {
                const resend = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$resend$2f$dist$2f$index$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Resend"](apiKey);
                const fromEmail = process.env.RESEND_FROM_EMAIL || "onboarding@resend.dev";
                const consultationLabel = appointmentType === "video" ? "HD Video Inspection" : "In-Person Showroom Consultation";
                const baseUrl = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$storefront$2f$src$2f$lib$2f$util$2f$env$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getBaseURL"])();
                const storeUrl = `${baseUrl}/pk/store`;
                await resend.emails.send({
                    from: fromEmail,
                    to: email,
                    subject: `Appointment Confirmed: ${watchTitle} — Dial Calibre (${bookingId})`,
                    html: `
            <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 40px 24px; border: 2px solid #000000; background-color: #ffffff; color: #000000;">
              ${__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$storefront$2f$src$2f$lib$2f$util$2f$email$2d$logo$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["DIAL_CALIBRE_EMAIL_HEADER"]}

              <h2 style="font-size: 16px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.08em; margin: 0 0 12px; color: #000000;">Appointment Confirmed</h2>
              <p style="font-size: 14px; color: #000000; line-height: 1.6; margin: 0 0 24px; font-weight: 500;">
                Dear ${name}, thank you for reserving a private horological consultation with Dial Calibre. Your appointment request has been confirmed and our watchmakers have scheduled your time slot.
              </p>

              <div style="background-color: #f5f5f5; padding: 18px 20px; margin-bottom: 28px; border-left: 4px solid #000000; border: 1px solid #000000;">
                <p style="font-size: 13px; font-weight: 800; margin: 0 0 6px; color: #000000; text-transform: uppercase; letter-spacing: 0.05em;">Consultation Format: ${consultationLabel}</p>
                <p style="font-size: 13px; color: #000000; margin: 0; line-height: 1.5; font-weight: 500;">
                  Scheduled for <strong style="color: #000000; font-weight: 800;">${date} at ${time}</strong>. Our specialist will connect directly with you via WhatsApp or phone.
                </p>
              </div>

              <h3 style="font-size: 13px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.12em; margin: 0 0 12px; color: #000000;">Appointment Details</h3>
              <table style="width: 100%; border-collapse: collapse; margin-bottom: 28px;">
                <tbody>
                  <tr style="border-bottom: 1px solid #e5e5e5;">
                    <td style="padding: 10px 0; font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: #666666; width: 38%;">Booking Reference</td>
                    <td style="padding: 10px 0; font-size: 13px; font-weight: 800; color: #000000; text-align: right;">${bookingId}</td>
                  </tr>
                  <tr style="border-bottom: 1px solid #e5e5e5;">
                    <td style="padding: 10px 0; font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: #666666;">Timepiece to Review</td>
                    <td style="padding: 10px 0; font-size: 13px; font-weight: 800; color: #000000; text-align: right;">${watchTitle}</td>
                  </tr>
                  <tr style="border-bottom: 1px solid #e5e5e5;">
                    <td style="padding: 10px 0; font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: #666666;">Format</td>
                    <td style="padding: 10px 0; font-size: 13px; font-weight: 700; color: #000000; text-align: right;">${consultationLabel}</td>
                  </tr>
                  <tr style="border-bottom: 1px solid #e5e5e5;">
                    <td style="padding: 10px 0; font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: #666666;">Date &amp; Time</td>
                    <td style="padding: 10px 0; font-size: 13px; font-weight: 700; color: #000000; text-align: right;">${date} at ${time}</td>
                  </tr>
                  <tr style="border-bottom: 1px solid #e5e5e5;">
                    <td style="padding: 10px 0; font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: #666666;">Client Contact</td>
                    <td style="padding: 10px 0; font-size: 13px; font-weight: 700; color: #000000; text-align: right;">${phone}</td>
                  </tr>
                  ${notes ? `
                  <tr style="border-bottom: 1px solid #e5e5e5;">
                    <td style="padding: 10px 0; font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: #666666;">Client Inquiries</td>
                    <td style="padding: 10px 0; font-size: 12px; color: #000000; text-align: right; line-height: 1.4;">${notes}</td>
                  </tr>
                  ` : ''}
                </tbody>
              </table>

              <div style="text-align: center; margin: 32px 0;">
                <a href="${storeUrl}" style="background-color: #000000; color: #ffffff; padding: 14px 32px; text-decoration: none; font-size: 12px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.15em; display: inline-block;">
                  Explore The Vault &amp; Timepieces
                </a>
              </div>

              <hr style="border: none; border-top: 1px solid #000000; margin: 32px 0 20px;" />
              <p style="font-size: 12px; color: #000000; line-height: 1.5; margin: 0 0 8px; font-weight: 600;">
                Questions regarding your consultation? Contact us anytime:
              </p>
              <p style="font-size: 12px; color: #000000; margin: 0; font-weight: 500;">
                WhatsApp: <strong style="color: #000000; font-weight: 800;">+92 300 204 4400</strong> | Email: <strong style="color: #000000; font-weight: 800;">clients@dialcalibre.com</strong>
              </p>
            </div>
          `
                });
            } catch (emailErr) {
                console.warn("[Appointments] Resend notification error:", emailErr);
            }
        }
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: true,
            bookingId,
            appointment: appointmentRecord,
            message: "Appointment scheduled successfully."
        });
    } catch (error) {
        console.error("[Appointments] Booking error:", error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: "Internal server error while scheduling appointment."
        }, {
            status: 500
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__7da9f559._.js.map