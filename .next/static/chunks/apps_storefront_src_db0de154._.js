(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/apps/storefront/src/modules/products/components/image-gallery/index.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/image.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
const ImageGallery = (param)=>{
    let { images } = param;
    _s();
    const [activeImage, setActiveImage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [zoom, setZoom] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const imageList = images && images.length ? images.map((img)=>img.url) : [
        "/assets/product-1.jpg"
    ];
    const currentSrc = imageList[Math.min(activeImage, imageList.length - 1)] || imageList[0];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex flex-col gap-4 sm:flex-row lg:gap-6",
        children: [
            imageList.length > 1 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "order-2 flex gap-3 sm:order-1 sm:w-20 sm:shrink-0 sm:flex-col lg:w-24",
                children: imageList.map((src, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        "aria-label": "View image ".concat(i + 1),
                        "aria-pressed": i === activeImage,
                        onClick: ()=>setActiveImage(i),
                        className: "w-20 shrink-0 overflow-hidden border bg-paper transition lg:w-24 aspect-square relative ".concat(i === activeImage ? "border-foreground" : "border-transparent hover:border-border"),
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            src: src,
                            alt: "",
                            width: 96,
                            height: 96,
                            className: "aspect-square w-full object-cover"
                        }, void 0, false, {
                            fileName: "[project]/apps/storefront/src/modules/products/components/image-gallery/index.tsx",
                            lineNumber: 35,
                            columnNumber: 15
                        }, ("TURBOPACK compile-time value", void 0))
                    }, i, false, {
                        fileName: "[project]/apps/storefront/src/modules/products/components/image-gallery/index.tsx",
                        lineNumber: 23,
                        columnNumber: 13
                    }, ("TURBOPACK compile-time value", void 0)))
            }, void 0, false, {
                fileName: "[project]/apps/storefront/src/modules/products/components/image-gallery/index.tsx",
                lineNumber: 21,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0)) : null,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "order-1 min-w-0 flex-1 sm:order-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "relative overflow-hidden bg-paper border border-border",
                        onMouseMove: (e)=>{
                            const rect = e.currentTarget.getBoundingClientRect();
                            setZoom({
                                x: (e.clientX - rect.left) / rect.width * 100,
                                y: (e.clientY - rect.top) / rect.height * 100
                            });
                        },
                        onMouseLeave: ()=>setZoom(null),
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            src: currentSrc,
                            alt: "Timepiece detail",
                            width: 1400,
                            height: 1750,
                            priority: true,
                            className: "aspect-[4/5] w-full cursor-zoom-in object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                            style: zoom ? {
                                transform: "scale(1.8)",
                                transformOrigin: "".concat(zoom.x, "% ").concat(zoom.y, "%")
                            } : undefined
                        }, void 0, false, {
                            fileName: "[project]/apps/storefront/src/modules/products/components/image-gallery/index.tsx",
                            lineNumber: 59,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0))
                    }, void 0, false, {
                        fileName: "[project]/apps/storefront/src/modules/products/components/image-gallery/index.tsx",
                        lineNumber: 48,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-4 text-xs leading-relaxed text-black font-medium",
                        children: "Photographed in-house, unretouched. Further angles and macro detail are available on request."
                    }, void 0, false, {
                        fileName: "[project]/apps/storefront/src/modules/products/components/image-gallery/index.tsx",
                        lineNumber: 73,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/apps/storefront/src/modules/products/components/image-gallery/index.tsx",
                lineNumber: 47,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/apps/storefront/src/modules/products/components/image-gallery/index.tsx",
        lineNumber: 19,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_s(ImageGallery, "nMoultRZfZwvu2txP75qa1CDR0Y=");
_c = ImageGallery;
const __TURBOPACK__default__export__ = ImageGallery;
var _c;
__turbopack_context__.k.register(_c, "ImageGallery");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/apps/storefront/src/lib/data/data:7170f8 [app-client] (ecmascript) <text/javascript>", ((__turbopack_context__) => {
"use strict";

/* __next_internal_action_entry_do_not_use__ [{"4028611f5e85bc9d804323f5eaebc7afdc57aeef36":"addToCart"},"apps/storefront/src/lib/data/cart.ts",""] */ __turbopack_context__.s([
    "addToCart",
    ()=>addToCart
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-client-wrapper.js [app-client] (ecmascript)");
"use turbopack no side effects";
;
var addToCart = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createServerReference"])("4028611f5e85bc9d804323f5eaebc7afdc57aeef36", __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["callServer"], void 0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["findSourceMapURL"], "addToCart"); //# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi4vY2FydC50cyJdLCJzb3VyY2VzQ29udGVudCI6WyJcInVzZSBzZXJ2ZXJcIlxuXG5pbXBvcnQgeyBjYWNoZSB9IGZyb20gXCJyZWFjdFwiXG5pbXBvcnQgeyBzZGsgfSBmcm9tIFwiQGxpYi9jb25maWdcIlxuaW1wb3J0IG1lZHVzYUVycm9yIGZyb20gXCJAbGliL3V0aWwvbWVkdXNhLWVycm9yXCJcbmltcG9ydCB7IEh0dHBUeXBlcyB9IGZyb20gXCJAbWVkdXNhanMvdHlwZXNcIlxuaW1wb3J0IHsgcmV2YWxpZGF0ZVRhZyB9IGZyb20gXCJuZXh0L2NhY2hlXCJcbmltcG9ydCB7IHJlZGlyZWN0IH0gZnJvbSBcIm5leHQvbmF2aWdhdGlvblwiXG5pbXBvcnQge1xuICBnZXRBdXRoSGVhZGVycyxcbiAgZ2V0Q2FjaGVPcHRpb25zLFxuICBnZXRDYWNoZVRhZyxcbiAgZ2V0Q2FydElkLFxuICByZW1vdmVDYXJ0SWQsXG4gIHNldENhcnRJZCxcbn0gZnJvbSBcIi4vY29va2llc1wiXG5pbXBvcnQgeyBnZXRSZWdpb24gfSBmcm9tIFwiLi9yZWdpb25zXCJcbmltcG9ydCB7IGdldExvY2FsZSB9IGZyb20gXCIuL2xvY2FsZS1hY3Rpb25zXCJcblxuLyoqXG4gKiBSZXRyaWV2ZXMgYSBjYXJ0IGJ5IGl0cyBJRC4gSWYgbm8gSUQgaXMgcHJvdmlkZWQsIGl0IHdpbGwgdXNlIHRoZSBjYXJ0IElEIGZyb20gdGhlIGNvb2tpZXMuXG4gKiBEZWR1cGxpY2F0ZWQgcGVyIHNlcnZlciByZW5kZXIgbGlmZWN5Y2xlIHZpYSBSZWFjdCBjYWNoZSgpLlxuICogQHBhcmFtIGNhcnRJZCAtIG9wdGlvbmFsIC0gVGhlIElEIG9mIHRoZSBjYXJ0IHRvIHJldHJpZXZlLlxuICogQHJldHVybnMgVGhlIGNhcnQgb2JqZWN0IGlmIGZvdW5kLCBvciBudWxsIGlmIG5vdCBmb3VuZC5cbiAqL1xuZXhwb3J0IGNvbnN0IHJldHJpZXZlQ2FydCA9IGNhY2hlKGFzeW5jIGZ1bmN0aW9uIHJldHJpZXZlQ2FydChjYXJ0SWQ/OiBzdHJpbmcsIGZpZWxkcz86IHN0cmluZykge1xuICBjb25zdCBpZCA9IGNhcnRJZCB8fCAoYXdhaXQgZ2V0Q2FydElkKCkpXG4gIGZpZWxkcyA/Pz1cbiAgICBcIippdGVtcywgKnJlZ2lvbiwgKml0ZW1zLnByb2R1Y3QsICppdGVtcy52YXJpYW50LCAqaXRlbXMudGh1bWJuYWlsLCAqaXRlbXMubWV0YWRhdGEsICtpdGVtcy50b3RhbCwgKnByb21vdGlvbnMsICtzaGlwcGluZ19tZXRob2RzLm5hbWUsICpzaGlwcGluZ19hZGRyZXNzLCAqYmlsbGluZ19hZGRyZXNzLCAqcGF5bWVudF9jb2xsZWN0aW9uLCAqcGF5bWVudF9jb2xsZWN0aW9uLnBheW1lbnRfc2Vzc2lvbnNcIlxuXG4gIGlmICghaWQpIHtcbiAgICByZXR1cm4gbnVsbFxuICB9XG5cbiAgY29uc3QgaGVhZGVycyA9IHtcbiAgICAuLi4oYXdhaXQgZ2V0QXV0aEhlYWRlcnMoKSksXG4gIH1cblxuICByZXR1cm4gYXdhaXQgc2RrLmNsaWVudFxuICAgIC5mZXRjaDxIdHRwVHlwZXMuU3RvcmVDYXJ0UmVzcG9uc2U+KGAvc3RvcmUvY2FydHMvJHtpZH1gLCB7XG4gICAgICBtZXRob2Q6IFwiR0VUXCIsXG4gICAgICBxdWVyeToge1xuICAgICAgICBmaWVsZHMsXG4gICAgICB9LFxuICAgICAgaGVhZGVycyxcbiAgICAgIGNhY2hlOiBcIm5vLXN0b3JlXCIsXG4gICAgfSlcbiAgICAudGhlbigoeyBjYXJ0IH06IHsgY2FydDogSHR0cFR5cGVzLlN0b3JlQ2FydCB9KSA9PiBjYXJ0KVxuICAgIC5jYXRjaCgoKSA9PiBudWxsKVxufSlcblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGdldE9yU2V0Q2FydChjb3VudHJ5Q29kZTogc3RyaW5nKSB7XG4gIGNvbnN0IHJlZ2lvbiA9IGF3YWl0IGdldFJlZ2lvbihjb3VudHJ5Q29kZSlcblxuICBpZiAoIXJlZ2lvbikge1xuICAgIHRocm93IG5ldyBFcnJvcihgUmVnaW9uIG5vdCBmb3VuZCBmb3IgY291bnRyeSBjb2RlOiAke2NvdW50cnlDb2RlfWApXG4gIH1cblxuICBsZXQgY2FydCA9IGF3YWl0IHJldHJpZXZlQ2FydCh1bmRlZmluZWQsIFwiaWQscmVnaW9uX2lkXCIpXG5cbiAgY29uc3QgaGVhZGVycyA9IHtcbiAgICAuLi4oYXdhaXQgZ2V0QXV0aEhlYWRlcnMoKSksXG4gIH1cblxuICBpZiAoIWNhcnQpIHtcbiAgICBjb25zdCBsb2NhbGUgPSBhd2FpdCBnZXRMb2NhbGUoKVxuICAgIGNvbnN0IGNhcnRSZXNwID0gYXdhaXQgc2RrLnN0b3JlLmNhcnQuY3JlYXRlKFxuICAgICAgeyByZWdpb25faWQ6IHJlZ2lvbi5pZCwgbG9jYWxlOiBsb2NhbGUgfHwgdW5kZWZpbmVkIH0sXG4gICAgICB7fSxcbiAgICAgIGhlYWRlcnNcbiAgICApXG4gICAgY2FydCA9IGNhcnRSZXNwLmNhcnRcblxuICAgIGF3YWl0IHNldENhcnRJZChjYXJ0LmlkKVxuXG4gICAgY29uc3QgY2FydENhY2hlVGFnID0gYXdhaXQgZ2V0Q2FjaGVUYWcoXCJjYXJ0c1wiKVxuICAgIHJldmFsaWRhdGVUYWcoY2FydENhY2hlVGFnKVxuICB9XG5cbiAgaWYgKGNhcnQgJiYgY2FydD8ucmVnaW9uX2lkICE9PSByZWdpb24uaWQpIHtcbiAgICBhd2FpdCBzZGsuc3RvcmUuY2FydC51cGRhdGUoY2FydC5pZCwgeyByZWdpb25faWQ6IHJlZ2lvbi5pZCB9LCB7fSwgaGVhZGVycylcbiAgICBjb25zdCBjYXJ0Q2FjaGVUYWcgPSBhd2FpdCBnZXRDYWNoZVRhZyhcImNhcnRzXCIpXG4gICAgcmV2YWxpZGF0ZVRhZyhjYXJ0Q2FjaGVUYWcpXG4gIH1cblxuICByZXR1cm4gY2FydFxufVxuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gdXBkYXRlQ2FydChkYXRhOiBIdHRwVHlwZXMuU3RvcmVVcGRhdGVDYXJ0KSB7XG4gIGNvbnN0IGNhcnRJZCA9IGF3YWl0IGdldENhcnRJZCgpXG5cbiAgaWYgKCFjYXJ0SWQpIHtcbiAgICB0aHJvdyBuZXcgRXJyb3IoXCJObyBleGlzdGluZyBjYXJ0IGZvdW5kLCBwbGVhc2UgY3JlYXRlIG9uZSBiZWZvcmUgdXBkYXRpbmdcIilcbiAgfVxuXG4gIGNvbnN0IGhlYWRlcnMgPSB7XG4gICAgLi4uKGF3YWl0IGdldEF1dGhIZWFkZXJzKCkpLFxuICB9XG5cbiAgcmV0dXJuIHNkay5zdG9yZS5jYXJ0XG4gICAgLnVwZGF0ZShjYXJ0SWQsIGRhdGEsIHt9LCBoZWFkZXJzKVxuICAgIC50aGVuKGFzeW5jICh7IGNhcnQgfTogeyBjYXJ0OiBIdHRwVHlwZXMuU3RvcmVDYXJ0IH0pID0+IHtcbiAgICAgIGNvbnN0IGNhcnRDYWNoZVRhZyA9IGF3YWl0IGdldENhY2hlVGFnKFwiY2FydHNcIilcbiAgICAgIHJldmFsaWRhdGVUYWcoY2FydENhY2hlVGFnKVxuXG4gICAgICBjb25zdCBmdWxmaWxsbWVudENhY2hlVGFnID0gYXdhaXQgZ2V0Q2FjaGVUYWcoXCJmdWxmaWxsbWVudFwiKVxuICAgICAgcmV2YWxpZGF0ZVRhZyhmdWxmaWxsbWVudENhY2hlVGFnKVxuXG4gICAgICByZXR1cm4gY2FydFxuICAgIH0pXG4gICAgLmNhdGNoKG1lZHVzYUVycm9yKVxufVxuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gYWRkVG9DYXJ0KHtcbiAgdmFyaWFudElkLFxuICBxdWFudGl0eSxcbiAgY291bnRyeUNvZGUsXG59OiB7XG4gIHZhcmlhbnRJZDogc3RyaW5nXG4gIHF1YW50aXR5OiBudW1iZXJcbiAgY291bnRyeUNvZGU6IHN0cmluZ1xufSkge1xuICBpZiAoIXZhcmlhbnRJZCkge1xuICAgIHRocm93IG5ldyBFcnJvcihcIk1pc3NpbmcgdmFyaWFudCBJRCB3aGVuIGFkZGluZyB0byBjYXJ0XCIpXG4gIH1cblxuICBjb25zdCBjYXJ0ID0gYXdhaXQgZ2V0T3JTZXRDYXJ0KGNvdW50cnlDb2RlKVxuXG4gIGlmICghY2FydCkge1xuICAgIHRocm93IG5ldyBFcnJvcihcIkVycm9yIHJldHJpZXZpbmcgb3IgY3JlYXRpbmcgY2FydFwiKVxuICB9XG5cbiAgY29uc3QgZXhpc3RpbmdJdGVtID0gY2FydC5pdGVtcz8uZmluZCgoaSkgPT4gaS52YXJpYW50X2lkID09PSB2YXJpYW50SWQpXG4gIGlmIChleGlzdGluZ0l0ZW0pIHtcbiAgICAvLyBVbmlxdWUgcGllY2U6IGFscmVhZHkgaW4gYmFnLCBtYXhpbXVtIDEgcGllY2UgYXZhaWxhYmxlXG4gICAgcmV0dXJuXG4gIH1cblxuICBjb25zdCBoZWFkZXJzID0ge1xuICAgIC4uLihhd2FpdCBnZXRBdXRoSGVhZGVycygpKSxcbiAgfVxuXG4gIGF3YWl0IHNkay5zdG9yZS5jYXJ0XG4gICAgLmNyZWF0ZUxpbmVJdGVtKFxuICAgICAgY2FydC5pZCxcbiAgICAgIHtcbiAgICAgICAgdmFyaWFudF9pZDogdmFyaWFudElkLFxuICAgICAgICBxdWFudGl0eSxcbiAgICAgIH0sXG4gICAgICB7fSxcbiAgICAgIGhlYWRlcnNcbiAgICApXG4gICAgLnRoZW4oYXN5bmMgKCkgPT4ge1xuICAgICAgY29uc3QgY2FydENhY2hlVGFnID0gYXdhaXQgZ2V0Q2FjaGVUYWcoXCJjYXJ0c1wiKVxuICAgICAgcmV2YWxpZGF0ZVRhZyhjYXJ0Q2FjaGVUYWcpXG5cbiAgICAgIGNvbnN0IGZ1bGZpbGxtZW50Q2FjaGVUYWcgPSBhd2FpdCBnZXRDYWNoZVRhZyhcImZ1bGZpbGxtZW50XCIpXG4gICAgICByZXZhbGlkYXRlVGFnKGZ1bGZpbGxtZW50Q2FjaGVUYWcpXG4gICAgfSlcbiAgICAuY2F0Y2goKGVycikgPT4ge1xuICAgICAgY29uc3QgbXNnID0gU3RyaW5nKGVycj8ubWVzc2FnZSB8fCBcIlwiKVxuICAgICAgaWYgKG1zZy5pbmNsdWRlcyhcInJlcXVpcmVkIGludmVudG9yeVwiKSB8fCBtc2cuaW5jbHVkZXMoXCJpbnZlbnRvcnlcIikpIHtcbiAgICAgICAgY29uc29sZS53YXJuKFwiW2FkZFRvQ2FydF0gSXRlbSBpbnZlbnRvcnkgcmVhY2hlZCBvciBhbHJlYWR5IGluIGNhcnQ6XCIsIG1zZylcbiAgICAgICAgcmV0dXJuXG4gICAgICB9XG4gICAgICByZXR1cm4gbWVkdXNhRXJyb3IoZXJyKVxuICAgIH0pXG59XG5cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiB1cGRhdGVMaW5lSXRlbSh7XG4gIGxpbmVJZCxcbiAgcXVhbnRpdHksXG59OiB7XG4gIGxpbmVJZDogc3RyaW5nXG4gIHF1YW50aXR5OiBudW1iZXJcbn0pIHtcbiAgaWYgKCFsaW5lSWQpIHtcbiAgICB0aHJvdyBuZXcgRXJyb3IoXCJNaXNzaW5nIGxpbmVJdGVtIElEIHdoZW4gdXBkYXRpbmcgbGluZSBpdGVtXCIpXG4gIH1cblxuICBjb25zdCBjYXJ0SWQgPSBhd2FpdCBnZXRDYXJ0SWQoKVxuXG4gIGlmICghY2FydElkKSB7XG4gICAgdGhyb3cgbmV3IEVycm9yKFwiTWlzc2luZyBjYXJ0IElEIHdoZW4gdXBkYXRpbmcgbGluZSBpdGVtXCIpXG4gIH1cblxuICBjb25zdCBoZWFkZXJzID0ge1xuICAgIC4uLihhd2FpdCBnZXRBdXRoSGVhZGVycygpKSxcbiAgfVxuXG4gIGF3YWl0IHNkay5zdG9yZS5jYXJ0XG4gICAgLnVwZGF0ZUxpbmVJdGVtKGNhcnRJZCwgbGluZUlkLCB7IHF1YW50aXR5IH0sIHt9LCBoZWFkZXJzKVxuICAgIC50aGVuKGFzeW5jICgpID0+IHtcbiAgICAgIGNvbnN0IGNhcnRDYWNoZVRhZyA9IGF3YWl0IGdldENhY2hlVGFnKFwiY2FydHNcIilcbiAgICAgIHJldmFsaWRhdGVUYWcoY2FydENhY2hlVGFnKVxuXG4gICAgICBjb25zdCBmdWxmaWxsbWVudENhY2hlVGFnID0gYXdhaXQgZ2V0Q2FjaGVUYWcoXCJmdWxmaWxsbWVudFwiKVxuICAgICAgcmV2YWxpZGF0ZVRhZyhmdWxmaWxsbWVudENhY2hlVGFnKVxuICAgIH0pXG4gICAgLmNhdGNoKG1lZHVzYUVycm9yKVxufVxuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZGVsZXRlTGluZUl0ZW0obGluZUlkOiBzdHJpbmcpIHtcbiAgaWYgKCFsaW5lSWQpIHtcbiAgICB0aHJvdyBuZXcgRXJyb3IoXCJNaXNzaW5nIGxpbmVJdGVtIElEIHdoZW4gZGVsZXRpbmcgbGluZSBpdGVtXCIpXG4gIH1cblxuICBjb25zdCBjYXJ0SWQgPSBhd2FpdCBnZXRDYXJ0SWQoKVxuXG4gIGlmICghY2FydElkKSB7XG4gICAgdGhyb3cgbmV3IEVycm9yKFwiTWlzc2luZyBjYXJ0IElEIHdoZW4gZGVsZXRpbmcgbGluZSBpdGVtXCIpXG4gIH1cblxuICBjb25zdCBoZWFkZXJzID0ge1xuICAgIC4uLihhd2FpdCBnZXRBdXRoSGVhZGVycygpKSxcbiAgfVxuXG4gIGF3YWl0IHNkay5zdG9yZS5jYXJ0XG4gICAgLmRlbGV0ZUxpbmVJdGVtKGNhcnRJZCwgbGluZUlkLCB7fSwgaGVhZGVycylcbiAgICAudGhlbihhc3luYyAoKSA9PiB7XG4gICAgICBjb25zdCBjYXJ0Q2FjaGVUYWcgPSBhd2FpdCBnZXRDYWNoZVRhZyhcImNhcnRzXCIpXG4gICAgICByZXZhbGlkYXRlVGFnKGNhcnRDYWNoZVRhZylcblxuICAgICAgY29uc3QgZnVsZmlsbG1lbnRDYWNoZVRhZyA9IGF3YWl0IGdldENhY2hlVGFnKFwiZnVsZmlsbG1lbnRcIilcbiAgICAgIHJldmFsaWRhdGVUYWcoZnVsZmlsbG1lbnRDYWNoZVRhZylcbiAgICB9KVxuICAgIC5jYXRjaChtZWR1c2FFcnJvcilcbn1cblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHNldFNoaXBwaW5nTWV0aG9kKHtcbiAgY2FydElkLFxuICBzaGlwcGluZ01ldGhvZElkLFxufToge1xuICBjYXJ0SWQ6IHN0cmluZ1xuICBzaGlwcGluZ01ldGhvZElkOiBzdHJpbmdcbn0pIHtcbiAgY29uc3QgaGVhZGVycyA9IHtcbiAgICAuLi4oYXdhaXQgZ2V0QXV0aEhlYWRlcnMoKSksXG4gIH1cblxuICByZXR1cm4gc2RrLnN0b3JlLmNhcnRcbiAgICAuYWRkU2hpcHBpbmdNZXRob2QoY2FydElkLCB7IG9wdGlvbl9pZDogc2hpcHBpbmdNZXRob2RJZCB9LCB7fSwgaGVhZGVycylcbiAgICAudGhlbihhc3luYyAoKSA9PiB7XG4gICAgICBjb25zdCBjYXJ0Q2FjaGVUYWcgPSBhd2FpdCBnZXRDYWNoZVRhZyhcImNhcnRzXCIpXG4gICAgICByZXZhbGlkYXRlVGFnKGNhcnRDYWNoZVRhZylcbiAgICB9KVxuICAgIC5jYXRjaChtZWR1c2FFcnJvcilcbn1cblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGluaXRpYXRlUGF5bWVudFNlc3Npb24oXG4gIGNhcnQ6IEh0dHBUeXBlcy5TdG9yZUNhcnQsXG4gIGRhdGE6IEh0dHBUeXBlcy5TdG9yZUluaXRpYWxpemVQYXltZW50U2Vzc2lvblxuKSB7XG4gIGNvbnN0IGhlYWRlcnMgPSB7XG4gICAgLi4uKGF3YWl0IGdldEF1dGhIZWFkZXJzKCkpLFxuICB9XG5cbiAgcmV0dXJuIHNkay5zdG9yZS5wYXltZW50XG4gICAgLmluaXRpYXRlUGF5bWVudFNlc3Npb24oY2FydCwgZGF0YSwge30sIGhlYWRlcnMpXG4gICAgLnRoZW4oYXN5bmMgKHJlc3ApID0+IHtcbiAgICAgIGNvbnN0IGNhcnRDYWNoZVRhZyA9IGF3YWl0IGdldENhY2hlVGFnKFwiY2FydHNcIilcbiAgICAgIHJldmFsaWRhdGVUYWcoY2FydENhY2hlVGFnKVxuICAgICAgcmV0dXJuIHJlc3BcbiAgICB9KVxuICAgIC5jYXRjaChtZWR1c2FFcnJvcilcbn1cblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGFwcGx5UHJvbW90aW9ucyhjb2Rlczogc3RyaW5nW10pIHtcbiAgY29uc3QgY2FydElkID0gYXdhaXQgZ2V0Q2FydElkKClcblxuICBpZiAoIWNhcnRJZCkge1xuICAgIHRocm93IG5ldyBFcnJvcihcIk5vIGV4aXN0aW5nIGNhcnQgZm91bmRcIilcbiAgfVxuXG4gIGNvbnN0IGhlYWRlcnMgPSB7XG4gICAgLi4uKGF3YWl0IGdldEF1dGhIZWFkZXJzKCkpLFxuICB9XG5cbiAgcmV0dXJuIHNkay5zdG9yZS5jYXJ0XG4gICAgLnVwZGF0ZShjYXJ0SWQsIHsgcHJvbW9fY29kZXM6IGNvZGVzIH0sIHt9LCBoZWFkZXJzKVxuICAgIC50aGVuKGFzeW5jICgpID0+IHtcbiAgICAgIGNvbnN0IGNhcnRDYWNoZVRhZyA9IGF3YWl0IGdldENhY2hlVGFnKFwiY2FydHNcIilcbiAgICAgIHJldmFsaWRhdGVUYWcoY2FydENhY2hlVGFnKVxuXG4gICAgICBjb25zdCBmdWxmaWxsbWVudENhY2hlVGFnID0gYXdhaXQgZ2V0Q2FjaGVUYWcoXCJmdWxmaWxsbWVudFwiKVxuICAgICAgcmV2YWxpZGF0ZVRhZyhmdWxmaWxsbWVudENhY2hlVGFnKVxuICAgIH0pXG4gICAgLmNhdGNoKG1lZHVzYUVycm9yKVxufVxuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gYXBwbHlHaWZ0Q2FyZChfY29kZTogc3RyaW5nKSB7XG4gIC8vIFN0dWIgZm9yIE1lZHVzYSBnaWZ0IGNhcmQgaW50ZWdyYXRpb25cbn1cblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHJlbW92ZURpc2NvdW50KF9jb2RlOiBzdHJpbmcpIHtcbiAgLy8gU3R1YiBmb3IgTWVkdXNhIGRpc2NvdW50IGludGVncmF0aW9uXG59XG5cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiByZW1vdmVHaWZ0Q2FyZChcbiAgX2NvZGVUb1JlbW92ZTogc3RyaW5nLFxuICBfZ2lmdENhcmRzOiB1bmtub3duW11cbikge1xuICAvLyBTdHViIGZvciBNZWR1c2EgZ2lmdCBjYXJkIHJlbW92YWxcbn1cblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHN1Ym1pdFByb21vdGlvbkZvcm0oXG4gIF9jdXJyZW50U3RhdGU6IHVua25vd24sXG4gIGZvcm1EYXRhOiBGb3JtRGF0YVxuKSB7XG4gIGNvbnN0IGNvZGUgPSBmb3JtRGF0YS5nZXQoXCJjb2RlXCIpIGFzIHN0cmluZ1xuICB0cnkge1xuICAgIGF3YWl0IGFwcGx5UHJvbW90aW9ucyhbY29kZV0pXG4gIH0gY2F0Y2ggKGU6IHVua25vd24pIHtcbiAgICByZXR1cm4gZSBpbnN0YW5jZW9mIEVycm9yID8gZS5tZXNzYWdlIDogU3RyaW5nKGUpXG4gIH1cbn1cblxuLy8gVE9ETzogUGFzcyBhIFBPSk8gaW5zdGVhZCBvZiBhIGZvcm0gZW50aXR5IGhlcmVcbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBzZXRBZGRyZXNzZXMoX2N1cnJlbnRTdGF0ZTogdW5rbm93biwgZm9ybURhdGE6IEZvcm1EYXRhKSB7XG4gIHRyeSB7XG4gICAgaWYgKCFmb3JtRGF0YSkge1xuICAgICAgdGhyb3cgbmV3IEVycm9yKFwiTm8gZm9ybSBkYXRhIGZvdW5kIHdoZW4gc2V0dGluZyBhZGRyZXNzZXNcIilcbiAgICB9XG4gICAgY29uc3QgY2FydElkID0gZ2V0Q2FydElkKClcbiAgICBpZiAoIWNhcnRJZCkge1xuICAgICAgdGhyb3cgbmV3IEVycm9yKFwiTm8gZXhpc3RpbmcgY2FydCBmb3VuZCB3aGVuIHNldHRpbmcgYWRkcmVzc2VzXCIpXG4gICAgfVxuXG4gICAgY29uc3QgZGF0YTogUmVjb3JkPHN0cmluZywgdW5rbm93bj4gPSB7XG4gICAgICBzaGlwcGluZ19hZGRyZXNzOiB7XG4gICAgICAgIGZpcnN0X25hbWU6IGZvcm1EYXRhLmdldChcInNoaXBwaW5nX2FkZHJlc3MuZmlyc3RfbmFtZVwiKSxcbiAgICAgICAgbGFzdF9uYW1lOiBmb3JtRGF0YS5nZXQoXCJzaGlwcGluZ19hZGRyZXNzLmxhc3RfbmFtZVwiKSxcbiAgICAgICAgYWRkcmVzc18xOiBmb3JtRGF0YS5nZXQoXCJzaGlwcGluZ19hZGRyZXNzLmFkZHJlc3NfMVwiKSxcbiAgICAgICAgYWRkcmVzc18yOiBcIlwiLFxuICAgICAgICBjb21wYW55OiBmb3JtRGF0YS5nZXQoXCJzaGlwcGluZ19hZGRyZXNzLmNvbXBhbnlcIiksXG4gICAgICAgIHBvc3RhbF9jb2RlOiBmb3JtRGF0YS5nZXQoXCJzaGlwcGluZ19hZGRyZXNzLnBvc3RhbF9jb2RlXCIpLFxuICAgICAgICBjaXR5OiBmb3JtRGF0YS5nZXQoXCJzaGlwcGluZ19hZGRyZXNzLmNpdHlcIiksXG4gICAgICAgIGNvdW50cnlfY29kZTogZm9ybURhdGEuZ2V0KFwic2hpcHBpbmdfYWRkcmVzcy5jb3VudHJ5X2NvZGVcIiksXG4gICAgICAgIHByb3ZpbmNlOiBmb3JtRGF0YS5nZXQoXCJzaGlwcGluZ19hZGRyZXNzLnByb3ZpbmNlXCIpLFxuICAgICAgICBwaG9uZTogZm9ybURhdGEuZ2V0KFwic2hpcHBpbmdfYWRkcmVzcy5waG9uZVwiKSxcbiAgICAgIH0sXG4gICAgICBlbWFpbDogZm9ybURhdGEuZ2V0KFwiZW1haWxcIiksXG4gICAgfVxuXG4gICAgY29uc3Qgc2FtZUFzQmlsbGluZyA9IGZvcm1EYXRhLmdldChcInNhbWVfYXNfYmlsbGluZ1wiKVxuICAgIGlmIChzYW1lQXNCaWxsaW5nID09PSBcIm9uXCIpIGRhdGEuYmlsbGluZ19hZGRyZXNzID0gZGF0YS5zaGlwcGluZ19hZGRyZXNzXG5cbiAgICBpZiAoc2FtZUFzQmlsbGluZyAhPT0gXCJvblwiKVxuICAgICAgZGF0YS5iaWxsaW5nX2FkZHJlc3MgPSB7XG4gICAgICAgIGZpcnN0X25hbWU6IGZvcm1EYXRhLmdldChcImJpbGxpbmdfYWRkcmVzcy5maXJzdF9uYW1lXCIpLFxuICAgICAgICBsYXN0X25hbWU6IGZvcm1EYXRhLmdldChcImJpbGxpbmdfYWRkcmVzcy5sYXN0X25hbWVcIiksXG4gICAgICAgIGFkZHJlc3NfMTogZm9ybURhdGEuZ2V0KFwiYmlsbGluZ19hZGRyZXNzLmFkZHJlc3NfMVwiKSxcbiAgICAgICAgYWRkcmVzc18yOiBcIlwiLFxuICAgICAgICBjb21wYW55OiBmb3JtRGF0YS5nZXQoXCJiaWxsaW5nX2FkZHJlc3MuY29tcGFueVwiKSxcbiAgICAgICAgcG9zdGFsX2NvZGU6IGZvcm1EYXRhLmdldChcImJpbGxpbmdfYWRkcmVzcy5wb3N0YWxfY29kZVwiKSxcbiAgICAgICAgY2l0eTogZm9ybURhdGEuZ2V0KFwiYmlsbGluZ19hZGRyZXNzLmNpdHlcIiksXG4gICAgICAgIGNvdW50cnlfY29kZTogZm9ybURhdGEuZ2V0KFwiYmlsbGluZ19hZGRyZXNzLmNvdW50cnlfY29kZVwiKSxcbiAgICAgICAgcHJvdmluY2U6IGZvcm1EYXRhLmdldChcImJpbGxpbmdfYWRkcmVzcy5wcm92aW5jZVwiKSxcbiAgICAgICAgcGhvbmU6IGZvcm1EYXRhLmdldChcImJpbGxpbmdfYWRkcmVzcy5waG9uZVwiKSxcbiAgICAgIH1cbiAgICBhd2FpdCB1cGRhdGVDYXJ0KGRhdGEpXG4gIH0gY2F0Y2ggKGU6IHVua25vd24pIHtcbiAgICByZXR1cm4gZSBpbnN0YW5jZW9mIEVycm9yID8gZS5tZXNzYWdlIDogU3RyaW5nKGUpXG4gIH1cblxuICByZWRpcmVjdChcbiAgICBgLyR7Zm9ybURhdGEuZ2V0KFwic2hpcHBpbmdfYWRkcmVzcy5jb3VudHJ5X2NvZGVcIil9L2NoZWNrb3V0P3N0ZXA9ZGVsaXZlcnlgXG4gIClcbn1cblxuLyoqXG4gKiBQbGFjZXMgYW4gb3JkZXIgZm9yIGEgY2FydC4gSWYgbm8gY2FydCBJRCBpcyBwcm92aWRlZCwgaXQgd2lsbCB1c2UgdGhlIGNhcnQgSUQgZnJvbSB0aGUgY29va2llcy5cbiAqIEBwYXJhbSBjYXJ0SWQgLSBvcHRpb25hbCAtIFRoZSBJRCBvZiB0aGUgY2FydCB0byBwbGFjZSBhbiBvcmRlciBmb3IuXG4gKiBAcmV0dXJucyBUaGUgY2FydCBvYmplY3QgaWYgdGhlIG9yZGVyIHdhcyBzdWNjZXNzZnVsLCBvciBudWxsIGlmIG5vdC5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHBsYWNlT3JkZXIoY2FydElkPzogc3RyaW5nKSB7XG4gIGNvbnN0IGlkID0gY2FydElkIHx8IChhd2FpdCBnZXRDYXJ0SWQoKSlcblxuICBpZiAoIWlkKSB7XG4gICAgdGhyb3cgbmV3IEVycm9yKFwiTm8gZXhpc3RpbmcgY2FydCBmb3VuZCB3aGVuIHBsYWNpbmcgYW4gb3JkZXJcIilcbiAgfVxuXG4gIGNvbnN0IGhlYWRlcnMgPSB7XG4gICAgLi4uKGF3YWl0IGdldEF1dGhIZWFkZXJzKCkpLFxuICB9XG5cbiAgY29uc3QgY2FydFJlcyA9IGF3YWl0IHNkay5zdG9yZS5jYXJ0XG4gICAgLmNvbXBsZXRlKGlkLCB7fSwgaGVhZGVycylcbiAgICAudGhlbihhc3luYyAoY2FydFJlcykgPT4ge1xuICAgICAgY29uc3QgY2FydENhY2hlVGFnID0gYXdhaXQgZ2V0Q2FjaGVUYWcoXCJjYXJ0c1wiKVxuICAgICAgcmV2YWxpZGF0ZVRhZyhjYXJ0Q2FjaGVUYWcpXG4gICAgICByZXR1cm4gY2FydFJlc1xuICAgIH0pXG4gICAgLmNhdGNoKG1lZHVzYUVycm9yKVxuXG4gIGlmIChjYXJ0UmVzPy50eXBlID09PSBcIm9yZGVyXCIpIHtcbiAgICBjb25zdCBjb3VudHJ5Q29kZSA9XG4gICAgICBjYXJ0UmVzLm9yZGVyLnNoaXBwaW5nX2FkZHJlc3M/LmNvdW50cnlfY29kZT8udG9Mb3dlckNhc2UoKVxuXG4gICAgY29uc3Qgb3JkZXJDYWNoZVRhZyA9IGF3YWl0IGdldENhY2hlVGFnKFwib3JkZXJzXCIpXG4gICAgcmV2YWxpZGF0ZVRhZyhvcmRlckNhY2hlVGFnKVxuXG4gICAgY29uc3QgcHJvZHVjdHNDYWNoZVRhZyA9IGF3YWl0IGdldENhY2hlVGFnKFwicHJvZHVjdHNcIilcbiAgICByZXZhbGlkYXRlVGFnKHByb2R1Y3RzQ2FjaGVUYWcpXG5cbiAgICByZW1vdmVDYXJ0SWQoKVxuICAgIHJlZGlyZWN0KGAvJHtjb3VudHJ5Q29kZX0vb3JkZXIvJHtjYXJ0UmVzPy5vcmRlci5pZH0vY29uZmlybWVkYClcbiAgfVxuXG4gIHJldHVybiBjYXJ0UmVzLmNhcnRcbn1cblxuLyoqXG4gKiBVcGRhdGVzIHRoZSBjb3VudHJ5Y29kZSBwYXJhbSBhbmQgcmV2YWxpZGF0ZXMgdGhlIHJlZ2lvbnMgY2FjaGVcbiAqIEBwYXJhbSByZWdpb25JZFxuICogQHBhcmFtIGNvdW50cnlDb2RlXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiB1cGRhdGVSZWdpb24oY291bnRyeUNvZGU6IHN0cmluZywgY3VycmVudFBhdGg6IHN0cmluZykge1xuICBjb25zdCBjYXJ0SWQgPSBhd2FpdCBnZXRDYXJ0SWQoKVxuICBjb25zdCByZWdpb24gPSBhd2FpdCBnZXRSZWdpb24oY291bnRyeUNvZGUpXG5cbiAgaWYgKCFyZWdpb24pIHtcbiAgICB0aHJvdyBuZXcgRXJyb3IoYFJlZ2lvbiBub3QgZm91bmQgZm9yIGNvdW50cnkgY29kZTogJHtjb3VudHJ5Q29kZX1gKVxuICB9XG5cbiAgaWYgKGNhcnRJZCkge1xuICAgIGF3YWl0IHVwZGF0ZUNhcnQoeyByZWdpb25faWQ6IHJlZ2lvbi5pZCB9KVxuICAgIGNvbnN0IGNhcnRDYWNoZVRhZyA9IGF3YWl0IGdldENhY2hlVGFnKFwiY2FydHNcIilcbiAgICByZXZhbGlkYXRlVGFnKGNhcnRDYWNoZVRhZylcbiAgfVxuXG4gIGNvbnN0IHJlZ2lvbkNhY2hlVGFnID0gYXdhaXQgZ2V0Q2FjaGVUYWcoXCJyZWdpb25zXCIpXG4gIHJldmFsaWRhdGVUYWcocmVnaW9uQ2FjaGVUYWcpXG5cbiAgY29uc3QgcHJvZHVjdHNDYWNoZVRhZyA9IGF3YWl0IGdldENhY2hlVGFnKFwicHJvZHVjdHNcIilcbiAgcmV2YWxpZGF0ZVRhZyhwcm9kdWN0c0NhY2hlVGFnKVxuXG4gIHJlZGlyZWN0KGAvJHtjb3VudHJ5Q29kZX0ke2N1cnJlbnRQYXRofWApXG59XG5cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBsaXN0Q2FydE9wdGlvbnMoKSB7XG4gIGNvbnN0IGNhcnRJZCA9IGF3YWl0IGdldENhcnRJZCgpXG4gIGlmICghY2FydElkKSB7XG4gICAgcmV0dXJuIHsgc2hpcHBpbmdfb3B0aW9uczogW10gfVxuICB9XG4gIGNvbnN0IGhlYWRlcnMgPSB7XG4gICAgLi4uKGF3YWl0IGdldEF1dGhIZWFkZXJzKCkpLFxuICB9XG4gIGNvbnN0IG5leHQgPSB7XG4gICAgLi4uKGF3YWl0IGdldENhY2hlT3B0aW9ucyhcInNoaXBwaW5nT3B0aW9uc1wiKSksXG4gIH1cblxuICByZXR1cm4gYXdhaXQgc2RrLmNsaWVudFxuICAgIC5mZXRjaDx7XG4gICAgICBzaGlwcGluZ19vcHRpb25zOiBIdHRwVHlwZXMuU3RvcmVDYXJ0U2hpcHBpbmdPcHRpb25bXVxuICAgIH0+KFwiL3N0b3JlL3NoaXBwaW5nLW9wdGlvbnNcIiwge1xuICAgICAgcXVlcnk6IHsgY2FydF9pZDogY2FydElkIH0sXG4gICAgICBuZXh0LFxuICAgICAgaGVhZGVycyxcbiAgICAgIGNhY2hlOiBcImZvcmNlLWNhY2hlXCIsXG4gICAgfSlcbiAgICAuY2F0Y2goKCkgPT4gKHsgc2hpcHBpbmdfb3B0aW9uczogW10gfSkpXG59XG4iXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6InVTQWlIc0IifQ==
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/apps/storefront/src/lib/hooks/use-in-view.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useIntersection",
    ()=>useIntersection
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
;
const useIntersection = (element, rootMargin)=>{
    _s();
    const [isVisible, setState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useIntersection.useEffect": ()=>{
            if (!element.current) {
                return;
            }
            const el = element.current;
            const observer = new IntersectionObserver({
                "useIntersection.useEffect": (param)=>{
                    let [entry] = param;
                    setState(entry.isIntersecting);
                }
            }["useIntersection.useEffect"], {
                rootMargin
            });
            observer.observe(el);
            return ({
                "useIntersection.useEffect": ()=>observer.unobserve(el)
            })["useIntersection.useEffect"];
        }
    }["useIntersection.useEffect"], [
        element,
        rootMargin
    ]);
    return isVisible;
};
_s(useIntersection, "5R1xbWnHZgN6IJwIT2fnd8u5KWs=");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/apps/storefront/src/lib/util/get-product-price.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getPricesForVariant",
    ()=>getPricesForVariant,
    "getProductPrice",
    ()=>getProductPrice
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$storefront$2f$src$2f$lib$2f$util$2f$get$2d$percentage$2d$diff$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/storefront/src/lib/util/get-percentage-diff.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$storefront$2f$src$2f$lib$2f$util$2f$money$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/storefront/src/lib/util/money.ts [app-client] (ecmascript)");
;
;
const getPricesForVariant = (variant)=>{
    var _variant_calculated_price, _variant_calculated_price_calculated_price, _variant_calculated_price1;
    if (!(variant === null || variant === void 0 ? void 0 : (_variant_calculated_price = variant.calculated_price) === null || _variant_calculated_price === void 0 ? void 0 : _variant_calculated_price.calculated_amount)) {
        return null;
    }
    return {
        calculated_price_number: variant.calculated_price.calculated_amount,
        calculated_price: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$storefront$2f$src$2f$lib$2f$util$2f$money$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["convertToLocale"])({
            amount: variant.calculated_price.calculated_amount,
            currency_code: variant.calculated_price.currency_code
        }),
        original_price_number: variant.calculated_price.original_amount,
        original_price: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$storefront$2f$src$2f$lib$2f$util$2f$money$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["convertToLocale"])({
            amount: variant.calculated_price.original_amount,
            currency_code: variant.calculated_price.currency_code
        }),
        currency_code: variant.calculated_price.currency_code,
        price_type: (_variant_calculated_price1 = variant.calculated_price) === null || _variant_calculated_price1 === void 0 ? void 0 : (_variant_calculated_price_calculated_price = _variant_calculated_price1.calculated_price) === null || _variant_calculated_price_calculated_price === void 0 ? void 0 : _variant_calculated_price_calculated_price.price_list_type,
        percentage_diff: (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$storefront$2f$src$2f$lib$2f$util$2f$get$2d$percentage$2d$diff$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getPercentageDiff"])(variant.calculated_price.original_amount, variant.calculated_price.calculated_amount)
    };
};
function getProductPrice(param) {
    let { product, variantId } = param;
    if (!product || !product.id) {
        throw new Error("No product provided");
    }
    const cheapestPrice = ()=>{
        var _product_variants;
        if (!product || !((_product_variants = product.variants) === null || _product_variants === void 0 ? void 0 : _product_variants.length)) {
            return null;
        }
        const cheapestVariant = product.variants.filter((v)=>!!v.calculated_price).sort((a, b)=>{
            var _a_calculated_price, _b_calculated_price;
            var _a_calculated_price_calculated_amount, _b_calculated_price_calculated_amount;
            return ((_a_calculated_price_calculated_amount = (_a_calculated_price = a.calculated_price) === null || _a_calculated_price === void 0 ? void 0 : _a_calculated_price.calculated_amount) !== null && _a_calculated_price_calculated_amount !== void 0 ? _a_calculated_price_calculated_amount : 0) - ((_b_calculated_price_calculated_amount = (_b_calculated_price = b.calculated_price) === null || _b_calculated_price === void 0 ? void 0 : _b_calculated_price.calculated_amount) !== null && _b_calculated_price_calculated_amount !== void 0 ? _b_calculated_price_calculated_amount : 0);
        })[0];
        return getPricesForVariant(cheapestVariant);
    };
    const variantPrice = ()=>{
        var _product_variants;
        if (!product || !variantId) {
            return null;
        }
        const variant = (_product_variants = product.variants) === null || _product_variants === void 0 ? void 0 : _product_variants.find((v)=>v.id === variantId || v.sku === variantId);
        if (!variant) {
            return null;
        }
        return getPricesForVariant(variant);
    };
    return {
        product,
        cheapestPrice: cheapestPrice(),
        variantPrice: variantPrice()
    };
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/apps/storefront/src/modules/products/components/product-price/index.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ProductPrice
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$storefront$2f$src$2f$modules$2f$common$2f$components$2f$ui$2f$index$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/apps/storefront/src/modules/common/components/ui/index.tsx [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__clx$3e$__ = __turbopack_context__.i("[project]/node_modules/clsx/dist/clsx.mjs [app-client] (ecmascript) <export default as clx>");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$storefront$2f$src$2f$lib$2f$util$2f$get$2d$product$2d$price$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/storefront/src/lib/util/get-product-price.ts [app-client] (ecmascript)");
;
;
;
function ProductPrice(param) {
    let { product, variant } = param;
    const { cheapestPrice, variantPrice } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$storefront$2f$src$2f$lib$2f$util$2f$get$2d$product$2d$price$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getProductPrice"])({
        product,
        variantId: variant === null || variant === void 0 ? void 0 : variant.id
    });
    const selectedPrice = variant ? variantPrice : cheapestPrice;
    if (!selectedPrice) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "block w-32 h-9 bg-gray-100 animate-pulse"
        }, void 0, false, {
            fileName: "[project]/apps/storefront/src/modules/products/components/product-price/index.tsx",
            lineNumber: 21,
            columnNumber: 12
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex flex-col text-black mt-4",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__clx$3e$__["clx"])("text-2xl font-sans font-bold tracking-tight text-black", {
                    "text-ui-fg-interactive": selectedPrice.price_type === "sale"
                }),
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    "data-testid": "product-price",
                    "data-value": selectedPrice.calculated_price_number,
                    children: selectedPrice.calculated_price
                }, void 0, false, {
                    fileName: "[project]/apps/storefront/src/modules/products/components/product-price/index.tsx",
                    lineNumber: 31,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/apps/storefront/src/modules/products/components/product-price/index.tsx",
                lineNumber: 26,
                columnNumber: 7
            }, this),
            selectedPrice.price_type === "sale" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-ui-fg-subtle",
                                children: "Original: "
                            }, void 0, false, {
                                fileName: "[project]/apps/storefront/src/modules/products/components/product-price/index.tsx",
                                lineNumber: 41,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "line-through",
                                "data-testid": "original-product-price",
                                "data-value": selectedPrice.original_price_number,
                                children: selectedPrice.original_price
                            }, void 0, false, {
                                fileName: "[project]/apps/storefront/src/modules/products/components/product-price/index.tsx",
                                lineNumber: 42,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/apps/storefront/src/modules/products/components/product-price/index.tsx",
                        lineNumber: 40,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-ui-fg-interactive",
                        children: [
                            "-",
                            selectedPrice.percentage_diff,
                            "%"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/apps/storefront/src/modules/products/components/product-price/index.tsx",
                        lineNumber: 50,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true)
        ]
    }, void 0, true, {
        fileName: "[project]/apps/storefront/src/modules/products/components/product-price/index.tsx",
        lineNumber: 25,
        columnNumber: 5
    }, this);
}
_c = ProductPrice;
var _c;
__turbopack_context__.k.register(_c, "ProductPrice");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/apps/storefront/src/lib/hooks/use-toggle-state.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
;
/**
 *
 * @param initialState - boolean
 * @returns An array like object with `state`, `open`, `close`, and `toggle` properties
 *  to allow both object and array destructuring
 *
 * ```
 *  const [showModal, openModal, closeModal, toggleModal] = useToggleState()
 *  // or
 *  const { state, open, close, toggle } = useToggleState()
 * ```
 */ const useToggleState = function() {
    let initialState = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : false;
    _s();
    const [state, setState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(initialState);
    const close = ()=>{
        setState(false);
    };
    const open = ()=>{
        setState(true);
    };
    const toggle = ()=>{
        setState((state)=>!state);
    };
    const hookData = [
        state,
        open,
        close,
        toggle
    ];
    hookData.state = state;
    hookData.open = open;
    hookData.close = close;
    hookData.toggle = toggle;
    return hookData;
};
_s(useToggleState, "2/eSVXfk2V5ZKttKXeUPXMa6Sd8=");
const __TURBOPACK__default__export__ = useToggleState;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/apps/storefront/src/modules/common/icons/chevron-down.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
;
const ChevronDown = (param)=>{
    let { size = "16", color = "currentColor", ...attributes } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        width: size,
        height: size,
        viewBox: "0 0 16 16",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        ...attributes,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "M4 6L8 10L12 6",
            stroke: color,
            strokeWidth: "1.5",
            strokeLinecap: "round",
            strokeLinejoin: "round"
        }, void 0, false, {
            fileName: "[project]/apps/storefront/src/modules/common/icons/chevron-down.tsx",
            lineNumber: 19,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/apps/storefront/src/modules/common/icons/chevron-down.tsx",
        lineNumber: 11,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_c = ChevronDown;
const __TURBOPACK__default__export__ = ChevronDown;
var _c;
__turbopack_context__.k.register(_c, "ChevronDown");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/apps/storefront/src/modules/common/icons/x.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
;
const X = (param)=>{
    let { size = "20", color = "currentColor", ...attributes } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        width: size,
        height: size,
        viewBox: "0 0 20 20",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        ...attributes,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M15 5L5 15",
                stroke: color,
                strokeWidth: "1.5",
                strokeLinecap: "round",
                strokeLinejoin: "round"
            }, void 0, false, {
                fileName: "[project]/apps/storefront/src/modules/common/icons/x.tsx",
                lineNumber: 19,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M5 5L15 15",
                stroke: color,
                strokeWidth: "1.5",
                strokeLinecap: "round",
                strokeLinejoin: "round"
            }, void 0, false, {
                fileName: "[project]/apps/storefront/src/modules/common/icons/x.tsx",
                lineNumber: 26,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/apps/storefront/src/modules/common/icons/x.tsx",
        lineNumber: 11,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_c = X;
const __TURBOPACK__default__export__ = X;
var _c;
__turbopack_context__.k.register(_c, "X");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/apps/storefront/src/modules/products/components/product-actions/option-select.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
;
const OptionSelect = (param)=>{
    let { option, current, updateOption, title, "data-testid": dataTestId, disabled } = param;
    if (title === "Default Option" || title === "default-option") {
        return null;
    }
    var _option_values;
    const filteredOptions = ((_option_values = option.values) !== null && _option_values !== void 0 ? _option_values : []).map((v)=>v.value);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex flex-col gap-y-2.5",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "eyebrow text-[10px] text-black font-bold uppercase tracking-wider",
                children: [
                    "Select ",
                    title
                ]
            }, void 0, true, {
                fileName: "[project]/apps/storefront/src/modules/products/components/product-actions/option-select.tsx",
                lineNumber: 29,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-wrap gap-2",
                "data-testid": dataTestId,
                children: filteredOptions.map((v)=>{
                    const isSelected = v === current;
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: ()=>updateOption(option.id, v),
                        className: "flex-1 border px-4 py-2.5 text-xs transition ".concat(isSelected ? "border-ink bg-ink text-background font-medium" : "border-border bg-background text-foreground hover:border-ink"),
                        disabled: disabled,
                        "data-testid": "option-button",
                        children: v
                    }, v, false, {
                        fileName: "[project]/apps/storefront/src/modules/products/components/product-actions/option-select.tsx",
                        lineNumber: 37,
                        columnNumber: 13
                    }, ("TURBOPACK compile-time value", void 0));
                })
            }, void 0, false, {
                fileName: "[project]/apps/storefront/src/modules/products/components/product-actions/option-select.tsx",
                lineNumber: 30,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/apps/storefront/src/modules/products/components/product-actions/option-select.tsx",
        lineNumber: 28,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_c = OptionSelect;
const __TURBOPACK__default__export__ = OptionSelect;
var _c;
__turbopack_context__.k.register(_c, "OptionSelect");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/apps/storefront/src/lib/util/product.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "isSimpleProduct",
    ()=>isSimpleProduct
]);
const isSimpleProduct = (product)=>{
    var _product_options, _product_options__values;
    return ((_product_options = product.options) === null || _product_options === void 0 ? void 0 : _product_options.length) === 1 && ((_product_options__values = product.options[0].values) === null || _product_options__values === void 0 ? void 0 : _product_options__values.length) === 1;
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/apps/storefront/src/modules/products/components/product-actions/mobile-actions.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$headlessui$2f$react$2f$dist$2f$components$2f$dialog$2f$dialog$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@headlessui/react/dist/components/dialog/dialog.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$headlessui$2f$react$2f$dist$2f$components$2f$transition$2f$transition$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@headlessui/react/dist/components/transition/transition.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$storefront$2f$src$2f$modules$2f$common$2f$components$2f$ui$2f$index$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/apps/storefront/src/modules/common/components/ui/index.tsx [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__clx$3e$__ = __turbopack_context__.i("[project]/node_modules/clsx/dist/clsx.mjs [app-client] (ecmascript) <export default as clx>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$storefront$2f$src$2f$lib$2f$hooks$2f$use$2d$toggle$2d$state$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/storefront/src/lib/hooks/use-toggle-state.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$storefront$2f$src$2f$modules$2f$common$2f$icons$2f$chevron$2d$down$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/storefront/src/modules/common/icons/chevron-down.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$storefront$2f$src$2f$modules$2f$common$2f$icons$2f$x$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/storefront/src/modules/common/icons/x.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$storefront$2f$src$2f$lib$2f$util$2f$get$2d$product$2d$price$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/storefront/src/lib/util/get-product-price.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$storefront$2f$src$2f$modules$2f$products$2f$components$2f$product$2d$actions$2f$option$2d$select$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/storefront/src/modules/products/components/product-actions/option-select.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$storefront$2f$src$2f$lib$2f$util$2f$product$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/storefront/src/lib/util/product.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
;
;
;
;
;
;
;
;
;
const MobileActions = (param)=>{
    let { product, variant, options, updateOptions, inStock, handleAddToCart, isAdding, show, optionsDisabled } = param;
    var _product_variants;
    _s();
    const { state, open, close } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$storefront$2f$src$2f$lib$2f$hooks$2f$use$2d$toggle$2d$state$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])();
    const price = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$storefront$2f$src$2f$lib$2f$util$2f$get$2d$product$2d$price$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getProductPrice"])({
        product: product,
        variantId: variant === null || variant === void 0 ? void 0 : variant.id
    });
    const selectedPrice = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "MobileActions.useMemo[selectedPrice]": ()=>{
            if (!price) {
                return null;
            }
            const { variantPrice, cheapestPrice } = price;
            return variantPrice || cheapestPrice || null;
        }
    }["MobileActions.useMemo[selectedPrice]"], [
        price
    ]);
    const isSimple = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$storefront$2f$src$2f$lib$2f$util$2f$product$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isSimpleProduct"])(product);
    var _product_variants_length;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__clx$3e$__["clx"])("lg:hidden inset-x-0 bottom-0 fixed z-50", {
                    "pointer-events-none": !show
                }),
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$headlessui$2f$react$2f$dist$2f$components$2f$transition$2f$transition$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Transition"], {
                    as: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"],
                    show: show,
                    enter: "ease-in-out duration-300",
                    enterFrom: "opacity-0",
                    enterTo: "opacity-100",
                    leave: "ease-in duration-300",
                    leaveFrom: "opacity-100",
                    leaveTo: "opacity-0",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "bg-white flex flex-col gap-y-3 justify-center items-center text-large-regular p-4 h-full w-full border-t border-gray-200",
                        "data-testid": "mobile-actions",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-x-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        "data-testid": "mobile-title",
                                        children: product.title
                                    }, void 0, false, {
                                        fileName: "[project]/apps/storefront/src/modules/products/components/product-actions/mobile-actions.tsx",
                                        lineNumber: 77,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "—"
                                    }, void 0, false, {
                                        fileName: "[project]/apps/storefront/src/modules/products/components/product-actions/mobile-actions.tsx",
                                        lineNumber: 78,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    selectedPrice ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-end gap-x-2 text-ui-fg-base",
                                        children: [
                                            selectedPrice.price_type === "sale" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "line-through text-small-regular",
                                                    children: selectedPrice.original_price
                                                }, void 0, false, {
                                                    fileName: "[project]/apps/storefront/src/modules/products/components/product-actions/mobile-actions.tsx",
                                                    lineNumber: 83,
                                                    columnNumber: 23
                                                }, ("TURBOPACK compile-time value", void 0))
                                            }, void 0, false, {
                                                fileName: "[project]/apps/storefront/src/modules/products/components/product-actions/mobile-actions.tsx",
                                                lineNumber: 82,
                                                columnNumber: 21
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__clx$3e$__["clx"])({
                                                    "text-ui-fg-interactive": selectedPrice.price_type === "sale"
                                                }),
                                                children: selectedPrice.calculated_price
                                            }, void 0, false, {
                                                fileName: "[project]/apps/storefront/src/modules/products/components/product-actions/mobile-actions.tsx",
                                                lineNumber: 88,
                                                columnNumber: 19
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/apps/storefront/src/modules/products/components/product-actions/mobile-actions.tsx",
                                        lineNumber: 80,
                                        columnNumber: 17
                                    }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {}, void 0, false, {
                                        fileName: "[project]/apps/storefront/src/modules/products/components/product-actions/mobile-actions.tsx",
                                        lineNumber: 98,
                                        columnNumber: 17
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/apps/storefront/src/modules/products/components/product-actions/mobile-actions.tsx",
                                lineNumber: 76,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__clx$3e$__["clx"])("grid grid-cols-2 w-full gap-x-4", {
                                    "!grid-cols-1": isSimple
                                }),
                                children: [
                                    !isSimple && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$storefront$2f$src$2f$modules$2f$common$2f$components$2f$ui$2f$index$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Button"], {
                                        onClick: open,
                                        variant: "secondary",
                                        className: "w-full",
                                        "data-testid": "mobile-actions-button",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-center justify-between w-full",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: variant ? Object.values(options).join(" / ") : "Select Options"
                                                }, void 0, false, {
                                                    fileName: "[project]/apps/storefront/src/modules/products/components/product-actions/mobile-actions.tsx",
                                                    lineNumber: 111,
                                                    columnNumber: 19
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$storefront$2f$src$2f$modules$2f$common$2f$icons$2f$chevron$2d$down$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                                                    fileName: "[project]/apps/storefront/src/modules/products/components/product-actions/mobile-actions.tsx",
                                                    lineNumber: 116,
                                                    columnNumber: 19
                                                }, ("TURBOPACK compile-time value", void 0))
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/apps/storefront/src/modules/products/components/product-actions/mobile-actions.tsx",
                                            lineNumber: 110,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0))
                                    }, void 0, false, {
                                        fileName: "[project]/apps/storefront/src/modules/products/components/product-actions/mobile-actions.tsx",
                                        lineNumber: 104,
                                        columnNumber: 29
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    !inStock ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "w-full h-10 bg-neutral-100 border-2 border-black flex items-center justify-center gap-2 select-none shadow-sm",
                                        "data-testid": "mobile-cart-button",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "w-2 h-2 rounded-full bg-red-600 inline-block"
                                            }, void 0, false, {
                                                fileName: "[project]/apps/storefront/src/modules/products/components/product-actions/mobile-actions.tsx",
                                                lineNumber: 124,
                                                columnNumber: 19
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-black font-extrabold uppercase tracking-widest text-xs",
                                                children: "SOLD OUT"
                                            }, void 0, false, {
                                                fileName: "[project]/apps/storefront/src/modules/products/components/product-actions/mobile-actions.tsx",
                                                lineNumber: 125,
                                                columnNumber: 19
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/apps/storefront/src/modules/products/components/product-actions/mobile-actions.tsx",
                                        lineNumber: 120,
                                        columnNumber: 17
                                    }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$storefront$2f$src$2f$modules$2f$common$2f$components$2f$ui$2f$index$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Button"], {
                                        onClick: handleAddToCart,
                                        disabled: !variant,
                                        className: "w-full uppercase tracking-wider text-xs bg-black hover:bg-neutral-800 text-white font-bold cursor-pointer",
                                        isLoading: isAdding,
                                        "data-testid": "mobile-cart-button",
                                        children: !variant ? "Select variant" : "Acquire timepiece"
                                    }, void 0, false, {
                                        fileName: "[project]/apps/storefront/src/modules/products/components/product-actions/mobile-actions.tsx",
                                        lineNumber: 130,
                                        columnNumber: 17
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/apps/storefront/src/modules/products/components/product-actions/mobile-actions.tsx",
                                lineNumber: 101,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/apps/storefront/src/modules/products/components/product-actions/mobile-actions.tsx",
                        lineNumber: 72,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0))
                }, void 0, false, {
                    fileName: "[project]/apps/storefront/src/modules/products/components/product-actions/mobile-actions.tsx",
                    lineNumber: 62,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/apps/storefront/src/modules/products/components/product-actions/mobile-actions.tsx",
                lineNumber: 57,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$headlessui$2f$react$2f$dist$2f$components$2f$transition$2f$transition$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Transition"], {
                appear: true,
                show: state,
                as: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"],
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$headlessui$2f$react$2f$dist$2f$components$2f$dialog$2f$dialog$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Dialog"], {
                    as: "div",
                    className: "relative z-[75]",
                    onClose: close,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$headlessui$2f$react$2f$dist$2f$components$2f$transition$2f$transition$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Transition"].Child, {
                            as: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"],
                            enter: "ease-out duration-300",
                            enterFrom: "opacity-0",
                            enterTo: "opacity-100",
                            leave: "ease-in duration-200",
                            leaveFrom: "opacity-100",
                            leaveTo: "opacity-0",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "fixed inset-0 bg-gray-700 bg-opacity-75 backdrop-blur-sm"
                            }, void 0, false, {
                                fileName: "[project]/apps/storefront/src/modules/products/components/product-actions/mobile-actions.tsx",
                                lineNumber: 155,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0))
                        }, void 0, false, {
                            fileName: "[project]/apps/storefront/src/modules/products/components/product-actions/mobile-actions.tsx",
                            lineNumber: 146,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "fixed bottom-0 inset-x-0",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex min-h-full h-full items-center justify-center text-center",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$headlessui$2f$react$2f$dist$2f$components$2f$transition$2f$transition$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Transition"].Child, {
                                    as: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"],
                                    enter: "ease-out duration-300",
                                    enterFrom: "opacity-0",
                                    enterTo: "opacity-100",
                                    leave: "ease-in duration-200",
                                    leaveFrom: "opacity-100",
                                    leaveTo: "opacity-0",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$headlessui$2f$react$2f$dist$2f$components$2f$dialog$2f$dialog$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Dialog"].Panel, {
                                        className: "w-full h-full transform overflow-hidden text-left flex flex-col gap-y-3",
                                        "data-testid": "mobile-actions-modal",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "w-full flex justify-end pr-6",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    onClick: close,
                                                    className: "bg-white w-12 h-12 rounded-full text-ui-fg-base flex justify-center items-center",
                                                    "data-testid": "close-modal-button",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$storefront$2f$src$2f$modules$2f$common$2f$icons$2f$x$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                                                        fileName: "[project]/apps/storefront/src/modules/products/components/product-actions/mobile-actions.tsx",
                                                        lineNumber: 179,
                                                        columnNumber: 23
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                }, void 0, false, {
                                                    fileName: "[project]/apps/storefront/src/modules/products/components/product-actions/mobile-actions.tsx",
                                                    lineNumber: 174,
                                                    columnNumber: 21
                                                }, ("TURBOPACK compile-time value", void 0))
                                            }, void 0, false, {
                                                fileName: "[project]/apps/storefront/src/modules/products/components/product-actions/mobile-actions.tsx",
                                                lineNumber: 173,
                                                columnNumber: 19
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "bg-white px-6 py-12",
                                                children: ((_product_variants_length = (_product_variants = product.variants) === null || _product_variants === void 0 ? void 0 : _product_variants.length) !== null && _product_variants_length !== void 0 ? _product_variants_length : 0) > 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex flex-col gap-y-6",
                                                    children: (product.options || []).map((option)=>{
                                                        var _option_title;
                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$storefront$2f$src$2f$modules$2f$products$2f$components$2f$product$2d$actions$2f$option$2d$select$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                                option: option,
                                                                current: options[option.id],
                                                                updateOption: updateOptions,
                                                                title: (_option_title = option.title) !== null && _option_title !== void 0 ? _option_title : "",
                                                                disabled: optionsDisabled
                                                            }, void 0, false, {
                                                                fileName: "[project]/apps/storefront/src/modules/products/components/product-actions/mobile-actions.tsx",
                                                                lineNumber: 188,
                                                                columnNumber: 31
                                                            }, ("TURBOPACK compile-time value", void 0))
                                                        }, option.id, false, {
                                                            fileName: "[project]/apps/storefront/src/modules/products/components/product-actions/mobile-actions.tsx",
                                                            lineNumber: 187,
                                                            columnNumber: 29
                                                        }, ("TURBOPACK compile-time value", void 0));
                                                    })
                                                }, void 0, false, {
                                                    fileName: "[project]/apps/storefront/src/modules/products/components/product-actions/mobile-actions.tsx",
                                                    lineNumber: 184,
                                                    columnNumber: 23
                                                }, ("TURBOPACK compile-time value", void 0))
                                            }, void 0, false, {
                                                fileName: "[project]/apps/storefront/src/modules/products/components/product-actions/mobile-actions.tsx",
                                                lineNumber: 182,
                                                columnNumber: 19
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/apps/storefront/src/modules/products/components/product-actions/mobile-actions.tsx",
                                        lineNumber: 169,
                                        columnNumber: 17
                                    }, ("TURBOPACK compile-time value", void 0))
                                }, void 0, false, {
                                    fileName: "[project]/apps/storefront/src/modules/products/components/product-actions/mobile-actions.tsx",
                                    lineNumber: 160,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0))
                            }, void 0, false, {
                                fileName: "[project]/apps/storefront/src/modules/products/components/product-actions/mobile-actions.tsx",
                                lineNumber: 159,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0))
                        }, void 0, false, {
                            fileName: "[project]/apps/storefront/src/modules/products/components/product-actions/mobile-actions.tsx",
                            lineNumber: 158,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/apps/storefront/src/modules/products/components/product-actions/mobile-actions.tsx",
                    lineNumber: 145,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/apps/storefront/src/modules/products/components/product-actions/mobile-actions.tsx",
                lineNumber: 144,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true);
};
_s(MobileActions, "w2Qe94hPUrxz5igYQAps+MfGNaw=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$storefront$2f$src$2f$lib$2f$hooks$2f$use$2d$toggle$2d$state$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
    ];
});
_c = MobileActions;
const __TURBOPACK__default__export__ = MobileActions;
var _c;
__turbopack_context__.k.register(_c, "MobileActions");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/apps/storefront/src/lib/util/watch-adapter.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "adaptMedusaProductsToWatch",
    ()=>adaptMedusaProductsToWatch,
    "adaptMedusaToWatch",
    ()=>adaptMedusaToWatch
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$storefront$2f$src$2f$lib$2f$util$2f$get$2d$product$2d$price$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/storefront/src/lib/util/get-product-price.ts [app-client] (ecmascript)");
;
function safeString(val) {
    if (typeof val === "string" && val.trim().length > 0) {
        return val.trim();
    }
    if (typeof val === "number") {
        return String(val);
    }
    return undefined;
}
function adaptMedusaToWatch(product, variantId) {
    var _product_collection, _priceObj_currency_code, _product_collection1, _product_collection2, _product_categories_, _product_categories;
    const { cheapestPrice, variantPrice } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$storefront$2f$src$2f$lib$2f$util$2f$get$2d$product$2d$price$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getProductPrice"])({
        product,
        variantId
    });
    const priceObj = variantPrice || cheapestPrice;
    const metaRecord = product.metadata || {};
    // 1. Maison / Brand mapping
    const maison = safeString(metaRecord.maison) || safeString(metaRecord.brand) || safeString((_product_collection = product.collection) === null || _product_collection === void 0 ? void 0 : _product_collection.title) || "";
    // 2. Reference Number mapping
    const reference = safeString(metaRecord.reference) || safeString(metaRecord.ref) || safeString(product.subtitle) || "";
    // 3. Watch Metadata - ONLY include properties if real data exists in backend metadata
    const watchMeta = {};
    const condition = safeString(metaRecord.condition);
    if (condition) watchMeta.condition = condition;
    const year = safeString(metaRecord.year);
    if (year) watchMeta.year = year;
    const movement = safeString(metaRecord.movement);
    if (movement) watchMeta.movement = movement;
    const caseSize = safeString(metaRecord.caseSize);
    if (caseSize) watchMeta.caseSize = caseSize;
    const material = safeString(metaRecord.material);
    if (material) watchMeta.material = material;
    const origin = safeString(metaRecord.origin);
    if (origin) watchMeta.origin = origin;
    const boxAndPapers = safeString(metaRecord.boxAndPapers);
    if (boxAndPapers) watchMeta.boxAndPapers = boxAndPapers;
    const imperfections = safeString(metaRecord.imperfections);
    if (imperfections) watchMeta.imperfections = imperfections;
    // 4. Image gallery normalization
    const imageList = [];
    if (product.thumbnail) {
        imageList.push(product.thumbnail);
    }
    if (product.images && Array.isArray(product.images)) {
        product.images.forEach((img)=>{
            if ((img === null || img === void 0 ? void 0 : img.url) && !imageList.includes(img.url)) {
                imageList.push(img.url);
            }
        });
    }
    const primaryImage = imageList[0] || "/assets/product-1.jpg";
    // 5. Tag / Badge mapping
    const tag = safeString(metaRecord.tag) || watchMeta.condition;
    // 6. Inventory calculation across variants (1 stock per unique luxury timepiece)
    let inventoryQuantity = 0;
    let isManaged = false;
    let allowBackorder = false;
    if (product.variants && Array.isArray(product.variants)) {
        product.variants.forEach((v)=>{
            if (typeof v.inventory_quantity === "number") {
                inventoryQuantity += v.inventory_quantity;
            } else if (!v.manage_inventory) {
                inventoryQuantity += 1; // unmanaged fallback
            }
            if (v.manage_inventory) isManaged = true;
            if (v.allow_backorder) allowBackorder = true;
        });
    }
    // A watch is in stock only if it has positive inventory or allows backorders
    const inStock = allowBackorder || (!isManaged ? inventoryQuantity > 0 : inventoryQuantity > 0);
    const isSold = !inStock;
    // 7. Tags mapping
    const tags = [];
    if (product.tags && Array.isArray(product.tags)) {
        product.tags.forEach((t)=>{
            if (t.value) tags.push(t.value);
        });
    }
    return {
        id: product.id,
        slug: product.handle || product.id,
        maison,
        name: product.title || "",
        reference,
        amount: (priceObj === null || priceObj === void 0 ? void 0 : priceObj.calculated_price_number) || 0,
        currency: (priceObj === null || priceObj === void 0 ? void 0 : (_priceObj_currency_code = priceObj.currency_code) === null || _priceObj_currency_code === void 0 ? void 0 : _priceObj_currency_code.toUpperCase()) || "EUR",
        price: (priceObj === null || priceObj === void 0 ? void 0 : priceObj.calculated_price) || "",
        image: primaryImage,
        images: imageList.length ? imageList : [
            primaryImage
        ],
        tag,
        collection: ((_product_collection1 = product.collection) === null || _product_collection1 === void 0 ? void 0 : _product_collection1.handle) || product.collection_id || "",
        collectionTitle: ((_product_collection2 = product.collection) === null || _product_collection2 === void 0 ? void 0 : _product_collection2.title) || "",
        category: ((_product_categories = product.categories) === null || _product_categories === void 0 ? void 0 : (_product_categories_ = _product_categories[0]) === null || _product_categories_ === void 0 ? void 0 : _product_categories_.handle) || "",
        tags,
        description: product.description || "",
        metadata: watchMeta,
        addedAt: typeof product.created_at === "string" ? product.created_at : new Date().toISOString(),
        inventoryQuantity,
        inStock,
        isSold,
        rawProduct: product
    };
}
function adaptMedusaProductsToWatch(products) {
    if (!products || !Array.isArray(products)) return [];
    return products.map((p)=>adaptMedusaToWatch(p));
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/apps/storefront/src/lib/data/data:f21802 [app-client] (ecmascript) <text/javascript>", ((__turbopack_context__) => {
"use strict";

/* __next_internal_action_entry_do_not_use__ [{"602499c03e57981cb622a8b6dce466f15571dce490":"login"},"apps/storefront/src/lib/data/customer.ts",""] */ __turbopack_context__.s([
    "login",
    ()=>login
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-client-wrapper.js [app-client] (ecmascript)");
"use turbopack no side effects";
;
var login = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createServerReference"])("602499c03e57981cb622a8b6dce466f15571dce490", __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["callServer"], void 0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["findSourceMapURL"], "login"); //# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi4vY3VzdG9tZXIudHMiXSwic291cmNlc0NvbnRlbnQiOlsiXCJ1c2Ugc2VydmVyXCJcblxuaW1wb3J0IHsgY2FjaGUgfSBmcm9tIFwicmVhY3RcIlxuaW1wb3J0IHsgc2RrIH0gZnJvbSBcIkBsaWIvY29uZmlnXCJcbmltcG9ydCBtZWR1c2FFcnJvciBmcm9tIFwiQGxpYi91dGlsL21lZHVzYS1lcnJvclwiXG5pbXBvcnQgeyBIdHRwVHlwZXMgfSBmcm9tIFwiQG1lZHVzYWpzL3R5cGVzXCJcbmltcG9ydCB7IHJldmFsaWRhdGVUYWcgfSBmcm9tIFwibmV4dC9jYWNoZVwiXG5pbXBvcnQgeyByZWRpcmVjdCB9IGZyb20gXCJuZXh0L25hdmlnYXRpb25cIlxuaW1wb3J0IHtcbiAgZ2V0QXV0aEhlYWRlcnMsXG4gIGdldENhY2hlT3B0aW9ucyxcbiAgZ2V0Q2FjaGVUYWcsXG4gIGdldENhcnRJZCxcbiAgZ2V0UGVuZGluZ0N1c3RvbWVyLFxuICBpc0VtYWlsVmVyaWZpZWQsXG4gIHJlbW92ZUF1dGhUb2tlbixcbiAgcmVtb3ZlQ2FydElkLFxuICByZW1vdmVQZW5kaW5nQ3VzdG9tZXIsXG4gIHNldEF1dGhUb2tlbixcbiAgc2V0RW1haWxWZXJpZmllZCxcbiAgc2V0UGVuZGluZ0N1c3RvbWVyLFxufSBmcm9tIFwiLi9jb29raWVzXCJcbmltcG9ydCB7XG4gIGdldEF1dGhDbGllbnRJcCxcbiAgY2hlY2tMb2dpbkxvY2tvdXQsXG4gIHJlY29yZEZhaWxlZExvZ2luLFxuICByZWNvcmRTdWNjZXNzZnVsTG9naW4sXG4gIGNoZWNrUGFzc3dvcmRSZXNldFJhdGUsXG59IGZyb20gXCJAbGliL3V0aWwvYXV0aC1yYXRlLWxpbWl0XCJcbmltcG9ydCB7IHNlbmRTdXNwaWNpb3VzTG9naW5BbGVydEVtYWlsIH0gZnJvbSBcIi4vZW1haWxcIlxuXG5leHBvcnQgdHlwZSBDdXN0b21lckF1dGhTdGF0ZSA9XG4gIHwgeyBzdGF0ZTogXCJlcnJvclwiOyBlcnJvcjogc3RyaW5nIH1cbiAgfCB7IHN0YXRlOiBcInZlcmlmaWNhdGlvbl9yZXF1aXJlZFwiOyBlbWFpbDogc3RyaW5nIH1cbiAgfCB7IHN0YXRlOiBcInN1Y2Nlc3NcIiB9XG4gIHwgbnVsbFxuXG4vLyBSZXF1ZXN0cyBhIHZlcmlmaWNhdGlvbiBlbWFpbCBmb3IgdGhlIGdpdmVuIGN1c3RvbWVyLiBUaGUgcmVxdWVzdCBtdXN0IGJlXG4vLyBhdXRoZW50aWNhdGVkIHdpdGggYSB0b2tlbiB0aWVkIHRvIHRoZSBhdXRoIGlkZW50aXR5ICh0aGUgdG9rZW4gcmV0dXJuZWQgYnlcbi8vIHJlZ2lzdGVyIG9yIGJ5IGEgbG9naW4gdGhhdCByZXF1aXJlcyB2ZXJpZmljYXRpb24pLlxuYXN5bmMgZnVuY3Rpb24gcmVxdWVzdFZlcmlmaWNhdGlvbkVtYWlsKGVtYWlsOiBzdHJpbmcsIHRva2VuOiBzdHJpbmcpIHtcbiAgYXdhaXQgc2RrLmF1dGgudmVyaWZpY2F0aW9uLnJlcXVlc3QoXG4gICAge1xuICAgICAgZW50aXR5X2lkOiBlbWFpbCxcbiAgICAgIGVudGl0eV90eXBlOiBcImVtYWlsXCIsXG4gICAgfSxcbiAgICB7XG4gICAgICBhdXRob3JpemF0aW9uOiBgQmVhcmVyICR7dG9rZW59YCxcbiAgICB9XG4gIClcbn1cblxuZXhwb3J0IGNvbnN0IHJldHJpZXZlQ3VzdG9tZXIgPSBjYWNoZShcbiAgYXN5bmMgKCk6IFByb21pc2U8SHR0cFR5cGVzLlN0b3JlQ3VzdG9tZXIgfCBudWxsPiA9PiB7XG4gICAgY29uc3QgYXV0aEhlYWRlcnMgPSBhd2FpdCBnZXRBdXRoSGVhZGVycygpXG5cbiAgICBpZiAoIWF1dGhIZWFkZXJzIHx8ICEoXCJhdXRob3JpemF0aW9uXCIgaW4gYXV0aEhlYWRlcnMpKSByZXR1cm4gbnVsbFxuXG4gICAgY29uc3QgaGVhZGVycyA9IHtcbiAgICAgIC4uLmF1dGhIZWFkZXJzLFxuICAgIH1cblxuICAgIGNvbnN0IG5leHQgPSB7XG4gICAgICAuLi4oYXdhaXQgZ2V0Q2FjaGVPcHRpb25zKFwiY3VzdG9tZXJzXCIpKSxcbiAgICB9XG5cbiAgICByZXR1cm4gYXdhaXQgc2RrLmNsaWVudFxuICAgICAgLmZldGNoPHsgY3VzdG9tZXI6IEh0dHBUeXBlcy5TdG9yZUN1c3RvbWVyIH0+KGAvc3RvcmUvY3VzdG9tZXJzL21lYCwge1xuICAgICAgICBtZXRob2Q6IFwiR0VUXCIsXG4gICAgICAgIHF1ZXJ5OiB7XG4gICAgICAgICAgZmllbGRzOiBcIipvcmRlcnNcIixcbiAgICAgICAgfSxcbiAgICAgICAgaGVhZGVycyxcbiAgICAgICAgbmV4dCxcbiAgICAgICAgY2FjaGU6IFwibm8tc3RvcmVcIixcbiAgICAgIH0pXG4gICAgICAudGhlbigoeyBjdXN0b21lciB9KSA9PiBjdXN0b21lcilcbiAgICAgIC5jYXRjaChhc3luYyAoKSA9PiB7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgYXdhaXQgcmVtb3ZlQXV0aFRva2VuKClcbiAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgLy8gSWdub3JlIGlmIGNhbGxlZCBpbiBub24tYWN0aW9uIGNvbnRleHRcbiAgICAgICAgfVxuICAgICAgICByZXR1cm4gbnVsbFxuICAgICAgfSlcbiAgfVxuKVxuXG5leHBvcnQgY29uc3QgdXBkYXRlQ3VzdG9tZXIgPSBhc3luYyAoYm9keTogSHR0cFR5cGVzLlN0b3JlVXBkYXRlQ3VzdG9tZXIpID0+IHtcbiAgY29uc3QgaGVhZGVycyA9IHtcbiAgICAuLi4oYXdhaXQgZ2V0QXV0aEhlYWRlcnMoKSksXG4gIH1cblxuICBjb25zdCB1cGRhdGVSZXMgPSBhd2FpdCBzZGsuc3RvcmUuY3VzdG9tZXJcbiAgICAudXBkYXRlKGJvZHksIHt9LCBoZWFkZXJzKVxuICAgIC50aGVuKCh7IGN1c3RvbWVyIH0pID0+IGN1c3RvbWVyKVxuICAgIC5jYXRjaChtZWR1c2FFcnJvcilcblxuICBjb25zdCBjYWNoZVRhZyA9IGF3YWl0IGdldENhY2hlVGFnKFwiY3VzdG9tZXJzXCIpXG4gIHJldmFsaWRhdGVUYWcoY2FjaGVUYWcpXG5cbiAgcmV0dXJuIHVwZGF0ZVJlc1xufVxuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gcGFyc2VTaWdudXBFcnJvcihlcnJvcjogdW5rbm93bik6IFByb21pc2U8c3RyaW5nPiB7XG4gIGlmICghZXJyb3IpIHJldHVybiBcIkZhaWxlZCB0byBjcmVhdGUgYWNjb3VudC4gUGxlYXNlIHRyeSBhZ2Fpbi5cIlxuXG4gIGNvbnN0IGVyciA9IGVycm9yIGFzIHtcbiAgICBtZXNzYWdlPzogc3RyaW5nXG4gICAgc3RhdHVzVGV4dD86IHN0cmluZ1xuICAgIHN0YXR1cz86IG51bWJlclxuICAgIGRhdGE/OiB7IG1lc3NhZ2U/OiBzdHJpbmcgfVxuICAgIHJlc3BvbnNlPzogeyBkYXRhPzogeyBtZXNzYWdlPzogc3RyaW5nIH0gfCBzdHJpbmc7IHN0YXR1cz86IG51bWJlciB9XG4gIH1cblxuICBjb25zdCByYXdNZXNzYWdlID1cbiAgICBlcnIuZGF0YT8ubWVzc2FnZSB8fFxuICAgICh0eXBlb2YgZXJyLnJlc3BvbnNlPy5kYXRhID09PSBcIm9iamVjdFwiID8gZXJyLnJlc3BvbnNlPy5kYXRhPy5tZXNzYWdlIDogZXJyLnJlc3BvbnNlPy5kYXRhKSB8fFxuICAgIGVyci5tZXNzYWdlIHx8XG4gICAgZXJyLnN0YXR1c1RleHQgfHxcbiAgICBTdHJpbmcoZXJyb3IpXG5cbiAgY29uc3QgbG93ZXIgPSBTdHJpbmcocmF3TWVzc2FnZSkudG9Mb3dlckNhc2UoKVxuXG4gIGlmIChcbiAgICBsb3dlci5pbmNsdWRlcyhcImFscmVhZHkgZXhpc3RzXCIpIHx8XG4gICAgbG93ZXIuaW5jbHVkZXMoXCJpZGVudGl0eSB3aXRoIGVtYWlsXCIpIHx8XG4gICAgbG93ZXIuaW5jbHVkZXMoXCJjdXN0b21lcl9pZCBhbHJlYWR5IGV4aXN0c1wiKVxuICApIHtcbiAgICByZXR1cm4gXCJBbiBhY2NvdW50IHdpdGggdGhpcyBlbWFpbCBhZGRyZXNzIGFscmVhZHkgZXhpc3RzLiBQbGVhc2Ugc2lnbiBpbiBpbnN0ZWFkLlwiXG4gIH1cblxuICBpZiAobG93ZXIuaW5jbHVkZXMoXCJwYXNzd29yZFwiKSkge1xuICAgIHJldHVybiBcIlBhc3N3b3JkIG11c3QgYmUgYXQgbGVhc3QgNiBjaGFyYWN0ZXJzIGxvbmcuXCJcbiAgfVxuXG4gIHJldHVybiBcIkZhaWxlZCB0byBjcmVhdGUgYWNjb3VudC4gUGxlYXNlIGNoZWNrIHlvdXIgaW5mb3JtYXRpb24gYW5kIHRyeSBhZ2Fpbi5cIlxufVxuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gcGFyc2VMb2dpbkVycm9yKGVycm9yOiB1bmtub3duKTogUHJvbWlzZTxzdHJpbmc+IHtcbiAgaWYgKCFlcnJvcikgcmV0dXJuIFwiQW4gdW5leHBlY3RlZCBlcnJvciBvY2N1cnJlZC4gUGxlYXNlIHRyeSBhZ2Fpbi5cIlxuXG4gIHJldHVybiBcIkludmFsaWQgZW1haWwgb3IgcGFzc3dvcmQuIFBsZWFzZSBjaGVjayB5b3VyIGNyZWRlbnRpYWxzIGFuZCB0cnkgYWdhaW4uXCJcbn1cblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHNpZ251cChcbiAgX2N1cnJlbnRTdGF0ZTogdW5rbm93bixcbiAgZm9ybURhdGE6IEZvcm1EYXRhXG4pOiBQcm9taXNlPEN1c3RvbWVyQXV0aFN0YXRlPiB7XG4gIGNvbnN0IHBhc3N3b3JkID0gZm9ybURhdGEuZ2V0KFwicGFzc3dvcmRcIikgYXMgc3RyaW5nXG4gIGNvbnN0IGN1c3RvbWVyRm9ybSA9IHtcbiAgICBlbWFpbDogZm9ybURhdGEuZ2V0KFwiZW1haWxcIikgYXMgc3RyaW5nLFxuICAgIHBhc3N3b3JkLFxuICAgIGZpcnN0X25hbWU6IGZvcm1EYXRhLmdldChcImZpcnN0X25hbWVcIikgYXMgc3RyaW5nLFxuICAgIGxhc3RfbmFtZTogZm9ybURhdGEuZ2V0KFwibGFzdF9uYW1lXCIpIGFzIHN0cmluZyxcbiAgICBwaG9uZTogZm9ybURhdGEuZ2V0KFwicGhvbmVcIikgYXMgc3RyaW5nLFxuICB9XG5cbiAgaWYgKCFwYXNzd29yZCB8fCBwYXNzd29yZC5sZW5ndGggPCA2KSB7XG4gICAgcmV0dXJuIHsgc3RhdGU6IFwiZXJyb3JcIiwgZXJyb3I6IFwiUGFzc3dvcmQgbXVzdCBiZSBhdCBsZWFzdCA2IGNoYXJhY3RlcnMgbG9uZy5cIiB9XG4gIH1cblxuICBsZXQgcmVnUmVzdWx0OiB1bmtub3duXG4gIHRyeSB7XG4gICAgcmVnUmVzdWx0ID0gYXdhaXQgc2RrLmF1dGgucmVnaXN0ZXIoXCJjdXN0b21lclwiLCBcImVtYWlscGFzc1wiLCB7XG4gICAgICBlbWFpbDogY3VzdG9tZXJGb3JtLmVtYWlsLFxuICAgICAgcGFzc3dvcmQsXG4gICAgfSlcbiAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICByZXR1cm4geyBzdGF0ZTogXCJlcnJvclwiLCBlcnJvcjogYXdhaXQgcGFyc2VTaWdudXBFcnJvcihlcnJvcikgfVxuICB9XG5cbiAgbGV0IHRva2VuID0gdHlwZW9mIHJlZ1Jlc3VsdCA9PT0gXCJzdHJpbmdcIiA/IHJlZ1Jlc3VsdCA6IChyZWdSZXN1bHQgYXMgeyB0b2tlbj86IHN0cmluZyB9KT8udG9rZW5cbiAgaWYgKCF0b2tlbikge1xuICAgIHRva2VuID0gKGF3YWl0IHNkay5hdXRoXG4gICAgICAubG9naW4oXCJjdXN0b21lclwiLCBcImVtYWlscGFzc1wiLCB7XG4gICAgICAgIGVtYWlsOiBjdXN0b21lckZvcm0uZW1haWwsXG4gICAgICAgIHBhc3N3b3JkLFxuICAgICAgfSlcbiAgICAgIC5jYXRjaCgoKSA9PiBudWxsKSkgYXMgc3RyaW5nXG4gIH1cblxuICBpZiAodG9rZW4gJiYgdHlwZW9mIHRva2VuID09PSBcInN0cmluZ1wiKSB7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IHJlcXVlc3RWZXJpZmljYXRpb25FbWFpbChjdXN0b21lckZvcm0uZW1haWwsIHRva2VuKVxuICAgIH0gY2F0Y2ggKGVycikge1xuICAgICAgY29uc29sZS5lcnJvcihcIltzaWdudXBdIEZhaWxlZCB0byByZXF1ZXN0IHZlcmlmaWNhdGlvbiBlbWFpbDpcIiwgZXJyKVxuICAgIH1cbiAgfVxuXG4gIGF3YWl0IHNldFBlbmRpbmdDdXN0b21lcihjdXN0b21lckZvcm0pXG5cbiAgLy8gUmVkaXJlY3QgdG8gdmVyaWZ5LWFjY291bnQgcGFnZSBzbyB0aGUgY3VzdG9tZXIgY2FuIGNvbmZpcm0gdGhlaXIgZW1haWxcbiAgcmVkaXJlY3QoYC92ZXJpZnktYWNjb3VudD9lbWFpbD0ke2VuY29kZVVSSUNvbXBvbmVudChjdXN0b21lckZvcm0uZW1haWwpfWApXG59XG5cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBsb2dpbihcbiAgX2N1cnJlbnRTdGF0ZTogdW5rbm93bixcbiAgZm9ybURhdGE6IEZvcm1EYXRhXG4pOiBQcm9taXNlPEN1c3RvbWVyQXV0aFN0YXRlPiB7XG4gIGNvbnN0IGVtYWlsID0gZm9ybURhdGEuZ2V0KFwiZW1haWxcIikgYXMgc3RyaW5nXG4gIGNvbnN0IHBhc3N3b3JkID0gZm9ybURhdGEuZ2V0KFwicGFzc3dvcmRcIikgYXMgc3RyaW5nXG5cbiAgcmV0dXJuIGNvbXBsZXRlTG9naW4oZW1haWwsIHBhc3N3b3JkKVxufVxuXG4vLyBMb2dzIHRoZSBjdXN0b21lciBpbiBhbmQgcmVjb25jaWxlcyB0aGUgY3VzdG9tZXIgcmVjb3JkLiBUaGUgYmVoYXZpb3IgaXNcbi8vIGRyaXZlbiBlbnRpcmVseSBieSB0aGUgYmFja2VuZCdzIGxvZ2luIHJlc3BvbnNlLCBzbyBpdCB3b3JrcyB3aGV0aGVyIG9yIG5vdFxuLy8gZW1haWwgdmVyaWZpY2F0aW9uIGlzIGVuYWJsZWQuXG5hc3luYyBmdW5jdGlvbiBjb21wbGV0ZUxvZ2luKFxuICBlbWFpbDogc3RyaW5nLFxuICBwYXNzd29yZDogc3RyaW5nXG4pOiBQcm9taXNlPEN1c3RvbWVyQXV0aFN0YXRlPiB7XG4gIGNvbnN0IGNsaWVudElwID0gYXdhaXQgZ2V0QXV0aENsaWVudElwKClcbiAgY29uc3QgbG9ja291dCA9IGNoZWNrTG9naW5Mb2Nrb3V0KGNsaWVudElwLCBlbWFpbClcbiAgaWYgKGxvY2tvdXQuaXNMb2NrZWQpIHtcbiAgICByZXR1cm4geyBzdGF0ZTogXCJlcnJvclwiLCBlcnJvcjogbG9ja291dC5tZXNzYWdlISB9XG4gIH1cblxuICBsZXQgcmVzdWx0OiBBd2FpdGVkPFJldHVyblR5cGU8dHlwZW9mIHNkay5hdXRoLmxvZ2luPj5cblxuICB0cnkge1xuICAgIHJlc3VsdCA9IGF3YWl0IHNkay5hdXRoLmxvZ2luKFwiY3VzdG9tZXJcIiwgXCJlbWFpbHBhc3NcIiwgeyBlbWFpbCwgcGFzc3dvcmQgfSlcbiAgfSBjYXRjaCAoX2Vycm9yKSB7XG4gICAgY29uc3QgZmFpbHVyZSA9IHJlY29yZEZhaWxlZExvZ2luKGNsaWVudElwLCBlbWFpbClcbiAgICByZXR1cm4geyBzdGF0ZTogXCJlcnJvclwiLCBlcnJvcjogZmFpbHVyZS5tZXNzYWdlIH1cbiAgfVxuXG4gIC8vIEEgYGxvY2F0aW9uYCBpcyByZXR1cm5lZCBieSB0aGlyZC1wYXJ0eSBhdXRoIHByb3ZpZGVycywgd2hpY2ggdGhpcyBmbG93XG4gIC8vIGRvZXNuJ3Qgc3VwcG9ydC5cbiAgaWYgKHR5cGVvZiByZXN1bHQgPT09IFwib2JqZWN0XCIgJiYgXCJsb2NhdGlvblwiIGluIHJlc3VsdCkge1xuICAgIHJldHVybiB7XG4gICAgICBzdGF0ZTogXCJlcnJvclwiLFxuICAgICAgZXJyb3I6IFwiVGhpcyBsb2dpbiBtZXRob2QgaXNuJ3Qgc3VwcG9ydGVkIGJ5IHRoZSBzdG9yZWZyb250LlwiLFxuICAgIH1cbiAgfVxuXG4gIC8vIFRoZSBiYWNrZW5kIHJlcXVpcmVzIGVtYWlsIHZlcmlmaWNhdGlvbiBhbmQgdGhlIGN1c3RvbWVyIGhhc24ndCB2ZXJpZmllZFxuICAvLyB5ZXQuIFNlbmQgdGhlIHZlcmlmaWNhdGlvbiBlbWFpbCBhbmQgYXNrIHRoZW0gdG8gY2hlY2sgdGhlaXIgaW5ib3guXG4gIGlmIChcbiAgICB0eXBlb2YgcmVzdWx0ID09PSBcIm9iamVjdFwiICYmXG4gICAgXCJ2ZXJpZmljYXRpb25fcmVxdWlyZWRcIiBpbiByZXN1bHQgJiZcbiAgICByZXN1bHQudmVyaWZpY2F0aW9uX3JlcXVpcmVkXG4gICkge1xuICAgIGNvbnN0IGxvZ2luQXVkaXQgPSByZWNvcmRTdWNjZXNzZnVsTG9naW4oY2xpZW50SXAsIGVtYWlsKVxuICAgIGlmIChsb2dpbkF1ZGl0Lm5vdGlmeVN1c3BpY2lvdXNMb2dpbikge1xuICAgICAgc2VuZFN1c3BpY2lvdXNMb2dpbkFsZXJ0RW1haWwoe1xuICAgICAgICB0bzogZW1haWwsXG4gICAgICAgIGNsaWVudElwLFxuICAgICAgICBmYWlsZWRBdHRlbXB0czogbG9naW5BdWRpdC5wcmV2aW91c0ZhaWx1cmVzLFxuICAgICAgfSkuY2F0Y2goKCkgPT4ge30pXG4gICAgfVxuICAgIHRyeSB7XG4gICAgICBhd2FpdCByZXF1ZXN0VmVyaWZpY2F0aW9uRW1haWwoZW1haWwsIHJlc3VsdC50b2tlbilcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIElnbm9yZTogdGhlIGN1c3RvbWVyIGNhbiByZXNlbmQgZnJvbSB0aGUgdmVyaWZpY2F0aW9uIHBhZ2UuXG4gICAgfVxuICAgIHJldHVybiB7IHN0YXRlOiBcInZlcmlmaWNhdGlvbl9yZXF1aXJlZFwiLCBlbWFpbCB9XG4gIH1cblxuICBpZiAodHlwZW9mIHJlc3VsdCAhPT0gXCJzdHJpbmdcIikge1xuICAgIHJldHVybiB7XG4gICAgICBzdGF0ZTogXCJlcnJvclwiLFxuICAgICAgZXJyb3I6IFwiQXV0aGVudGljYXRpb24gcmVxdWlyZXMgYWRkaXRpb25hbCBzdGVwcyB0aGF0IGFyZW4ndCBzdXBwb3J0ZWQuXCIsXG4gICAgfVxuICB9XG5cbiAgbGV0IHRva2VuID0gcmVzdWx0XG5cbiAgLy8gVGhlIHRva2VuIG1heSBub3QgYmUgdGllZCB0byBhIGN1c3RvbWVyIHJlY29yZCB5ZXQg4oCUIHJpZ2h0IGFmdGVyXG4gIC8vIHJlZ2lzdHJhdGlvbiwgb3IgYWZ0ZXIgdmVyaWZ5aW5nIGEgYnJhbmQtbmV3IGFjY291bnQuIEFzayB0aGUgYmFja2VuZDpcbiAgLy8gYC9zdG9yZS9jdXN0b21lcnMvbWVgIHJlamVjdHMgdG9rZW5zIHdpdGhvdXQgYSByZWdpc3RlcmVkIGFjdG9yLCBzbyBhXG4gIC8vIGZhaWxlZCByZXRyaWV2ZSBtZWFucyB3ZSBzdGlsbCBuZWVkIHRvIGNyZWF0ZSB0aGUgY3VzdG9tZXIsIHRoZW4gbG9nIGluXG4gIC8vIGFnYWluIHRvIG9idGFpbiBhIGN1c3RvbWVyLWJvdW5kIHRva2VuLlxuICBjb25zdCBjdXN0b21lckV4aXN0cyA9IGF3YWl0IHNkay5zdG9yZS5jdXN0b21lclxuICAgIC5yZXRyaWV2ZSh7fSwgeyBhdXRob3JpemF0aW9uOiBgQmVhcmVyICR7dG9rZW59YCB9KVxuICAgIC50aGVuKCgpID0+IHRydWUpXG4gICAgLmNhdGNoKCgpID0+IGZhbHNlKVxuXG4gIGlmICghY3VzdG9tZXJFeGlzdHMpIHtcbiAgICBjb25zdCBwZW5kaW5nID0gYXdhaXQgZ2V0UGVuZGluZ0N1c3RvbWVyKClcblxuICAgIGlmICghcGVuZGluZykge1xuICAgICAgcmV0dXJuIHtcbiAgICAgICAgc3RhdGU6IFwiZXJyb3JcIixcbiAgICAgICAgZXJyb3I6IFwiQWNjb3VudCBub3QgZm91bmQuIFBsZWFzZSBjcmVhdGUgYW4gYWNjb3VudCB0byBnZXQgc3RhcnRlZC5cIixcbiAgICAgIH1cbiAgICB9XG5cbiAgICBjb25zdCB2ZXJpZmllZCA9IGF3YWl0IGlzRW1haWxWZXJpZmllZChlbWFpbClcbiAgICBpZiAoIXZlcmlmaWVkKSB7XG4gICAgICB0cnkge1xuICAgICAgICBhd2FpdCByZXF1ZXN0VmVyaWZpY2F0aW9uRW1haWwoZW1haWwsIHRva2VuKVxuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIElnbm9yZTogY3VzdG9tZXIgY2FuIHJlc2VuZCBmcm9tIHZlcmlmaWNhdGlvbiBwYWdlXG4gICAgICB9XG4gICAgICByZXR1cm4geyBzdGF0ZTogXCJ2ZXJpZmljYXRpb25fcmVxdWlyZWRcIiwgZW1haWwgfVxuICAgIH1cblxuICAgIHRyeSB7XG4gICAgICBhd2FpdCBzZGsuc3RvcmUuY3VzdG9tZXIuY3JlYXRlKFxuICAgICAgICB7XG4gICAgICAgICAgZW1haWwsXG4gICAgICAgICAgZmlyc3RfbmFtZTogcGVuZGluZz8uZmlyc3RfbmFtZSxcbiAgICAgICAgICBsYXN0X25hbWU6IHBlbmRpbmc/Lmxhc3RfbmFtZSxcbiAgICAgICAgICBwaG9uZTogcGVuZGluZz8ucGhvbmUsXG4gICAgICAgIH0sXG4gICAgICAgIHt9LFxuICAgICAgICB7IGF1dGhvcml6YXRpb246IGBCZWFyZXIgJHt0b2tlbn1gIH1cbiAgICAgIClcblxuICAgICAgdG9rZW4gPSAoYXdhaXQgc2RrLmF1dGgubG9naW4oXCJjdXN0b21lclwiLCBcImVtYWlscGFzc1wiLCB7XG4gICAgICAgIGVtYWlsLFxuICAgICAgICBwYXNzd29yZCxcbiAgICAgIH0pKSBhcyBzdHJpbmdcbiAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgcmV0dXJuIHsgc3RhdGU6IFwiZXJyb3JcIiwgZXJyb3I6IGF3YWl0IHBhcnNlU2lnbnVwRXJyb3IoZXJyb3IpIH1cbiAgICB9XG5cbiAgICBhd2FpdCByZW1vdmVQZW5kaW5nQ3VzdG9tZXIoKVxuICB9XG5cbiAgYXdhaXQgc2V0QXV0aFRva2VuKHRva2VuKVxuXG4gIGNvbnN0IGN1c3RvbWVyQ2FjaGVUYWcgPSBhd2FpdCBnZXRDYWNoZVRhZyhcImN1c3RvbWVyc1wiKVxuICByZXZhbGlkYXRlVGFnKGN1c3RvbWVyQ2FjaGVUYWcpXG5cbiAgdHJ5IHtcbiAgICBhd2FpdCB0cmFuc2ZlckNhcnQoKVxuICB9IGNhdGNoIChlcnJvcikge1xuICAgIHJldHVybiB7IHN0YXRlOiBcImVycm9yXCIsIGVycm9yOiBTdHJpbmcoZXJyb3IpIH1cbiAgfVxuXG4gIGNvbnN0IGxvZ2luQXVkaXQgPSByZWNvcmRTdWNjZXNzZnVsTG9naW4oY2xpZW50SXAsIGVtYWlsKVxuICBpZiAobG9naW5BdWRpdC5ub3RpZnlTdXNwaWNpb3VzTG9naW4pIHtcbiAgICBzZW5kU3VzcGljaW91c0xvZ2luQWxlcnRFbWFpbCh7XG4gICAgICB0bzogZW1haWwsXG4gICAgICBjbGllbnRJcCxcbiAgICAgIGZhaWxlZEF0dGVtcHRzOiBsb2dpbkF1ZGl0LnByZXZpb3VzRmFpbHVyZXMsXG4gICAgfSkuY2F0Y2goKCkgPT4ge30pXG4gIH1cblxuICByZXR1cm4geyBzdGF0ZTogXCJzdWNjZXNzXCIgfVxufVxuXG4vLyBDb25maXJtcyBhIGN1c3RvbWVyJ3MgZW1haWwgdXNpbmcgdGhlIHRva2VuIGZyb20gdGhlIHZlcmlmaWNhdGlvbiBsaW5rLlxuLy9cbi8vIFRoZSBjb25maXJtIHJvdXRlIGRvZXNuJ3QgcmVxdWlyZSBhdXRoZW50aWNhdGlvbiwgc28gdGhpcyB3b3JrcyBldmVuIHdoZW4gdGhlXG4vLyBjdXN0b21lciBvcGVucyB0aGUgbGluayBvbiBhIGRpZmZlcmVudCBkZXZpY2UgdGhhbiB0aGUgb25lIHRoZXkgc2lnbmVkIHVwIG9uLlxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGNvbmZpcm1FbWFpbFZlcmlmaWNhdGlvbihcbiAgdG9rZW46IHN0cmluZyxcbiAgZW1haWw/OiBzdHJpbmdcbik6IFByb21pc2U8eyBzdWNjZXNzOiBib29sZWFuOyBlcnJvcj86IHN0cmluZyB9PiB7XG4gIHRyeSB7XG4gICAgYXdhaXQgc2RrLmF1dGgudmVyaWZpY2F0aW9uLmNvbmZpcm0oeyBjb2RlOiB0b2tlbiB9KVxuXG4gICAgY29uc3QgcGVuZGluZyA9IGF3YWl0IGdldFBlbmRpbmdDdXN0b21lcigpXG4gICAgY29uc3QgdGFyZ2V0RW1haWwgPSBlbWFpbCB8fCBwZW5kaW5nPy5lbWFpbFxuXG4gICAgaWYgKHRhcmdldEVtYWlsKSB7XG4gICAgICBhd2FpdCBzZXRFbWFpbFZlcmlmaWVkKHRhcmdldEVtYWlsKVxuICAgIH1cblxuICAgIGlmIChwZW5kaW5nICYmIHBlbmRpbmcuZW1haWwgJiYgcGVuZGluZy5wYXNzd29yZCkge1xuICAgICAgYXdhaXQgY29tcGxldGVMb2dpbihwZW5kaW5nLmVtYWlsLCBwZW5kaW5nLnBhc3N3b3JkKVxuICAgIH1cblxuICAgIHJldHVybiB7IHN1Y2Nlc3M6IHRydWUgfVxuICB9IGNhdGNoIChlcnJvcikge1xuICAgIHJldHVybiB7IHN1Y2Nlc3M6IGZhbHNlLCBlcnJvcjogU3RyaW5nKGVycm9yKSB9XG4gIH1cbn1cblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHJlcXVlc3RQYXNzd29yZFJlc2V0KFxuICBfY3VycmVudFN0YXRlOiB1bmtub3duLFxuICBmb3JtRGF0YTogRm9ybURhdGFcbik6IFByb21pc2U8eyBzdWNjZXNzOiBib29sZWFuOyBlbWFpbD86IHN0cmluZzsgZXJyb3I/OiBzdHJpbmcgfT4ge1xuICBjb25zdCBlbWFpbCA9IGZvcm1EYXRhLmdldChcImVtYWlsXCIpIGFzIHN0cmluZ1xuICBpZiAoIWVtYWlsIHx8ICFlbWFpbC5pbmNsdWRlcyhcIkBcIikpIHtcbiAgICByZXR1cm4geyBzdWNjZXNzOiBmYWxzZSwgZXJyb3I6IFwiUGxlYXNlIGVudGVyIGEgdmFsaWQgZW1haWwgYWRkcmVzcy5cIiB9XG4gIH1cblxuICBjb25zdCBjbGllbnRJcCA9IGF3YWl0IGdldEF1dGhDbGllbnRJcCgpXG4gIGNvbnN0IHJhdGVMaW1pdCA9IGNoZWNrUGFzc3dvcmRSZXNldFJhdGUoY2xpZW50SXAsIGVtYWlsKVxuICBpZiAoIXJhdGVMaW1pdC5hbGxvd2VkKSB7XG4gICAgcmV0dXJuIHsgc3VjY2VzczogZmFsc2UsIGVycm9yOiByYXRlTGltaXQubWVzc2FnZSB9XG4gIH1cblxuICB0cnkge1xuICAgIGF3YWl0IHNkay5hdXRoLnJlc2V0UGFzc3dvcmQoXCJjdXN0b21lclwiLCBcImVtYWlscGFzc1wiLCB7IGlkZW50aWZpZXI6IGVtYWlsIH0pXG4gIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgY29uc29sZS5sb2coXCJNZWR1c2EgcmVzZXRQYXNzd29yZCBjYWxsOlwiLCBlcnJvcilcbiAgfVxuXG4gIHJldHVybiB7IHN1Y2Nlc3M6IHRydWUsIGVtYWlsIH1cbn1cblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHJlc2V0UGFzc3dvcmRXaXRoVG9rZW4oXG4gIF9jdXJyZW50U3RhdGU6IHVua25vd24sXG4gIGZvcm1EYXRhOiBGb3JtRGF0YVxuKTogUHJvbWlzZTx7IHN1Y2Nlc3M6IGJvb2xlYW47IGVycm9yPzogc3RyaW5nIH0+IHtcbiAgY29uc3QgcGFzc3dvcmQgPSBmb3JtRGF0YS5nZXQoXCJwYXNzd29yZFwiKSBhcyBzdHJpbmdcbiAgY29uc3QgdG9rZW4gPSBmb3JtRGF0YS5nZXQoXCJ0b2tlblwiKSBhcyBzdHJpbmdcblxuICBpZiAoIXBhc3N3b3JkIHx8IHBhc3N3b3JkLnRyaW0oKS5sZW5ndGggPCA2KSB7XG4gICAgcmV0dXJuIHsgc3VjY2VzczogZmFsc2UsIGVycm9yOiBcIlBhc3N3b3JkIG11c3QgYmUgYXQgbGVhc3QgNiBjaGFyYWN0ZXJzLlwiIH1cbiAgfVxuXG4gIHRyeSB7XG4gICAgaWYgKHRva2VuKSB7XG4gICAgICBhd2FpdCBzZGsuYXV0aC51cGRhdGVQcm92aWRlcihcImN1c3RvbWVyXCIsIFwiZW1haWxwYXNzXCIsIHsgcGFzc3dvcmQgfSwgdG9rZW4pXG4gICAgfVxuICAgIHJldHVybiB7IHN1Y2Nlc3M6IHRydWUgfVxuICB9IGNhdGNoIChlcnJvcikge1xuICAgIHJldHVybiB7IHN1Y2Nlc3M6IGZhbHNlLCBlcnJvcjogU3RyaW5nKGVycm9yKSB9XG4gIH1cbn1cblxuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gc2lnbm91dChjb3VudHJ5Q29kZTogc3RyaW5nKSB7XG4gIGF3YWl0IHNkay5hdXRoLmxvZ291dCgpXG5cbiAgYXdhaXQgcmVtb3ZlQXV0aFRva2VuKClcblxuICBjb25zdCBjdXN0b21lckNhY2hlVGFnID0gYXdhaXQgZ2V0Q2FjaGVUYWcoXCJjdXN0b21lcnNcIilcbiAgcmV2YWxpZGF0ZVRhZyhjdXN0b21lckNhY2hlVGFnKVxuXG4gIGF3YWl0IHJlbW92ZUNhcnRJZCgpXG5cbiAgY29uc3QgY2FydENhY2hlVGFnID0gYXdhaXQgZ2V0Q2FjaGVUYWcoXCJjYXJ0c1wiKVxuICByZXZhbGlkYXRlVGFnKGNhcnRDYWNoZVRhZylcblxuICByZWRpcmVjdChgLyR7Y291bnRyeUNvZGV9L2FjY291bnRgKVxufVxuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gdHJhbnNmZXJDYXJ0KCkge1xuICBjb25zdCBjYXJ0SWQgPSBhd2FpdCBnZXRDYXJ0SWQoKVxuXG4gIGlmICghY2FydElkKSB7XG4gICAgcmV0dXJuXG4gIH1cblxuICBjb25zdCBoZWFkZXJzID0gYXdhaXQgZ2V0QXV0aEhlYWRlcnMoKVxuXG4gIGF3YWl0IHNkay5zdG9yZS5jYXJ0LnRyYW5zZmVyQ2FydChjYXJ0SWQsIHt9LCBoZWFkZXJzKVxuXG4gIGNvbnN0IGNhcnRDYWNoZVRhZyA9IGF3YWl0IGdldENhY2hlVGFnKFwiY2FydHNcIilcbiAgcmV2YWxpZGF0ZVRhZyhjYXJ0Q2FjaGVUYWcpXG59XG5cbmV4cG9ydCBjb25zdCBhZGRDdXN0b21lckFkZHJlc3MgPSBhc3luYyAoXG4gIGN1cnJlbnRTdGF0ZTogUmVjb3JkPHN0cmluZywgdW5rbm93bj4sXG4gIGZvcm1EYXRhOiBGb3JtRGF0YVxuKTogUHJvbWlzZTx7IHN1Y2Nlc3M6IGJvb2xlYW47IGVycm9yOiBzdHJpbmcgfCBudWxsIH0+ID0+IHtcbiAgY29uc3QgaXNEZWZhdWx0QmlsbGluZyA9IChjdXJyZW50U3RhdGUuaXNEZWZhdWx0QmlsbGluZyBhcyBib29sZWFuKSB8fCBmYWxzZVxuICBjb25zdCBpc0RlZmF1bHRTaGlwcGluZyA9IChjdXJyZW50U3RhdGUuaXNEZWZhdWx0U2hpcHBpbmcgYXMgYm9vbGVhbikgfHwgZmFsc2VcblxuICBjb25zdCBhZGRyZXNzID0ge1xuICAgIGZpcnN0X25hbWU6IGZvcm1EYXRhLmdldChcImZpcnN0X25hbWVcIikgYXMgc3RyaW5nLFxuICAgIGxhc3RfbmFtZTogZm9ybURhdGEuZ2V0KFwibGFzdF9uYW1lXCIpIGFzIHN0cmluZyxcbiAgICBjb21wYW55OiBmb3JtRGF0YS5nZXQoXCJjb21wYW55XCIpIGFzIHN0cmluZyxcbiAgICBhZGRyZXNzXzE6IGZvcm1EYXRhLmdldChcImFkZHJlc3NfMVwiKSBhcyBzdHJpbmcsXG4gICAgYWRkcmVzc18yOiBmb3JtRGF0YS5nZXQoXCJhZGRyZXNzXzJcIikgYXMgc3RyaW5nLFxuICAgIGNpdHk6IGZvcm1EYXRhLmdldChcImNpdHlcIikgYXMgc3RyaW5nLFxuICAgIHBvc3RhbF9jb2RlOiBmb3JtRGF0YS5nZXQoXCJwb3N0YWxfY29kZVwiKSBhcyBzdHJpbmcsXG4gICAgcHJvdmluY2U6IGZvcm1EYXRhLmdldChcInByb3ZpbmNlXCIpIGFzIHN0cmluZyxcbiAgICBjb3VudHJ5X2NvZGU6IGZvcm1EYXRhLmdldChcImNvdW50cnlfY29kZVwiKSBhcyBzdHJpbmcsXG4gICAgcGhvbmU6IGZvcm1EYXRhLmdldChcInBob25lXCIpIGFzIHN0cmluZyxcbiAgICBpc19kZWZhdWx0X2JpbGxpbmc6IGlzRGVmYXVsdEJpbGxpbmcsXG4gICAgaXNfZGVmYXVsdF9zaGlwcGluZzogaXNEZWZhdWx0U2hpcHBpbmcsXG4gIH1cblxuICBjb25zdCBoZWFkZXJzID0ge1xuICAgIC4uLihhd2FpdCBnZXRBdXRoSGVhZGVycygpKSxcbiAgfVxuXG4gIHJldHVybiBzZGsuc3RvcmUuY3VzdG9tZXJcbiAgICAuY3JlYXRlQWRkcmVzcyhhZGRyZXNzLCB7fSwgaGVhZGVycylcbiAgICAudGhlbihhc3luYyAoKSA9PiB7XG4gICAgICBjb25zdCBjdXN0b21lckNhY2hlVGFnID0gYXdhaXQgZ2V0Q2FjaGVUYWcoXCJjdXN0b21lcnNcIilcbiAgICAgIHJldmFsaWRhdGVUYWcoY3VzdG9tZXJDYWNoZVRhZylcbiAgICAgIHJldHVybiB7IHN1Y2Nlc3M6IHRydWUsIGVycm9yOiBudWxsIH1cbiAgICB9KVxuICAgIC5jYXRjaCgoZXJyKSA9PiB7XG4gICAgICByZXR1cm4geyBzdWNjZXNzOiBmYWxzZSwgZXJyb3I6IGVyci50b1N0cmluZygpIH1cbiAgICB9KVxufVxuXG5leHBvcnQgY29uc3QgZGVsZXRlQ3VzdG9tZXJBZGRyZXNzID0gYXN5bmMgKFxuICBhZGRyZXNzSWQ6IHN0cmluZ1xuKTogUHJvbWlzZTx2b2lkPiA9PiB7XG4gIGNvbnN0IGhlYWRlcnMgPSB7XG4gICAgLi4uKGF3YWl0IGdldEF1dGhIZWFkZXJzKCkpLFxuICB9XG5cbiAgYXdhaXQgc2RrLnN0b3JlLmN1c3RvbWVyXG4gICAgLmRlbGV0ZUFkZHJlc3MoYWRkcmVzc0lkLCBoZWFkZXJzKVxuICAgIC50aGVuKGFzeW5jICgpID0+IHtcbiAgICAgIGNvbnN0IGN1c3RvbWVyQ2FjaGVUYWcgPSBhd2FpdCBnZXRDYWNoZVRhZyhcImN1c3RvbWVyc1wiKVxuICAgICAgcmV2YWxpZGF0ZVRhZyhjdXN0b21lckNhY2hlVGFnKVxuICAgICAgcmV0dXJuIHsgc3VjY2VzczogdHJ1ZSwgZXJyb3I6IG51bGwgfVxuICAgIH0pXG4gICAgLmNhdGNoKChlcnIpID0+IHtcbiAgICAgIHJldHVybiB7IHN1Y2Nlc3M6IGZhbHNlLCBlcnJvcjogZXJyLnRvU3RyaW5nKCkgfVxuICAgIH0pXG59XG5cbmV4cG9ydCBjb25zdCB1cGRhdGVDdXN0b21lckFkZHJlc3MgPSBhc3luYyAoXG4gIGN1cnJlbnRTdGF0ZTogUmVjb3JkPHN0cmluZywgdW5rbm93bj4sXG4gIGZvcm1EYXRhOiBGb3JtRGF0YVxuKTogUHJvbWlzZTx7IHN1Y2Nlc3M6IGJvb2xlYW47IGVycm9yOiBzdHJpbmcgfCBudWxsIH0+ID0+IHtcbiAgY29uc3QgYWRkcmVzc0lkID1cbiAgICAoY3VycmVudFN0YXRlLmFkZHJlc3NJZCBhcyBzdHJpbmcpIHx8IChmb3JtRGF0YS5nZXQoXCJhZGRyZXNzSWRcIikgYXMgc3RyaW5nKVxuXG4gIGlmICghYWRkcmVzc0lkKSB7XG4gICAgcmV0dXJuIHsgc3VjY2VzczogZmFsc2UsIGVycm9yOiBcIkFkZHJlc3MgSUQgaXMgcmVxdWlyZWRcIiB9XG4gIH1cblxuICBjb25zdCBhZGRyZXNzID0ge1xuICAgIGZpcnN0X25hbWU6IGZvcm1EYXRhLmdldChcImZpcnN0X25hbWVcIikgYXMgc3RyaW5nLFxuICAgIGxhc3RfbmFtZTogZm9ybURhdGEuZ2V0KFwibGFzdF9uYW1lXCIpIGFzIHN0cmluZyxcbiAgICBjb21wYW55OiBmb3JtRGF0YS5nZXQoXCJjb21wYW55XCIpIGFzIHN0cmluZyxcbiAgICBhZGRyZXNzXzE6IGZvcm1EYXRhLmdldChcImFkZHJlc3NfMVwiKSBhcyBzdHJpbmcsXG4gICAgYWRkcmVzc18yOiBmb3JtRGF0YS5nZXQoXCJhZGRyZXNzXzJcIikgYXMgc3RyaW5nLFxuICAgIGNpdHk6IGZvcm1EYXRhLmdldChcImNpdHlcIikgYXMgc3RyaW5nLFxuICAgIHBvc3RhbF9jb2RlOiBmb3JtRGF0YS5nZXQoXCJwb3N0YWxfY29kZVwiKSBhcyBzdHJpbmcsXG4gICAgcHJvdmluY2U6IGZvcm1EYXRhLmdldChcInByb3ZpbmNlXCIpIGFzIHN0cmluZyxcbiAgICBjb3VudHJ5X2NvZGU6IGZvcm1EYXRhLmdldChcImNvdW50cnlfY29kZVwiKSBhcyBzdHJpbmcsXG4gIH0gYXMgSHR0cFR5cGVzLlN0b3JlVXBkYXRlQ3VzdG9tZXJBZGRyZXNzXG5cbiAgY29uc3QgcGhvbmUgPSBmb3JtRGF0YS5nZXQoXCJwaG9uZVwiKSBhcyBzdHJpbmdcblxuICBpZiAocGhvbmUpIHtcbiAgICBhZGRyZXNzLnBob25lID0gcGhvbmVcbiAgfVxuXG4gIGNvbnN0IGhlYWRlcnMgPSB7XG4gICAgLi4uKGF3YWl0IGdldEF1dGhIZWFkZXJzKCkpLFxuICB9XG5cbiAgcmV0dXJuIHNkay5zdG9yZS5jdXN0b21lclxuICAgIC51cGRhdGVBZGRyZXNzKGFkZHJlc3NJZCwgYWRkcmVzcywge30sIGhlYWRlcnMpXG4gICAgLnRoZW4oYXN5bmMgKCkgPT4ge1xuICAgICAgY29uc3QgY3VzdG9tZXJDYWNoZVRhZyA9IGF3YWl0IGdldENhY2hlVGFnKFwiY3VzdG9tZXJzXCIpXG4gICAgICByZXZhbGlkYXRlVGFnKGN1c3RvbWVyQ2FjaGVUYWcpXG4gICAgICByZXR1cm4geyBzdWNjZXNzOiB0cnVlLCBlcnJvcjogbnVsbCB9XG4gICAgfSlcbiAgICAuY2F0Y2goKGVycikgPT4ge1xuICAgICAgcmV0dXJuIHsgc3VjY2VzczogZmFsc2UsIGVycm9yOiBlcnIudG9TdHJpbmcoKSB9XG4gICAgfSlcbn1cbiJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoidVNBb01zQiJ9
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/apps/storefront/src/lib/data/data:228545 [app-client] (ecmascript) <text/javascript>", ((__turbopack_context__) => {
"use strict";

/* __next_internal_action_entry_do_not_use__ [{"606972c98e0657661ee4cc136aa1bd9863e93ed5fc":"signup"},"apps/storefront/src/lib/data/customer.ts",""] */ __turbopack_context__.s([
    "signup",
    ()=>signup
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/build/webpack/loaders/next-flight-loader/action-client-wrapper.js [app-client] (ecmascript)");
"use turbopack no side effects";
;
var signup = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createServerReference"])("606972c98e0657661ee4cc136aa1bd9863e93ed5fc", __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["callServer"], void 0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$webpack$2f$loaders$2f$next$2d$flight$2d$loader$2f$action$2d$client$2d$wrapper$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["findSourceMapURL"], "signup"); //# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi4vY3VzdG9tZXIudHMiXSwic291cmNlc0NvbnRlbnQiOlsiXCJ1c2Ugc2VydmVyXCJcblxuaW1wb3J0IHsgY2FjaGUgfSBmcm9tIFwicmVhY3RcIlxuaW1wb3J0IHsgc2RrIH0gZnJvbSBcIkBsaWIvY29uZmlnXCJcbmltcG9ydCBtZWR1c2FFcnJvciBmcm9tIFwiQGxpYi91dGlsL21lZHVzYS1lcnJvclwiXG5pbXBvcnQgeyBIdHRwVHlwZXMgfSBmcm9tIFwiQG1lZHVzYWpzL3R5cGVzXCJcbmltcG9ydCB7IHJldmFsaWRhdGVUYWcgfSBmcm9tIFwibmV4dC9jYWNoZVwiXG5pbXBvcnQgeyByZWRpcmVjdCB9IGZyb20gXCJuZXh0L25hdmlnYXRpb25cIlxuaW1wb3J0IHtcbiAgZ2V0QXV0aEhlYWRlcnMsXG4gIGdldENhY2hlT3B0aW9ucyxcbiAgZ2V0Q2FjaGVUYWcsXG4gIGdldENhcnRJZCxcbiAgZ2V0UGVuZGluZ0N1c3RvbWVyLFxuICBpc0VtYWlsVmVyaWZpZWQsXG4gIHJlbW92ZUF1dGhUb2tlbixcbiAgcmVtb3ZlQ2FydElkLFxuICByZW1vdmVQZW5kaW5nQ3VzdG9tZXIsXG4gIHNldEF1dGhUb2tlbixcbiAgc2V0RW1haWxWZXJpZmllZCxcbiAgc2V0UGVuZGluZ0N1c3RvbWVyLFxufSBmcm9tIFwiLi9jb29raWVzXCJcbmltcG9ydCB7XG4gIGdldEF1dGhDbGllbnRJcCxcbiAgY2hlY2tMb2dpbkxvY2tvdXQsXG4gIHJlY29yZEZhaWxlZExvZ2luLFxuICByZWNvcmRTdWNjZXNzZnVsTG9naW4sXG4gIGNoZWNrUGFzc3dvcmRSZXNldFJhdGUsXG59IGZyb20gXCJAbGliL3V0aWwvYXV0aC1yYXRlLWxpbWl0XCJcbmltcG9ydCB7IHNlbmRTdXNwaWNpb3VzTG9naW5BbGVydEVtYWlsIH0gZnJvbSBcIi4vZW1haWxcIlxuXG5leHBvcnQgdHlwZSBDdXN0b21lckF1dGhTdGF0ZSA9XG4gIHwgeyBzdGF0ZTogXCJlcnJvclwiOyBlcnJvcjogc3RyaW5nIH1cbiAgfCB7IHN0YXRlOiBcInZlcmlmaWNhdGlvbl9yZXF1aXJlZFwiOyBlbWFpbDogc3RyaW5nIH1cbiAgfCB7IHN0YXRlOiBcInN1Y2Nlc3NcIiB9XG4gIHwgbnVsbFxuXG4vLyBSZXF1ZXN0cyBhIHZlcmlmaWNhdGlvbiBlbWFpbCBmb3IgdGhlIGdpdmVuIGN1c3RvbWVyLiBUaGUgcmVxdWVzdCBtdXN0IGJlXG4vLyBhdXRoZW50aWNhdGVkIHdpdGggYSB0b2tlbiB0aWVkIHRvIHRoZSBhdXRoIGlkZW50aXR5ICh0aGUgdG9rZW4gcmV0dXJuZWQgYnlcbi8vIHJlZ2lzdGVyIG9yIGJ5IGEgbG9naW4gdGhhdCByZXF1aXJlcyB2ZXJpZmljYXRpb24pLlxuYXN5bmMgZnVuY3Rpb24gcmVxdWVzdFZlcmlmaWNhdGlvbkVtYWlsKGVtYWlsOiBzdHJpbmcsIHRva2VuOiBzdHJpbmcpIHtcbiAgYXdhaXQgc2RrLmF1dGgudmVyaWZpY2F0aW9uLnJlcXVlc3QoXG4gICAge1xuICAgICAgZW50aXR5X2lkOiBlbWFpbCxcbiAgICAgIGVudGl0eV90eXBlOiBcImVtYWlsXCIsXG4gICAgfSxcbiAgICB7XG4gICAgICBhdXRob3JpemF0aW9uOiBgQmVhcmVyICR7dG9rZW59YCxcbiAgICB9XG4gIClcbn1cblxuZXhwb3J0IGNvbnN0IHJldHJpZXZlQ3VzdG9tZXIgPSBjYWNoZShcbiAgYXN5bmMgKCk6IFByb21pc2U8SHR0cFR5cGVzLlN0b3JlQ3VzdG9tZXIgfCBudWxsPiA9PiB7XG4gICAgY29uc3QgYXV0aEhlYWRlcnMgPSBhd2FpdCBnZXRBdXRoSGVhZGVycygpXG5cbiAgICBpZiAoIWF1dGhIZWFkZXJzIHx8ICEoXCJhdXRob3JpemF0aW9uXCIgaW4gYXV0aEhlYWRlcnMpKSByZXR1cm4gbnVsbFxuXG4gICAgY29uc3QgaGVhZGVycyA9IHtcbiAgICAgIC4uLmF1dGhIZWFkZXJzLFxuICAgIH1cblxuICAgIGNvbnN0IG5leHQgPSB7XG4gICAgICAuLi4oYXdhaXQgZ2V0Q2FjaGVPcHRpb25zKFwiY3VzdG9tZXJzXCIpKSxcbiAgICB9XG5cbiAgICByZXR1cm4gYXdhaXQgc2RrLmNsaWVudFxuICAgICAgLmZldGNoPHsgY3VzdG9tZXI6IEh0dHBUeXBlcy5TdG9yZUN1c3RvbWVyIH0+KGAvc3RvcmUvY3VzdG9tZXJzL21lYCwge1xuICAgICAgICBtZXRob2Q6IFwiR0VUXCIsXG4gICAgICAgIHF1ZXJ5OiB7XG4gICAgICAgICAgZmllbGRzOiBcIipvcmRlcnNcIixcbiAgICAgICAgfSxcbiAgICAgICAgaGVhZGVycyxcbiAgICAgICAgbmV4dCxcbiAgICAgICAgY2FjaGU6IFwibm8tc3RvcmVcIixcbiAgICAgIH0pXG4gICAgICAudGhlbigoeyBjdXN0b21lciB9KSA9PiBjdXN0b21lcilcbiAgICAgIC5jYXRjaChhc3luYyAoKSA9PiB7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgYXdhaXQgcmVtb3ZlQXV0aFRva2VuKClcbiAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgLy8gSWdub3JlIGlmIGNhbGxlZCBpbiBub24tYWN0aW9uIGNvbnRleHRcbiAgICAgICAgfVxuICAgICAgICByZXR1cm4gbnVsbFxuICAgICAgfSlcbiAgfVxuKVxuXG5leHBvcnQgY29uc3QgdXBkYXRlQ3VzdG9tZXIgPSBhc3luYyAoYm9keTogSHR0cFR5cGVzLlN0b3JlVXBkYXRlQ3VzdG9tZXIpID0+IHtcbiAgY29uc3QgaGVhZGVycyA9IHtcbiAgICAuLi4oYXdhaXQgZ2V0QXV0aEhlYWRlcnMoKSksXG4gIH1cblxuICBjb25zdCB1cGRhdGVSZXMgPSBhd2FpdCBzZGsuc3RvcmUuY3VzdG9tZXJcbiAgICAudXBkYXRlKGJvZHksIHt9LCBoZWFkZXJzKVxuICAgIC50aGVuKCh7IGN1c3RvbWVyIH0pID0+IGN1c3RvbWVyKVxuICAgIC5jYXRjaChtZWR1c2FFcnJvcilcblxuICBjb25zdCBjYWNoZVRhZyA9IGF3YWl0IGdldENhY2hlVGFnKFwiY3VzdG9tZXJzXCIpXG4gIHJldmFsaWRhdGVUYWcoY2FjaGVUYWcpXG5cbiAgcmV0dXJuIHVwZGF0ZVJlc1xufVxuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gcGFyc2VTaWdudXBFcnJvcihlcnJvcjogdW5rbm93bik6IFByb21pc2U8c3RyaW5nPiB7XG4gIGlmICghZXJyb3IpIHJldHVybiBcIkZhaWxlZCB0byBjcmVhdGUgYWNjb3VudC4gUGxlYXNlIHRyeSBhZ2Fpbi5cIlxuXG4gIGNvbnN0IGVyciA9IGVycm9yIGFzIHtcbiAgICBtZXNzYWdlPzogc3RyaW5nXG4gICAgc3RhdHVzVGV4dD86IHN0cmluZ1xuICAgIHN0YXR1cz86IG51bWJlclxuICAgIGRhdGE/OiB7IG1lc3NhZ2U/OiBzdHJpbmcgfVxuICAgIHJlc3BvbnNlPzogeyBkYXRhPzogeyBtZXNzYWdlPzogc3RyaW5nIH0gfCBzdHJpbmc7IHN0YXR1cz86IG51bWJlciB9XG4gIH1cblxuICBjb25zdCByYXdNZXNzYWdlID1cbiAgICBlcnIuZGF0YT8ubWVzc2FnZSB8fFxuICAgICh0eXBlb2YgZXJyLnJlc3BvbnNlPy5kYXRhID09PSBcIm9iamVjdFwiID8gZXJyLnJlc3BvbnNlPy5kYXRhPy5tZXNzYWdlIDogZXJyLnJlc3BvbnNlPy5kYXRhKSB8fFxuICAgIGVyci5tZXNzYWdlIHx8XG4gICAgZXJyLnN0YXR1c1RleHQgfHxcbiAgICBTdHJpbmcoZXJyb3IpXG5cbiAgY29uc3QgbG93ZXIgPSBTdHJpbmcocmF3TWVzc2FnZSkudG9Mb3dlckNhc2UoKVxuXG4gIGlmIChcbiAgICBsb3dlci5pbmNsdWRlcyhcImFscmVhZHkgZXhpc3RzXCIpIHx8XG4gICAgbG93ZXIuaW5jbHVkZXMoXCJpZGVudGl0eSB3aXRoIGVtYWlsXCIpIHx8XG4gICAgbG93ZXIuaW5jbHVkZXMoXCJjdXN0b21lcl9pZCBhbHJlYWR5IGV4aXN0c1wiKVxuICApIHtcbiAgICByZXR1cm4gXCJBbiBhY2NvdW50IHdpdGggdGhpcyBlbWFpbCBhZGRyZXNzIGFscmVhZHkgZXhpc3RzLiBQbGVhc2Ugc2lnbiBpbiBpbnN0ZWFkLlwiXG4gIH1cblxuICBpZiAobG93ZXIuaW5jbHVkZXMoXCJwYXNzd29yZFwiKSkge1xuICAgIHJldHVybiBcIlBhc3N3b3JkIG11c3QgYmUgYXQgbGVhc3QgNiBjaGFyYWN0ZXJzIGxvbmcuXCJcbiAgfVxuXG4gIHJldHVybiBcIkZhaWxlZCB0byBjcmVhdGUgYWNjb3VudC4gUGxlYXNlIGNoZWNrIHlvdXIgaW5mb3JtYXRpb24gYW5kIHRyeSBhZ2Fpbi5cIlxufVxuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gcGFyc2VMb2dpbkVycm9yKGVycm9yOiB1bmtub3duKTogUHJvbWlzZTxzdHJpbmc+IHtcbiAgaWYgKCFlcnJvcikgcmV0dXJuIFwiQW4gdW5leHBlY3RlZCBlcnJvciBvY2N1cnJlZC4gUGxlYXNlIHRyeSBhZ2Fpbi5cIlxuXG4gIHJldHVybiBcIkludmFsaWQgZW1haWwgb3IgcGFzc3dvcmQuIFBsZWFzZSBjaGVjayB5b3VyIGNyZWRlbnRpYWxzIGFuZCB0cnkgYWdhaW4uXCJcbn1cblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHNpZ251cChcbiAgX2N1cnJlbnRTdGF0ZTogdW5rbm93bixcbiAgZm9ybURhdGE6IEZvcm1EYXRhXG4pOiBQcm9taXNlPEN1c3RvbWVyQXV0aFN0YXRlPiB7XG4gIGNvbnN0IHBhc3N3b3JkID0gZm9ybURhdGEuZ2V0KFwicGFzc3dvcmRcIikgYXMgc3RyaW5nXG4gIGNvbnN0IGN1c3RvbWVyRm9ybSA9IHtcbiAgICBlbWFpbDogZm9ybURhdGEuZ2V0KFwiZW1haWxcIikgYXMgc3RyaW5nLFxuICAgIHBhc3N3b3JkLFxuICAgIGZpcnN0X25hbWU6IGZvcm1EYXRhLmdldChcImZpcnN0X25hbWVcIikgYXMgc3RyaW5nLFxuICAgIGxhc3RfbmFtZTogZm9ybURhdGEuZ2V0KFwibGFzdF9uYW1lXCIpIGFzIHN0cmluZyxcbiAgICBwaG9uZTogZm9ybURhdGEuZ2V0KFwicGhvbmVcIikgYXMgc3RyaW5nLFxuICB9XG5cbiAgaWYgKCFwYXNzd29yZCB8fCBwYXNzd29yZC5sZW5ndGggPCA2KSB7XG4gICAgcmV0dXJuIHsgc3RhdGU6IFwiZXJyb3JcIiwgZXJyb3I6IFwiUGFzc3dvcmQgbXVzdCBiZSBhdCBsZWFzdCA2IGNoYXJhY3RlcnMgbG9uZy5cIiB9XG4gIH1cblxuICBsZXQgcmVnUmVzdWx0OiB1bmtub3duXG4gIHRyeSB7XG4gICAgcmVnUmVzdWx0ID0gYXdhaXQgc2RrLmF1dGgucmVnaXN0ZXIoXCJjdXN0b21lclwiLCBcImVtYWlscGFzc1wiLCB7XG4gICAgICBlbWFpbDogY3VzdG9tZXJGb3JtLmVtYWlsLFxuICAgICAgcGFzc3dvcmQsXG4gICAgfSlcbiAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICByZXR1cm4geyBzdGF0ZTogXCJlcnJvclwiLCBlcnJvcjogYXdhaXQgcGFyc2VTaWdudXBFcnJvcihlcnJvcikgfVxuICB9XG5cbiAgbGV0IHRva2VuID0gdHlwZW9mIHJlZ1Jlc3VsdCA9PT0gXCJzdHJpbmdcIiA/IHJlZ1Jlc3VsdCA6IChyZWdSZXN1bHQgYXMgeyB0b2tlbj86IHN0cmluZyB9KT8udG9rZW5cbiAgaWYgKCF0b2tlbikge1xuICAgIHRva2VuID0gKGF3YWl0IHNkay5hdXRoXG4gICAgICAubG9naW4oXCJjdXN0b21lclwiLCBcImVtYWlscGFzc1wiLCB7XG4gICAgICAgIGVtYWlsOiBjdXN0b21lckZvcm0uZW1haWwsXG4gICAgICAgIHBhc3N3b3JkLFxuICAgICAgfSlcbiAgICAgIC5jYXRjaCgoKSA9PiBudWxsKSkgYXMgc3RyaW5nXG4gIH1cblxuICBpZiAodG9rZW4gJiYgdHlwZW9mIHRva2VuID09PSBcInN0cmluZ1wiKSB7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IHJlcXVlc3RWZXJpZmljYXRpb25FbWFpbChjdXN0b21lckZvcm0uZW1haWwsIHRva2VuKVxuICAgIH0gY2F0Y2ggKGVycikge1xuICAgICAgY29uc29sZS5lcnJvcihcIltzaWdudXBdIEZhaWxlZCB0byByZXF1ZXN0IHZlcmlmaWNhdGlvbiBlbWFpbDpcIiwgZXJyKVxuICAgIH1cbiAgfVxuXG4gIGF3YWl0IHNldFBlbmRpbmdDdXN0b21lcihjdXN0b21lckZvcm0pXG5cbiAgLy8gUmVkaXJlY3QgdG8gdmVyaWZ5LWFjY291bnQgcGFnZSBzbyB0aGUgY3VzdG9tZXIgY2FuIGNvbmZpcm0gdGhlaXIgZW1haWxcbiAgcmVkaXJlY3QoYC92ZXJpZnktYWNjb3VudD9lbWFpbD0ke2VuY29kZVVSSUNvbXBvbmVudChjdXN0b21lckZvcm0uZW1haWwpfWApXG59XG5cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBsb2dpbihcbiAgX2N1cnJlbnRTdGF0ZTogdW5rbm93bixcbiAgZm9ybURhdGE6IEZvcm1EYXRhXG4pOiBQcm9taXNlPEN1c3RvbWVyQXV0aFN0YXRlPiB7XG4gIGNvbnN0IGVtYWlsID0gZm9ybURhdGEuZ2V0KFwiZW1haWxcIikgYXMgc3RyaW5nXG4gIGNvbnN0IHBhc3N3b3JkID0gZm9ybURhdGEuZ2V0KFwicGFzc3dvcmRcIikgYXMgc3RyaW5nXG5cbiAgcmV0dXJuIGNvbXBsZXRlTG9naW4oZW1haWwsIHBhc3N3b3JkKVxufVxuXG4vLyBMb2dzIHRoZSBjdXN0b21lciBpbiBhbmQgcmVjb25jaWxlcyB0aGUgY3VzdG9tZXIgcmVjb3JkLiBUaGUgYmVoYXZpb3IgaXNcbi8vIGRyaXZlbiBlbnRpcmVseSBieSB0aGUgYmFja2VuZCdzIGxvZ2luIHJlc3BvbnNlLCBzbyBpdCB3b3JrcyB3aGV0aGVyIG9yIG5vdFxuLy8gZW1haWwgdmVyaWZpY2F0aW9uIGlzIGVuYWJsZWQuXG5hc3luYyBmdW5jdGlvbiBjb21wbGV0ZUxvZ2luKFxuICBlbWFpbDogc3RyaW5nLFxuICBwYXNzd29yZDogc3RyaW5nXG4pOiBQcm9taXNlPEN1c3RvbWVyQXV0aFN0YXRlPiB7XG4gIGNvbnN0IGNsaWVudElwID0gYXdhaXQgZ2V0QXV0aENsaWVudElwKClcbiAgY29uc3QgbG9ja291dCA9IGNoZWNrTG9naW5Mb2Nrb3V0KGNsaWVudElwLCBlbWFpbClcbiAgaWYgKGxvY2tvdXQuaXNMb2NrZWQpIHtcbiAgICByZXR1cm4geyBzdGF0ZTogXCJlcnJvclwiLCBlcnJvcjogbG9ja291dC5tZXNzYWdlISB9XG4gIH1cblxuICBsZXQgcmVzdWx0OiBBd2FpdGVkPFJldHVyblR5cGU8dHlwZW9mIHNkay5hdXRoLmxvZ2luPj5cblxuICB0cnkge1xuICAgIHJlc3VsdCA9IGF3YWl0IHNkay5hdXRoLmxvZ2luKFwiY3VzdG9tZXJcIiwgXCJlbWFpbHBhc3NcIiwgeyBlbWFpbCwgcGFzc3dvcmQgfSlcbiAgfSBjYXRjaCAoX2Vycm9yKSB7XG4gICAgY29uc3QgZmFpbHVyZSA9IHJlY29yZEZhaWxlZExvZ2luKGNsaWVudElwLCBlbWFpbClcbiAgICByZXR1cm4geyBzdGF0ZTogXCJlcnJvclwiLCBlcnJvcjogZmFpbHVyZS5tZXNzYWdlIH1cbiAgfVxuXG4gIC8vIEEgYGxvY2F0aW9uYCBpcyByZXR1cm5lZCBieSB0aGlyZC1wYXJ0eSBhdXRoIHByb3ZpZGVycywgd2hpY2ggdGhpcyBmbG93XG4gIC8vIGRvZXNuJ3Qgc3VwcG9ydC5cbiAgaWYgKHR5cGVvZiByZXN1bHQgPT09IFwib2JqZWN0XCIgJiYgXCJsb2NhdGlvblwiIGluIHJlc3VsdCkge1xuICAgIHJldHVybiB7XG4gICAgICBzdGF0ZTogXCJlcnJvclwiLFxuICAgICAgZXJyb3I6IFwiVGhpcyBsb2dpbiBtZXRob2QgaXNuJ3Qgc3VwcG9ydGVkIGJ5IHRoZSBzdG9yZWZyb250LlwiLFxuICAgIH1cbiAgfVxuXG4gIC8vIFRoZSBiYWNrZW5kIHJlcXVpcmVzIGVtYWlsIHZlcmlmaWNhdGlvbiBhbmQgdGhlIGN1c3RvbWVyIGhhc24ndCB2ZXJpZmllZFxuICAvLyB5ZXQuIFNlbmQgdGhlIHZlcmlmaWNhdGlvbiBlbWFpbCBhbmQgYXNrIHRoZW0gdG8gY2hlY2sgdGhlaXIgaW5ib3guXG4gIGlmIChcbiAgICB0eXBlb2YgcmVzdWx0ID09PSBcIm9iamVjdFwiICYmXG4gICAgXCJ2ZXJpZmljYXRpb25fcmVxdWlyZWRcIiBpbiByZXN1bHQgJiZcbiAgICByZXN1bHQudmVyaWZpY2F0aW9uX3JlcXVpcmVkXG4gICkge1xuICAgIGNvbnN0IGxvZ2luQXVkaXQgPSByZWNvcmRTdWNjZXNzZnVsTG9naW4oY2xpZW50SXAsIGVtYWlsKVxuICAgIGlmIChsb2dpbkF1ZGl0Lm5vdGlmeVN1c3BpY2lvdXNMb2dpbikge1xuICAgICAgc2VuZFN1c3BpY2lvdXNMb2dpbkFsZXJ0RW1haWwoe1xuICAgICAgICB0bzogZW1haWwsXG4gICAgICAgIGNsaWVudElwLFxuICAgICAgICBmYWlsZWRBdHRlbXB0czogbG9naW5BdWRpdC5wcmV2aW91c0ZhaWx1cmVzLFxuICAgICAgfSkuY2F0Y2goKCkgPT4ge30pXG4gICAgfVxuICAgIHRyeSB7XG4gICAgICBhd2FpdCByZXF1ZXN0VmVyaWZpY2F0aW9uRW1haWwoZW1haWwsIHJlc3VsdC50b2tlbilcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIElnbm9yZTogdGhlIGN1c3RvbWVyIGNhbiByZXNlbmQgZnJvbSB0aGUgdmVyaWZpY2F0aW9uIHBhZ2UuXG4gICAgfVxuICAgIHJldHVybiB7IHN0YXRlOiBcInZlcmlmaWNhdGlvbl9yZXF1aXJlZFwiLCBlbWFpbCB9XG4gIH1cblxuICBpZiAodHlwZW9mIHJlc3VsdCAhPT0gXCJzdHJpbmdcIikge1xuICAgIHJldHVybiB7XG4gICAgICBzdGF0ZTogXCJlcnJvclwiLFxuICAgICAgZXJyb3I6IFwiQXV0aGVudGljYXRpb24gcmVxdWlyZXMgYWRkaXRpb25hbCBzdGVwcyB0aGF0IGFyZW4ndCBzdXBwb3J0ZWQuXCIsXG4gICAgfVxuICB9XG5cbiAgbGV0IHRva2VuID0gcmVzdWx0XG5cbiAgLy8gVGhlIHRva2VuIG1heSBub3QgYmUgdGllZCB0byBhIGN1c3RvbWVyIHJlY29yZCB5ZXQg4oCUIHJpZ2h0IGFmdGVyXG4gIC8vIHJlZ2lzdHJhdGlvbiwgb3IgYWZ0ZXIgdmVyaWZ5aW5nIGEgYnJhbmQtbmV3IGFjY291bnQuIEFzayB0aGUgYmFja2VuZDpcbiAgLy8gYC9zdG9yZS9jdXN0b21lcnMvbWVgIHJlamVjdHMgdG9rZW5zIHdpdGhvdXQgYSByZWdpc3RlcmVkIGFjdG9yLCBzbyBhXG4gIC8vIGZhaWxlZCByZXRyaWV2ZSBtZWFucyB3ZSBzdGlsbCBuZWVkIHRvIGNyZWF0ZSB0aGUgY3VzdG9tZXIsIHRoZW4gbG9nIGluXG4gIC8vIGFnYWluIHRvIG9idGFpbiBhIGN1c3RvbWVyLWJvdW5kIHRva2VuLlxuICBjb25zdCBjdXN0b21lckV4aXN0cyA9IGF3YWl0IHNkay5zdG9yZS5jdXN0b21lclxuICAgIC5yZXRyaWV2ZSh7fSwgeyBhdXRob3JpemF0aW9uOiBgQmVhcmVyICR7dG9rZW59YCB9KVxuICAgIC50aGVuKCgpID0+IHRydWUpXG4gICAgLmNhdGNoKCgpID0+IGZhbHNlKVxuXG4gIGlmICghY3VzdG9tZXJFeGlzdHMpIHtcbiAgICBjb25zdCBwZW5kaW5nID0gYXdhaXQgZ2V0UGVuZGluZ0N1c3RvbWVyKClcblxuICAgIGlmICghcGVuZGluZykge1xuICAgICAgcmV0dXJuIHtcbiAgICAgICAgc3RhdGU6IFwiZXJyb3JcIixcbiAgICAgICAgZXJyb3I6IFwiQWNjb3VudCBub3QgZm91bmQuIFBsZWFzZSBjcmVhdGUgYW4gYWNjb3VudCB0byBnZXQgc3RhcnRlZC5cIixcbiAgICAgIH1cbiAgICB9XG5cbiAgICBjb25zdCB2ZXJpZmllZCA9IGF3YWl0IGlzRW1haWxWZXJpZmllZChlbWFpbClcbiAgICBpZiAoIXZlcmlmaWVkKSB7XG4gICAgICB0cnkge1xuICAgICAgICBhd2FpdCByZXF1ZXN0VmVyaWZpY2F0aW9uRW1haWwoZW1haWwsIHRva2VuKVxuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIC8vIElnbm9yZTogY3VzdG9tZXIgY2FuIHJlc2VuZCBmcm9tIHZlcmlmaWNhdGlvbiBwYWdlXG4gICAgICB9XG4gICAgICByZXR1cm4geyBzdGF0ZTogXCJ2ZXJpZmljYXRpb25fcmVxdWlyZWRcIiwgZW1haWwgfVxuICAgIH1cblxuICAgIHRyeSB7XG4gICAgICBhd2FpdCBzZGsuc3RvcmUuY3VzdG9tZXIuY3JlYXRlKFxuICAgICAgICB7XG4gICAgICAgICAgZW1haWwsXG4gICAgICAgICAgZmlyc3RfbmFtZTogcGVuZGluZz8uZmlyc3RfbmFtZSxcbiAgICAgICAgICBsYXN0X25hbWU6IHBlbmRpbmc/Lmxhc3RfbmFtZSxcbiAgICAgICAgICBwaG9uZTogcGVuZGluZz8ucGhvbmUsXG4gICAgICAgIH0sXG4gICAgICAgIHt9LFxuICAgICAgICB7IGF1dGhvcml6YXRpb246IGBCZWFyZXIgJHt0b2tlbn1gIH1cbiAgICAgIClcblxuICAgICAgdG9rZW4gPSAoYXdhaXQgc2RrLmF1dGgubG9naW4oXCJjdXN0b21lclwiLCBcImVtYWlscGFzc1wiLCB7XG4gICAgICAgIGVtYWlsLFxuICAgICAgICBwYXNzd29yZCxcbiAgICAgIH0pKSBhcyBzdHJpbmdcbiAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgcmV0dXJuIHsgc3RhdGU6IFwiZXJyb3JcIiwgZXJyb3I6IGF3YWl0IHBhcnNlU2lnbnVwRXJyb3IoZXJyb3IpIH1cbiAgICB9XG5cbiAgICBhd2FpdCByZW1vdmVQZW5kaW5nQ3VzdG9tZXIoKVxuICB9XG5cbiAgYXdhaXQgc2V0QXV0aFRva2VuKHRva2VuKVxuXG4gIGNvbnN0IGN1c3RvbWVyQ2FjaGVUYWcgPSBhd2FpdCBnZXRDYWNoZVRhZyhcImN1c3RvbWVyc1wiKVxuICByZXZhbGlkYXRlVGFnKGN1c3RvbWVyQ2FjaGVUYWcpXG5cbiAgdHJ5IHtcbiAgICBhd2FpdCB0cmFuc2ZlckNhcnQoKVxuICB9IGNhdGNoIChlcnJvcikge1xuICAgIHJldHVybiB7IHN0YXRlOiBcImVycm9yXCIsIGVycm9yOiBTdHJpbmcoZXJyb3IpIH1cbiAgfVxuXG4gIGNvbnN0IGxvZ2luQXVkaXQgPSByZWNvcmRTdWNjZXNzZnVsTG9naW4oY2xpZW50SXAsIGVtYWlsKVxuICBpZiAobG9naW5BdWRpdC5ub3RpZnlTdXNwaWNpb3VzTG9naW4pIHtcbiAgICBzZW5kU3VzcGljaW91c0xvZ2luQWxlcnRFbWFpbCh7XG4gICAgICB0bzogZW1haWwsXG4gICAgICBjbGllbnRJcCxcbiAgICAgIGZhaWxlZEF0dGVtcHRzOiBsb2dpbkF1ZGl0LnByZXZpb3VzRmFpbHVyZXMsXG4gICAgfSkuY2F0Y2goKCkgPT4ge30pXG4gIH1cblxuICByZXR1cm4geyBzdGF0ZTogXCJzdWNjZXNzXCIgfVxufVxuXG4vLyBDb25maXJtcyBhIGN1c3RvbWVyJ3MgZW1haWwgdXNpbmcgdGhlIHRva2VuIGZyb20gdGhlIHZlcmlmaWNhdGlvbiBsaW5rLlxuLy9cbi8vIFRoZSBjb25maXJtIHJvdXRlIGRvZXNuJ3QgcmVxdWlyZSBhdXRoZW50aWNhdGlvbiwgc28gdGhpcyB3b3JrcyBldmVuIHdoZW4gdGhlXG4vLyBjdXN0b21lciBvcGVucyB0aGUgbGluayBvbiBhIGRpZmZlcmVudCBkZXZpY2UgdGhhbiB0aGUgb25lIHRoZXkgc2lnbmVkIHVwIG9uLlxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGNvbmZpcm1FbWFpbFZlcmlmaWNhdGlvbihcbiAgdG9rZW46IHN0cmluZyxcbiAgZW1haWw/OiBzdHJpbmdcbik6IFByb21pc2U8eyBzdWNjZXNzOiBib29sZWFuOyBlcnJvcj86IHN0cmluZyB9PiB7XG4gIHRyeSB7XG4gICAgYXdhaXQgc2RrLmF1dGgudmVyaWZpY2F0aW9uLmNvbmZpcm0oeyBjb2RlOiB0b2tlbiB9KVxuXG4gICAgY29uc3QgcGVuZGluZyA9IGF3YWl0IGdldFBlbmRpbmdDdXN0b21lcigpXG4gICAgY29uc3QgdGFyZ2V0RW1haWwgPSBlbWFpbCB8fCBwZW5kaW5nPy5lbWFpbFxuXG4gICAgaWYgKHRhcmdldEVtYWlsKSB7XG4gICAgICBhd2FpdCBzZXRFbWFpbFZlcmlmaWVkKHRhcmdldEVtYWlsKVxuICAgIH1cblxuICAgIGlmIChwZW5kaW5nICYmIHBlbmRpbmcuZW1haWwgJiYgcGVuZGluZy5wYXNzd29yZCkge1xuICAgICAgYXdhaXQgY29tcGxldGVMb2dpbihwZW5kaW5nLmVtYWlsLCBwZW5kaW5nLnBhc3N3b3JkKVxuICAgIH1cblxuICAgIHJldHVybiB7IHN1Y2Nlc3M6IHRydWUgfVxuICB9IGNhdGNoIChlcnJvcikge1xuICAgIHJldHVybiB7IHN1Y2Nlc3M6IGZhbHNlLCBlcnJvcjogU3RyaW5nKGVycm9yKSB9XG4gIH1cbn1cblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHJlcXVlc3RQYXNzd29yZFJlc2V0KFxuICBfY3VycmVudFN0YXRlOiB1bmtub3duLFxuICBmb3JtRGF0YTogRm9ybURhdGFcbik6IFByb21pc2U8eyBzdWNjZXNzOiBib29sZWFuOyBlbWFpbD86IHN0cmluZzsgZXJyb3I/OiBzdHJpbmcgfT4ge1xuICBjb25zdCBlbWFpbCA9IGZvcm1EYXRhLmdldChcImVtYWlsXCIpIGFzIHN0cmluZ1xuICBpZiAoIWVtYWlsIHx8ICFlbWFpbC5pbmNsdWRlcyhcIkBcIikpIHtcbiAgICByZXR1cm4geyBzdWNjZXNzOiBmYWxzZSwgZXJyb3I6IFwiUGxlYXNlIGVudGVyIGEgdmFsaWQgZW1haWwgYWRkcmVzcy5cIiB9XG4gIH1cblxuICBjb25zdCBjbGllbnRJcCA9IGF3YWl0IGdldEF1dGhDbGllbnRJcCgpXG4gIGNvbnN0IHJhdGVMaW1pdCA9IGNoZWNrUGFzc3dvcmRSZXNldFJhdGUoY2xpZW50SXAsIGVtYWlsKVxuICBpZiAoIXJhdGVMaW1pdC5hbGxvd2VkKSB7XG4gICAgcmV0dXJuIHsgc3VjY2VzczogZmFsc2UsIGVycm9yOiByYXRlTGltaXQubWVzc2FnZSB9XG4gIH1cblxuICB0cnkge1xuICAgIGF3YWl0IHNkay5hdXRoLnJlc2V0UGFzc3dvcmQoXCJjdXN0b21lclwiLCBcImVtYWlscGFzc1wiLCB7IGlkZW50aWZpZXI6IGVtYWlsIH0pXG4gIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgY29uc29sZS5sb2coXCJNZWR1c2EgcmVzZXRQYXNzd29yZCBjYWxsOlwiLCBlcnJvcilcbiAgfVxuXG4gIHJldHVybiB7IHN1Y2Nlc3M6IHRydWUsIGVtYWlsIH1cbn1cblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHJlc2V0UGFzc3dvcmRXaXRoVG9rZW4oXG4gIF9jdXJyZW50U3RhdGU6IHVua25vd24sXG4gIGZvcm1EYXRhOiBGb3JtRGF0YVxuKTogUHJvbWlzZTx7IHN1Y2Nlc3M6IGJvb2xlYW47IGVycm9yPzogc3RyaW5nIH0+IHtcbiAgY29uc3QgcGFzc3dvcmQgPSBmb3JtRGF0YS5nZXQoXCJwYXNzd29yZFwiKSBhcyBzdHJpbmdcbiAgY29uc3QgdG9rZW4gPSBmb3JtRGF0YS5nZXQoXCJ0b2tlblwiKSBhcyBzdHJpbmdcblxuICBpZiAoIXBhc3N3b3JkIHx8IHBhc3N3b3JkLnRyaW0oKS5sZW5ndGggPCA2KSB7XG4gICAgcmV0dXJuIHsgc3VjY2VzczogZmFsc2UsIGVycm9yOiBcIlBhc3N3b3JkIG11c3QgYmUgYXQgbGVhc3QgNiBjaGFyYWN0ZXJzLlwiIH1cbiAgfVxuXG4gIHRyeSB7XG4gICAgaWYgKHRva2VuKSB7XG4gICAgICBhd2FpdCBzZGsuYXV0aC51cGRhdGVQcm92aWRlcihcImN1c3RvbWVyXCIsIFwiZW1haWxwYXNzXCIsIHsgcGFzc3dvcmQgfSwgdG9rZW4pXG4gICAgfVxuICAgIHJldHVybiB7IHN1Y2Nlc3M6IHRydWUgfVxuICB9IGNhdGNoIChlcnJvcikge1xuICAgIHJldHVybiB7IHN1Y2Nlc3M6IGZhbHNlLCBlcnJvcjogU3RyaW5nKGVycm9yKSB9XG4gIH1cbn1cblxuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gc2lnbm91dChjb3VudHJ5Q29kZTogc3RyaW5nKSB7XG4gIGF3YWl0IHNkay5hdXRoLmxvZ291dCgpXG5cbiAgYXdhaXQgcmVtb3ZlQXV0aFRva2VuKClcblxuICBjb25zdCBjdXN0b21lckNhY2hlVGFnID0gYXdhaXQgZ2V0Q2FjaGVUYWcoXCJjdXN0b21lcnNcIilcbiAgcmV2YWxpZGF0ZVRhZyhjdXN0b21lckNhY2hlVGFnKVxuXG4gIGF3YWl0IHJlbW92ZUNhcnRJZCgpXG5cbiAgY29uc3QgY2FydENhY2hlVGFnID0gYXdhaXQgZ2V0Q2FjaGVUYWcoXCJjYXJ0c1wiKVxuICByZXZhbGlkYXRlVGFnKGNhcnRDYWNoZVRhZylcblxuICByZWRpcmVjdChgLyR7Y291bnRyeUNvZGV9L2FjY291bnRgKVxufVxuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gdHJhbnNmZXJDYXJ0KCkge1xuICBjb25zdCBjYXJ0SWQgPSBhd2FpdCBnZXRDYXJ0SWQoKVxuXG4gIGlmICghY2FydElkKSB7XG4gICAgcmV0dXJuXG4gIH1cblxuICBjb25zdCBoZWFkZXJzID0gYXdhaXQgZ2V0QXV0aEhlYWRlcnMoKVxuXG4gIGF3YWl0IHNkay5zdG9yZS5jYXJ0LnRyYW5zZmVyQ2FydChjYXJ0SWQsIHt9LCBoZWFkZXJzKVxuXG4gIGNvbnN0IGNhcnRDYWNoZVRhZyA9IGF3YWl0IGdldENhY2hlVGFnKFwiY2FydHNcIilcbiAgcmV2YWxpZGF0ZVRhZyhjYXJ0Q2FjaGVUYWcpXG59XG5cbmV4cG9ydCBjb25zdCBhZGRDdXN0b21lckFkZHJlc3MgPSBhc3luYyAoXG4gIGN1cnJlbnRTdGF0ZTogUmVjb3JkPHN0cmluZywgdW5rbm93bj4sXG4gIGZvcm1EYXRhOiBGb3JtRGF0YVxuKTogUHJvbWlzZTx7IHN1Y2Nlc3M6IGJvb2xlYW47IGVycm9yOiBzdHJpbmcgfCBudWxsIH0+ID0+IHtcbiAgY29uc3QgaXNEZWZhdWx0QmlsbGluZyA9IChjdXJyZW50U3RhdGUuaXNEZWZhdWx0QmlsbGluZyBhcyBib29sZWFuKSB8fCBmYWxzZVxuICBjb25zdCBpc0RlZmF1bHRTaGlwcGluZyA9IChjdXJyZW50U3RhdGUuaXNEZWZhdWx0U2hpcHBpbmcgYXMgYm9vbGVhbikgfHwgZmFsc2VcblxuICBjb25zdCBhZGRyZXNzID0ge1xuICAgIGZpcnN0X25hbWU6IGZvcm1EYXRhLmdldChcImZpcnN0X25hbWVcIikgYXMgc3RyaW5nLFxuICAgIGxhc3RfbmFtZTogZm9ybURhdGEuZ2V0KFwibGFzdF9uYW1lXCIpIGFzIHN0cmluZyxcbiAgICBjb21wYW55OiBmb3JtRGF0YS5nZXQoXCJjb21wYW55XCIpIGFzIHN0cmluZyxcbiAgICBhZGRyZXNzXzE6IGZvcm1EYXRhLmdldChcImFkZHJlc3NfMVwiKSBhcyBzdHJpbmcsXG4gICAgYWRkcmVzc18yOiBmb3JtRGF0YS5nZXQoXCJhZGRyZXNzXzJcIikgYXMgc3RyaW5nLFxuICAgIGNpdHk6IGZvcm1EYXRhLmdldChcImNpdHlcIikgYXMgc3RyaW5nLFxuICAgIHBvc3RhbF9jb2RlOiBmb3JtRGF0YS5nZXQoXCJwb3N0YWxfY29kZVwiKSBhcyBzdHJpbmcsXG4gICAgcHJvdmluY2U6IGZvcm1EYXRhLmdldChcInByb3ZpbmNlXCIpIGFzIHN0cmluZyxcbiAgICBjb3VudHJ5X2NvZGU6IGZvcm1EYXRhLmdldChcImNvdW50cnlfY29kZVwiKSBhcyBzdHJpbmcsXG4gICAgcGhvbmU6IGZvcm1EYXRhLmdldChcInBob25lXCIpIGFzIHN0cmluZyxcbiAgICBpc19kZWZhdWx0X2JpbGxpbmc6IGlzRGVmYXVsdEJpbGxpbmcsXG4gICAgaXNfZGVmYXVsdF9zaGlwcGluZzogaXNEZWZhdWx0U2hpcHBpbmcsXG4gIH1cblxuICBjb25zdCBoZWFkZXJzID0ge1xuICAgIC4uLihhd2FpdCBnZXRBdXRoSGVhZGVycygpKSxcbiAgfVxuXG4gIHJldHVybiBzZGsuc3RvcmUuY3VzdG9tZXJcbiAgICAuY3JlYXRlQWRkcmVzcyhhZGRyZXNzLCB7fSwgaGVhZGVycylcbiAgICAudGhlbihhc3luYyAoKSA9PiB7XG4gICAgICBjb25zdCBjdXN0b21lckNhY2hlVGFnID0gYXdhaXQgZ2V0Q2FjaGVUYWcoXCJjdXN0b21lcnNcIilcbiAgICAgIHJldmFsaWRhdGVUYWcoY3VzdG9tZXJDYWNoZVRhZylcbiAgICAgIHJldHVybiB7IHN1Y2Nlc3M6IHRydWUsIGVycm9yOiBudWxsIH1cbiAgICB9KVxuICAgIC5jYXRjaCgoZXJyKSA9PiB7XG4gICAgICByZXR1cm4geyBzdWNjZXNzOiBmYWxzZSwgZXJyb3I6IGVyci50b1N0cmluZygpIH1cbiAgICB9KVxufVxuXG5leHBvcnQgY29uc3QgZGVsZXRlQ3VzdG9tZXJBZGRyZXNzID0gYXN5bmMgKFxuICBhZGRyZXNzSWQ6IHN0cmluZ1xuKTogUHJvbWlzZTx2b2lkPiA9PiB7XG4gIGNvbnN0IGhlYWRlcnMgPSB7XG4gICAgLi4uKGF3YWl0IGdldEF1dGhIZWFkZXJzKCkpLFxuICB9XG5cbiAgYXdhaXQgc2RrLnN0b3JlLmN1c3RvbWVyXG4gICAgLmRlbGV0ZUFkZHJlc3MoYWRkcmVzc0lkLCBoZWFkZXJzKVxuICAgIC50aGVuKGFzeW5jICgpID0+IHtcbiAgICAgIGNvbnN0IGN1c3RvbWVyQ2FjaGVUYWcgPSBhd2FpdCBnZXRDYWNoZVRhZyhcImN1c3RvbWVyc1wiKVxuICAgICAgcmV2YWxpZGF0ZVRhZyhjdXN0b21lckNhY2hlVGFnKVxuICAgICAgcmV0dXJuIHsgc3VjY2VzczogdHJ1ZSwgZXJyb3I6IG51bGwgfVxuICAgIH0pXG4gICAgLmNhdGNoKChlcnIpID0+IHtcbiAgICAgIHJldHVybiB7IHN1Y2Nlc3M6IGZhbHNlLCBlcnJvcjogZXJyLnRvU3RyaW5nKCkgfVxuICAgIH0pXG59XG5cbmV4cG9ydCBjb25zdCB1cGRhdGVDdXN0b21lckFkZHJlc3MgPSBhc3luYyAoXG4gIGN1cnJlbnRTdGF0ZTogUmVjb3JkPHN0cmluZywgdW5rbm93bj4sXG4gIGZvcm1EYXRhOiBGb3JtRGF0YVxuKTogUHJvbWlzZTx7IHN1Y2Nlc3M6IGJvb2xlYW47IGVycm9yOiBzdHJpbmcgfCBudWxsIH0+ID0+IHtcbiAgY29uc3QgYWRkcmVzc0lkID1cbiAgICAoY3VycmVudFN0YXRlLmFkZHJlc3NJZCBhcyBzdHJpbmcpIHx8IChmb3JtRGF0YS5nZXQoXCJhZGRyZXNzSWRcIikgYXMgc3RyaW5nKVxuXG4gIGlmICghYWRkcmVzc0lkKSB7XG4gICAgcmV0dXJuIHsgc3VjY2VzczogZmFsc2UsIGVycm9yOiBcIkFkZHJlc3MgSUQgaXMgcmVxdWlyZWRcIiB9XG4gIH1cblxuICBjb25zdCBhZGRyZXNzID0ge1xuICAgIGZpcnN0X25hbWU6IGZvcm1EYXRhLmdldChcImZpcnN0X25hbWVcIikgYXMgc3RyaW5nLFxuICAgIGxhc3RfbmFtZTogZm9ybURhdGEuZ2V0KFwibGFzdF9uYW1lXCIpIGFzIHN0cmluZyxcbiAgICBjb21wYW55OiBmb3JtRGF0YS5nZXQoXCJjb21wYW55XCIpIGFzIHN0cmluZyxcbiAgICBhZGRyZXNzXzE6IGZvcm1EYXRhLmdldChcImFkZHJlc3NfMVwiKSBhcyBzdHJpbmcsXG4gICAgYWRkcmVzc18yOiBmb3JtRGF0YS5nZXQoXCJhZGRyZXNzXzJcIikgYXMgc3RyaW5nLFxuICAgIGNpdHk6IGZvcm1EYXRhLmdldChcImNpdHlcIikgYXMgc3RyaW5nLFxuICAgIHBvc3RhbF9jb2RlOiBmb3JtRGF0YS5nZXQoXCJwb3N0YWxfY29kZVwiKSBhcyBzdHJpbmcsXG4gICAgcHJvdmluY2U6IGZvcm1EYXRhLmdldChcInByb3ZpbmNlXCIpIGFzIHN0cmluZyxcbiAgICBjb3VudHJ5X2NvZGU6IGZvcm1EYXRhLmdldChcImNvdW50cnlfY29kZVwiKSBhcyBzdHJpbmcsXG4gIH0gYXMgSHR0cFR5cGVzLlN0b3JlVXBkYXRlQ3VzdG9tZXJBZGRyZXNzXG5cbiAgY29uc3QgcGhvbmUgPSBmb3JtRGF0YS5nZXQoXCJwaG9uZVwiKSBhcyBzdHJpbmdcblxuICBpZiAocGhvbmUpIHtcbiAgICBhZGRyZXNzLnBob25lID0gcGhvbmVcbiAgfVxuXG4gIGNvbnN0IGhlYWRlcnMgPSB7XG4gICAgLi4uKGF3YWl0IGdldEF1dGhIZWFkZXJzKCkpLFxuICB9XG5cbiAgcmV0dXJuIHNkay5zdG9yZS5jdXN0b21lclxuICAgIC51cGRhdGVBZGRyZXNzKGFkZHJlc3NJZCwgYWRkcmVzcywge30sIGhlYWRlcnMpXG4gICAgLnRoZW4oYXN5bmMgKCkgPT4ge1xuICAgICAgY29uc3QgY3VzdG9tZXJDYWNoZVRhZyA9IGF3YWl0IGdldENhY2hlVGFnKFwiY3VzdG9tZXJzXCIpXG4gICAgICByZXZhbGlkYXRlVGFnKGN1c3RvbWVyQ2FjaGVUYWcpXG4gICAgICByZXR1cm4geyBzdWNjZXNzOiB0cnVlLCBlcnJvcjogbnVsbCB9XG4gICAgfSlcbiAgICAuY2F0Y2goKGVycikgPT4ge1xuICAgICAgcmV0dXJuIHsgc3VjY2VzczogZmFsc2UsIGVycm9yOiBlcnIudG9TdHJpbmcoKSB9XG4gICAgfSlcbn1cbiJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoid1NBaUpzQiJ9
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/apps/storefront/src/modules/account/components/account-ui/index.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AccountField",
    ()=>AccountField,
    "AccountSelect",
    ()=>AccountSelect,
    "EmptyState",
    ()=>EmptyState,
    "FormMessage",
    ()=>FormMessage,
    "GhostButton",
    ()=>GhostButton,
    "PrimaryButton",
    ()=>PrimaryButton,
    "SectionHeading",
    ()=>SectionHeading
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$storefront$2f$src$2f$modules$2f$common$2f$components$2f$localized$2d$client$2d$link$2f$index$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/storefront/src/modules/common/components/localized-client-link/index.tsx [app-client] (ecmascript)");
;
;
function AccountField(param) {
    let { label, error, className, hint, ...props } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
        className: "block ".concat(className !== null && className !== void 0 ? className : ""),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "eyebrow text-[10px] text-muted-foreground uppercase tracking-[0.14em] font-medium",
                children: label
            }, void 0, false, {
                fileName: "[project]/apps/storefront/src/modules/account/components/account-ui/index.tsx",
                lineNumber: 17,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                ...props,
                className: "mt-2 w-full border bg-background px-4 py-3 text-sm outline-none transition placeholder:text-muted-foreground/60 focus:border-foreground ".concat(error ? "border-red-500" : "border-border")
            }, void 0, false, {
                fileName: "[project]/apps/storefront/src/modules/account/components/account-ui/index.tsx",
                lineNumber: 18,
                columnNumber: 7
            }, this),
            error ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "mt-1.5 block text-xs text-red-500",
                children: error
            }, void 0, false, {
                fileName: "[project]/apps/storefront/src/modules/account/components/account-ui/index.tsx",
                lineNumber: 25,
                columnNumber: 9
            }, this) : hint ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "mt-1.5 block text-xs text-muted-foreground",
                children: hint
            }, void 0, false, {
                fileName: "[project]/apps/storefront/src/modules/account/components/account-ui/index.tsx",
                lineNumber: 27,
                columnNumber: 9
            }, this) : null
        ]
    }, void 0, true, {
        fileName: "[project]/apps/storefront/src/modules/account/components/account-ui/index.tsx",
        lineNumber: 16,
        columnNumber: 5
    }, this);
}
_c = AccountField;
function AccountSelect(param) {
    let { label, className, ...props } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
        className: "block ".concat(className !== null && className !== void 0 ? className : ""),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "eyebrow text-[10px] text-muted-foreground uppercase tracking-[0.14em] font-medium",
                children: label
            }, void 0, false, {
                fileName: "[project]/apps/storefront/src/modules/account/components/account-ui/index.tsx",
                lineNumber: 40,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                ...props,
                className: "mt-2 w-full border border-border bg-background px-4 py-3 text-sm outline-none transition focus:border-foreground"
            }, void 0, false, {
                fileName: "[project]/apps/storefront/src/modules/account/components/account-ui/index.tsx",
                lineNumber: 41,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/apps/storefront/src/modules/account/components/account-ui/index.tsx",
        lineNumber: 39,
        columnNumber: 5
    }, this);
}
_c1 = AccountSelect;
function PrimaryButton(param) {
    let { children, className, ...props } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        ...props,
        className: "inline-flex items-center justify-center gap-2 bg-foreground text-background px-8 py-3.5 text-[11px] uppercase tracking-[0.22em] font-medium transition hover:bg-signal disabled:cursor-not-allowed disabled:opacity-50 ".concat(className !== null && className !== void 0 ? className : ""),
        children: children
    }, void 0, false, {
        fileName: "[project]/apps/storefront/src/modules/account/components/account-ui/index.tsx",
        lineNumber: 55,
        columnNumber: 5
    }, this);
}
_c2 = PrimaryButton;
function GhostButton(param) {
    let { children, className, ...props } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        ...props,
        className: "inline-flex items-center justify-center gap-2 border-2 border-black bg-white px-6 py-2.5 text-[11px] font-bold uppercase tracking-[0.2em] text-black transition hover:bg-black hover:text-white ".concat(className !== null && className !== void 0 ? className : ""),
        children: children
    }, void 0, false, {
        fileName: "[project]/apps/storefront/src/modules/account/components/account-ui/index.tsx",
        lineNumber: 70,
        columnNumber: 5
    }, this);
}
_c3 = GhostButton;
function SectionHeading(param) {
    let { eyebrow, title, description, action } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex flex-wrap items-end justify-between gap-5 border-b border-border pb-6",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    eyebrow ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "eyebrow text-black text-xs uppercase tracking-[0.18em] font-bold",
                        children: eyebrow
                    }, void 0, false, {
                        fileName: "[project]/apps/storefront/src/modules/account/components/account-ui/index.tsx",
                        lineNumber: 93,
                        columnNumber: 20
                    }, this) : null,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                        className: "mt-3 font-sans text-[30px] md:text-[40px] font-bold text-black leading-tight",
                        children: title
                    }, void 0, false, {
                        fileName: "[project]/apps/storefront/src/modules/account/components/account-ui/index.tsx",
                        lineNumber: 94,
                        columnNumber: 9
                    }, this),
                    description ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-3 max-w-xl text-[14px] text-black font-medium leading-relaxed",
                        children: description
                    }, void 0, false, {
                        fileName: "[project]/apps/storefront/src/modules/account/components/account-ui/index.tsx",
                        lineNumber: 96,
                        columnNumber: 11
                    }, this) : null
                ]
            }, void 0, true, {
                fileName: "[project]/apps/storefront/src/modules/account/components/account-ui/index.tsx",
                lineNumber: 92,
                columnNumber: 7
            }, this),
            action
        ]
    }, void 0, true, {
        fileName: "[project]/apps/storefront/src/modules/account/components/account-ui/index.tsx",
        lineNumber: 91,
        columnNumber: 5
    }, this);
}
_c4 = SectionHeading;
function EmptyState(param) {
    let { title, body, cta } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "border border-border bg-paper/60 px-8 py-16 text-center",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                className: "font-display text-2xl",
                children: title
            }, void 0, false, {
                fileName: "[project]/apps/storefront/src/modules/account/components/account-ui/index.tsx",
                lineNumber: 117,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "mx-auto mt-3 max-w-sm text-sm text-muted-foreground leading-relaxed",
                children: body
            }, void 0, false, {
                fileName: "[project]/apps/storefront/src/modules/account/components/account-ui/index.tsx",
                lineNumber: 118,
                columnNumber: 7
            }, this),
            cta ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$storefront$2f$src$2f$modules$2f$common$2f$components$2f$localized$2d$client$2d$link$2f$index$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                href: cta.to,
                className: "mt-8 inline-flex bg-foreground px-8 py-3.5 text-[11px] uppercase tracking-[0.22em] text-background transition hover:bg-signal",
                children: cta.label
            }, void 0, false, {
                fileName: "[project]/apps/storefront/src/modules/account/components/account-ui/index.tsx",
                lineNumber: 120,
                columnNumber: 9
            }, this) : null
        ]
    }, void 0, true, {
        fileName: "[project]/apps/storefront/src/modules/account/components/account-ui/index.tsx",
        lineNumber: 116,
        columnNumber: 5
    }, this);
}
_c5 = EmptyState;
function FormMessage(param) {
    let { tone, children } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
        role: "status",
        className: "border px-4 py-3 text-sm font-sans ".concat(tone === "error" ? "border-red-500/40 bg-red-500/5 text-red-600" : "border-emerald-500/40 bg-emerald-500/5 text-emerald-600"),
        children: children
    }, void 0, false, {
        fileName: "[project]/apps/storefront/src/modules/account/components/account-ui/index.tsx",
        lineNumber: 133,
        columnNumber: 5
    }, this);
}
_c6 = FormMessage;
var _c, _c1, _c2, _c3, _c4, _c5, _c6;
__turbopack_context__.k.register(_c, "AccountField");
__turbopack_context__.k.register(_c1, "AccountSelect");
__turbopack_context__.k.register(_c2, "PrimaryButton");
__turbopack_context__.k.register(_c3, "GhostButton");
__turbopack_context__.k.register(_c4, "SectionHeading");
__turbopack_context__.k.register(_c5, "EmptyState");
__turbopack_context__.k.register(_c6, "FormMessage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/apps/storefront/src/modules/products/components/acquire-auth-modal/index.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>AcquireAuthModal
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.mjs [app-client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$lock$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Lock$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/lock.mjs [app-client] (ecmascript) <export default as Lock>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2d$check$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShieldCheck$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/shield-check.mjs [app-client] (ecmascript) <export default as ShieldCheck>");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$storefront$2f$src$2f$lib$2f$data$2f$data$3a$f21802__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__ = __turbopack_context__.i("[project]/apps/storefront/src/lib/data/data:f21802 [app-client] (ecmascript) <text/javascript>");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$storefront$2f$src$2f$lib$2f$data$2f$data$3a$228545__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__ = __turbopack_context__.i("[project]/apps/storefront/src/lib/data/data:228545 [app-client] (ecmascript) <text/javascript>");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$storefront$2f$src$2f$modules$2f$account$2f$components$2f$account$2d$ui$2f$index$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/storefront/src/modules/account/components/account-ui/index.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$storefront$2f$src$2f$modules$2f$common$2f$components$2f$localized$2d$client$2d$link$2f$index$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/storefront/src/modules/common/components/localized-client-link/index.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
function AcquireAuthModal(param) {
    let { isOpen, onClose, onSuccess, watchTitle, countryCode: _countryCode, productHandle } = param;
    _s();
    const [view, setView] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("login");
    const [isSubmitting, setIsSubmitting] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [errorMessage, setErrorMessage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [successMessage, setSuccessMessage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AcquireAuthModal.useEffect": ()=>{
            const handleKeyDown = {
                "AcquireAuthModal.useEffect.handleKeyDown": (e)=>{
                    if (e.key === "Escape") onClose();
                }
            }["AcquireAuthModal.useEffect.handleKeyDown"];
            if (isOpen) {
                document.body.style.overflow = "hidden";
                window.addEventListener("keydown", handleKeyDown);
            }
            return ({
                "AcquireAuthModal.useEffect": ()=>{
                    document.body.style.overflow = "unset";
                    window.removeEventListener("keydown", handleKeyDown);
                }
            })["AcquireAuthModal.useEffect"];
        }
    }["AcquireAuthModal.useEffect"], [
        isOpen,
        onClose
    ]);
    if (!isOpen) return null;
    const handleLoginSubmit = async (e)=>{
        e.preventDefault();
        setIsSubmitting(true);
        setErrorMessage(null);
        setSuccessMessage(null);
        const formData = new FormData(e.currentTarget);
        try {
            const result = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$storefront$2f$src$2f$lib$2f$data$2f$data$3a$f21802__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__["login"])(null, formData);
            if ((result === null || result === void 0 ? void 0 : result.state) === "error") {
                setErrorMessage(result.error);
                setIsSubmitting(false);
            } else if ((result === null || result === void 0 ? void 0 : result.state) === "verification_required") {
                setSuccessMessage("A verification link was sent to ".concat(result.email, ". Please verify your email."));
                setIsSubmitting(false);
            } else if ((result === null || result === void 0 ? void 0 : result.state) === "success") {
                setSuccessMessage("Authentication successful. Adding timepiece to your bag…");
                await onSuccess();
            }
        } catch (err) {
            setErrorMessage(err instanceof Error ? err.message : "An unexpected error occurred during sign in.");
            setIsSubmitting(false);
        }
    };
    const handleRegisterSubmit = async (e)=>{
        e.preventDefault();
        setIsSubmitting(true);
        setErrorMessage(null);
        setSuccessMessage(null);
        const formData = new FormData(e.currentTarget);
        try {
            const result = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$storefront$2f$src$2f$lib$2f$data$2f$data$3a$228545__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__["signup"])(null, formData);
            if ((result === null || result === void 0 ? void 0 : result.state) === "error") {
                setErrorMessage(result.error);
                setIsSubmitting(false);
            }
        } catch (err) {
            setErrorMessage(err instanceof Error ? err.message : "An unexpected error occurred during registration.");
            setIsSubmitting(false);
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "fixed inset-0 z-[100] flex items-center justify-center bg-black/75 backdrop-blur-sm p-4 overflow-y-auto",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "relative w-full max-w-md bg-background border border-border shadow-2xl p-6 md:p-8 my-8 transition-all",
            onClick: (e)=>e.stopPropagation(),
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    type: "button",
                    onClick: onClose,
                    "aria-label": "Close modal",
                    className: "absolute top-4 right-4 p-2 text-muted-foreground hover:text-foreground transition-colors",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                        className: "size-5"
                    }, void 0, false, {
                        fileName: "[project]/apps/storefront/src/modules/products/components/acquire-auth-modal/index.tsx",
                        lineNumber: 104,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/apps/storefront/src/modules/products/components/acquire-auth-modal/index.tsx",
                    lineNumber: 98,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "border-b border-border pb-5 mb-6 text-center",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mx-auto flex size-12 items-center justify-center rounded-full bg-paper border border-border mb-3",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$lock$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Lock$3e$__["Lock"], {
                                className: "size-5 text-foreground stroke-[1.5]"
                            }, void 0, false, {
                                fileName: "[project]/apps/storefront/src/modules/products/components/acquire-auth-modal/index.tsx",
                                lineNumber: 110,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/apps/storefront/src/modules/products/components/acquire-auth-modal/index.tsx",
                            lineNumber: 109,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "eyebrow text-[10px] text-signal font-bold uppercase tracking-[0.2em]",
                            children: "Client Authentication Required"
                        }, void 0, false, {
                            fileName: "[project]/apps/storefront/src/modules/products/components/acquire-auth-modal/index.tsx",
                            lineNumber: 112,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            className: "font-display text-2xl mt-1 text-foreground",
                            children: view === "login" ? "Sign in to Acquire" : "Create Client Account"
                        }, void 0, false, {
                            fileName: "[project]/apps/storefront/src/modules/products/components/acquire-auth-modal/index.tsx",
                            lineNumber: 115,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "mt-2 text-xs text-muted-foreground leading-relaxed",
                            children: [
                                "To reserve ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "font-semibold text-foreground",
                                    children: [
                                        '"',
                                        watchTitle,
                                        '"'
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/apps/storefront/src/modules/products/components/acquire-auth-modal/index.tsx",
                                    lineNumber: 119,
                                    columnNumber: 24
                                }, this),
                                " and ensure insured delivery across Pakistan, please sign in to your client account."
                            ]
                        }, void 0, true, {
                            fileName: "[project]/apps/storefront/src/modules/products/components/acquire-auth-modal/index.tsx",
                            lineNumber: 118,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/apps/storefront/src/modules/products/components/acquire-auth-modal/index.tsx",
                    lineNumber: 108,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex border border-border mb-6",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            onClick: ()=>{
                                setView("login");
                                setErrorMessage(null);
                                setSuccessMessage(null);
                            },
                            className: "flex-1 py-2.5 text-[11px] font-bold uppercase tracking-[0.16em] transition-colors ".concat(view === "login" ? "bg-foreground text-background" : "bg-paper text-muted-foreground hover:text-foreground"),
                            children: "Sign In"
                        }, void 0, false, {
                            fileName: "[project]/apps/storefront/src/modules/products/components/acquire-auth-modal/index.tsx",
                            lineNumber: 125,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            onClick: ()=>{
                                setView("register");
                                setErrorMessage(null);
                                setSuccessMessage(null);
                            },
                            className: "flex-1 py-2.5 text-[11px] font-bold uppercase tracking-[0.16em] transition-colors ".concat(view === "register" ? "bg-foreground text-background" : "bg-paper text-muted-foreground hover:text-foreground"),
                            children: "Register"
                        }, void 0, false, {
                            fileName: "[project]/apps/storefront/src/modules/products/components/acquire-auth-modal/index.tsx",
                            lineNumber: 140,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/apps/storefront/src/modules/products/components/acquire-auth-modal/index.tsx",
                    lineNumber: 124,
                    columnNumber: 9
                }, this),
                errorMessage && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mb-4",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$storefront$2f$src$2f$modules$2f$account$2f$components$2f$account$2d$ui$2f$index$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FormMessage"], {
                        tone: "error",
                        children: errorMessage
                    }, void 0, false, {
                        fileName: "[project]/apps/storefront/src/modules/products/components/acquire-auth-modal/index.tsx",
                        lineNumber: 160,
                        columnNumber: 13
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/apps/storefront/src/modules/products/components/acquire-auth-modal/index.tsx",
                    lineNumber: 159,
                    columnNumber: 11
                }, this),
                successMessage && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mb-4",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$storefront$2f$src$2f$modules$2f$account$2f$components$2f$account$2d$ui$2f$index$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FormMessage"], {
                        tone: "success",
                        children: successMessage
                    }, void 0, false, {
                        fileName: "[project]/apps/storefront/src/modules/products/components/acquire-auth-modal/index.tsx",
                        lineNumber: 165,
                        columnNumber: 13
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/apps/storefront/src/modules/products/components/acquire-auth-modal/index.tsx",
                    lineNumber: 164,
                    columnNumber: 11
                }, this),
                view === "login" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                    onSubmit: handleLoginSubmit,
                    className: "space-y-4",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$storefront$2f$src$2f$modules$2f$account$2f$components$2f$account$2d$ui$2f$index$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AccountField"], {
                            label: "Email Address",
                            type: "email",
                            name: "email",
                            autoComplete: "email",
                            required: true,
                            placeholder: "client@dialcalibre.com"
                        }, void 0, false, {
                            fileName: "[project]/apps/storefront/src/modules/products/components/acquire-auth-modal/index.tsx",
                            lineNumber: 172,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$storefront$2f$src$2f$modules$2f$account$2f$components$2f$account$2d$ui$2f$index$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AccountField"], {
                                    label: "Password",
                                    type: "password",
                                    name: "password",
                                    autoComplete: "current-password",
                                    required: true,
                                    placeholder: "••••••••"
                                }, void 0, false, {
                                    fileName: "[project]/apps/storefront/src/modules/products/components/acquire-auth-modal/index.tsx",
                                    lineNumber: 182,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mt-2 text-right",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$storefront$2f$src$2f$modules$2f$common$2f$components$2f$localized$2d$client$2d$link$2f$index$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        href: "/forgot-password",
                                        className: "text-[11px] text-muted-foreground hover:text-foreground underline",
                                        children: "Forgot password?"
                                    }, void 0, false, {
                                        fileName: "[project]/apps/storefront/src/modules/products/components/acquire-auth-modal/index.tsx",
                                        lineNumber: 191,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/apps/storefront/src/modules/products/components/acquire-auth-modal/index.tsx",
                                    lineNumber: 190,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/apps/storefront/src/modules/products/components/acquire-auth-modal/index.tsx",
                            lineNumber: 181,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$storefront$2f$src$2f$modules$2f$account$2f$components$2f$account$2d$ui$2f$index$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PrimaryButton"], {
                            type: "submit",
                            disabled: isSubmitting,
                            className: "w-full mt-2",
                            children: isSubmitting ? "Authenticating…" : "Sign In & Acquire"
                        }, void 0, false, {
                            fileName: "[project]/apps/storefront/src/modules/products/components/acquire-auth-modal/index.tsx",
                            lineNumber: 200,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/apps/storefront/src/modules/products/components/acquire-auth-modal/index.tsx",
                    lineNumber: 171,
                    columnNumber: 11
                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                    onSubmit: handleRegisterSubmit,
                    className: "space-y-4",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "grid grid-cols-2 gap-3",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$storefront$2f$src$2f$modules$2f$account$2f$components$2f$account$2d$ui$2f$index$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AccountField"], {
                                    label: "First Name",
                                    type: "text",
                                    name: "first_name",
                                    required: true,
                                    placeholder: "Usama"
                                }, void 0, false, {
                                    fileName: "[project]/apps/storefront/src/modules/products/components/acquire-auth-modal/index.tsx",
                                    lineNumber: 211,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$storefront$2f$src$2f$modules$2f$account$2f$components$2f$account$2d$ui$2f$index$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AccountField"], {
                                    label: "Last Name",
                                    type: "text",
                                    name: "last_name",
                                    required: true,
                                    placeholder: "Khan"
                                }, void 0, false, {
                                    fileName: "[project]/apps/storefront/src/modules/products/components/acquire-auth-modal/index.tsx",
                                    lineNumber: 218,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/apps/storefront/src/modules/products/components/acquire-auth-modal/index.tsx",
                            lineNumber: 210,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$storefront$2f$src$2f$modules$2f$account$2f$components$2f$account$2d$ui$2f$index$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AccountField"], {
                            label: "Email Address",
                            type: "email",
                            name: "email",
                            required: true,
                            placeholder: "client@dialcalibre.com"
                        }, void 0, false, {
                            fileName: "[project]/apps/storefront/src/modules/products/components/acquire-auth-modal/index.tsx",
                            lineNumber: 227,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$storefront$2f$src$2f$modules$2f$account$2f$components$2f$account$2d$ui$2f$index$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AccountField"], {
                            label: "Phone Number",
                            type: "tel",
                            name: "phone",
                            required: true,
                            placeholder: "+92 300 1234567"
                        }, void 0, false, {
                            fileName: "[project]/apps/storefront/src/modules/products/components/acquire-auth-modal/index.tsx",
                            lineNumber: 235,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$storefront$2f$src$2f$modules$2f$account$2f$components$2f$account$2d$ui$2f$index$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AccountField"], {
                            label: "Password (min. 6 characters)",
                            type: "password",
                            name: "password",
                            required: true,
                            minLength: 6,
                            placeholder: "••••••••"
                        }, void 0, false, {
                            fileName: "[project]/apps/storefront/src/modules/products/components/acquire-auth-modal/index.tsx",
                            lineNumber: 243,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$storefront$2f$src$2f$modules$2f$account$2f$components$2f$account$2d$ui$2f$index$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PrimaryButton"], {
                            type: "submit",
                            disabled: isSubmitting,
                            className: "w-full mt-2",
                            children: isSubmitting ? "Creating Account…" : "Register & Acquire"
                        }, void 0, false, {
                            fileName: "[project]/apps/storefront/src/modules/products/components/acquire-auth-modal/index.tsx",
                            lineNumber: 252,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/apps/storefront/src/modules/products/components/acquire-auth-modal/index.tsx",
                    lineNumber: 209,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mt-6 pt-4 border-t border-border flex items-center justify-between text-[11px] text-muted-foreground",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center gap-1.5",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2d$check$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ShieldCheck$3e$__["ShieldCheck"], {
                                    className: "size-4 text-signal"
                                }, void 0, false, {
                                    fileName: "[project]/apps/storefront/src/modules/products/components/acquire-auth-modal/index.tsx",
                                    lineNumber: 265,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: "Secure 256-bit encryption"
                                }, void 0, false, {
                                    fileName: "[project]/apps/storefront/src/modules/products/components/acquire-auth-modal/index.tsx",
                                    lineNumber: 266,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/apps/storefront/src/modules/products/components/acquire-auth-modal/index.tsx",
                            lineNumber: 264,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$storefront$2f$src$2f$modules$2f$common$2f$components$2f$localized$2d$client$2d$link$2f$index$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            href: "/account?redirect=/products/".concat(productHandle),
                            className: "hover:text-foreground underline",
                            children: "Full Account Page →"
                        }, void 0, false, {
                            fileName: "[project]/apps/storefront/src/modules/products/components/acquire-auth-modal/index.tsx",
                            lineNumber: 268,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/apps/storefront/src/modules/products/components/acquire-auth-modal/index.tsx",
                    lineNumber: 263,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/apps/storefront/src/modules/products/components/acquire-auth-modal/index.tsx",
            lineNumber: 93,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/apps/storefront/src/modules/products/components/acquire-auth-modal/index.tsx",
        lineNumber: 92,
        columnNumber: 5
    }, this);
}
_s(AcquireAuthModal, "Wqmt+PVLbKOOqh919ss9i88D4Aw=");
_c = AcquireAuthModal;
var _c;
__turbopack_context__.k.register(_c, "AcquireAuthModal");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/apps/storefront/src/modules/products/components/product-actions/index.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ProductActions
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$storefront$2f$src$2f$lib$2f$data$2f$data$3a$7170f8__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__ = __turbopack_context__.i("[project]/apps/storefront/src/lib/data/data:7170f8 [app-client] (ecmascript) <text/javascript>");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$storefront$2f$src$2f$lib$2f$hooks$2f$use$2d$in$2d$view$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/storefront/src/lib/hooks/use-in-view.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$storefront$2f$src$2f$modules$2f$common$2f$components$2f$ui$2f$index$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/apps/storefront/src/modules/common/components/ui/index.tsx [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__clx$3e$__ = __turbopack_context__.i("[project]/node_modules/clsx/dist/clsx.mjs [app-client] (ecmascript) <export default as clx>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lodash$2f$isEqual$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lodash/isEqual.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$storefront$2f$src$2f$modules$2f$products$2f$components$2f$product$2d$price$2f$index$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/storefront/src/modules/products/components/product-price/index.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$storefront$2f$src$2f$modules$2f$products$2f$components$2f$product$2d$actions$2f$mobile$2d$actions$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/storefront/src/modules/products/components/product-actions/mobile-actions.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/heart.mjs [app-client] (ecmascript) <export default as Heart>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-right.mjs [app-client] (ecmascript) <export default as ArrowRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$storefront$2f$src$2f$modules$2f$common$2f$components$2f$localized$2d$client$2d$link$2f$index$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/storefront/src/modules/common/components/localized-client-link/index.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$storefront$2f$src$2f$lib$2f$util$2f$wishlist$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/storefront/src/lib/util/wishlist.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$storefront$2f$src$2f$lib$2f$util$2f$watch$2d$adapter$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/storefront/src/lib/util/watch-adapter.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$storefront$2f$src$2f$lib$2f$util$2f$get$2d$product$2d$price$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/storefront/src/lib/util/get-product-price.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$storefront$2f$src$2f$modules$2f$products$2f$components$2f$acquire$2d$auth$2d$modal$2f$index$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/storefront/src/modules/products/components/acquire-auth-modal/index.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
;
;
;
;
;
;
;
const optionsAsKeymap = (variantOptions)=>{
    return variantOptions === null || variantOptions === void 0 ? void 0 : variantOptions.reduce((acc, varopt)=>{
        if (varopt.option_id) acc[varopt.option_id] = varopt.value;
        return acc;
    }, {});
};
function ProductActions(param) {
    let { product, cart, customer, disabled } = param;
    _s();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"])();
    const searchParams = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSearchParams"])();
    const [options, setOptions] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({});
    const [isAdding, setIsAdding] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [showAuthModal, setShowAuthModal] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const countryCode = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useParams"])().countryCode;
    // If there is only 1 variant, preselect the options
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ProductActions.useEffect": ()=>{
            var _product_variants;
            if (((_product_variants = product.variants) === null || _product_variants === void 0 ? void 0 : _product_variants.length) === 1) {
                const variantOptions = optionsAsKeymap(product.variants[0].options);
                setOptions(variantOptions !== null && variantOptions !== void 0 ? variantOptions : {});
            }
        }
    }["ProductActions.useEffect"], [
        product.variants
    ]);
    const selectedVariant = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "ProductActions.useMemo[selectedVariant]": ()=>{
            if (!product.variants || product.variants.length === 0) {
                return;
            }
            return product.variants.find({
                "ProductActions.useMemo[selectedVariant]": (v)=>{
                    const variantOptions = optionsAsKeymap(v.options);
                    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lodash$2f$isEqual$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(variantOptions, options);
                }
            }["ProductActions.useMemo[selectedVariant]"]);
        }
    }["ProductActions.useMemo[selectedVariant]"], [
        product.variants,
        options
    ]);
    // update the options when a variant is selected
    const setOptionValue = (optionId, value)=>{
        setOptions((prev)=>({
                ...prev,
                [optionId]: value
            }));
    };
    //check if the selected options produce a valid variant
    const isValidVariant = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "ProductActions.useMemo[isValidVariant]": ()=>{
            var _product_variants;
            return (_product_variants = product.variants) === null || _product_variants === void 0 ? void 0 : _product_variants.some({
                "ProductActions.useMemo[isValidVariant]": (v)=>{
                    const variantOptions = optionsAsKeymap(v.options);
                    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lodash$2f$isEqual$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(variantOptions, options);
                }
            }["ProductActions.useMemo[isValidVariant]"]);
        }
    }["ProductActions.useMemo[isValidVariant]"], [
        product.variants,
        options
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ProductActions.useEffect": ()=>{
            var _product_variants;
            var _product_variants_length;
            // Only update URL with v_id if there are multiple variants
            if (((_product_variants_length = (_product_variants = product.variants) === null || _product_variants === void 0 ? void 0 : _product_variants.length) !== null && _product_variants_length !== void 0 ? _product_variants_length : 0) <= 1) return;
            const params = new URLSearchParams(searchParams.toString());
            const value = isValidVariant ? selectedVariant === null || selectedVariant === void 0 ? void 0 : selectedVariant.id : null;
            if (params.get("v_id") === value) {
                return;
            }
            if (value) {
                params.set("v_id", value);
            } else {
                params.delete("v_id");
            }
            router.replace(pathname + "?" + params.toString());
        }
    }["ProductActions.useEffect"], [
        selectedVariant,
        isValidVariant,
        product.variants
    ]);
    // check if the selected variant is in stock (1 piece per unique timepiece)
    const inStock = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "ProductActions.useMemo[inStock]": ()=>{
            if (!selectedVariant) {
                const watch = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$storefront$2f$src$2f$lib$2f$util$2f$watch$2d$adapter$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["adaptMedusaToWatch"])(product);
                return watch.inStock;
            }
            if (selectedVariant.allow_backorder) return true;
            if (selectedVariant.manage_inventory) {
                var _selectedVariant_inventory_quantity;
                return ((_selectedVariant_inventory_quantity = selectedVariant.inventory_quantity) !== null && _selectedVariant_inventory_quantity !== void 0 ? _selectedVariant_inventory_quantity : 0) > 0;
            }
            var _selectedVariant_inventory_quantity1;
            return ((_selectedVariant_inventory_quantity1 = selectedVariant.inventory_quantity) !== null && _selectedVariant_inventory_quantity1 !== void 0 ? _selectedVariant_inventory_quantity1 : 1) > 0;
        }
    }["ProductActions.useMemo[inStock]"], [
        selectedVariant,
        product
    ]);
    // Check if this timepiece is already in the client's bag
    const isAlreadyInCart = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "ProductActions.useMemo[isAlreadyInCart]": ()=>{
            var _cart_items;
            return !!(cart === null || cart === void 0 ? void 0 : (_cart_items = cart.items) === null || _cart_items === void 0 ? void 0 : _cart_items.some({
                "ProductActions.useMemo[isAlreadyInCart]": (i)=>i.variant_id === (selectedVariant === null || selectedVariant === void 0 ? void 0 : selectedVariant.id)
            }["ProductActions.useMemo[isAlreadyInCart]"]));
        }
    }["ProductActions.useMemo[isAlreadyInCart]"], [
        cart,
        selectedVariant
    ]);
    const actionsRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const inView = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$storefront$2f$src$2f$lib$2f$hooks$2f$use$2d$in$2d$view$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useIntersection"])(actionsRef, "0px");
    const meta = product.metadata || {};
    // add the selected variant to the cart, or navigate if already in cart
    const handleAddToCart = async ()=>{
        if (!(selectedVariant === null || selectedVariant === void 0 ? void 0 : selectedVariant.id) || !inStock) return null;
        // Strictly require customer authentication before acquiring/adding to cart
        if (!customer) {
            setShowAuthModal(true);
            return;
        }
        if (isAlreadyInCart) {
            router.push("/".concat(countryCode, "/cart"));
            return;
        }
        setIsAdding(true);
        try {
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$storefront$2f$src$2f$lib$2f$data$2f$data$3a$7170f8__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__["addToCart"])({
                variantId: selectedVariant.id,
                quantity: 1,
                countryCode
            });
            router.push("/".concat(countryCode, "/cart"));
        } catch (e) {
            console.warn("Could not add to cart:", e);
            router.push("/".concat(countryCode, "/cart"));
        } finally{
            setIsAdding(false);
        }
    };
    const [savedInWishlist, setSavedInWishlist] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ProductActions.useEffect": ()=>{
            setSavedInWishlist((0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$storefront$2f$src$2f$lib$2f$util$2f$wishlist$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isInWishlist"])(product.id || product.handle || ""));
            const checkWishlist = {
                "ProductActions.useEffect.checkWishlist": ()=>{
                    setSavedInWishlist((0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$storefront$2f$src$2f$lib$2f$util$2f$wishlist$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isInWishlist"])(product.id || product.handle || ""));
                }
            }["ProductActions.useEffect.checkWishlist"];
            window.addEventListener("dc_wishlist_updated", checkWishlist);
            return ({
                "ProductActions.useEffect": ()=>window.removeEventListener("dc_wishlist_updated", checkWishlist)
            })["ProductActions.useEffect"];
        }
    }["ProductActions.useEffect"], [
        product.id,
        product.handle
    ]);
    const handleToggleWishlist = ()=>{
        var _product_collection, _watch_metadata, _watch_metadata1;
        const watch = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$storefront$2f$src$2f$lib$2f$util$2f$watch$2d$adapter$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["adaptMedusaToWatch"])(product);
        const { cheapestPrice } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$storefront$2f$src$2f$lib$2f$util$2f$get$2d$product$2d$price$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getProductPrice"])({
            product
        });
        const priceText = (cheapestPrice === null || cheapestPrice === void 0 ? void 0 : cheapestPrice.calculated_price) || watch.price;
        const added = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$storefront$2f$src$2f$lib$2f$util$2f$wishlist$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toggleWishlistItem"])({
            id: product.id,
            handle: product.handle || "",
            title: watch.name || product.title || "",
            maison: watch.maison || meta.maison || ((_product_collection = product.collection) === null || _product_collection === void 0 ? void 0 : _product_collection.title),
            price: priceText,
            image: watch.image || product.thumbnail || undefined,
            reference: watch.reference,
            year: (_watch_metadata = watch.metadata) === null || _watch_metadata === void 0 ? void 0 : _watch_metadata.year,
            condition: ((_watch_metadata1 = watch.metadata) === null || _watch_metadata1 === void 0 ? void 0 : _watch_metadata1.condition) || watch.tag
        });
        setSavedInWishlist(added);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex flex-col gap-y-4",
            ref: actionsRef,
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$storefront$2f$src$2f$modules$2f$products$2f$components$2f$product$2d$price$2f$index$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    product: product,
                    variant: selectedVariant
                }, void 0, false, {
                    fileName: "[project]/apps/storefront/src/modules/products/components/product-actions/index.tsx",
                    lineNumber: 195,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mt-1",
                    "data-testid": "product-options",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "eyebrow text-[10px] text-black uppercase tracking-widest font-bold",
                            children: "Configuration"
                        }, void 0, false, {
                            fileName: "[project]/apps/storefront/src/modules/products/components/product-actions/index.tsx",
                            lineNumber: 198,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mt-2 flex flex-wrap gap-2",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "border-2 border-black px-4 py-2 text-xs font-bold text-black bg-white",
                                children: (selectedVariant === null || selectedVariant === void 0 ? void 0 : selectedVariant.title) && selectedVariant.title !== "Default Title" && selectedVariant.title !== "Default Timepiece" ? selectedVariant.title : "As pictured"
                            }, void 0, false, {
                                fileName: "[project]/apps/storefront/src/modules/products/components/product-actions/index.tsx",
                                lineNumber: 200,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/apps/storefront/src/modules/products/components/product-actions/index.tsx",
                            lineNumber: 199,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/apps/storefront/src/modules/products/components/product-actions/index.tsx",
                    lineNumber: 197,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-center gap-2",
                    children: !inStock ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-2.5 p-2.5 bg-neutral-100 border border-neutral-300 w-full",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "bg-black text-white px-2.5 py-0.5 text-[10px] font-extrabold tracking-[0.2em] uppercase",
                                children: "SOLD"
                            }, void 0, false, {
                                fileName: "[project]/apps/storefront/src/modules/products/components/product-actions/index.tsx",
                                lineNumber: 213,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-[12px] tracking-[0.14em] uppercase text-black font-bold",
                                children: "Archived · This timepiece has been acquired"
                            }, void 0, false, {
                                fileName: "[project]/apps/storefront/src/modules/products/components/product-actions/index.tsx",
                                lineNumber: 216,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/apps/storefront/src/modules/products/components/product-actions/index.tsx",
                        lineNumber: 212,
                        columnNumber: 13
                    }, this) : isAlreadyInCart ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-[12px] tracking-[0.14em] uppercase text-black font-bold flex items-center gap-1.5",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "size-2 rounded-full bg-black inline-block animate-pulse"
                            }, void 0, false, {
                                fileName: "[project]/apps/storefront/src/modules/products/components/product-actions/index.tsx",
                                lineNumber: 222,
                                columnNumber: 15
                            }, this),
                            "Already in your bag (1 unique piece reserved)"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/apps/storefront/src/modules/products/components/product-actions/index.tsx",
                        lineNumber: 221,
                        columnNumber: 13
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-[12px] tracking-[0.14em] uppercase text-black font-bold flex items-center gap-1.5",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "size-2 rounded-full bg-emerald-600 inline-block animate-pulse"
                            }, void 0, false, {
                                fileName: "[project]/apps/storefront/src/modules/products/components/product-actions/index.tsx",
                                lineNumber: 227,
                                columnNumber: 15
                            }, this),
                            "Unique piece available (1 in stock)"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/apps/storefront/src/modules/products/components/product-actions/index.tsx",
                        lineNumber: 226,
                        columnNumber: 13
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/apps/storefront/src/modules/products/components/product-actions/index.tsx",
                    lineNumber: 210,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-center gap-2",
                    children: [
                        !inStock ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex-1 h-12 bg-neutral-100 border-2 border-black flex items-center justify-center gap-2.5 select-none shadow-sm",
                            "data-testid": "add-product-button",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "w-2.5 h-2.5 rounded-full bg-red-600 inline-block"
                                }, void 0, false, {
                                    fileName: "[project]/apps/storefront/src/modules/products/components/product-actions/index.tsx",
                                    lineNumber: 239,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "text-black font-extrabold uppercase tracking-[0.25em] text-xs",
                                    children: "SOLD OUT"
                                }, void 0, false, {
                                    fileName: "[project]/apps/storefront/src/modules/products/components/product-actions/index.tsx",
                                    lineNumber: 240,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/apps/storefront/src/modules/products/components/product-actions/index.tsx",
                            lineNumber: 235,
                            columnNumber: 13
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$storefront$2f$src$2f$modules$2f$common$2f$components$2f$ui$2f$index$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Button"], {
                            onClick: handleAddToCart,
                            disabled: isAdding,
                            variant: "primary",
                            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__clx$3e$__["clx"])("flex-1 h-12 border-none rounded-none uppercase tracking-[0.22em] text-[11px] font-medium transition-colors cursor-pointer", isAlreadyInCart ? "bg-neutral-900 hover:bg-black text-white" : "bg-black hover:bg-neutral-800 text-white"),
                            isLoading: isAdding,
                            "data-testid": "add-product-button",
                            children: isAdding ? "Adding to bag..." : isAlreadyInCart ? "Already In Bag — View Cart" : "Acquire timepiece"
                        }, void 0, false, {
                            fileName: "[project]/apps/storefront/src/modules/products/components/product-actions/index.tsx",
                            lineNumber: 245,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            onClick: handleToggleWishlist,
                            "aria-label": savedInWishlist ? "Remove from wishlist" : "Add to wishlist",
                            title: savedInWishlist ? "Saved in Wishlist" : "Save to Wishlist",
                            className: "size-12 flex items-center justify-center border-2 border-black bg-white hover:bg-neutral-100 transition-colors shrink-0",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__["Heart"], {
                                className: "size-5 stroke-[1.8] ".concat(savedInWishlist ? "fill-black text-black" : "text-black")
                            }, void 0, false, {
                                fileName: "[project]/apps/storefront/src/modules/products/components/product-actions/index.tsx",
                                lineNumber: 273,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/apps/storefront/src/modules/products/components/product-actions/index.tsx",
                            lineNumber: 266,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/apps/storefront/src/modules/products/components/product-actions/index.tsx",
                    lineNumber: 233,
                    columnNumber: 9
                }, this),
                meta.condition || meta.boxAndPapers || meta.imperfections ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mt-2 border-2 border-neutral-300 bg-white",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "border-b border-neutral-300 px-4 py-2.5 text-[10px] tracking-[0.18em] uppercase text-black font-extrabold",
                            children: "Condition & completeness"
                        }, void 0, false, {
                            fileName: "[project]/apps/storefront/src/modules/products/components/product-actions/index.tsx",
                            lineNumber: 279,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dl", {
                            className: "px-4 text-xs divide-y divide-neutral-200",
                            children: [
                                meta.condition ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-baseline justify-between py-2.5",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                            className: "text-[11px] tracking-[0.14em] uppercase text-black font-bold",
                                            children: "Condition"
                                        }, void 0, false, {
                                            fileName: "[project]/apps/storefront/src/modules/products/components/product-actions/index.tsx",
                                            lineNumber: 285,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                            className: "text-right text-black font-bold",
                                            children: String(meta.condition)
                                        }, void 0, false, {
                                            fileName: "[project]/apps/storefront/src/modules/products/components/product-actions/index.tsx",
                                            lineNumber: 286,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/apps/storefront/src/modules/products/components/product-actions/index.tsx",
                                    lineNumber: 284,
                                    columnNumber: 17
                                }, this) : null,
                                meta.boxAndPapers ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-baseline justify-between py-2.5",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                            className: "text-[11px] tracking-[0.14em] uppercase text-black font-bold",
                                            children: "Box and papers"
                                        }, void 0, false, {
                                            fileName: "[project]/apps/storefront/src/modules/products/components/product-actions/index.tsx",
                                            lineNumber: 291,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                            className: "text-right text-black font-bold",
                                            children: String(meta.boxAndPapers)
                                        }, void 0, false, {
                                            fileName: "[project]/apps/storefront/src/modules/products/components/product-actions/index.tsx",
                                            lineNumber: 292,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/apps/storefront/src/modules/products/components/product-actions/index.tsx",
                                    lineNumber: 290,
                                    columnNumber: 17
                                }, this) : null,
                                meta.imperfections ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-baseline justify-between py-2.5 gap-4",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                            className: "text-[11px] tracking-[0.14em] uppercase text-black font-bold shrink-0",
                                            children: "Noted"
                                        }, void 0, false, {
                                            fileName: "[project]/apps/storefront/src/modules/products/components/product-actions/index.tsx",
                                            lineNumber: 297,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                            className: "text-right text-black text-[11px] leading-snug font-bold",
                                            children: String(meta.imperfections)
                                        }, void 0, false, {
                                            fileName: "[project]/apps/storefront/src/modules/products/components/product-actions/index.tsx",
                                            lineNumber: 298,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/apps/storefront/src/modules/products/components/product-actions/index.tsx",
                                    lineNumber: 296,
                                    columnNumber: 17
                                }, this) : null
                            ]
                        }, void 0, true, {
                            fileName: "[project]/apps/storefront/src/modules/products/components/product-actions/index.tsx",
                            lineNumber: 282,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/apps/storefront/src/modules/products/components/product-actions/index.tsx",
                    lineNumber: 278,
                    columnNumber: 11
                }, this) : null,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "text-[11px] leading-relaxed text-black font-medium mt-1",
                    children: "Insured delivery across Pakistan. Condition is described as observed; ask us for further images before you commit."
                }, void 0, false, {
                    fileName: "[project]/apps/storefront/src/modules/products/components/product-actions/index.tsx",
                    lineNumber: 305,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mt-4 border-2 border-neutral-300 bg-neutral-50 p-4 transition hover:border-black",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center justify-between gap-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "text-[10px] tracking-[0.2em] uppercase font-bold text-black",
                                    children: "Private Consultation"
                                }, void 0, false, {
                                    fileName: "[project]/apps/storefront/src/modules/products/components/product-actions/index.tsx",
                                    lineNumber: 312,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "text-[10px] uppercase tracking-wider text-black font-semibold",
                                    children: "Video / Call"
                                }, void 0, false, {
                                    fileName: "[project]/apps/storefront/src/modules/products/components/product-actions/index.tsx",
                                    lineNumber: 315,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/apps/storefront/src/modules/products/components/product-actions/index.tsx",
                            lineNumber: 311,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-xs text-black mt-1.5 leading-snug font-medium",
                            children: "Inspect this specific watch closely with our specialist before making your decision."
                        }, void 0, false, {
                            fileName: "[project]/apps/storefront/src/modules/products/components/product-actions/index.tsx",
                            lineNumber: 319,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$storefront$2f$src$2f$modules$2f$common$2f$components$2f$localized$2d$client$2d$link$2f$index$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            href: "/book-appointment?watch=".concat(product.handle),
                            className: "mt-3 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-black hover:underline transition-colors",
                            children: [
                                "Book an appointment to review",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                    className: "size-3.5 stroke-[2]"
                                }, void 0, false, {
                                    fileName: "[project]/apps/storefront/src/modules/products/components/product-actions/index.tsx",
                                    lineNumber: 327,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/apps/storefront/src/modules/products/components/product-actions/index.tsx",
                            lineNumber: 322,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/apps/storefront/src/modules/products/components/product-actions/index.tsx",
                    lineNumber: 310,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$storefront$2f$src$2f$modules$2f$products$2f$components$2f$product$2d$actions$2f$mobile$2d$actions$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    product: product,
                    variant: selectedVariant,
                    options: options,
                    updateOptions: setOptionValue,
                    inStock: inStock,
                    handleAddToCart: handleAddToCart,
                    isAdding: isAdding,
                    show: !inView,
                    optionsDisabled: !!disabled || isAdding
                }, void 0, false, {
                    fileName: "[project]/apps/storefront/src/modules/products/components/product-actions/index.tsx",
                    lineNumber: 331,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$storefront$2f$src$2f$modules$2f$products$2f$components$2f$acquire$2d$auth$2d$modal$2f$index$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    isOpen: showAuthModal,
                    onClose: ()=>setShowAuthModal(false),
                    onSuccess: async ()=>{
                        if (!(selectedVariant === null || selectedVariant === void 0 ? void 0 : selectedVariant.id) || !inStock) return;
                        try {
                            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$storefront$2f$src$2f$lib$2f$data$2f$data$3a$7170f8__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$text$2f$javascript$3e$__["addToCart"])({
                                variantId: selectedVariant.id,
                                quantity: 1,
                                countryCode
                            });
                            router.push("/".concat(countryCode, "/cart"));
                        } catch (e) {
                            console.warn("Could not add to cart after login:", e);
                            router.push("/".concat(countryCode, "/cart"));
                        }
                    },
                    watchTitle: product.title || "Timepiece",
                    countryCode: countryCode,
                    productHandle: product.handle || ""
                }, void 0, false, {
                    fileName: "[project]/apps/storefront/src/modules/products/components/product-actions/index.tsx",
                    lineNumber: 343,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/apps/storefront/src/modules/products/components/product-actions/index.tsx",
            lineNumber: 194,
            columnNumber: 7
        }, this)
    }, void 0, false);
}
_s(ProductActions, "Uqr8AHm4bfCjAf7LDJmE0FEIQvs=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSearchParams"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useParams"],
        __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$storefront$2f$src$2f$lib$2f$hooks$2f$use$2d$in$2d$view$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useIntersection"]
    ];
});
_c = ProductActions;
var _c;
__turbopack_context__.k.register(_c, "ProductActions");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/apps/storefront/src/modules/products/components/product-tabs/index.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$storefront$2f$src$2f$lib$2f$util$2f$watch$2d$adapter$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/storefront/src/lib/util/watch-adapter.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
function Spec(param) {
    let { label, value } = param;
    if (!value) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex items-baseline justify-between gap-6 border-b border-neutral-300 py-3",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                className: "text-[11px] tracking-[0.14em] uppercase text-black font-extrabold",
                children: label
            }, void 0, false, {
                fileName: "[project]/apps/storefront/src/modules/products/components/product-tabs/index.tsx",
                lineNumber: 15,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                className: "text-right text-sm font-bold text-black",
                children: value
            }, void 0, false, {
                fileName: "[project]/apps/storefront/src/modules/products/components/product-tabs/index.tsx",
                lineNumber: 16,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/apps/storefront/src/modules/products/components/product-tabs/index.tsx",
        lineNumber: 14,
        columnNumber: 5
    }, this);
}
_c = Spec;
const ProductTabs = (param)=>{
    let { product } = param;
    _s();
    const [tab, setTab] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("info");
    const watch = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$storefront$2f$src$2f$lib$2f$util$2f$watch$2d$adapter$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["adaptMedusaToWatch"])(product);
    const meta = watch.metadata;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-wrap gap-8 border-b-2 border-neutral-200",
                children: [
                    [
                        "info",
                        "Product information"
                    ],
                    [
                        "details",
                        "Watch details"
                    ],
                    [
                        "shipping",
                        "Shipping & delivery"
                    ]
                ].map((param)=>{
                    let [key, label] = param;
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: ()=>setTab(key),
                        className: "-mb-[2px] border-b-2 pb-4 text-[11px] tracking-[0.18em] uppercase transition ".concat(tab === key ? "border-black text-black font-extrabold" : "border-transparent text-neutral-600 font-bold hover:text-black"),
                        children: label
                    }, key, false, {
                        fileName: "[project]/apps/storefront/src/modules/products/components/product-tabs/index.tsx",
                        lineNumber: 36,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0));
                })
            }, void 0, false, {
                fileName: "[project]/apps/storefront/src/modules/products/components/product-tabs/index.tsx",
                lineNumber: 28,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid gap-12 pt-10 md:grid-cols-2 md:gap-20",
                children: [
                    tab === "info" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        className: "text-2xl md:text-3xl font-sans font-bold text-black tracking-tight",
                                        children: "About this timepiece"
                                    }, void 0, false, {
                                        fileName: "[project]/apps/storefront/src/modules/products/components/product-tabs/index.tsx",
                                        lineNumber: 54,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "mt-5 text-sm leading-relaxed text-black font-medium whitespace-pre-line",
                                        children: product.description || "A pristine timepiece examined and verified by our watch specialists."
                                    }, void 0, false, {
                                        fileName: "[project]/apps/storefront/src/modules/products/components/product-tabs/index.tsx",
                                        lineNumber: 55,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/apps/storefront/src/modules/products/components/product-tabs/index.tsx",
                                lineNumber: 53,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dl", {
                                className: "border-t border-neutral-300",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Spec, {
                                        label: "Condition",
                                        value: meta.condition
                                    }, void 0, false, {
                                        fileName: "[project]/apps/storefront/src/modules/products/components/product-tabs/index.tsx",
                                        lineNumber: 60,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Spec, {
                                        label: "Known imperfections",
                                        value: meta.imperfections
                                    }, void 0, false, {
                                        fileName: "[project]/apps/storefront/src/modules/products/components/product-tabs/index.tsx",
                                        lineNumber: 61,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Spec, {
                                        label: "Box and papers",
                                        value: meta.boxAndPapers
                                    }, void 0, false, {
                                        fileName: "[project]/apps/storefront/src/modules/products/components/product-tabs/index.tsx",
                                        lineNumber: 62,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/apps/storefront/src/modules/products/components/product-tabs/index.tsx",
                                lineNumber: 59,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true) : null,
                    tab === "details" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        className: "text-2xl md:text-3xl font-sans font-bold text-black tracking-tight",
                                        children: "Specifications"
                                    }, void 0, false, {
                                        fileName: "[project]/apps/storefront/src/modules/products/components/product-tabs/index.tsx",
                                        lineNumber: 70,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "mt-5 text-sm leading-relaxed text-black font-medium",
                                        children: "Recorded during our examination of this individual watch. Where a field is not listed, we have not been able to confirm it."
                                    }, void 0, false, {
                                        fileName: "[project]/apps/storefront/src/modules/products/components/product-tabs/index.tsx",
                                        lineNumber: 71,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/apps/storefront/src/modules/products/components/product-tabs/index.tsx",
                                lineNumber: 69,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dl", {
                                className: "border-t border-neutral-300",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Spec, {
                                        label: "Maison",
                                        value: watch.maison
                                    }, void 0, false, {
                                        fileName: "[project]/apps/storefront/src/modules/products/components/product-tabs/index.tsx",
                                        lineNumber: 76,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Spec, {
                                        label: "Reference",
                                        value: watch.reference
                                    }, void 0, false, {
                                        fileName: "[project]/apps/storefront/src/modules/products/components/product-tabs/index.tsx",
                                        lineNumber: 77,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Spec, {
                                        label: "Approximate year",
                                        value: meta.year
                                    }, void 0, false, {
                                        fileName: "[project]/apps/storefront/src/modules/products/components/product-tabs/index.tsx",
                                        lineNumber: 78,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Spec, {
                                        label: "Movement",
                                        value: meta.movement
                                    }, void 0, false, {
                                        fileName: "[project]/apps/storefront/src/modules/products/components/product-tabs/index.tsx",
                                        lineNumber: 79,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Spec, {
                                        label: "Case size",
                                        value: meta.caseSize
                                    }, void 0, false, {
                                        fileName: "[project]/apps/storefront/src/modules/products/components/product-tabs/index.tsx",
                                        lineNumber: 80,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Spec, {
                                        label: "Material",
                                        value: meta.material
                                    }, void 0, false, {
                                        fileName: "[project]/apps/storefront/src/modules/products/components/product-tabs/index.tsx",
                                        lineNumber: 81,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Spec, {
                                        label: "Origin",
                                        value: meta.origin
                                    }, void 0, false, {
                                        fileName: "[project]/apps/storefront/src/modules/products/components/product-tabs/index.tsx",
                                        lineNumber: 82,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/apps/storefront/src/modules/products/components/product-tabs/index.tsx",
                                lineNumber: 75,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true) : null,
                    tab === "shipping" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        className: "text-2xl md:text-3xl font-sans font-bold text-black tracking-tight",
                                        children: "Shipping & delivery"
                                    }, void 0, false, {
                                        fileName: "[project]/apps/storefront/src/modules/products/components/product-tabs/index.tsx",
                                        lineNumber: 90,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "mt-5 text-sm leading-relaxed text-black font-medium",
                                        children: "Timepieces are dispatched with insured courier across Pakistan (3 to 7 working days) with doorstep Cash on Delivery (COD)."
                                    }, void 0, false, {
                                        fileName: "[project]/apps/storefront/src/modules/products/components/product-tabs/index.tsx",
                                        lineNumber: 91,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/apps/storefront/src/modules/products/components/product-tabs/index.tsx",
                                lineNumber: 89,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "space-y-4 text-sm leading-relaxed text-black font-medium",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        children: "Every watch is individually timed, examined, and photographed before dispatch. You inspect the parcel at your doorstep and settle payment via cash with the courier representative."
                                    }, void 0, false, {
                                        fileName: "[project]/apps/storefront/src/modules/products/components/product-tabs/index.tsx",
                                        lineNumber: 96,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        children: "Each piece is offered as an authenticated pre-owned timepiece in the condition described. To ensure complete confidence prior to placing an order, clients can book a live 1-on-1 video inspection with our horological team. All sales are final upon delivery acceptance."
                                    }, void 0, false, {
                                        fileName: "[project]/apps/storefront/src/modules/products/components/product-tabs/index.tsx",
                                        lineNumber: 99,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/apps/storefront/src/modules/products/components/product-tabs/index.tsx",
                                lineNumber: 95,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true) : null
                ]
            }, void 0, true, {
                fileName: "[project]/apps/storefront/src/modules/products/components/product-tabs/index.tsx",
                lineNumber: 50,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/apps/storefront/src/modules/products/components/product-tabs/index.tsx",
        lineNumber: 27,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_s(ProductTabs, "/z7cwq/cgWhy71SCLYcub/vG8R4=");
_c1 = ProductTabs;
const __TURBOPACK__default__export__ = ProductTabs;
var _c, _c1;
__turbopack_context__.k.register(_c, "Spec");
__turbopack_context__.k.register(_c1, "ProductTabs");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/apps/storefront/src/modules/common/components/wishlist-card-button/index.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>WishlistCardButton
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/heart.mjs [app-client] (ecmascript) <export default as Heart>");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$storefront$2f$src$2f$lib$2f$util$2f$wishlist$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/storefront/src/lib/util/wishlist.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
function WishlistCardButton(param) {
    let { item } = param;
    _s();
    const [saved, setSaved] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "WishlistCardButton.useEffect": ()=>{
            setSaved((0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$storefront$2f$src$2f$lib$2f$util$2f$wishlist$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isInWishlist"])(item.id || item.handle));
            const handleUpdate = {
                "WishlistCardButton.useEffect.handleUpdate": ()=>setSaved((0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$storefront$2f$src$2f$lib$2f$util$2f$wishlist$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isInWishlist"])(item.id || item.handle))
            }["WishlistCardButton.useEffect.handleUpdate"];
            window.addEventListener("dc_wishlist_updated", handleUpdate);
            return ({
                "WishlistCardButton.useEffect": ()=>window.removeEventListener("dc_wishlist_updated", handleUpdate)
            })["WishlistCardButton.useEffect"];
        }
    }["WishlistCardButton.useEffect"], [
        item.id,
        item.handle
    ]);
    const handleClick = (e)=>{
        e.preventDefault();
        e.stopPropagation();
        const nowSaved = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$storefront$2f$src$2f$lib$2f$util$2f$wishlist$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toggleWishlistItem"])(item);
        setSaved(nowSaved);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        type: "button",
        "aria-label": saved ? "Remove from wishlist" : "Add to wishlist",
        title: saved ? "Saved in Wishlist" : "Save to Wishlist",
        onClick: handleClick,
        className: "absolute right-3 top-3 z-10 grid size-9 place-items-center transition duration-300 ".concat(saved ? "bg-background text-foreground opacity-100 shadow-sm border border-border" : "bg-background/80 text-foreground opacity-0 group-hover:opacity-100 hover:bg-background border border-border"),
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__["Heart"], {
            className: "size-4 stroke-[1.5] ".concat(saved ? "fill-foreground text-foreground" : "text-foreground")
        }, void 0, false, {
            fileName: "[project]/apps/storefront/src/modules/common/components/wishlist-card-button/index.tsx",
            lineNumber: 36,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/apps/storefront/src/modules/common/components/wishlist-card-button/index.tsx",
        lineNumber: 25,
        columnNumber: 5
    }, this);
}
_s(WishlistCardButton, "M48KdlVlabPFOo8SE1/bjqzCdHM=");
_c = WishlistCardButton;
var _c;
__turbopack_context__.k.register(_c, "WishlistCardButton");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=apps_storefront_src_db0de154._.js.map