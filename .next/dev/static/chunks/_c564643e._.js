(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/lib/utils.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "cn",
    ()=>cn
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/clsx/dist/clsx.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/tailwind-merge/dist/bundle-mjs.mjs [app-client] (ecmascript)");
;
;
function cn(...inputs) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["twMerge"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clsx"])(inputs));
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/ui/background-ripple-effect.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "BackgroundRippleEffect",
    ()=>BackgroundRippleEffect
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
const BackgroundRippleEffect = (t0)=>{
    _s();
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(10);
    if ($[0] !== "341ff23a90008c8fb7f092b07b50f18f19d3d064efca8c2dd1a3d928ede489ae") {
        for(let $i = 0; $i < 10; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "341ff23a90008c8fb7f092b07b50f18f19d3d064efca8c2dd1a3d928ede489ae";
    }
    const { rows: t1, cols: t2, cellSize: t3 } = t0;
    const rows = t1 === undefined ? 8 : t1;
    const cols = t2 === undefined ? 27 : t2;
    const cellSize = t3 === undefined ? 56 : t3;
    const [clickedCell, setClickedCell] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [rippleKey, setRippleKey] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    let t4;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t4 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("absolute inset-0 h-full w-full", "[--cell-border-color:var(--color-neutral-300)] [--cell-fill-color:var(--color-neutral-100)] [--cell-shadow-color:var(--color-neutral-500)]", "dark:[--cell-border-color:var(--color-neutral-700)] dark:[--cell-fill-color:var(--color-neutral-900)] dark:[--cell-shadow-color:var(--color-neutral-800)]");
        $[1] = t4;
    } else {
        t4 = $[1];
    }
    let t5;
    if ($[2] === Symbol.for("react.memo_cache_sentinel")) {
        t5 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "pointer-events-none absolute inset-0 z-[2] h-full w-full overflow-hidden"
        }, void 0, false, {
            fileName: "[project]/components/ui/background-ripple-effect.tsx",
            lineNumber: 34,
            columnNumber: 10
        }, ("TURBOPACK compile-time value", void 0));
        $[2] = t5;
    } else {
        t5 = $[2];
    }
    const t6 = `base-${rippleKey}`;
    let t7;
    if ($[3] === Symbol.for("react.memo_cache_sentinel")) {
        t7 = (row, col)=>{
            setClickedCell({
                row,
                col
            });
            setRippleKey(_temp);
        };
        $[3] = t7;
    } else {
        t7 = $[3];
    }
    let t8;
    if ($[4] !== cellSize || $[5] !== clickedCell || $[6] !== cols || $[7] !== rows || $[8] !== t6) {
        t8 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            ref: ref,
            className: t4,
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative h-auto w-auto overflow-hidden",
                children: [
                    t5,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(DivGrid, {
                        className: "mask-radial-from-20% mask-radial-at-top opacity-600",
                        rows: rows,
                        cols: cols,
                        cellSize: cellSize,
                        borderColor: "var(--cell-border-color)",
                        fillColor: "var(--cell-fill-color)",
                        clickedCell: clickedCell,
                        onCellClick: t7,
                        interactive: true
                    }, t6, false, {
                        fileName: "[project]/components/ui/background-ripple-effect.tsx",
                        lineNumber: 55,
                        columnNumber: 100
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/components/ui/background-ripple-effect.tsx",
                lineNumber: 55,
                columnNumber: 40
            }, ("TURBOPACK compile-time value", void 0))
        }, void 0, false, {
            fileName: "[project]/components/ui/background-ripple-effect.tsx",
            lineNumber: 55,
            columnNumber: 10
        }, ("TURBOPACK compile-time value", void 0));
        $[4] = cellSize;
        $[5] = clickedCell;
        $[6] = cols;
        $[7] = rows;
        $[8] = t6;
        $[9] = t8;
    } else {
        t8 = $[9];
    }
    return t8;
};
_s(BackgroundRippleEffect, "mmm3HCJ51NOqo3LewPa0lxjkBzQ=");
_c = BackgroundRippleEffect;
const DivGrid = (t0)=>{
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(23);
    if ($[0] !== "341ff23a90008c8fb7f092b07b50f18f19d3d064efca8c2dd1a3d928ede489ae") {
        for(let $i = 0; $i < 23; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "341ff23a90008c8fb7f092b07b50f18f19d3d064efca8c2dd1a3d928ede489ae";
    }
    const { className, rows: t1, cols: t2, cellSize: t3, borderColor: t4, fillColor: t5, clickedCell: t6, onCellClick: t7, interactive: t8 } = t0;
    const rows = t1 === undefined ? 7 : t1;
    const cols = t2 === undefined ? 30 : t2;
    const cellSize = t3 === undefined ? 56 : t3;
    const borderColor = t4 === undefined ? "#3f3f46" : t4;
    const fillColor = t5 === undefined ? "rgba(14,165,233,0.3)" : t5;
    const clickedCell = t6 === undefined ? null : t6;
    const onCellClick = t7 === undefined ? _temp2 : t7;
    const interactive = t8 === undefined ? true : t8;
    let t9;
    if ($[1] !== cols || $[2] !== rows) {
        t9 = Array.from({
            length: rows * cols
        }, _temp3);
        $[1] = cols;
        $[2] = rows;
        $[3] = t9;
    } else {
        t9 = $[3];
    }
    const cells = t9;
    const t10 = `repeat(${cols}, ${cellSize}px)`;
    const t11 = `repeat(${rows}, ${cellSize}px)`;
    const t12 = cols * cellSize;
    const t13 = rows * cellSize;
    let t14;
    if ($[4] !== t10 || $[5] !== t11 || $[6] !== t12 || $[7] !== t13) {
        t14 = {
            display: "grid",
            gridTemplateColumns: t10,
            gridTemplateRows: t11,
            width: t12,
            height: t13,
            marginInline: "auto"
        };
        $[4] = t10;
        $[5] = t11;
        $[6] = t12;
        $[7] = t13;
        $[8] = t14;
    } else {
        t14 = $[8];
    }
    const gridStyle = t14;
    let t15;
    if ($[9] !== className) {
        t15 = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("relative z-[3]", className);
        $[9] = className;
        $[10] = t15;
    } else {
        t15 = $[10];
    }
    let t16;
    if ($[11] !== borderColor || $[12] !== cells || $[13] !== clickedCell || $[14] !== cols || $[15] !== fillColor || $[16] !== interactive || $[17] !== onCellClick) {
        t16 = cells.map((idx_0)=>{
            const rowIdx = Math.floor(idx_0 / cols);
            const colIdx = idx_0 % cols;
            const distance = clickedCell ? Math.hypot(clickedCell.row - rowIdx, clickedCell.col - colIdx) : 0;
            const delay = clickedCell ? Math.max(0, distance * 55) : 0;
            const duration = 200 + distance * 80;
            const style = clickedCell ? {
                "--delay": `${delay}ms`,
                "--duration": `${duration}ms`
            } : {};
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("cell relative border-[0.5px] opacity-40 transition-opacity duration-150 will-change-transform hover:opacity-80 dark:shadow-[0px_0px_40px_1px_var(--cell-shadow-color)_inset]", clickedCell && "animate-cell-ripple [animation-fill-mode:none]", !interactive && "pointer-events-none"),
                style: {
                    backgroundColor: fillColor,
                    borderColor,
                    ...style
                },
                onClick: interactive ? ()=>onCellClick?.(rowIdx, colIdx) : undefined
            }, idx_0, false, {
                fileName: "[project]/components/ui/background-ripple-effect.tsx",
                lineNumber: 167,
                columnNumber: 14
            }, ("TURBOPACK compile-time value", void 0));
        });
        $[11] = borderColor;
        $[12] = cells;
        $[13] = clickedCell;
        $[14] = cols;
        $[15] = fillColor;
        $[16] = interactive;
        $[17] = onCellClick;
        $[18] = t16;
    } else {
        t16 = $[18];
    }
    let t17;
    if ($[19] !== gridStyle || $[20] !== t15 || $[21] !== t16) {
        t17 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: t15,
            style: gridStyle,
            children: t16
        }, void 0, false, {
            fileName: "[project]/components/ui/background-ripple-effect.tsx",
            lineNumber: 186,
            columnNumber: 11
        }, ("TURBOPACK compile-time value", void 0));
        $[19] = gridStyle;
        $[20] = t15;
        $[21] = t16;
        $[22] = t17;
    } else {
        t17 = $[22];
    }
    return t17;
};
_c1 = DivGrid;
function _temp(k) {
    return k + 1;
}
function _temp2() {}
function _temp3(_, idx) {
    return idx;
}
var _c, _c1;
__turbopack_context__.k.register(_c, "BackgroundRippleEffect");
__turbopack_context__.k.register(_c1, "DivGrid");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/background-ripple-effect-demo.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>BackgroundRippleEffectDemo
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/compiler-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$background$2d$ripple$2d$effect$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/background-ripple-effect.tsx [app-client] (ecmascript)");
"use client";
;
;
;
function BackgroundRippleEffectDemo() {
    const $ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$compiler$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["c"])(3);
    if ($[0] !== "7595d33d2768b40985e04bb08848378bdab0526fdfe307e26a3efe89a26de273") {
        for(let $i = 0; $i < 3; $i += 1){
            $[$i] = Symbol.for("react.memo_cache_sentinel");
        }
        $[0] = "7595d33d2768b40985e04bb08848378bdab0526fdfe307e26a3efe89a26de273";
    }
    let t0;
    if ($[1] === Symbol.for("react.memo_cache_sentinel")) {
        t0 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$background$2d$ripple$2d$effect$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BackgroundRippleEffect"], {}, void 0, false, {
            fileName: "[project]/components/background-ripple-effect-demo.tsx",
            lineNumber: 16,
            columnNumber: 10
        }, this);
        $[1] = t0;
    } else {
        t0 = $[1];
    }
    let t1;
    if ($[2] === Symbol.for("react.memo_cache_sentinel")) {
        t1 = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "relative flex min-h-screen w-full flex-col items-start justify-start overflow-hidden",
            children: [
                t0,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mt-60 w-full",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            className: "relative z-10 mx-auto max-w-4xl text-center text-2xl font-bold text-neutral-800 md:text-4xl lg:text-7xl dark:text-neutral-100",
                            children: "Interactive Background Boxes Ripple Effect"
                        }, void 0, false, {
                            fileName: "[project]/components/background-ripple-effect-demo.tsx",
                            lineNumber: 23,
                            columnNumber: 146
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "relative z-10 mx-auto mt-4 max-w-xl text-center text-neutral-800 dark:text-neutral-500",
                            children: "Hover over the boxes above and click.To be used on backgrounds of hero sections OR Call to Action sections. I beg you don't use it everywhere."
                        }, void 0, false, {
                            fileName: "[project]/components/background-ripple-effect-demo.tsx",
                            lineNumber: 23,
                            columnNumber: 335
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/background-ripple-effect-demo.tsx",
                    lineNumber: 23,
                    columnNumber: 116
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/background-ripple-effect-demo.tsx",
            lineNumber: 23,
            columnNumber: 10
        }, this);
        $[2] = t1;
    } else {
        t1 = $[2];
    }
    return t1;
}
_c = BackgroundRippleEffectDemo;
var _c;
__turbopack_context__.k.register(_c, "BackgroundRippleEffectDemo");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=_c564643e._.js.map