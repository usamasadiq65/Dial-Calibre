(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/apps/storefront/src/modules/account/components/account-nav/index.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "customerInitials",
    ()=>customerInitials,
    "default",
    ()=>AccountNav
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$user$2d$round$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CircleUserRound$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-user-round.mjs [app-client] (ecmascript) <export default as CircleUserRound>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/map-pin.mjs [app-client] (ecmascript) <export default as MapPin>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$receipt$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Receipt$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/receipt.mjs [app-client] (ecmascript) <export default as Receipt>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2d$round$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__UserRound$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/user-round.mjs [app-client] (ecmascript) <export default as UserRound>");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$storefront$2f$src$2f$modules$2f$common$2f$components$2f$localized$2d$client$2d$link$2f$index$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/storefront/src/modules/common/components/localized-client-link/index.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
const NAV = [
    {
        href: "/account",
        label: "Overview",
        short: "Overview",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$user$2d$round$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CircleUserRound$3e$__["CircleUserRound"],
        exact: true
    },
    {
        href: "/account/orders",
        label: "Orders",
        short: "Orders",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$receipt$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Receipt$3e$__["Receipt"],
        exact: false
    },
    {
        href: "/account/addresses",
        label: "Addresses",
        short: "Addresses",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__["MapPin"],
        exact: false
    },
    {
        href: "/account/profile",
        label: "Profile",
        short: "Profile",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2d$round$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__UserRound$3e$__["UserRound"],
        exact: false
    }
];
function customerInitials(customer) {
    var _customer_first_name, _customer_last_name;
    if (!customer) return "—";
    var _customer_first_name_;
    const first = (_customer_first_name_ = (_customer_first_name = customer.first_name) === null || _customer_first_name === void 0 ? void 0 : _customer_first_name[0]) !== null && _customer_first_name_ !== void 0 ? _customer_first_name_ : "";
    var _customer_last_name_;
    const last = (_customer_last_name_ = (_customer_last_name = customer.last_name) === null || _customer_last_name === void 0 ? void 0 : _customer_last_name[0]) !== null && _customer_last_name_ !== void 0 ? _customer_last_name_ : "";
    const initials = (first + last).toUpperCase();
    return initials || customer.email[0].toUpperCase();
}
function AccountNav(param) {
    let { customer: _customer } = param;
    _s();
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"])();
    const { countryCode } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useParams"])();
    const isActive = (item)=>{
        const target = "/".concat(countryCode).concat(item.href);
        return item.exact ? pathname === target : pathname.startsWith(target);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                className: "border-b border-border lg:hidden mb-8",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                    className: "no-scrollbar flex gap-1 overflow-x-auto py-2",
                    children: NAV.map((item)=>{
                        const active = isActive(item);
                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$storefront$2f$src$2f$modules$2f$common$2f$components$2f$localized$2d$client$2d$link$2f$index$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                href: item.href,
                                className: "flex items-center gap-2 whitespace-nowrap px-3.5 py-2.5 text-[11px] uppercase tracking-[0.16em] transition ".concat(active ? "bg-foreground text-background font-medium" : "text-muted-foreground hover:text-foreground"),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(item.icon, {
                                        className: "size-3.5",
                                        strokeWidth: 1.5
                                    }, void 0, false, {
                                        fileName: "[project]/apps/storefront/src/modules/account/components/account-nav/index.tsx",
                                        lineNumber: 53,
                                        columnNumber: 19
                                    }, this),
                                    item.short
                                ]
                            }, void 0, true, {
                                fileName: "[project]/apps/storefront/src/modules/account/components/account-nav/index.tsx",
                                lineNumber: 45,
                                columnNumber: 17
                            }, this)
                        }, item.href, false, {
                            fileName: "[project]/apps/storefront/src/modules/account/components/account-nav/index.tsx",
                            lineNumber: 44,
                            columnNumber: 15
                        }, this);
                    })
                }, void 0, false, {
                    fileName: "[project]/apps/storefront/src/modules/account/components/account-nav/index.tsx",
                    lineNumber: 40,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/apps/storefront/src/modules/account/components/account-nav/index.tsx",
                lineNumber: 39,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
                className: "hidden lg:block",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                    className: "sticky top-32",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "eyebrow text-[10px] text-black uppercase tracking-[0.16em] font-bold",
                            children: "Navigation"
                        }, void 0, false, {
                            fileName: "[project]/apps/storefront/src/modules/account/components/account-nav/index.tsx",
                            lineNumber: 65,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                            className: "mt-5 border-t border-border",
                            children: NAV.map((item)=>{
                                const active = isActive(item);
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                    className: "border-b border-border",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$storefront$2f$src$2f$modules$2f$common$2f$components$2f$localized$2d$client$2d$link$2f$index$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        href: item.href,
                                        className: "group flex items-center justify-between py-3.5 text-sm font-semibold transition ".concat(active ? "text-black font-bold" : "text-neutral-800 hover:text-black"),
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "flex items-center gap-3",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(item.icon, {
                                                        className: "size-4",
                                                        strokeWidth: 1.75
                                                    }, void 0, false, {
                                                        fileName: "[project]/apps/storefront/src/modules/account/components/account-nav/index.tsx",
                                                        lineNumber: 78,
                                                        columnNumber: 23
                                                    }, this),
                                                    item.label
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/apps/storefront/src/modules/account/components/account-nav/index.tsx",
                                                lineNumber: 77,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "h-px w-6 transition-all ".concat(active ? "bg-black" : "bg-transparent group-hover:bg-black")
                                            }, void 0, false, {
                                                fileName: "[project]/apps/storefront/src/modules/account/components/account-nav/index.tsx",
                                                lineNumber: 81,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/apps/storefront/src/modules/account/components/account-nav/index.tsx",
                                        lineNumber: 71,
                                        columnNumber: 19
                                    }, this)
                                }, item.href, false, {
                                    fileName: "[project]/apps/storefront/src/modules/account/components/account-nav/index.tsx",
                                    lineNumber: 70,
                                    columnNumber: 17
                                }, this);
                            })
                        }, void 0, false, {
                            fileName: "[project]/apps/storefront/src/modules/account/components/account-nav/index.tsx",
                            lineNumber: 66,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mt-10 border border-border bg-paper/60 p-5",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "eyebrow text-[10px] text-black uppercase tracking-[0.16em] font-bold",
                                    children: "Client care"
                                }, void 0, false, {
                                    fileName: "[project]/apps/storefront/src/modules/account/components/account-nav/index.tsx",
                                    lineNumber: 93,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "mt-2.5 text-xs text-black font-medium leading-relaxed",
                                    children: "Our specialists are available 24/7 for any question about your order or collection."
                                }, void 0, false, {
                                    fileName: "[project]/apps/storefront/src/modules/account/components/account-nav/index.tsx",
                                    lineNumber: 94,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                    href: "mailto:care@dialcalibre.com",
                                    className: "link-underline mt-4 inline-block text-xs font-bold text-black",
                                    children: "care@dialcalibre.com"
                                }, void 0, false, {
                                    fileName: "[project]/apps/storefront/src/modules/account/components/account-nav/index.tsx",
                                    lineNumber: 97,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/apps/storefront/src/modules/account/components/account-nav/index.tsx",
                            lineNumber: 92,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/apps/storefront/src/modules/account/components/account-nav/index.tsx",
                    lineNumber: 64,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/apps/storefront/src/modules/account/components/account-nav/index.tsx",
                lineNumber: 63,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true);
}
_s(AccountNav, "wJQU1AYvDLl7XRDjRYLaA8Gy0xE=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useParams"]
    ];
});
_c = AccountNav;
var _c;
__turbopack_context__.k.register(_c, "AccountNav");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/apps/storefront/src/lib/data/data:af920c [app-client] (ecmascript) <text/javascript>", ((__turbopack_context__) => {
"use strict";

/* __next_internal_action_entry_do_not_use__ [{"408f43b794c808096b650418211f04293bbf35a1a6":"signout"},"apps/storefront/src/lib/data/customer.ts",""] */ __turbopack_context__.s([
    "signout",
    ()=>signout
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-client-wrapper.js [app-client] (ecmascript)");
"use turbopack no side effects";
;
var signout = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createServerReference"])("408f43b794c808096b650418211f04293bbf35a1a6", __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["callServer"], void 0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["findSourceMapURL"], "signout"); //# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi4vY3VzdG9tZXIudHMiXSwic291cmNlc0NvbnRlbnQiOlsiXCJ1c2Ugc2VydmVyXCJcblxuaW1wb3J0IHsgY2FjaGUgfSBmcm9tIFwicmVhY3RcIlxuaW1wb3J0IHsgc2RrIH0gZnJvbSBcIkBsaWIvY29uZmlnXCJcbmltcG9ydCBtZWR1c2FFcnJvciBmcm9tIFwiQGxpYi91dGlsL21lZHVzYS1lcnJvclwiXG5pbXBvcnQgeyBIdHRwVHlwZXMgfSBmcm9tIFwiQG1lZHVzYWpzL3R5cGVzXCJcbmltcG9ydCB7IHJldmFsaWRhdGVUYWcgfSBmcm9tIFwibmV4dC9jYWNoZVwiXG5pbXBvcnQgeyByZWRpcmVjdCB9IGZyb20gXCJuZXh0L25hdmlnYXRpb25cIlxuaW1wb3J0IHtcbiAgZ2V0QXV0aEhlYWRlcnMsXG4gIGdldENhY2hlT3B0aW9ucyxcbiAgZ2V0Q2FjaGVUYWcsXG4gIGdldENhcnRJZCxcbiAgZ2V0UGVuZGluZ0N1c3RvbWVyLFxuICBpc0VtYWlsVmVyaWZpZWQsXG4gIHJlbW92ZUF1dGhUb2tlbixcbiAgcmVtb3ZlQ2FydElkLFxuICByZW1vdmVQZW5kaW5nQ3VzdG9tZXIsXG4gIHNldEF1dGhUb2tlbixcbiAgc2V0RW1haWxWZXJpZmllZCxcbiAgc2V0UGVuZGluZ0N1c3RvbWVyLFxufSBmcm9tIFwiLi9jb29raWVzXCJcbmltcG9ydCB7XG4gIGdldEF1dGhDbGllbnRJcCxcbiAgY2hlY2tMb2dpbkxvY2tvdXQsXG4gIHJlY29yZEZhaWxlZExvZ2luLFxuICByZWNvcmRTdWNjZXNzZnVsTG9naW4sXG4gIGNoZWNrUGFzc3dvcmRSZXNldFJhdGUsXG59IGZyb20gXCJAbGliL3V0aWwvYXV0aC1yYXRlLWxpbWl0XCJcblxuZXhwb3J0IHR5cGUgQ3VzdG9tZXJBdXRoU3RhdGUgPVxuICB8IHsgc3RhdGU6IFwiZXJyb3JcIjsgZXJyb3I6IHN0cmluZyB9XG4gIHwgeyBzdGF0ZTogXCJ2ZXJpZmljYXRpb25fcmVxdWlyZWRcIjsgZW1haWw6IHN0cmluZyB9XG4gIHwgeyBzdGF0ZTogXCJzdWNjZXNzXCIgfVxuICB8IG51bGxcblxuLy8gUmVxdWVzdHMgYSB2ZXJpZmljYXRpb24gZW1haWwgZm9yIHRoZSBnaXZlbiBjdXN0b21lci4gVGhlIHJlcXVlc3QgbXVzdCBiZVxuLy8gYXV0aGVudGljYXRlZCB3aXRoIGEgdG9rZW4gdGllZCB0byB0aGUgYXV0aCBpZGVudGl0eSAodGhlIHRva2VuIHJldHVybmVkIGJ5XG4vLyByZWdpc3RlciBvciBieSBhIGxvZ2luIHRoYXQgcmVxdWlyZXMgdmVyaWZpY2F0aW9uKS5cbmFzeW5jIGZ1bmN0aW9uIHJlcXVlc3RWZXJpZmljYXRpb25FbWFpbChlbWFpbDogc3RyaW5nLCB0b2tlbjogc3RyaW5nKSB7XG4gIGF3YWl0IHNkay5hdXRoLnZlcmlmaWNhdGlvbi5yZXF1ZXN0KFxuICAgIHtcbiAgICAgIGVudGl0eV9pZDogZW1haWwsXG4gICAgICBlbnRpdHlfdHlwZTogXCJlbWFpbFwiLFxuICAgIH0sXG4gICAge1xuICAgICAgYXV0aG9yaXphdGlvbjogYEJlYXJlciAke3Rva2VufWAsXG4gICAgfVxuICApXG59XG5cbmV4cG9ydCBjb25zdCByZXRyaWV2ZUN1c3RvbWVyID0gY2FjaGUoXG4gIGFzeW5jICgpOiBQcm9taXNlPEh0dHBUeXBlcy5TdG9yZUN1c3RvbWVyIHwgbnVsbD4gPT4ge1xuICAgIGNvbnN0IGF1dGhIZWFkZXJzID0gYXdhaXQgZ2V0QXV0aEhlYWRlcnMoKVxuXG4gICAgaWYgKCFhdXRoSGVhZGVycyB8fCAhKFwiYXV0aG9yaXphdGlvblwiIGluIGF1dGhIZWFkZXJzKSkgcmV0dXJuIG51bGxcblxuICAgIGNvbnN0IGhlYWRlcnMgPSB7XG4gICAgICAuLi5hdXRoSGVhZGVycyxcbiAgICB9XG5cbiAgICBjb25zdCBuZXh0ID0ge1xuICAgICAgLi4uKGF3YWl0IGdldENhY2hlT3B0aW9ucyhcImN1c3RvbWVyc1wiKSksXG4gICAgfVxuXG4gICAgcmV0dXJuIGF3YWl0IHNkay5jbGllbnRcbiAgICAgIC5mZXRjaDx7IGN1c3RvbWVyOiBIdHRwVHlwZXMuU3RvcmVDdXN0b21lciB9PihgL3N0b3JlL2N1c3RvbWVycy9tZWAsIHtcbiAgICAgICAgbWV0aG9kOiBcIkdFVFwiLFxuICAgICAgICBxdWVyeToge1xuICAgICAgICAgIGZpZWxkczogXCIqb3JkZXJzXCIsXG4gICAgICAgIH0sXG4gICAgICAgIGhlYWRlcnMsXG4gICAgICAgIG5leHQsXG4gICAgICAgIGNhY2hlOiBcIm5vLXN0b3JlXCIsXG4gICAgICB9KVxuICAgICAgLnRoZW4oKHsgY3VzdG9tZXIgfSkgPT4gY3VzdG9tZXIpXG4gICAgICAuY2F0Y2goYXN5bmMgKCkgPT4ge1xuICAgICAgICB0cnkge1xuICAgICAgICAgIGF3YWl0IHJlbW92ZUF1dGhUb2tlbigpXG4gICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgIC8vIElnbm9yZSBpZiBjYWxsZWQgaW4gbm9uLWFjdGlvbiBjb250ZXh0XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIG51bGxcbiAgICAgIH0pXG4gIH1cbilcblxuZXhwb3J0IGNvbnN0IHVwZGF0ZUN1c3RvbWVyID0gYXN5bmMgKGJvZHk6IEh0dHBUeXBlcy5TdG9yZVVwZGF0ZUN1c3RvbWVyKSA9PiB7XG4gIGNvbnN0IGhlYWRlcnMgPSB7XG4gICAgLi4uKGF3YWl0IGdldEF1dGhIZWFkZXJzKCkpLFxuICB9XG5cbiAgY29uc3QgdXBkYXRlUmVzID0gYXdhaXQgc2RrLnN0b3JlLmN1c3RvbWVyXG4gICAgLnVwZGF0ZShib2R5LCB7fSwgaGVhZGVycylcbiAgICAudGhlbigoeyBjdXN0b21lciB9KSA9PiBjdXN0b21lcilcbiAgICAuY2F0Y2gobWVkdXNhRXJyb3IpXG5cbiAgY29uc3QgY2FjaGVUYWcgPSBhd2FpdCBnZXRDYWNoZVRhZyhcImN1c3RvbWVyc1wiKVxuICByZXZhbGlkYXRlVGFnKGNhY2hlVGFnKVxuXG4gIHJldHVybiB1cGRhdGVSZXNcbn1cblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHBhcnNlU2lnbnVwRXJyb3IoZXJyb3I6IHVua25vd24pOiBQcm9taXNlPHN0cmluZz4ge1xuICBpZiAoIWVycm9yKSByZXR1cm4gXCJGYWlsZWQgdG8gY3JlYXRlIGFjY291bnQuIFBsZWFzZSB0cnkgYWdhaW4uXCJcblxuICBjb25zdCBlcnIgPSBlcnJvciBhcyB7XG4gICAgbWVzc2FnZT86IHN0cmluZ1xuICAgIHN0YXR1c1RleHQ/OiBzdHJpbmdcbiAgICBzdGF0dXM/OiBudW1iZXJcbiAgICBkYXRhPzogeyBtZXNzYWdlPzogc3RyaW5nIH1cbiAgICByZXNwb25zZT86IHsgZGF0YT86IHsgbWVzc2FnZT86IHN0cmluZyB9IHwgc3RyaW5nOyBzdGF0dXM/OiBudW1iZXIgfVxuICB9XG5cbiAgY29uc3QgcmF3TWVzc2FnZSA9XG4gICAgZXJyLmRhdGE/Lm1lc3NhZ2UgfHxcbiAgICAodHlwZW9mIGVyci5yZXNwb25zZT8uZGF0YSA9PT0gXCJvYmplY3RcIiA/IGVyci5yZXNwb25zZT8uZGF0YT8ubWVzc2FnZSA6IGVyci5yZXNwb25zZT8uZGF0YSkgfHxcbiAgICBlcnIubWVzc2FnZSB8fFxuICAgIGVyci5zdGF0dXNUZXh0IHx8XG4gICAgU3RyaW5nKGVycm9yKVxuXG4gIGNvbnN0IGxvd2VyID0gU3RyaW5nKHJhd01lc3NhZ2UpLnRvTG93ZXJDYXNlKClcblxuICBpZiAoXG4gICAgbG93ZXIuaW5jbHVkZXMoXCJhbHJlYWR5IGV4aXN0c1wiKSB8fFxuICAgIGxvd2VyLmluY2x1ZGVzKFwiaWRlbnRpdHkgd2l0aCBlbWFpbFwiKSB8fFxuICAgIGxvd2VyLmluY2x1ZGVzKFwiY3VzdG9tZXJfaWQgYWxyZWFkeSBleGlzdHNcIilcbiAgKSB7XG4gICAgcmV0dXJuIFwiQW4gYWNjb3VudCB3aXRoIHRoaXMgZW1haWwgYWRkcmVzcyBhbHJlYWR5IGV4aXN0cy4gUGxlYXNlIHNpZ24gaW4gaW5zdGVhZC5cIlxuICB9XG5cbiAgaWYgKGxvd2VyLmluY2x1ZGVzKFwicGFzc3dvcmRcIikpIHtcbiAgICByZXR1cm4gXCJQYXNzd29yZCBtdXN0IGJlIGF0IGxlYXN0IDYgY2hhcmFjdGVycyBsb25nLlwiXG4gIH1cblxuICByZXR1cm4gXCJGYWlsZWQgdG8gY3JlYXRlIGFjY291bnQuIFBsZWFzZSBjaGVjayB5b3VyIGluZm9ybWF0aW9uIGFuZCB0cnkgYWdhaW4uXCJcbn1cblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHBhcnNlTG9naW5FcnJvcihlcnJvcjogdW5rbm93bik6IFByb21pc2U8c3RyaW5nPiB7XG4gIGlmICghZXJyb3IpIHJldHVybiBcIkFuIHVuZXhwZWN0ZWQgZXJyb3Igb2NjdXJyZWQuIFBsZWFzZSB0cnkgYWdhaW4uXCJcblxuICByZXR1cm4gXCJJbnZhbGlkIGVtYWlsIG9yIHBhc3N3b3JkLiBQbGVhc2UgY2hlY2sgeW91ciBjcmVkZW50aWFscyBhbmQgdHJ5IGFnYWluLlwiXG59XG5cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBzaWdudXAoXG4gIF9jdXJyZW50U3RhdGU6IHVua25vd24sXG4gIGZvcm1EYXRhOiBGb3JtRGF0YVxuKTogUHJvbWlzZTxDdXN0b21lckF1dGhTdGF0ZT4ge1xuICBjb25zdCBwYXNzd29yZCA9IGZvcm1EYXRhLmdldChcInBhc3N3b3JkXCIpIGFzIHN0cmluZ1xuICBjb25zdCBjdXN0b21lckZvcm0gPSB7XG4gICAgZW1haWw6IGZvcm1EYXRhLmdldChcImVtYWlsXCIpIGFzIHN0cmluZyxcbiAgICBwYXNzd29yZCxcbiAgICBmaXJzdF9uYW1lOiBmb3JtRGF0YS5nZXQoXCJmaXJzdF9uYW1lXCIpIGFzIHN0cmluZyxcbiAgICBsYXN0X25hbWU6IGZvcm1EYXRhLmdldChcImxhc3RfbmFtZVwiKSBhcyBzdHJpbmcsXG4gICAgcGhvbmU6IGZvcm1EYXRhLmdldChcInBob25lXCIpIGFzIHN0cmluZyxcbiAgfVxuXG4gIGlmICghcGFzc3dvcmQgfHwgcGFzc3dvcmQubGVuZ3RoIDwgNikge1xuICAgIHJldHVybiB7IHN0YXRlOiBcImVycm9yXCIsIGVycm9yOiBcIlBhc3N3b3JkIG11c3QgYmUgYXQgbGVhc3QgNiBjaGFyYWN0ZXJzIGxvbmcuXCIgfVxuICB9XG5cbiAgbGV0IHJlZ1Jlc3VsdDogdW5rbm93blxuICB0cnkge1xuICAgIHJlZ1Jlc3VsdCA9IGF3YWl0IHNkay5hdXRoLnJlZ2lzdGVyKFwiY3VzdG9tZXJcIiwgXCJlbWFpbHBhc3NcIiwge1xuICAgICAgZW1haWw6IGN1c3RvbWVyRm9ybS5lbWFpbCxcbiAgICAgIHBhc3N3b3JkLFxuICAgIH0pXG4gIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgcmV0dXJuIHsgc3RhdGU6IFwiZXJyb3JcIiwgZXJyb3I6IGF3YWl0IHBhcnNlU2lnbnVwRXJyb3IoZXJyb3IpIH1cbiAgfVxuXG4gIGxldCB0b2tlbiA9IHR5cGVvZiByZWdSZXN1bHQgPT09IFwic3RyaW5nXCIgPyByZWdSZXN1bHQgOiAocmVnUmVzdWx0IGFzIHsgdG9rZW4/OiBzdHJpbmcgfSk/LnRva2VuXG4gIGlmICghdG9rZW4pIHtcbiAgICB0b2tlbiA9IChhd2FpdCBzZGsuYXV0aFxuICAgICAgLmxvZ2luKFwiY3VzdG9tZXJcIiwgXCJlbWFpbHBhc3NcIiwge1xuICAgICAgICBlbWFpbDogY3VzdG9tZXJGb3JtLmVtYWlsLFxuICAgICAgICBwYXNzd29yZCxcbiAgICAgIH0pXG4gICAgICAuY2F0Y2goKCkgPT4gbnVsbCkpIGFzIHN0cmluZ1xuICB9XG5cbiAgaWYgKHRva2VuICYmIHR5cGVvZiB0b2tlbiA9PT0gXCJzdHJpbmdcIikge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCByZXF1ZXN0VmVyaWZpY2F0aW9uRW1haWwoY3VzdG9tZXJGb3JtLmVtYWlsLCB0b2tlbilcbiAgICB9IGNhdGNoIChlcnIpIHtcbiAgICAgIGNvbnNvbGUuZXJyb3IoXCJbc2lnbnVwXSBGYWlsZWQgdG8gcmVxdWVzdCB2ZXJpZmljYXRpb24gZW1haWw6XCIsIGVycilcbiAgICB9XG4gIH1cblxuICBhd2FpdCBzZXRQZW5kaW5nQ3VzdG9tZXIoY3VzdG9tZXJGb3JtKVxuXG4gIC8vIFJlZGlyZWN0IHRvIHZlcmlmeS1hY2NvdW50IHBhZ2Ugc28gdGhlIGN1c3RvbWVyIGNhbiBjb25maXJtIHRoZWlyIGVtYWlsXG4gIHJlZGlyZWN0KGAvdmVyaWZ5LWFjY291bnQ/ZW1haWw9JHtlbmNvZGVVUklDb21wb25lbnQoY3VzdG9tZXJGb3JtLmVtYWlsKX1gKVxufVxuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gbG9naW4oXG4gIF9jdXJyZW50U3RhdGU6IHVua25vd24sXG4gIGZvcm1EYXRhOiBGb3JtRGF0YVxuKTogUHJvbWlzZTxDdXN0b21lckF1dGhTdGF0ZT4ge1xuICBjb25zdCBlbWFpbCA9IGZvcm1EYXRhLmdldChcImVtYWlsXCIpIGFzIHN0cmluZ1xuICBjb25zdCBwYXNzd29yZCA9IGZvcm1EYXRhLmdldChcInBhc3N3b3JkXCIpIGFzIHN0cmluZ1xuXG4gIHJldHVybiBjb21wbGV0ZUxvZ2luKGVtYWlsLCBwYXNzd29yZClcbn1cblxuLy8gTG9ncyB0aGUgY3VzdG9tZXIgaW4gYW5kIHJlY29uY2lsZXMgdGhlIGN1c3RvbWVyIHJlY29yZC4gVGhlIGJlaGF2aW9yIGlzXG4vLyBkcml2ZW4gZW50aXJlbHkgYnkgdGhlIGJhY2tlbmQncyBsb2dpbiByZXNwb25zZSwgc28gaXQgd29ya3Mgd2hldGhlciBvciBub3Rcbi8vIGVtYWlsIHZlcmlmaWNhdGlvbiBpcyBlbmFibGVkLlxuYXN5bmMgZnVuY3Rpb24gY29tcGxldGVMb2dpbihcbiAgZW1haWw6IHN0cmluZyxcbiAgcGFzc3dvcmQ6IHN0cmluZ1xuKTogUHJvbWlzZTxDdXN0b21lckF1dGhTdGF0ZT4ge1xuICBjb25zdCBjbGllbnRJcCA9IGF3YWl0IGdldEF1dGhDbGllbnRJcCgpXG4gIGNvbnN0IGxvY2tvdXQgPSBjaGVja0xvZ2luTG9ja291dChjbGllbnRJcCwgZW1haWwpXG4gIGlmIChsb2Nrb3V0LmlzTG9ja2VkKSB7XG4gICAgcmV0dXJuIHsgc3RhdGU6IFwiZXJyb3JcIiwgZXJyb3I6IGxvY2tvdXQubWVzc2FnZSEgfVxuICB9XG5cbiAgbGV0IHJlc3VsdDogQXdhaXRlZDxSZXR1cm5UeXBlPHR5cGVvZiBzZGsuYXV0aC5sb2dpbj4+XG5cbiAgdHJ5IHtcbiAgICByZXN1bHQgPSBhd2FpdCBzZGsuYXV0aC5sb2dpbihcImN1c3RvbWVyXCIsIFwiZW1haWxwYXNzXCIsIHsgZW1haWwsIHBhc3N3b3JkIH0pXG4gIH0gY2F0Y2ggKF9lcnJvcikge1xuICAgIGNvbnN0IGZhaWx1cmUgPSByZWNvcmRGYWlsZWRMb2dpbihjbGllbnRJcCwgZW1haWwpXG4gICAgcmV0dXJuIHsgc3RhdGU6IFwiZXJyb3JcIiwgZXJyb3I6IGZhaWx1cmUubWVzc2FnZSB9XG4gIH1cblxuICAvLyBBIGBsb2NhdGlvbmAgaXMgcmV0dXJuZWQgYnkgdGhpcmQtcGFydHkgYXV0aCBwcm92aWRlcnMsIHdoaWNoIHRoaXMgZmxvd1xuICAvLyBkb2Vzbid0IHN1cHBvcnQuXG4gIGlmICh0eXBlb2YgcmVzdWx0ID09PSBcIm9iamVjdFwiICYmIFwibG9jYXRpb25cIiBpbiByZXN1bHQpIHtcbiAgICByZXR1cm4ge1xuICAgICAgc3RhdGU6IFwiZXJyb3JcIixcbiAgICAgIGVycm9yOiBcIlRoaXMgbG9naW4gbWV0aG9kIGlzbid0IHN1cHBvcnRlZCBieSB0aGUgc3RvcmVmcm9udC5cIixcbiAgICB9XG4gIH1cblxuICAvLyBUaGUgYmFja2VuZCByZXF1aXJlcyBlbWFpbCB2ZXJpZmljYXRpb24gYW5kIHRoZSBjdXN0b21lciBoYXNuJ3QgdmVyaWZpZWRcbiAgLy8geWV0LiBTZW5kIHRoZSB2ZXJpZmljYXRpb24gZW1haWwgYW5kIGFzayB0aGVtIHRvIGNoZWNrIHRoZWlyIGluYm94LlxuICBpZiAoXG4gICAgdHlwZW9mIHJlc3VsdCA9PT0gXCJvYmplY3RcIiAmJlxuICAgIFwidmVyaWZpY2F0aW9uX3JlcXVpcmVkXCIgaW4gcmVzdWx0ICYmXG4gICAgcmVzdWx0LnZlcmlmaWNhdGlvbl9yZXF1aXJlZFxuICApIHtcbiAgICByZWNvcmRTdWNjZXNzZnVsTG9naW4oY2xpZW50SXAsIGVtYWlsKVxuICAgIHRyeSB7XG4gICAgICBhd2FpdCByZXF1ZXN0VmVyaWZpY2F0aW9uRW1haWwoZW1haWwsIHJlc3VsdC50b2tlbilcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIElnbm9yZTogdGhlIGN1c3RvbWVyIGNhbiByZXNlbmQgZnJvbSB0aGUgdmVyaWZpY2F0aW9uIHBhZ2UuXG4gICAgfVxuICAgIHJldHVybiB7IHN0YXRlOiBcInZlcmlmaWNhdGlvbl9yZXF1aXJlZFwiLCBlbWFpbCB9XG4gIH1cblxuICBpZiAodHlwZW9mIHJlc3VsdCAhPT0gXCJzdHJpbmdcIikge1xuICAgIHJldHVybiB7XG4gICAgICBzdGF0ZTogXCJlcnJvclwiLFxuICAgICAgZXJyb3I6IFwiQXV0aGVudGljYXRpb24gcmVxdWlyZXMgYWRkaXRpb25hbCBzdGVwcyB0aGF0IGFyZW4ndCBzdXBwb3J0ZWQuXCIsXG4gICAgfVxuICB9XG5cbiAgbGV0IHRva2VuID0gcmVzdWx0XG5cbiAgLy8gVGhlIHRva2VuIG1heSBub3QgYmUgdGllZCB0byBhIGN1c3RvbWVyIHJlY29yZCB5ZXQg4oCUIHJpZ2h0IGFmdGVyXG4gIC8vIHJlZ2lzdHJhdGlvbiwgb3IgYWZ0ZXIgdmVyaWZ5aW5nIGEgYnJhbmQtbmV3IGFjY291bnQuIEFzayB0aGUgYmFja2VuZDpcbiAgLy8gYC9zdG9yZS9jdXN0b21lcnMvbWVgIHJlamVjdHMgdG9rZW5zIHdpdGhvdXQgYSByZWdpc3RlcmVkIGFjdG9yLCBzbyBhXG4gIC8vIGZhaWxlZCByZXRyaWV2ZSBtZWFucyB3ZSBzdGlsbCBuZWVkIHRvIGNyZWF0ZSB0aGUgY3VzdG9tZXIsIHRoZW4gbG9nIGluXG4gIC8vIGFnYWluIHRvIG9idGFpbiBhIGN1c3RvbWVyLWJvdW5kIHRva2VuLlxuICBjb25zdCBjdXN0b21lckV4aXN0cyA9IGF3YWl0IHNkay5zdG9yZS5jdXN0b21lclxuICAgIC5yZXRyaWV2ZSh7fSwgeyBhdXRob3JpemF0aW9uOiBgQmVhcmVyICR7dG9rZW59YCB9KVxuICAgIC50aGVuKCgpID0+IHRydWUpXG4gICAgLmNhdGNoKCgpID0+IGZhbHNlKVxuXG4gIGlmICghY3VzdG9tZXJFeGlzdHMpIHtcbiAgICBjb25zdCBwZW5kaW5nID0gYXdhaXQgZ2V0UGVuZGluZ0N1c3RvbWVyKClcblxuICAgIGlmICghcGVuZGluZykge1xuICAgICAgcmV0dXJuIHtcbiAgICAgICAgc3RhdGU6IFwiZXJyb3JcIixcbiAgICAgICAgZXJyb3I6IFwiQWNjb3VudCBub3QgZm91bmQuIFBsZWFzZSBjcmVhdGUgYW4gYWNjb3VudCB0byBnZXQgc3RhcnRlZC5cIixcbiAgICAgIH1cbiAgICB9XG5cbiAgICBjb25zdCB2ZXJpZmllZCA9IGF3YWl0IGlzRW1haWxWZXJpZmllZChlbWFpbClcbiAgICBpZiAoIXZlcmlmaWVkKSB7XG4gICAgICB0cnkge1xuICAgICAgICBhd2FpdCByZXF1ZXN0VmVyaWZpY2F0aW9uRW1haWwoZW1haWwsIHRva2VuKVxuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIElnbm9yZTogY3VzdG9tZXIgY2FuIHJlc2VuZCBmcm9tIHZlcmlmaWNhdGlvbiBwYWdlXG4gICAgICB9XG4gICAgICByZXR1cm4geyBzdGF0ZTogXCJ2ZXJpZmljYXRpb25fcmVxdWlyZWRcIiwgZW1haWwgfVxuICAgIH1cblxuICAgIHRyeSB7XG4gICAgICBhd2FpdCBzZGsuc3RvcmUuY3VzdG9tZXIuY3JlYXRlKFxuICAgICAgICB7XG4gICAgICAgICAgZW1haWwsXG4gICAgICAgICAgZmlyc3RfbmFtZTogcGVuZGluZz8uZmlyc3RfbmFtZSxcbiAgICAgICAgICBsYXN0X25hbWU6IHBlbmRpbmc/Lmxhc3RfbmFtZSxcbiAgICAgICAgICBwaG9uZTogcGVuZGluZz8ucGhvbmUsXG4gICAgICAgIH0sXG4gICAgICAgIHt9LFxuICAgICAgICB7IGF1dGhvcml6YXRpb246IGBCZWFyZXIgJHt0b2tlbn1gIH1cbiAgICAgIClcblxuICAgICAgdG9rZW4gPSAoYXdhaXQgc2RrLmF1dGgubG9naW4oXCJjdXN0b21lclwiLCBcImVtYWlscGFzc1wiLCB7XG4gICAgICAgIGVtYWlsLFxuICAgICAgICBwYXNzd29yZCxcbiAgICAgIH0pKSBhcyBzdHJpbmdcbiAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgcmV0dXJuIHsgc3RhdGU6IFwiZXJyb3JcIiwgZXJyb3I6IGF3YWl0IHBhcnNlU2lnbnVwRXJyb3IoZXJyb3IpIH1cbiAgICB9XG5cbiAgICBhd2FpdCByZW1vdmVQZW5kaW5nQ3VzdG9tZXIoKVxuICB9XG5cbiAgYXdhaXQgc2V0QXV0aFRva2VuKHRva2VuKVxuXG4gIGNvbnN0IGN1c3RvbWVyQ2FjaGVUYWcgPSBhd2FpdCBnZXRDYWNoZVRhZyhcImN1c3RvbWVyc1wiKVxuICByZXZhbGlkYXRlVGFnKGN1c3RvbWVyQ2FjaGVUYWcpXG5cbiAgdHJ5IHtcbiAgICBhd2FpdCB0cmFuc2ZlckNhcnQoKVxuICB9IGNhdGNoIChlcnJvcikge1xuICAgIHJldHVybiB7IHN0YXRlOiBcImVycm9yXCIsIGVycm9yOiBTdHJpbmcoZXJyb3IpIH1cbiAgfVxuXG4gIHJlY29yZFN1Y2Nlc3NmdWxMb2dpbihjbGllbnRJcCwgZW1haWwpXG5cbiAgcmV0dXJuIHsgc3RhdGU6IFwic3VjY2Vzc1wiIH1cbn1cblxuLy8gQ29uZmlybXMgYSBjdXN0b21lcidzIGVtYWlsIHVzaW5nIHRoZSB0b2tlbiBmcm9tIHRoZSB2ZXJpZmljYXRpb24gbGluay5cbi8vXG4vLyBUaGUgY29uZmlybSByb3V0ZSBkb2Vzbid0IHJlcXVpcmUgYXV0aGVudGljYXRpb24sIHNvIHRoaXMgd29ya3MgZXZlbiB3aGVuIHRoZVxuLy8gY3VzdG9tZXIgb3BlbnMgdGhlIGxpbmsgb24gYSBkaWZmZXJlbnQgZGV2aWNlIHRoYW4gdGhlIG9uZSB0aGV5IHNpZ25lZCB1cCBvbi5cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBjb25maXJtRW1haWxWZXJpZmljYXRpb24oXG4gIHRva2VuOiBzdHJpbmcsXG4gIGVtYWlsPzogc3RyaW5nXG4pOiBQcm9taXNlPHsgc3VjY2VzczogYm9vbGVhbjsgZXJyb3I/OiBzdHJpbmcgfT4ge1xuICB0cnkge1xuICAgIGF3YWl0IHNkay5hdXRoLnZlcmlmaWNhdGlvbi5jb25maXJtKHsgY29kZTogdG9rZW4gfSlcblxuICAgIGNvbnN0IHBlbmRpbmcgPSBhd2FpdCBnZXRQZW5kaW5nQ3VzdG9tZXIoKVxuICAgIGNvbnN0IHRhcmdldEVtYWlsID0gZW1haWwgfHwgcGVuZGluZz8uZW1haWxcblxuICAgIGlmICh0YXJnZXRFbWFpbCkge1xuICAgICAgYXdhaXQgc2V0RW1haWxWZXJpZmllZCh0YXJnZXRFbWFpbClcbiAgICB9XG5cbiAgICBpZiAocGVuZGluZyAmJiBwZW5kaW5nLmVtYWlsICYmIHBlbmRpbmcucGFzc3dvcmQpIHtcbiAgICAgIGF3YWl0IGNvbXBsZXRlTG9naW4ocGVuZGluZy5lbWFpbCwgcGVuZGluZy5wYXNzd29yZClcbiAgICB9XG5cbiAgICByZXR1cm4geyBzdWNjZXNzOiB0cnVlIH1cbiAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICByZXR1cm4geyBzdWNjZXNzOiBmYWxzZSwgZXJyb3I6IFN0cmluZyhlcnJvcikgfVxuICB9XG59XG5cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiByZXF1ZXN0UGFzc3dvcmRSZXNldChcbiAgX2N1cnJlbnRTdGF0ZTogdW5rbm93bixcbiAgZm9ybURhdGE6IEZvcm1EYXRhXG4pOiBQcm9taXNlPHsgc3VjY2VzczogYm9vbGVhbjsgZW1haWw/OiBzdHJpbmc7IGVycm9yPzogc3RyaW5nIH0+IHtcbiAgY29uc3QgZW1haWwgPSBmb3JtRGF0YS5nZXQoXCJlbWFpbFwiKSBhcyBzdHJpbmdcbiAgaWYgKCFlbWFpbCB8fCAhZW1haWwuaW5jbHVkZXMoXCJAXCIpKSB7XG4gICAgcmV0dXJuIHsgc3VjY2VzczogZmFsc2UsIGVycm9yOiBcIlBsZWFzZSBlbnRlciBhIHZhbGlkIGVtYWlsIGFkZHJlc3MuXCIgfVxuICB9XG5cbiAgY29uc3QgY2xpZW50SXAgPSBhd2FpdCBnZXRBdXRoQ2xpZW50SXAoKVxuICBjb25zdCByYXRlTGltaXQgPSBjaGVja1Bhc3N3b3JkUmVzZXRSYXRlKGNsaWVudElwLCBlbWFpbClcbiAgaWYgKCFyYXRlTGltaXQuYWxsb3dlZCkge1xuICAgIHJldHVybiB7IHN1Y2Nlc3M6IGZhbHNlLCBlcnJvcjogcmF0ZUxpbWl0Lm1lc3NhZ2UgfVxuICB9XG5cbiAgdHJ5IHtcbiAgICBhd2FpdCBzZGsuYXV0aC5yZXNldFBhc3N3b3JkKFwiY3VzdG9tZXJcIiwgXCJlbWFpbHBhc3NcIiwgeyBpZGVudGlmaWVyOiBlbWFpbCB9KVxuICB9IGNhdGNoIChlcnJvcikge1xuICAgIGNvbnNvbGUubG9nKFwiTWVkdXNhIHJlc2V0UGFzc3dvcmQgY2FsbDpcIiwgZXJyb3IpXG4gIH1cblxuICByZXR1cm4geyBzdWNjZXNzOiB0cnVlLCBlbWFpbCB9XG59XG5cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiByZXNldFBhc3N3b3JkV2l0aFRva2VuKFxuICBfY3VycmVudFN0YXRlOiB1bmtub3duLFxuICBmb3JtRGF0YTogRm9ybURhdGFcbik6IFByb21pc2U8eyBzdWNjZXNzOiBib29sZWFuOyBlcnJvcj86IHN0cmluZyB9PiB7XG4gIGNvbnN0IHBhc3N3b3JkID0gZm9ybURhdGEuZ2V0KFwicGFzc3dvcmRcIikgYXMgc3RyaW5nXG4gIGNvbnN0IHRva2VuID0gZm9ybURhdGEuZ2V0KFwidG9rZW5cIikgYXMgc3RyaW5nXG5cbiAgaWYgKCFwYXNzd29yZCB8fCBwYXNzd29yZC50cmltKCkubGVuZ3RoIDwgNikge1xuICAgIHJldHVybiB7IHN1Y2Nlc3M6IGZhbHNlLCBlcnJvcjogXCJQYXNzd29yZCBtdXN0IGJlIGF0IGxlYXN0IDYgY2hhcmFjdGVycy5cIiB9XG4gIH1cblxuICB0cnkge1xuICAgIGlmICh0b2tlbikge1xuICAgICAgYXdhaXQgc2RrLmF1dGgudXBkYXRlUHJvdmlkZXIoXCJjdXN0b21lclwiLCBcImVtYWlscGFzc1wiLCB7IHBhc3N3b3JkIH0sIHRva2VuKVxuICAgIH1cbiAgICByZXR1cm4geyBzdWNjZXNzOiB0cnVlIH1cbiAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICByZXR1cm4geyBzdWNjZXNzOiBmYWxzZSwgZXJyb3I6IFN0cmluZyhlcnJvcikgfVxuICB9XG59XG5cblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHNpZ25vdXQoY291bnRyeUNvZGU6IHN0cmluZykge1xuICBhd2FpdCBzZGsuYXV0aC5sb2dvdXQoKVxuXG4gIGF3YWl0IHJlbW92ZUF1dGhUb2tlbigpXG5cbiAgY29uc3QgY3VzdG9tZXJDYWNoZVRhZyA9IGF3YWl0IGdldENhY2hlVGFnKFwiY3VzdG9tZXJzXCIpXG4gIHJldmFsaWRhdGVUYWcoY3VzdG9tZXJDYWNoZVRhZylcblxuICBhd2FpdCByZW1vdmVDYXJ0SWQoKVxuXG4gIGNvbnN0IGNhcnRDYWNoZVRhZyA9IGF3YWl0IGdldENhY2hlVGFnKFwiY2FydHNcIilcbiAgcmV2YWxpZGF0ZVRhZyhjYXJ0Q2FjaGVUYWcpXG5cbiAgcmVkaXJlY3QoYC8ke2NvdW50cnlDb2RlfS9hY2NvdW50YClcbn1cblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHRyYW5zZmVyQ2FydCgpIHtcbiAgY29uc3QgY2FydElkID0gYXdhaXQgZ2V0Q2FydElkKClcblxuICBpZiAoIWNhcnRJZCkge1xuICAgIHJldHVyblxuICB9XG5cbiAgY29uc3QgaGVhZGVycyA9IGF3YWl0IGdldEF1dGhIZWFkZXJzKClcblxuICBhd2FpdCBzZGsuc3RvcmUuY2FydC50cmFuc2ZlckNhcnQoY2FydElkLCB7fSwgaGVhZGVycylcblxuICBjb25zdCBjYXJ0Q2FjaGVUYWcgPSBhd2FpdCBnZXRDYWNoZVRhZyhcImNhcnRzXCIpXG4gIHJldmFsaWRhdGVUYWcoY2FydENhY2hlVGFnKVxufVxuXG5leHBvcnQgY29uc3QgYWRkQ3VzdG9tZXJBZGRyZXNzID0gYXN5bmMgKFxuICBjdXJyZW50U3RhdGU6IFJlY29yZDxzdHJpbmcsIHVua25vd24+LFxuICBmb3JtRGF0YTogRm9ybURhdGFcbik6IFByb21pc2U8eyBzdWNjZXNzOiBib29sZWFuOyBlcnJvcjogc3RyaW5nIHwgbnVsbCB9PiA9PiB7XG4gIGNvbnN0IGlzRGVmYXVsdEJpbGxpbmcgPSAoY3VycmVudFN0YXRlLmlzRGVmYXVsdEJpbGxpbmcgYXMgYm9vbGVhbikgfHwgZmFsc2VcbiAgY29uc3QgaXNEZWZhdWx0U2hpcHBpbmcgPSAoY3VycmVudFN0YXRlLmlzRGVmYXVsdFNoaXBwaW5nIGFzIGJvb2xlYW4pIHx8IGZhbHNlXG5cbiAgY29uc3QgYWRkcmVzcyA9IHtcbiAgICBmaXJzdF9uYW1lOiBmb3JtRGF0YS5nZXQoXCJmaXJzdF9uYW1lXCIpIGFzIHN0cmluZyxcbiAgICBsYXN0X25hbWU6IGZvcm1EYXRhLmdldChcImxhc3RfbmFtZVwiKSBhcyBzdHJpbmcsXG4gICAgY29tcGFueTogZm9ybURhdGEuZ2V0KFwiY29tcGFueVwiKSBhcyBzdHJpbmcsXG4gICAgYWRkcmVzc18xOiBmb3JtRGF0YS5nZXQoXCJhZGRyZXNzXzFcIikgYXMgc3RyaW5nLFxuICAgIGFkZHJlc3NfMjogZm9ybURhdGEuZ2V0KFwiYWRkcmVzc18yXCIpIGFzIHN0cmluZyxcbiAgICBjaXR5OiBmb3JtRGF0YS5nZXQoXCJjaXR5XCIpIGFzIHN0cmluZyxcbiAgICBwb3N0YWxfY29kZTogZm9ybURhdGEuZ2V0KFwicG9zdGFsX2NvZGVcIikgYXMgc3RyaW5nLFxuICAgIHByb3ZpbmNlOiBmb3JtRGF0YS5nZXQoXCJwcm92aW5jZVwiKSBhcyBzdHJpbmcsXG4gICAgY291bnRyeV9jb2RlOiBmb3JtRGF0YS5nZXQoXCJjb3VudHJ5X2NvZGVcIikgYXMgc3RyaW5nLFxuICAgIHBob25lOiBmb3JtRGF0YS5nZXQoXCJwaG9uZVwiKSBhcyBzdHJpbmcsXG4gICAgaXNfZGVmYXVsdF9iaWxsaW5nOiBpc0RlZmF1bHRCaWxsaW5nLFxuICAgIGlzX2RlZmF1bHRfc2hpcHBpbmc6IGlzRGVmYXVsdFNoaXBwaW5nLFxuICB9XG5cbiAgY29uc3QgaGVhZGVycyA9IHtcbiAgICAuLi4oYXdhaXQgZ2V0QXV0aEhlYWRlcnMoKSksXG4gIH1cblxuICByZXR1cm4gc2RrLnN0b3JlLmN1c3RvbWVyXG4gICAgLmNyZWF0ZUFkZHJlc3MoYWRkcmVzcywge30sIGhlYWRlcnMpXG4gICAgLnRoZW4oYXN5bmMgKCkgPT4ge1xuICAgICAgY29uc3QgY3VzdG9tZXJDYWNoZVRhZyA9IGF3YWl0IGdldENhY2hlVGFnKFwiY3VzdG9tZXJzXCIpXG4gICAgICByZXZhbGlkYXRlVGFnKGN1c3RvbWVyQ2FjaGVUYWcpXG4gICAgICByZXR1cm4geyBzdWNjZXNzOiB0cnVlLCBlcnJvcjogbnVsbCB9XG4gICAgfSlcbiAgICAuY2F0Y2goKGVycikgPT4ge1xuICAgICAgcmV0dXJuIHsgc3VjY2VzczogZmFsc2UsIGVycm9yOiBlcnIudG9TdHJpbmcoKSB9XG4gICAgfSlcbn1cblxuZXhwb3J0IGNvbnN0IGRlbGV0ZUN1c3RvbWVyQWRkcmVzcyA9IGFzeW5jIChcbiAgYWRkcmVzc0lkOiBzdHJpbmdcbik6IFByb21pc2U8dm9pZD4gPT4ge1xuICBjb25zdCBoZWFkZXJzID0ge1xuICAgIC4uLihhd2FpdCBnZXRBdXRoSGVhZGVycygpKSxcbiAgfVxuXG4gIGF3YWl0IHNkay5zdG9yZS5jdXN0b21lclxuICAgIC5kZWxldGVBZGRyZXNzKGFkZHJlc3NJZCwgaGVhZGVycylcbiAgICAudGhlbihhc3luYyAoKSA9PiB7XG4gICAgICBjb25zdCBjdXN0b21lckNhY2hlVGFnID0gYXdhaXQgZ2V0Q2FjaGVUYWcoXCJjdXN0b21lcnNcIilcbiAgICAgIHJldmFsaWRhdGVUYWcoY3VzdG9tZXJDYWNoZVRhZylcbiAgICAgIHJldHVybiB7IHN1Y2Nlc3M6IHRydWUsIGVycm9yOiBudWxsIH1cbiAgICB9KVxuICAgIC5jYXRjaCgoZXJyKSA9PiB7XG4gICAgICByZXR1cm4geyBzdWNjZXNzOiBmYWxzZSwgZXJyb3I6IGVyci50b1N0cmluZygpIH1cbiAgICB9KVxufVxuXG5leHBvcnQgY29uc3QgdXBkYXRlQ3VzdG9tZXJBZGRyZXNzID0gYXN5bmMgKFxuICBjdXJyZW50U3RhdGU6IFJlY29yZDxzdHJpbmcsIHVua25vd24+LFxuICBmb3JtRGF0YTogRm9ybURhdGFcbik6IFByb21pc2U8eyBzdWNjZXNzOiBib29sZWFuOyBlcnJvcjogc3RyaW5nIHwgbnVsbCB9PiA9PiB7XG4gIGNvbnN0IGFkZHJlc3NJZCA9XG4gICAgKGN1cnJlbnRTdGF0ZS5hZGRyZXNzSWQgYXMgc3RyaW5nKSB8fCAoZm9ybURhdGEuZ2V0KFwiYWRkcmVzc0lkXCIpIGFzIHN0cmluZylcblxuICBpZiAoIWFkZHJlc3NJZCkge1xuICAgIHJldHVybiB7IHN1Y2Nlc3M6IGZhbHNlLCBlcnJvcjogXCJBZGRyZXNzIElEIGlzIHJlcXVpcmVkXCIgfVxuICB9XG5cbiAgY29uc3QgYWRkcmVzcyA9IHtcbiAgICBmaXJzdF9uYW1lOiBmb3JtRGF0YS5nZXQoXCJmaXJzdF9uYW1lXCIpIGFzIHN0cmluZyxcbiAgICBsYXN0X25hbWU6IGZvcm1EYXRhLmdldChcImxhc3RfbmFtZVwiKSBhcyBzdHJpbmcsXG4gICAgY29tcGFueTogZm9ybURhdGEuZ2V0KFwiY29tcGFueVwiKSBhcyBzdHJpbmcsXG4gICAgYWRkcmVzc18xOiBmb3JtRGF0YS5nZXQoXCJhZGRyZXNzXzFcIikgYXMgc3RyaW5nLFxuICAgIGFkZHJlc3NfMjogZm9ybURhdGEuZ2V0KFwiYWRkcmVzc18yXCIpIGFzIHN0cmluZyxcbiAgICBjaXR5OiBmb3JtRGF0YS5nZXQoXCJjaXR5XCIpIGFzIHN0cmluZyxcbiAgICBwb3N0YWxfY29kZTogZm9ybURhdGEuZ2V0KFwicG9zdGFsX2NvZGVcIikgYXMgc3RyaW5nLFxuICAgIHByb3ZpbmNlOiBmb3JtRGF0YS5nZXQoXCJwcm92aW5jZVwiKSBhcyBzdHJpbmcsXG4gICAgY291bnRyeV9jb2RlOiBmb3JtRGF0YS5nZXQoXCJjb3VudHJ5X2NvZGVcIikgYXMgc3RyaW5nLFxuICB9IGFzIEh0dHBUeXBlcy5TdG9yZVVwZGF0ZUN1c3RvbWVyQWRkcmVzc1xuXG4gIGNvbnN0IHBob25lID0gZm9ybURhdGEuZ2V0KFwicGhvbmVcIikgYXMgc3RyaW5nXG5cbiAgaWYgKHBob25lKSB7XG4gICAgYWRkcmVzcy5waG9uZSA9IHBob25lXG4gIH1cblxuICBjb25zdCBoZWFkZXJzID0ge1xuICAgIC4uLihhd2FpdCBnZXRBdXRoSGVhZGVycygpKSxcbiAgfVxuXG4gIHJldHVybiBzZGsuc3RvcmUuY3VzdG9tZXJcbiAgICAudXBkYXRlQWRkcmVzcyhhZGRyZXNzSWQsIGFkZHJlc3MsIHt9LCBoZWFkZXJzKVxuICAgIC50aGVuKGFzeW5jICgpID0+IHtcbiAgICAgIGNvbnN0IGN1c3RvbWVyQ2FjaGVUYWcgPSBhd2FpdCBnZXRDYWNoZVRhZyhcImN1c3RvbWVyc1wiKVxuICAgICAgcmV2YWxpZGF0ZVRhZyhjdXN0b21lckNhY2hlVGFnKVxuICAgICAgcmV0dXJuIHsgc3VjY2VzczogdHJ1ZSwgZXJyb3I6IG51bGwgfVxuICAgIH0pXG4gICAgLmNhdGNoKChlcnIpID0+IHtcbiAgICAgIHJldHVybiB7IHN1Y2Nlc3M6IGZhbHNlLCBlcnJvcjogZXJyLnRvU3RyaW5nKCkgfVxuICAgIH0pXG59XG4iXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6InlTQW9ac0IifQ==
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/apps/storefront/src/modules/account/templates/account-layout.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$log$2d$out$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__LogOut$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/log-out.mjs [app-client] (ecmascript) <export default as LogOut>");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$storefront$2f$src$2f$modules$2f$common$2f$components$2f$localized$2d$client$2d$link$2f$index$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/storefront/src/modules/common/components/localized-client-link/index.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$storefront$2f$src$2f$modules$2f$account$2f$components$2f$account$2d$nav$2f$index$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/storefront/src/modules/account/components/account-nav/index.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$storefront$2f$src$2f$lib$2f$data$2f$data$3a$af920c__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__ = __turbopack_context__.i("[project]/apps/storefront/src/lib/data/data:af920c [app-client] (ecmascript) <text/javascript>");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
const AccountLayout = (param)=>{
    let { customer, children } = param;
    _s();
    const { countryCode } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useParams"])();
    const handleLogout = async ()=>{
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$storefront$2f$src$2f$lib$2f$data$2f$data$3a$af920c__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__["signout"])(countryCode);
    };
    var _customer_first_name, _customer_last_name;
    const fullName = customer ? customer.first_name || customer.last_name ? "".concat((_customer_first_name = customer.first_name) !== null && _customer_first_name !== void 0 ? _customer_first_name : "", " ").concat((_customer_last_name = customer.last_name) !== null && _customer_last_name !== void 0 ? _customer_last_name : "").trim() : customer.email : "No client signed in";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "min-h-screen bg-background text-foreground flex flex-col",
        "data-testid": "account-page",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "border-b border-border bg-paper/60",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "container-dc max-w-7xl flex flex-wrap items-center justify-between gap-6 py-10 md:py-14",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex min-w-0 items-center gap-5",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "grid size-14 shrink-0 place-items-center border border-foreground font-display text-lg md:size-16 md:text-xl",
                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$storefront$2f$src$2f$modules$2f$account$2f$components$2f$account$2d$nav$2f$index$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["customerInitials"])(customer)
                                }, void 0, false, {
                                    fileName: "[project]/apps/storefront/src/modules/account/templates/account-layout.tsx",
                                    lineNumber: 38,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "min-w-0",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "eyebrow text-black text-xs uppercase tracking-[0.16em] font-bold",
                                            children: "Client account"
                                        }, void 0, false, {
                                            fileName: "[project]/apps/storefront/src/modules/account/templates/account-layout.tsx",
                                            lineNumber: 42,
                                            columnNumber: 15
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "mt-1.5 font-display text-2xl font-bold text-black leading-tight md:text-3xl",
                                            children: fullName
                                        }, void 0, false, {
                                            fileName: "[project]/apps/storefront/src/modules/account/templates/account-layout.tsx",
                                            lineNumber: 43,
                                            columnNumber: 15
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "mt-1 text-xs tracking-[0.06em] font-medium text-black",
                                            children: customer ? "".concat(customer.email) : "Preview of the client account area — sign in to see your own details."
                                        }, void 0, false, {
                                            fileName: "[project]/apps/storefront/src/modules/account/templates/account-layout.tsx",
                                            lineNumber: 46,
                                            columnNumber: 15
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/apps/storefront/src/modules/account/templates/account-layout.tsx",
                                    lineNumber: 41,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/apps/storefront/src/modules/account/templates/account-layout.tsx",
                            lineNumber: 37,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0)),
                        customer ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            "data-testid": "logout-button",
                            onClick: handleLogout,
                            className: "inline-flex items-center gap-2 border-2 border-black bg-white px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.2em] text-black transition hover:bg-black hover:text-white",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$log$2d$out$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__LogOut$3e$__["LogOut"], {
                                    className: "size-3.5 stroke-[2.5]"
                                }, void 0, false, {
                                    fileName: "[project]/apps/storefront/src/modules/account/templates/account-layout.tsx",
                                    lineNumber: 60,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0)),
                                "Sign out"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/apps/storefront/src/modules/account/templates/account-layout.tsx",
                            lineNumber: 54,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$storefront$2f$src$2f$modules$2f$common$2f$components$2f$localized$2d$client$2d$link$2f$index$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            href: "/account",
                            className: "inline-flex items-center gap-2 border-2 border-black bg-white px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.2em] text-black transition hover:bg-black hover:text-white",
                            children: "Sign in"
                        }, void 0, false, {
                            fileName: "[project]/apps/storefront/src/modules/account/templates/account-layout.tsx",
                            lineNumber: 64,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/apps/storefront/src/modules/account/templates/account-layout.tsx",
                    lineNumber: 36,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/apps/storefront/src/modules/account/templates/account-layout.tsx",
                lineNumber: 35,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                className: "flex-1 container-dc max-w-7xl py-12 lg:py-16",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid gap-12 lg:grid-cols-[240px_1fr] lg:gap-16",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$storefront$2f$src$2f$modules$2f$account$2f$components$2f$account$2d$nav$2f$index$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                customer: customer
                            }, void 0, false, {
                                fileName: "[project]/apps/storefront/src/modules/account/templates/account-layout.tsx",
                                lineNumber: 77,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "min-w-0",
                                children: children
                            }, void 0, false, {
                                fileName: "[project]/apps/storefront/src/modules/account/templates/account-layout.tsx",
                                lineNumber: 78,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/apps/storefront/src/modules/account/templates/account-layout.tsx",
                        lineNumber: 76,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-20 border-t border-border pt-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        className: "font-display text-xl",
                                        children: "Need assistance with your holdings?"
                                    }, void 0, false, {
                                        fileName: "[project]/apps/storefront/src/modules/account/templates/account-layout.tsx",
                                        lineNumber: 84,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-sm text-muted-foreground mt-1",
                                        children: "Our specialists are available for private consultations and valuation inquiries."
                                    }, void 0, false, {
                                        fileName: "[project]/apps/storefront/src/modules/account/templates/account-layout.tsx",
                                        lineNumber: 85,
                                        columnNumber: 13
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/apps/storefront/src/modules/account/templates/account-layout.tsx",
                                lineNumber: 83,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$storefront$2f$src$2f$modules$2f$common$2f$components$2f$localized$2d$client$2d$link$2f$index$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                href: "/contact",
                                className: "link-underline text-sm text-signal font-medium shrink-0",
                                children: "Contact Client Care"
                            }, void 0, false, {
                                fileName: "[project]/apps/storefront/src/modules/account/templates/account-layout.tsx",
                                lineNumber: 89,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/apps/storefront/src/modules/account/templates/account-layout.tsx",
                        lineNumber: 82,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/apps/storefront/src/modules/account/templates/account-layout.tsx",
                lineNumber: 75,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/apps/storefront/src/modules/account/templates/account-layout.tsx",
        lineNumber: 33,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_s(AccountLayout, "ZUhPylfX2js4V8JM0GT0jePh8xk=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useParams"]
    ];
});
_c = AccountLayout;
const __TURBOPACK__default__export__ = AccountLayout;
var _c;
__turbopack_context__.k.register(_c, "AccountLayout");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/node_modules/lucide-react/dist/esm/icons/log-out.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * @license lucide-react v1.37.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ __turbopack_context__.s([
    "__iconNode",
    ()=>__iconNode,
    "default",
    ()=>LogOut
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/createLucideIcon.mjs [app-client] (ecmascript)");
;
const __iconNode = [
    [
        "path",
        {
            d: "m16 17 5-5-5-5",
            key: "1bji2h"
        }
    ],
    [
        "path",
        {
            d: "M21 12H9",
            key: "dn1m92"
        }
    ],
    [
        "path",
        {
            d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",
            key: "1uf3rs"
        }
    ]
];
const LogOut = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])("log-out", __iconNode);
;
 //# sourceMappingURL=log-out.mjs.map
}),
"[project]/node_modules/lucide-react/dist/esm/icons/log-out.mjs [app-client] (ecmascript) <export default as LogOut>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "LogOut",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$log$2d$out$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$log$2d$out$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/log-out.mjs [app-client] (ecmascript)");
}),
"[project]/node_modules/lucide-react/dist/esm/icons/circle-user-round.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * @license lucide-react v1.37.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ __turbopack_context__.s([
    "__iconNode",
    ()=>__iconNode,
    "default",
    ()=>CircleUserRound
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/createLucideIcon.mjs [app-client] (ecmascript)");
;
const __iconNode = [
    [
        "path",
        {
            d: "M17.925 20.056a6 6 0 0 0-11.851.001",
            key: "z69sun"
        }
    ],
    [
        "circle",
        {
            cx: "12",
            cy: "11",
            r: "4",
            key: "1gt34v"
        }
    ],
    [
        "circle",
        {
            cx: "12",
            cy: "12",
            r: "10",
            key: "1mglay"
        }
    ]
];
const CircleUserRound = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])("circle-user-round", __iconNode);
;
 //# sourceMappingURL=circle-user-round.mjs.map
}),
"[project]/node_modules/lucide-react/dist/esm/icons/circle-user-round.mjs [app-client] (ecmascript) <export default as CircleUserRound>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CircleUserRound",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$user$2d$round$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$user$2d$round$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-user-round.mjs [app-client] (ecmascript)");
}),
"[project]/node_modules/lucide-react/dist/esm/icons/map-pin.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * @license lucide-react v1.37.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ __turbopack_context__.s([
    "__iconNode",
    ()=>__iconNode,
    "default",
    ()=>MapPin
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/createLucideIcon.mjs [app-client] (ecmascript)");
;
const __iconNode = [
    [
        "path",
        {
            d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",
            key: "1r0f0z"
        }
    ],
    [
        "circle",
        {
            cx: "12",
            cy: "10",
            r: "3",
            key: "ilqhr7"
        }
    ]
];
const MapPin = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])("map-pin", __iconNode);
;
 //# sourceMappingURL=map-pin.mjs.map
}),
"[project]/node_modules/lucide-react/dist/esm/icons/map-pin.mjs [app-client] (ecmascript) <export default as MapPin>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MapPin",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/map-pin.mjs [app-client] (ecmascript)");
}),
"[project]/node_modules/lucide-react/dist/esm/icons/receipt.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * @license lucide-react v1.37.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ __turbopack_context__.s([
    "__iconNode",
    ()=>__iconNode,
    "default",
    ()=>Receipt
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/createLucideIcon.mjs [app-client] (ecmascript)");
;
const __iconNode = [
    [
        "path",
        {
            d: "M12 17V7",
            key: "pyj7ub"
        }
    ],
    [
        "path",
        {
            d: "M16 8h-6a2 2 0 0 0 0 4h4a2 2 0 0 1 0 4H8",
            key: "1elt7d"
        }
    ],
    [
        "path",
        {
            d: "M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z",
            key: "ycz6yz"
        }
    ]
];
const Receipt = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])("receipt", __iconNode);
;
 //# sourceMappingURL=receipt.mjs.map
}),
"[project]/node_modules/lucide-react/dist/esm/icons/receipt.mjs [app-client] (ecmascript) <export default as Receipt>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Receipt",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$receipt$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$receipt$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/receipt.mjs [app-client] (ecmascript)");
}),
"[project]/node_modules/lucide-react/dist/esm/icons/user-round.mjs [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * @license lucide-react v1.37.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ __turbopack_context__.s([
    "__iconNode",
    ()=>__iconNode,
    "default",
    ()=>UserRound
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/createLucideIcon.mjs [app-client] (ecmascript)");
;
const __iconNode = [
    [
        "circle",
        {
            cx: "12",
            cy: "8",
            r: "5",
            key: "1hypcn"
        }
    ],
    [
        "path",
        {
            d: "M20 21a8 8 0 0 0-16 0",
            key: "rfgkzh"
        }
    ]
];
const UserRound = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])("user-round", __iconNode);
;
 //# sourceMappingURL=user-round.mjs.map
}),
"[project]/node_modules/lucide-react/dist/esm/icons/user-round.mjs [app-client] (ecmascript) <export default as UserRound>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "UserRound",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2d$round$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2d$round$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/user-round.mjs [app-client] (ecmascript)");
}),
]);

//# sourceMappingURL=_1455ba9f._.js.map