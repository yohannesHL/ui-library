import e, { createContext as t, forwardRef as n, useCallback as r, useContext as i, useEffect as a, useMemo as o, useRef as s, useState as c } from "react";
import { jsx as l } from "react/jsx-runtime";
import { flushSync as u } from "react-dom";
//#region src/components/base/ThemeProvider.tsx
var d = t({
	theme: "system",
	setTheme: () => null
});
function f({ children: e, defaultTheme: t = "system", storageKey: n = "ui-theme", ...r }) {
	let [i, o] = c(() => localStorage.getItem(n) || t);
	a(() => {
		let e = window.document.documentElement;
		if (e.classList.remove("light", "dark-mode", "dark"), i === "system") {
			(window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light") == "dark" ? e.classList.add("dark-mode", "dark") : e.classList.add("light");
			return;
		}
		i === "dark" ? e.classList.add("dark-mode", "dark") : e.classList.add("light");
	}, [i]);
	let s = {
		theme: i,
		setTheme: (e) => {
			localStorage.setItem(n, e), o(e);
		}
	};
	return /* @__PURE__ */ l(d.Provider, {
		...r,
		value: s,
		children: e
	});
}
var p = () => {
	let e = i(d);
	if (e === void 0) throw Error("useTheme must be used within a ThemeProvider");
	return e;
};
//#endregion
//#region node_modules/react-aria/dist/private/utils/chain.mjs
function m(...e) {
	return (...t) => {
		for (let n of e) typeof n == "function" && n(...t);
	};
}
//#endregion
//#region node_modules/react-aria/dist/private/utils/useLayoutEffect.mjs
var h = typeof document < "u" ? e.useLayoutEffect : () => {}, g = {
	prefix: String(Math.round(Math.random() * 1e10)),
	current: 0
}, _ = /* @__PURE__ */ e.createContext(g), v = /* @__PURE__ */ e.createContext(!1), y = !!(typeof window < "u" && window.document && window.document.createElement), b = /* @__PURE__ */ new WeakMap();
function ee(t = !1) {
	let n = i(_), r = s(null);
	if (r.current === null && !t) {
		let t = e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED?.ReactCurrentOwner?.current;
		if (t) {
			let e = b.get(t);
			e == null ? b.set(t, {
				id: n.current,
				state: t.memoizedState
			}) : t.memoizedState !== e.state && (n.current = e.id, b.delete(t));
		}
		r.current = ++n.current;
	}
	return r.current;
}
function te(e) {
	let t = i(_);
	t === g && !y && process.env.NODE_ENV !== "production" && console.warn("When server rendering, you must wrap your application in an <SSRProvider> to ensure consistent ids are generated between the client and server.");
	let n = ee(!!e), r = t === g && process.env.NODE_ENV === "test" ? "react-aria" : `react-aria${t.prefix}`;
	return e || `${r}-${n}`;
}
function x(t) {
	let n = e.useId(), [r] = c(T()), i = r || process.env.NODE_ENV === "test" ? "react-aria" : `react-aria${g.prefix}`;
	return t || `${i}-${n}`;
}
var S = typeof e.useId == "function" ? x : te;
function C() {
	return !1;
}
function w() {
	return !0;
}
function ne(e) {
	return () => {};
}
function T() {
	return typeof e.useSyncExternalStore == "function" ? e.useSyncExternalStore(ne, C, w) : i(v);
}
//#endregion
//#region node_modules/react-aria/dist/private/utils/useId.mjs
var E = !!(typeof window < "u" && window.document && window.document.createElement), D = /* @__PURE__ */ new Map(), O;
typeof FinalizationRegistry < "u" && (O = new FinalizationRegistry((e) => {
	D.delete(e);
}));
function k(e) {
	let [t, n] = c(e), r = s(null), i = S(t), o = s(null);
	if (O && O.register(o, i), E) {
		let e = D.get(i);
		e && !e.includes(r) ? e.push(r) : D.set(i, [r]);
	}
	return h(() => {
		let e = i;
		return () => {
			O && O.unregister(o), D.delete(e);
		};
	}, [i]), a(() => {
		let e = r.current;
		return e && n(e), () => {
			e && (r.current = null);
		};
	}), i;
}
function A(e, t) {
	if (e === t) return e;
	let n = D.get(e);
	if (n) return n.forEach((e) => e.current = t), t;
	let r = D.get(t);
	return r ? (r.forEach((t) => t.current = e), e) : t;
}
//#endregion
//#region node_modules/react-aria/dist/private/utils/mergeRefs.mjs
function j(...e) {
	return e.length === 1 && e[0] ? e[0] : (t) => {
		let n = !1, r = e.map((e) => {
			let r = re(e, t);
			return n ||= typeof r == "function", r;
		});
		if (n) return () => {
			r.forEach((t, n) => {
				typeof t == "function" ? t() : re(e[n], null);
			});
		};
	};
}
function re(e, t) {
	if (typeof e == "function") return e(t);
	e != null && (e.current = t);
}
//#endregion
//#region node_modules/clsx/dist/clsx.mjs
function M(e) {
	var t, n, r = "";
	if (typeof e == "string" || typeof e == "number") r += e;
	else if (typeof e == "object") if (Array.isArray(e)) {
		var i = e.length;
		for (t = 0; t < i; t++) e[t] && (n = M(e[t])) && (r && (r += " "), r += n);
	} else for (n in e) e[n] && (r && (r += " "), r += n);
	return r;
}
function ie() {
	for (var e, t, n = 0, r = "", i = arguments.length; n < i; n++) (e = arguments[n]) && (t = M(e)) && (r && (r += " "), r += t);
	return r;
}
//#endregion
//#region node_modules/react-aria/dist/private/utils/mergeProps.mjs
function N(...e) {
	let t = { ...e[0] };
	for (let n = 1; n < e.length; n++) {
		let r = e[n];
		for (let e in r) {
			let n = t[e], i = r[e];
			typeof n == "function" && typeof i == "function" && e[0] === "o" && e[1] === "n" && e.charCodeAt(2) >= 65 && e.charCodeAt(2) <= 90 ? t[e] = m(n, i) : (e === "className" || e === "UNSAFE_className") && typeof n == "string" && typeof i == "string" ? t[e] = ie(n, i) : e === "id" && n && i ? t.id = A(n, i) : e === "ref" && n && i ? t.ref = j(n, i) : t[e] = i === void 0 ? n : i;
		}
	}
	return t;
}
//#endregion
//#region node_modules/react-aria/dist/private/utils/useObjectRef.mjs
function ae(e) {
	let t = s(null), n = s(void 0), i = r((t) => {
		if (typeof e == "function") {
			let n = e, r = n(t);
			return () => {
				typeof r == "function" ? r() : n(null);
			};
		} else if (e) return e.current = t, () => {
			e.current = null;
		};
	}, [e]);
	return o(() => ({
		get current() {
			return t.current;
		},
		set current(e) {
			t.current = e, n.current &&= (n.current(), void 0), e != null && (n.current = i(e));
		}
	}), [i]);
}
//#endregion
//#region node_modules/react-aria-components/dist/private/utils.mjs
var oe = Symbol("default");
function P(e) {
	let { className: t, style: n, children: r, defaultClassName: i, defaultChildren: a, defaultStyle: s, values: c, render: l } = e;
	return o(() => {
		let e, o, u;
		return e = typeof t == "function" ? t({
			...c,
			defaultClassName: i
		}) : t, o = typeof n == "function" ? n({
			...c,
			defaultStyle: s || {}
		}) : n, u = typeof r == "function" ? r({
			...c,
			defaultChildren: a
		}) : r ?? a, {
			className: e ?? i,
			style: o || s ? {
				...s,
				...o
			} : void 0,
			children: u ?? a,
			"data-rac": "",
			render: l ? (e) => l(e, c) : void 0
		};
	}, [
		t,
		n,
		r,
		i,
		a,
		s,
		c,
		l
	]);
}
function F(e, t) {
	let n = i(e);
	if (t === null) return null;
	if (n && typeof n == "object" && "slots" in n && n.slots) {
		let e = t || oe;
		if (!n.slots[e]) {
			let e = new Intl.ListFormat().format(Object.keys(n.slots).map((e) => `"${e}"`)), r = t ? `Invalid slot "${t}".` : "A slot prop is required.";
			throw Error(`${r} Valid slot names are ${e}.`);
		}
		return n.slots[e];
	}
	return n;
}
function se(e, t, n) {
	let { ref: r, ...i } = F(n, e.slot) || {}, a = ae(o(() => j(t, r), [t, r])), s = N(i, e);
	return "style" in i && i.style && "style" in e && e.style && (typeof i.style == "function" || typeof e.style == "function" ? s.style = (t) => {
		let n = typeof i.style == "function" ? i.style(t) : i.style, r = {
			...t.defaultStyle,
			...n
		}, a = typeof e.style == "function" ? e.style({
			...t,
			defaultStyle: r
		}) : e.style;
		return {
			...r,
			...a
		};
	} : s.style = {
		...i.style,
		...e.style
	}), [s, a];
}
function ce(t, n, r) {
	let { render: i, ...a } = n, c = s(null), l = o(() => j(r, c), [r, c]);
	h(() => {
		process.env.NODE_ENV !== "production" && i && (c.current ? c.current.localName !== t && console.warn(`Unexpected DOM element returned by custom \`render\` function. Expected <${t}>, got <${c.current.localName}>. This may break the component behavior and accessibility.`) : console.warn("Ref was not connected to DOM element returned by custom `render` function. Did you forget to pass through or merge the `ref`?"));
	}, [t, i]);
	let u = {
		...a,
		ref: l
	};
	return i ? i(u, void 0) : /* @__PURE__ */ e.createElement(t, u);
}
var I = {}, le = new Proxy({}, { get(e, t) {
	if (typeof t != "string") return;
	let r = I[t];
	return r || (r = /* @__PURE__ */ n(ce.bind(null, t)), I[t] = r), r;
} }), L = (e) => e?.ownerDocument ?? document, R = (e) => e && "window" in e && e.window === e ? e : L(e).defaultView || window;
function ue(e) {
	return typeof e == "object" && !!e && "nodeType" in e && typeof e.nodeType == "number";
}
function de(e) {
	return ue(e) && e.nodeType === Node.DOCUMENT_FRAGMENT_NODE && "host" in e;
}
//#endregion
//#region node_modules/react-stately/dist/private/flags/flags.mjs
var fe = !1;
function pe() {
	return fe;
}
//#endregion
//#region node_modules/react-aria/dist/private/utils/shadowdom/DOMFunctions.mjs
function z(e, t) {
	if (!pe()) return t && e ? e.contains(t) : !1;
	if (!e || !t) return !1;
	let n = t;
	for (; n !== null;) {
		if (n === e) return !0;
		n = n.tagName === "SLOT" && n.assignedSlot ? n.assignedSlot.parentNode : de(n) ? n.host : n.parentNode;
	}
	return !1;
}
var B = (e = document) => {
	if (!pe()) return e.activeElement;
	let t = e.activeElement;
	for (; t && "shadowRoot" in t && t.shadowRoot?.activeElement;) t = t.shadowRoot.activeElement;
	return t;
};
function V(e) {
	if (pe() && e.target instanceof Element && e.target.shadowRoot) {
		if ("composedPath" in e) return e.composedPath()[0] ?? null;
		if ("composedPath" in e.nativeEvent) return e.nativeEvent.composedPath()[0] ?? null;
	}
	return e.target;
}
//#endregion
//#region node_modules/react-aria/dist/private/utils/focusWithoutScrolling.mjs
function me(e) {
	if (ge()) e.focus({ preventScroll: !0 });
	else {
		let t = _e(e);
		e.focus(), ve(t);
	}
}
var he = null;
function ge() {
	if (he == null) {
		he = !1;
		try {
			document.createElement("div").focus({ get preventScroll() {
				return he = !0, !0;
			} });
		} catch {}
	}
	return he;
}
function _e(e) {
	let t = e.parentNode, n = [], r = document.scrollingElement || document.documentElement;
	for (; t instanceof HTMLElement && t !== r;) (t.offsetHeight < t.scrollHeight || t.offsetWidth < t.scrollWidth) && n.push({
		element: t,
		scrollTop: t.scrollTop,
		scrollLeft: t.scrollLeft
	}), t = t.parentNode;
	return r instanceof HTMLElement && n.push({
		element: r,
		scrollTop: r.scrollTop,
		scrollLeft: r.scrollLeft
	}), n;
}
function ve(e) {
	for (let { element: t, scrollTop: n, scrollLeft: r } of e) t.scrollTop = n, t.scrollLeft = r;
}
//#endregion
//#region node_modules/react-aria/dist/private/utils/isElementVisible.mjs
var ye = typeof Element < "u" && "checkVisibility" in Element.prototype;
function be(e) {
	let t = R(e);
	if (!(e instanceof t.HTMLElement) && !(e instanceof t.SVGElement)) return !1;
	let { display: n, visibility: r } = e.style, i = n !== "none" && r !== "hidden" && r !== "collapse";
	if (i) {
		let { getComputedStyle: t } = e.ownerDocument.defaultView, { display: n, visibility: r } = t(e);
		i = n !== "none" && r !== "hidden" && r !== "collapse";
	}
	return i;
}
function xe(e, t) {
	return !e.hasAttribute("hidden") && !e.hasAttribute("data-react-aria-prevent-focus") && (e.nodeName === "DETAILS" && t && t.nodeName !== "SUMMARY" ? e.hasAttribute("open") : !0);
}
function Se(e, t) {
	return ye ? e.checkVisibility({ visibilityProperty: !0 }) && !e.closest("[data-react-aria-prevent-focus]") : e.nodeName !== "#comment" && be(e) && xe(e, t) && (!e.parentElement || Se(e.parentElement, e));
}
//#endregion
//#region node_modules/react-aria/dist/private/utils/isFocusable.mjs
var Ce = [
	"input:not([disabled]):not([type=hidden])",
	"select:not([disabled])",
	"textarea:not([disabled])",
	"button:not([disabled])",
	"a[href]",
	"area[href]",
	"summary",
	"iframe",
	"object",
	"embed",
	"audio[controls]",
	"video[controls]",
	"[contenteditable]:not([contenteditable^=\"false\"])",
	"permission"
], we = Ce.join(":not([hidden]),") + ",[tabindex]:not([disabled]):not([hidden])";
Ce.push("[tabindex]:not([tabindex=\"-1\"]):not([disabled])"), Ce.join(":not([hidden]):not([tabindex=\"-1\"]),");
function Te(e, t) {
	return e.matches(we) && !Ee(e) && (t?.skipVisibilityCheck || Se(e));
}
function Ee(e) {
	let t = e;
	for (; t != null;) {
		if (t instanceof t.ownerDocument.defaultView.HTMLElement && t.inert) return !0;
		t = t.parentElement;
	}
	return !1;
}
//#endregion
//#region node_modules/react-aria/dist/private/interactions/utils.mjs
function De(e) {
	let t = e;
	return t.nativeEvent = e, t.isDefaultPrevented = () => t.defaultPrevented, t.isPropagationStopped = () => t.cancelBubble, t.persist = () => {}, t;
}
function Oe(e, t) {
	Object.defineProperty(e, "target", { value: t }), Object.defineProperty(e, "currentTarget", { value: t });
}
function ke(e) {
	let t = s({
		isFocused: !1,
		observer: null
	});
	return h(() => {
		let e = t.current;
		return () => {
			e.observer &&= (e.observer.disconnect(), null);
		};
	}, []), r((n) => {
		let r = V(n);
		if (r instanceof HTMLButtonElement || r instanceof HTMLInputElement || r instanceof HTMLTextAreaElement || r instanceof HTMLSelectElement) {
			t.current.isFocused = !0;
			let n = r;
			n.addEventListener("focusout", (r) => {
				if (t.current.isFocused = !1, n.disabled) {
					let t = De(r);
					e?.(t);
				}
				t.current.observer && (t.current.observer.disconnect(), t.current.observer = null);
			}, { once: !0 }), t.current.observer = new MutationObserver(() => {
				if (t.current.isFocused && n.disabled) {
					t.current.observer?.disconnect();
					let e = n === B() ? null : B();
					n.dispatchEvent(new FocusEvent("blur", { relatedTarget: e })), n.dispatchEvent(new FocusEvent("focusout", {
						bubbles: !0,
						relatedTarget: e
					}));
				}
			}), t.current.observer.observe(n, {
				attributes: !0,
				attributeFilter: ["disabled"]
			});
		}
	}, [e]);
}
var Ae = !1;
function je(e) {
	for (; e && !Te(e, { skipVisibilityCheck: !0 });) e = e.parentElement;
	let t = R(e), n = t.document.activeElement;
	if (!n || n === e) return;
	Ae = !0;
	let r = !1, i = (e) => {
		(V(e) === n || r) && e.stopImmediatePropagation();
	}, a = (t) => {
		(V(t) === n || r) && (t.stopImmediatePropagation(), !e && !r && (r = !0, me(n), c()));
	}, o = (t) => {
		(V(t) === e || r) && t.stopImmediatePropagation();
	}, s = (t) => {
		(V(t) === e || r) && (t.stopImmediatePropagation(), r || (r = !0, me(n), c()));
	};
	t.addEventListener("blur", i, !0), t.addEventListener("focusout", a, !0), t.addEventListener("focusin", s, !0), t.addEventListener("focus", o, !0);
	let c = () => {
		cancelAnimationFrame(l), t.removeEventListener("blur", i, !0), t.removeEventListener("focusout", a, !0), t.removeEventListener("focusin", s, !0), t.removeEventListener("focus", o, !0), Ae = !1, r = !1;
	}, l = requestAnimationFrame(c);
	return c;
}
//#endregion
//#region node_modules/react-aria/dist/private/utils/platform.mjs
function Me(e) {
	if (typeof window > "u" || window.navigator == null) return !1;
	let t = window.navigator.userAgentData?.brands;
	return Array.isArray(t) && t.some((t) => e.test(t.brand)) || e.test(window.navigator.userAgent);
}
function Ne(e) {
	return typeof window < "u" && window.navigator != null ? e.test(window.navigator.userAgentData?.platform || window.navigator.platform) : !1;
}
function H(e) {
	if (process.env.NODE_ENV === "test") return e;
	let t = null;
	return () => (t ??= e(), t);
}
var Pe = H(function() {
	return Ne(/^Mac/i);
}), Fe = H(function() {
	return Ne(/^iPhone/i);
}), Ie = H(function() {
	return Ne(/^iPad/i) || Pe() && navigator.maxTouchPoints > 1;
}), Le = H(function() {
	return Fe() || Ie();
});
H(function() {
	return Pe() || Le();
});
var Re = H(function() {
	return Me(/AppleWebKit/i) && !ze();
}), ze = H(function() {
	return Me(/Chrome/i);
}), Be = H(function() {
	return Me(/Android/i);
}), Ve = H(function() {
	return Me(/Firefox/i);
});
//#endregion
//#region node_modules/react-aria/dist/private/utils/isVirtualEvent.mjs
function He(e) {
	return e.pointerType === "" && e.isTrusted ? !0 : Be() && e.pointerType ? e.type === "click" && e.buttons === 1 : e.detail === 0 && !e.pointerType;
}
function Ue(e) {
	return !Be() && e.width === 0 && e.height === 0 || e.width === 1 && e.height === 1 && e.pressure === 0 && e.detail === 0 && e.pointerType === "mouse";
}
//#endregion
//#region node_modules/react-aria/dist/private/utils/openLink.mjs
function We(e, t, n = !0) {
	let { metaKey: r, ctrlKey: i, altKey: a, shiftKey: o } = t;
	Ve() && window.event?.type?.startsWith("key") && e.target === "_blank" && (Pe() ? r = !0 : i = !0);
	let s = Re() && Pe() && !Ie() && process.env.NODE_ENV !== "test" ? new KeyboardEvent("keydown", {
		keyIdentifier: "Enter",
		metaKey: r,
		ctrlKey: i,
		altKey: a,
		shiftKey: o
	}) : new MouseEvent("click", {
		metaKey: r,
		ctrlKey: i,
		altKey: a,
		shiftKey: o,
		detail: 1,
		bubbles: !0,
		cancelable: !0
	});
	We.isOpening = n, me(e), e.dispatchEvent(s), We.isOpening = !1;
}
We.isOpening = !1;
//#endregion
//#region node_modules/react-aria/dist/private/interactions/useFocusVisible.mjs
var Ge = null, Ke = /* @__PURE__ */ new Set(), qe = /* @__PURE__ */ new Map(), Je = !1, Ye = !1, Xe = {
	Tab: !0,
	Escape: !0
};
function Ze(e, t) {
	for (let n of Ke) n(e, t);
}
function Qe(e) {
	return !(e.metaKey || !Pe() && e.altKey || e.ctrlKey || e.key === "Control" || e.key === "Shift" || e.key === "Meta");
}
function $e(e) {
	Je = !0, !We.isOpening && Qe(e) && (Ge = "keyboard", Ze("keyboard", e));
}
function U(e) {
	Ge = "pointer", "pointerType" in e && e.pointerType, (e.type === "mousedown" || e.type === "pointerdown") && (Je = !0, Ze("pointer", e));
}
function et(e) {
	!We.isOpening && He(e) && (Je = !0, Ge = "virtual");
}
function tt(e) {
	let t = R(V(e)), n = L(V(e));
	V(e) === t || V(e) === n || Ae || !e.isTrusted || (!Je && !Ye && (Ge = "virtual", Ze("virtual", e)), Je = !1, Ye = !1);
}
function nt() {
	Ae || (Je = !1, Ye = !0);
}
function rt(e) {
	if (typeof window > "u" || typeof document > "u") return;
	let t = R(e), n = L(e);
	if (qe.get(t)) return;
	let r = t.HTMLElement.prototype.focus;
	t.HTMLElement.prototype.focus = function() {
		Je = !0, r.apply(this, arguments);
	}, n.addEventListener("keydown", $e, !0), n.addEventListener("keyup", $e, !0), n.addEventListener("click", et, !0), t.addEventListener("focus", tt, !0), t.addEventListener("blur", nt, !1), typeof PointerEvent < "u" ? (n.addEventListener("pointerdown", U, !0), n.addEventListener("pointermove", U, !0), n.addEventListener("pointerup", U, !0)) : process.env.NODE_ENV === "test" && (n.addEventListener("mousedown", U, !0), n.addEventListener("mousemove", U, !0), n.addEventListener("mouseup", U, !0)), t.addEventListener("beforeunload", () => {
		it(e);
	}, { once: !0 }), qe.set(t, { focus: r });
}
var it = (e, t) => {
	let n = R(e), r = L(e);
	t && r.removeEventListener("DOMContentLoaded", t), qe.has(n) && (n.HTMLElement.prototype.focus = qe.get(n).focus, r.removeEventListener("keydown", $e, !0), r.removeEventListener("keyup", $e, !0), r.removeEventListener("click", et, !0), n.removeEventListener("focus", tt, !0), n.removeEventListener("blur", nt, !1), typeof PointerEvent < "u" ? (r.removeEventListener("pointerdown", U, !0), r.removeEventListener("pointermove", U, !0), r.removeEventListener("pointerup", U, !0)) : process.env.NODE_ENV === "test" && (r.removeEventListener("mousedown", U, !0), r.removeEventListener("mousemove", U, !0), r.removeEventListener("mouseup", U, !0)), qe.delete(n));
};
function at(e) {
	let t = L(e), n;
	return t.readyState === "loading" ? (n = () => {
		rt(e);
	}, t.addEventListener("DOMContentLoaded", n)) : rt(e), () => it(e, n);
}
typeof document < "u" && at();
function ot() {
	return Ge !== "pointer";
}
function st() {
	return Ge;
}
var ct = new Set([
	"checkbox",
	"radio",
	"range",
	"color",
	"file",
	"image",
	"button",
	"submit",
	"reset"
]);
function lt(e, t, n) {
	let r = n ? V(n) : void 0, i = L(r), a = R(r), o = a === void 0 ? HTMLInputElement : a.HTMLInputElement, s = a === void 0 ? HTMLTextAreaElement : a.HTMLTextAreaElement, c = a === void 0 ? HTMLElement : a.HTMLElement, l = a === void 0 ? KeyboardEvent : a.KeyboardEvent, u = B(i);
	return e = e || u instanceof o && !ct.has(u.type) || u instanceof s || u instanceof c && u.isContentEditable, !(e && t === "keyboard" && n instanceof l && !Xe[n.key]);
}
function ut(e, t, n) {
	rt(), a(() => {
		if (n?.enabled === !1) return;
		let t = (t, r) => {
			lt(!!n?.isTextInput, t, r) && e(ot());
		};
		return Ke.add(t), () => {
			Ke.delete(t);
		};
	}, t);
}
//#endregion
//#region node_modules/react-aria/dist/private/utils/useEffectEvent.mjs
var dt = e.useInsertionEffect ?? h;
function ft(e) {
	let t = s(null);
	return dt(() => {
		t.current = e;
	}, [e]), r((...e) => {
		let n = t.current;
		return n?.(...e);
	}, []);
}
//#endregion
//#region node_modules/react-aria/dist/private/utils/runAfterTransition.mjs
var W = /* @__PURE__ */ new Map(), pt = /* @__PURE__ */ new Set();
function mt() {
	if (typeof window > "u") return;
	function e(e) {
		return "propertyName" in e;
	}
	let t = (t) => {
		let r = V(t);
		if (!e(t) || !r) return;
		let i = W.get(r);
		i || (i = /* @__PURE__ */ new Set(), W.set(r, i), r.addEventListener("transitioncancel", n, { once: !0 })), i.add(t.propertyName);
	}, n = (t) => {
		let r = V(t);
		if (!e(t) || !r) return;
		let i = W.get(r);
		if (i && (i.delete(t.propertyName), i.size === 0 && (r.removeEventListener("transitioncancel", n), W.delete(r)), W.size === 0)) {
			for (let e of pt) e();
			pt.clear();
		}
	};
	document.body.addEventListener("transitionrun", t), document.body.addEventListener("transitionend", n);
}
typeof document < "u" && (document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", mt) : mt());
function ht() {
	for (let [e] of W) "isConnected" in e && !e.isConnected && W.delete(e);
}
function gt(e) {
	requestAnimationFrame(() => {
		ht(), W.size === 0 ? e() : pt.add(e);
	});
}
//#endregion
//#region node_modules/react-aria/dist/private/interactions/focusSafely.mjs
function _t(e) {
	if (!e.isConnected) return;
	let t = L(e);
	if (st() === "virtual") {
		let n = B(t);
		gt(() => {
			let r = B(t);
			(r === n || r === t.body) && e.isConnected && me(e);
		});
	} else me(e);
}
//#endregion
//#region node_modules/react-aria/dist/private/interactions/useFocus.mjs
function vt(e) {
	let { isDisabled: t, onFocus: n, onBlur: i, onFocusChange: a } = e, o = r((e) => {
		if (V(e) === e.currentTarget) return i && i(e), a && a(!1), !0;
	}, [i, a]), s = ke(o), c = r((e) => {
		let t = V(e), r = L(t), i = r ? B(r) : B();
		t === e.currentTarget && t === i && (n && n(e), a && a(!0), s(e));
	}, [
		a,
		n,
		s
	]);
	return { focusProps: {
		onFocus: !t && (n || a || i) ? c : void 0,
		onBlur: !t && (i || a) ? o : void 0
	} };
}
//#endregion
//#region node_modules/react-aria/dist/private/interactions/createEventHandler.mjs
function yt(e) {
	if (!e) return;
	let t = !0;
	return (n) => {
		e({
			...n,
			preventDefault() {
				n.preventDefault();
			},
			isDefaultPrevented() {
				return n.isDefaultPrevented();
			},
			stopPropagation() {
				t && process.env.NODE_ENV !== "production" ? console.error("stopPropagation is now the default behavior for events in React Spectrum. You can use continuePropagation() to revert this behavior.") : t = !0;
			},
			continuePropagation() {
				t = !1;
			},
			isPropagationStopped() {
				return t;
			}
		}), t && n.stopPropagation();
	};
}
//#endregion
//#region node_modules/react-aria/dist/private/interactions/useKeyboard.mjs
function bt(e) {
	return { keyboardProps: e.isDisabled ? {} : {
		onKeyDown: yt(e.onKeyDown),
		onKeyUp: yt(e.onKeyUp)
	} };
}
//#endregion
//#region node_modules/react-aria/dist/private/utils/useSyncRef.mjs
function xt(e, t) {
	h(() => {
		if (e && e.ref && t) return e.ref.current = t.current, () => {
			e.ref && (e.ref.current = null);
		};
	});
}
//#endregion
//#region node_modules/react-aria/dist/private/interactions/useFocusable.mjs
var St = /* @__PURE__ */ e.createContext(null);
function Ct(e) {
	let t = i(St) || {};
	xt(t, e);
	let { ref: n, ...r } = t;
	return r;
}
function wt(e, t) {
	let { focusProps: n } = vt(e), { keyboardProps: r } = bt(e), i = N(n, r), o = Ct(t), c = e.isDisabled ? {} : o, l = s(e.autoFocus);
	a(() => {
		l.current && t.current && _t(t.current), l.current = !1;
	}, [t]);
	let u = e.excludeFromTabOrder ? -1 : 0;
	return e.isDisabled && (u = void 0), { focusableProps: N({
		...i,
		tabIndex: u
	}, c) };
}
//#endregion
//#region node_modules/react-aria/dist/private/collections/Hidden.mjs
typeof HTMLTemplateElement < "u" && (Object.defineProperty(HTMLTemplateElement.prototype, "firstChild", {
	configurable: !0,
	enumerable: !0,
	get: function() {
		return this.content.firstChild;
	}
}), Object.defineProperty(HTMLTemplateElement.prototype, "appendChild", {
	configurable: !0,
	enumerable: !0,
	value: function(e) {
		return this.content.appendChild(e);
	}
}), Object.defineProperty(HTMLTemplateElement.prototype, "removeChild", {
	configurable: !0,
	enumerable: !0,
	value: function(e) {
		return this.content.removeChild(e);
	}
}), Object.defineProperty(HTMLTemplateElement.prototype, "insertBefore", {
	configurable: !0,
	enumerable: !0,
	value: function(e, t) {
		return this.content.insertBefore(e, t);
	}
}));
var Tt = /* @__PURE__ */ t(!1);
function Et(e) {
	let t = (t, n) => i(Tt) ? null : e(t, n);
	return t.displayName = e.displayName || e.name, n(t);
}
//#endregion
//#region node_modules/react-aria/dist/private/utils/filterDOMProps.mjs
var Dt = new Set(["id"]), Ot = new Set([
	"aria-label",
	"aria-labelledby",
	"aria-describedby",
	"aria-details"
]), kt = new Set([
	"href",
	"hrefLang",
	"target",
	"rel",
	"download",
	"ping",
	"referrerPolicy"
]), At = new Set([
	"dir",
	"lang",
	"hidden",
	"inert",
	"translate"
]), jt = new Set(/* @__PURE__ */ "onClick.onAuxClick.onContextMenu.onDoubleClick.onMouseDown.onMouseEnter.onMouseLeave.onMouseMove.onMouseOut.onMouseOver.onMouseUp.onTouchCancel.onTouchEnd.onTouchMove.onTouchStart.onPointerDown.onPointerMove.onPointerUp.onPointerCancel.onPointerEnter.onPointerLeave.onPointerOver.onPointerOut.onGotPointerCapture.onLostPointerCapture.onScroll.onWheel.onAnimationStart.onAnimationEnd.onAnimationIteration.onTransitionCancel.onTransitionEnd.onTransitionRun.onTransitionStart".split(".")), Mt = /^(data-.*)$/;
function Nt(e, t = {}) {
	let { labelable: n, isLink: r, global: i, events: a = i, propNames: o } = t, s = {};
	for (let t in e) Object.prototype.hasOwnProperty.call(e, t) && (Dt.has(t) || n && Ot.has(t) || r && kt.has(t) || i && At.has(t) || a && (jt.has(t) || t.endsWith("Capture") && jt.has(t.slice(0, -7))) || o?.has(t) || Mt.test(t)) && (s[t] = e[t]);
	return s;
}
//#endregion
//#region node_modules/react-aria/dist/private/interactions/textSelection.mjs
var Pt = "default", Ft = "", It = /* @__PURE__ */ new WeakMap();
function Lt(e) {
	if (Le()) {
		if (Pt === "default") {
			let t = L(e);
			Ft = t.documentElement.style.webkitUserSelect, t.documentElement.style.webkitUserSelect = "none";
		}
		Pt = "disabled";
	} else if (e instanceof HTMLElement || e instanceof SVGElement) {
		let t = "userSelect" in e.style ? "userSelect" : "webkitUserSelect";
		It.set(e, e.style[t]), e.style[t] = "none";
	}
}
function Rt(e) {
	if (Le()) {
		if (Pt !== "disabled") return;
		Pt = "restoring", setTimeout(() => {
			gt(() => {
				if (Pt === "restoring") {
					let t = L(e);
					t.documentElement.style.webkitUserSelect === "none" && (t.documentElement.style.webkitUserSelect = Ft || ""), Ft = "", Pt = "default";
				}
			});
		}, 300);
	} else if ((e instanceof HTMLElement || e instanceof SVGElement) && e && It.has(e)) {
		let t = It.get(e), n = "userSelect" in e.style ? "userSelect" : "webkitUserSelect";
		e.style[n] === "none" && (e.style[n] = t), e.getAttribute("style") === "" && e.removeAttribute("style"), It.delete(e);
	}
}
//#endregion
//#region node_modules/react-aria/dist/private/utils/getNonce.mjs
function zt(e) {
	return e?.defaultView?.__webpack_nonce__ || globalThis.__webpack_nonce__ || void 0;
}
var Bt = /* @__PURE__ */ new WeakMap();
function Vt(e) {
	let t = e ?? (typeof document < "u" ? document : void 0);
	if (!t) return zt(t);
	if (Bt.has(t)) return Bt.get(t);
	let n = t.querySelector("meta[property=\"csp-nonce\"]"), r = n && n instanceof R(n).HTMLMetaElement && (n.nonce || n.content) || zt(t) || void 0;
	return r !== void 0 && Bt.set(t, r), r;
}
//#endregion
//#region node_modules/react-aria/dist/private/interactions/context.mjs
var Ht = e.createContext({ register: () => {} });
Ht.displayName = "PressResponderContext";
//#endregion
//#region node_modules/react-aria/dist/private/utils/useGlobalListeners.mjs
function Ut() {
	let e = s(/* @__PURE__ */ new Map()), t = r((t, n, r, i) => {
		let a = i?.once ? (...t) => {
			e.current.delete(r), r(...t);
		} : r;
		e.current.set(r, {
			type: n,
			eventTarget: t,
			fn: a,
			options: i
		}), t.addEventListener(n, a, i);
	}, []), n = r((t, n, r, i) => {
		let a = e.current.get(r)?.fn || r;
		t.removeEventListener(n, a, i), e.current.delete(r);
	}, []), i = r(() => {
		e.current.forEach((e, t) => {
			n(e.eventTarget, e.type, t, e.options);
		});
	}, [n]);
	return a(() => i, [i]), {
		addGlobalListener: t,
		removeGlobalListener: n,
		removeAllGlobalListeners: i
	};
}
//#endregion
//#region node_modules/react-aria/dist/private/interactions/usePress.mjs
function Wt(e) {
	let t = i(Ht);
	if (t) {
		let { register: n, ref: r, ...i } = t;
		e = N(i, e), n();
	}
	return xt(t, e.ref), e;
}
var Gt = class {
	#e;
	constructor(e, t, n, r) {
		this.#e = !0;
		let i = (r?.target ?? n.currentTarget)?.getBoundingClientRect(), a, o = 0, s, c = null;
		n.clientX != null && n.clientY != null && (s = n.clientX, c = n.clientY), i && (s != null && c != null ? (a = s - i.left, o = c - i.top) : (a = i.width / 2, o = i.height / 2)), this.type = e, this.pointerType = t, this.target = n.currentTarget, this.shiftKey = n.shiftKey, this.metaKey = n.metaKey, this.ctrlKey = n.ctrlKey, this.altKey = n.altKey, this.x = a, this.y = o, this.key = n.key;
	}
	continuePropagation() {
		this.#e = !1;
	}
	get shouldStopPropagation() {
		return this.#e;
	}
}, Kt = Symbol("linkClicked"), qt = "react-aria-pressable-style", Jt = "data-react-aria-pressable";
function Yt(e) {
	let { onPress: t, onPressChange: n, onPressStart: i, onPressEnd: l, onPressUp: d, onClick: f, isDisabled: p, isPressed: h, preventFocusOnPress: g, shouldCancelOnPointerExit: _, allowTextSelectionOnPress: v, ref: y, ...b } = Wt(e), [ee, te] = c(!1), x = s({
		isPressed: !1,
		ignoreEmulatedMouseEvents: !1,
		didFirePressStart: !1,
		isTriggeringEvent: !1,
		activePointerId: null,
		target: null,
		isOverTarget: !1,
		pointerType: null,
		disposables: []
	}), { addGlobalListener: S, removeAllGlobalListeners: C } = Ut(), w = r((e, t) => {
		let r = x.current;
		if (p || r.didFirePressStart) return !1;
		let a = !0;
		if (r.isTriggeringEvent = !0, i) {
			let n = new Gt("pressstart", t, e);
			i(n), a = n.shouldStopPropagation;
		}
		return n && n(!0), r.isTriggeringEvent = !1, r.didFirePressStart = !0, te(!0), a;
	}, [
		p,
		i,
		n
	]), ne = r((e, r, i = !0) => {
		let a = x.current;
		if (!a.didFirePressStart) return !1;
		a.didFirePressStart = !1, a.isTriggeringEvent = !0;
		let o = !0;
		if (l) {
			let t = new Gt("pressend", r, e);
			l(t), o = t.shouldStopPropagation;
		}
		if (n && n(!1), te(!1), t && i && !p) {
			let n = new Gt("press", r, e);
			t(n), o &&= n.shouldStopPropagation;
		}
		return a.isTriggeringEvent = !1, o;
	}, [
		p,
		l,
		n,
		t
	]), T = ft(ne), E = ft(r((e, t) => {
		let n = x.current;
		if (p) return !1;
		if (d) {
			n.isTriggeringEvent = !0;
			let r = new Gt("pressup", t, e);
			return d(r), n.isTriggeringEvent = !1, r.shouldStopPropagation;
		}
		return !0;
	}, [p, d])), D = r((e) => {
		let t = x.current;
		if (t.isPressed && t.target) {
			t.didFirePressStart && t.pointerType != null && ne(en(t.target, e), t.pointerType, !1), t.isPressed = !1, t.isOverTarget = !1, t.activePointerId = null, t.pointerType = null, C(), v || Rt(t.target);
			for (let e of t.disposables) e();
			t.disposables = [];
		}
	}, [
		v,
		C,
		ne
	]), O = ft(D), k = r((e) => {
		_ && D(e);
	}, [_, D]), A = r((e) => {
		p || f?.(e);
	}, [p, f]), j = r((e, t) => {
		if (!p && f) {
			let n = new MouseEvent("click", e);
			Oe(n, t), f(De(n));
		}
	}, [p, f]), re = o(() => {
		let e = x.current, t = {
			onKeyDown(t) {
				if (Zt(t.nativeEvent, t.currentTarget) && z(t.currentTarget, V(t))) {
					on(V(t), t.key) && t.preventDefault();
					let r = !0;
					!e.isPressed && !t.repeat && (e.target = t.currentTarget, e.isPressed = !0, e.pointerType = "keyboard", r = w(t, "keyboard"));
					let i = t.currentTarget;
					S(L(t.currentTarget), "keyup", m((t) => {
						Zt(t, i) && !t.repeat && z(i, V(t)) && e.target && E(en(e.target, t), "keyboard");
					}, n), !0), r && t.stopPropagation(), t.metaKey && Pe() && e.metaKeyEvents?.set(t.key, t.nativeEvent);
				} else t.key === "Meta" && (e.metaKeyEvents = /* @__PURE__ */ new Map());
			},
			onClick(t) {
				if (!(t && !z(t.currentTarget, V(t))) && t && t.button === 0 && !e.isTriggeringEvent && !We.isOpening) {
					let n = !0;
					if (p && t.preventDefault(), !e.ignoreEmulatedMouseEvents && !e.isPressed && (e.pointerType === "virtual" || He(t.nativeEvent))) {
						let e = w(t, "virtual"), r = E(t, "virtual"), i = T(t, "virtual");
						A(t), n = e && r && i;
					} else if (e.isPressed && e.pointerType !== "keyboard") {
						let r = e.pointerType || t.nativeEvent.pointerType || "virtual", i = E(en(t.currentTarget, t), r), a = T(en(t.currentTarget, t), r, !0);
						n = i && a, e.isOverTarget = !1, A(t), O(t);
					}
					e.ignoreEmulatedMouseEvents = !1, n && t.stopPropagation();
				}
			}
		}, n = (t) => {
			if (e.isPressed && e.target && Zt(t, e.target)) {
				on(V(t), t.key) && t.preventDefault();
				let n = V(t), r = z(e.target, n);
				T(en(e.target, t), "keyboard", r), r && j(t, e.target), C(), t.key !== "Enter" && Xt(e.target) && z(e.target, n) && !t[Kt] && (t[Kt] = !0, We(e.target, t, !1)), e.isPressed = !1, e.metaKeyEvents?.delete(t.key);
			} else if (t.key === "Meta" && e.metaKeyEvents?.size) {
				let t = e.metaKeyEvents;
				e.metaKeyEvents = void 0;
				for (let n of t.values()) e.target?.dispatchEvent(new KeyboardEvent("keyup", n));
			}
		};
		if (typeof PointerEvent < "u") {
			t.onPointerDown = (t) => {
				if (t.button !== 0 || !z(t.currentTarget, V(t))) return;
				if (Ue(t.nativeEvent)) {
					e.pointerType = "virtual";
					return;
				}
				e.pointerType = t.pointerType;
				let i = !0;
				if (!e.isPressed) {
					e.isPressed = !0, e.isOverTarget = !0, e.activePointerId = t.pointerId, e.target = t.currentTarget, v || Lt(e.target), i = w(t, e.pointerType);
					let a = V(t);
					"releasePointerCapture" in a && ("hasPointerCapture" in a ? a.hasPointerCapture(t.pointerId) && a.releasePointerCapture(t.pointerId) : a.releasePointerCapture(t.pointerId)), S(L(t.currentTarget), "pointerup", n, !1), S(L(t.currentTarget), "pointercancel", r, !1);
				}
				i && t.stopPropagation();
			}, t.onMouseDown = (t) => {
				if (z(t.currentTarget, V(t)) && t.button === 0) {
					if (g) {
						let n = je(t.target);
						n && e.disposables.push(n);
					}
					t.stopPropagation();
				}
			}, t.onPointerUp = (t) => {
				!z(t.currentTarget, V(t)) || e.pointerType === "virtual" || t.button === 0 && !e.isPressed && E(t, e.pointerType || t.pointerType);
			}, t.onPointerEnter = (t) => {
				t.pointerId === e.activePointerId && e.target && !e.isOverTarget && e.pointerType != null && (e.isOverTarget = !0, w(en(e.target, t), e.pointerType));
			}, t.onPointerLeave = (t) => {
				t.pointerId === e.activePointerId && e.target && e.isOverTarget && e.pointerType != null && (e.isOverTarget = !1, T(en(e.target, t), e.pointerType, !1), k(t));
			};
			let n = (t) => {
				if (t.pointerId === e.activePointerId && e.isPressed && t.button === 0 && e.target) {
					if (z(e.target, V(t)) && e.pointerType != null) {
						let n = !1, r = setTimeout(() => {
							e.isPressed && e.target instanceof HTMLElement && (n ? O(t) : (me(e.target), e.target.click()));
						}, 80);
						S(t.currentTarget, "click", () => n = !0, !0), e.disposables.push(() => clearTimeout(r));
					} else O(t);
					e.isOverTarget = !1;
				}
			}, r = (e) => {
				O(e);
			};
			t.onDragStart = (e) => {
				z(e.currentTarget, V(e)) && O(e);
			};
		} else if (process.env.NODE_ENV === "test") {
			t.onMouseDown = (t) => {
				if (!(t.button !== 0 || !z(t.currentTarget, V(t)))) {
					if (e.ignoreEmulatedMouseEvents) {
						t.stopPropagation();
						return;
					}
					if (e.isPressed = !0, e.isOverTarget = !0, e.target = t.currentTarget, e.pointerType = He(t.nativeEvent) ? "virtual" : "mouse", u(() => w(t, e.pointerType)) && t.stopPropagation(), g) {
						let n = je(t.target);
						n && e.disposables.push(n);
					}
					S(L(t.currentTarget), "mouseup", n, !1);
				}
			}, t.onMouseEnter = (t) => {
				if (!z(t.currentTarget, V(t))) return;
				let n = !0;
				e.isPressed && !e.ignoreEmulatedMouseEvents && e.pointerType != null && (e.isOverTarget = !0, n = w(t, e.pointerType)), n && t.stopPropagation();
			}, t.onMouseLeave = (t) => {
				if (!z(t.currentTarget, V(t))) return;
				let n = !0;
				e.isPressed && !e.ignoreEmulatedMouseEvents && e.pointerType != null && (e.isOverTarget = !1, n = T(t, e.pointerType, !1), k(t)), n && t.stopPropagation();
			}, t.onMouseUp = (t) => {
				z(t.currentTarget, V(t)) && !e.ignoreEmulatedMouseEvents && t.button === 0 && !e.isPressed && E(t, e.pointerType || "mouse");
			};
			let n = (t) => {
				if (t.button === 0) {
					if (e.ignoreEmulatedMouseEvents) {
						e.ignoreEmulatedMouseEvents = !1;
						return;
					}
					e.target && z(e.target, V(t)) && e.pointerType != null || O(t), e.isOverTarget = !1;
				}
			};
			t.onTouchStart = (t) => {
				if (!z(t.currentTarget, V(t))) return;
				let n = Qt(t.nativeEvent);
				n && (e.activePointerId = n.identifier, e.ignoreEmulatedMouseEvents = !0, e.isOverTarget = !0, e.isPressed = !0, e.target = t.currentTarget, e.pointerType = "touch", v || Lt(e.target), w(G(e.target, t), e.pointerType) && t.stopPropagation(), S(R(t.currentTarget), "scroll", r, !0));
			}, t.onTouchMove = (t) => {
				if (!z(t.currentTarget, V(t))) return;
				if (!e.isPressed) {
					t.stopPropagation();
					return;
				}
				let n = $t(t.nativeEvent, e.activePointerId), r = !0;
				n && rn(n, t.currentTarget) ? !e.isOverTarget && e.pointerType != null && (e.isOverTarget = !0, r = w(G(e.target, t), e.pointerType)) : e.isOverTarget && e.pointerType != null && (e.isOverTarget = !1, r = T(G(e.target, t), e.pointerType, !1), k(G(e.target, t))), r && t.stopPropagation();
			}, t.onTouchEnd = (t) => {
				if (!z(t.currentTarget, V(t))) return;
				if (!e.isPressed) {
					t.stopPropagation();
					return;
				}
				let n = $t(t.nativeEvent, e.activePointerId), r = !0;
				n && rn(n, t.currentTarget) && e.pointerType != null ? (E(G(e.target, t), e.pointerType), r = T(G(e.target, t), e.pointerType), j(t.nativeEvent, e.target)) : e.isOverTarget && e.pointerType != null && (r = T(G(e.target, t), e.pointerType, !1)), r && t.stopPropagation(), e.isPressed = !1, e.activePointerId = null, e.isOverTarget = !1, e.ignoreEmulatedMouseEvents = !0, e.target && !v && Rt(e.target), C();
			}, t.onTouchCancel = (t) => {
				z(t.currentTarget, V(t)) && (t.stopPropagation(), e.isPressed && O(G(e.target, t)));
			};
			let r = (t) => {
				e.isPressed && z(V(t), e.target) && O({
					currentTarget: e.target,
					shiftKey: !1,
					ctrlKey: !1,
					metaKey: !1,
					altKey: !1
				});
			};
			t.onDragStart = (e) => {
				z(e.currentTarget, V(e)) && O(e);
			};
		}
		return t;
	}, [
		S,
		p,
		g,
		C,
		v,
		k,
		w,
		A,
		j
	]);
	return a(() => {
		if (!y || process.env.NODE_ENV === "test") return;
		let e = L(y.current);
		if (!e || !e.head || e.getElementById(qt)) return;
		let t = e.createElement("style");
		t.id = qt;
		let n = Vt(e);
		n && (t.nonce = n), t.textContent = `
@layer {
  [${Jt}] {
    touch-action: pan-x pan-y pinch-zoom;
  }
}
    `.trim(), e.head.prepend(t);
	}, [y]), a(() => {
		let e = x.current;
		return () => {
			v || Rt(e.target ?? void 0);
			for (let t of e.disposables) t();
			e.disposables = [];
		};
	}, [v]), {
		isPressed: h || ee,
		pressProps: N(b, re, { [Jt]: !0 })
	};
}
function Xt(e) {
	return e.tagName === "A" && e.hasAttribute("href");
}
function Zt(e, t) {
	let { key: n, code: r } = e, i = t, a = i.getAttribute("role");
	return (n === "Enter" || n === " " || n === "Spacebar" || r === "Space") && !(i instanceof R(i).HTMLInputElement && !cn(i, n) || i instanceof R(i).HTMLTextAreaElement || i.isContentEditable) && !((a === "link" || !a && Xt(i)) && n !== "Enter");
}
function Qt(e) {
	let { targetTouches: t } = e;
	return t.length > 0 ? t[0] : null;
}
function $t(e, t) {
	let n = e.changedTouches;
	for (let e = 0; e < n.length; e++) {
		let r = n[e];
		if (r.identifier === t) return r;
	}
	return null;
}
function G(e, t) {
	let n = 0, r = 0;
	return t.targetTouches && t.targetTouches.length === 1 && (n = t.targetTouches[0].clientX, r = t.targetTouches[0].clientY), {
		currentTarget: e,
		shiftKey: t.shiftKey,
		ctrlKey: t.ctrlKey,
		metaKey: t.metaKey,
		altKey: t.altKey,
		clientX: n,
		clientY: r
	};
}
function en(e, t) {
	let n = t.clientX, r = t.clientY;
	return {
		currentTarget: e,
		shiftKey: t.shiftKey,
		ctrlKey: t.ctrlKey,
		metaKey: t.metaKey,
		altKey: t.altKey,
		clientX: n,
		clientY: r,
		key: t.key
	};
}
function tn(e) {
	let t = 0, n = 0;
	return e.width === void 0 ? e.radiusX !== void 0 && (t = e.radiusX) : t = e.width / 2, e.height === void 0 ? e.radiusY !== void 0 && (n = e.radiusY) : n = e.height / 2, {
		top: e.clientY - n,
		right: e.clientX + t,
		bottom: e.clientY + n,
		left: e.clientX - t
	};
}
function nn(e, t) {
	return !(e.left > t.right || t.left > e.right || e.top > t.bottom || t.top > e.bottom);
}
function rn(e, t) {
	return nn(t.getBoundingClientRect(), tn(e));
}
function an(e) {
	return e instanceof HTMLInputElement ? !1 : e instanceof HTMLButtonElement ? e.type !== "submit" && e.type !== "reset" : !Xt(e);
}
function on(e, t) {
	return e instanceof HTMLInputElement ? !cn(e, t) : an(e);
}
var sn = new Set([
	"checkbox",
	"radio",
	"range",
	"color",
	"file",
	"image",
	"button",
	"submit",
	"reset"
]);
function cn(e, t) {
	return e.type === "checkbox" || e.type === "radio" ? t === " " : sn.has(e.type);
}
//#endregion
//#region node_modules/react-aria/dist/private/interactions/useFocusWithin.mjs
function ln(e) {
	let { isDisabled: t, onBlurWithin: n, onFocusWithin: i, onFocusWithinChange: a } = e, o = s({ isFocusWithin: !1 }), { addGlobalListener: c, removeAllGlobalListeners: l } = Ut(), u = r((e) => {
		z(e.currentTarget, V(e)) && o.current.isFocusWithin && !z(e.currentTarget, e.relatedTarget) && (o.current.isFocusWithin = !1, l(), n && n(e), a && a(!1));
	}, [
		n,
		a,
		o,
		l
	]), d = ke(u), f = r((e) => {
		if (!z(e.currentTarget, V(e))) return;
		let t = V(e), n = L(t), r = B(n);
		if (!o.current.isFocusWithin && r === t) {
			i && i(e), a && a(!0), o.current.isFocusWithin = !0, d(e);
			let t = e.currentTarget;
			c(n, "focus", (e) => {
				let r = V(e);
				if (o.current.isFocusWithin && !z(t, r)) {
					let e = new n.defaultView.FocusEvent("blur", { relatedTarget: r });
					Oe(e, t), u(De(e));
				}
			}, { capture: !0 });
		}
	}, [
		i,
		a,
		d,
		c,
		u
	]);
	return t ? { focusWithinProps: {
		onFocus: void 0,
		onBlur: void 0
	} } : { focusWithinProps: {
		onFocus: f,
		onBlur: u
	} };
}
//#endregion
//#region node_modules/react-aria/dist/private/focus/useFocusRing.mjs
function un(e = {}) {
	let { autoFocus: t = !1, isTextInput: n, within: i } = e, a = s({
		isFocused: !1,
		isFocusVisible: t || ot()
	}), [o, l] = c(!1), [u, d] = c(() => a.current.isFocused && a.current.isFocusVisible), f = r(() => d(a.current.isFocused && a.current.isFocusVisible), []), p = r((e) => {
		a.current.isFocused = e, a.current.isFocusVisible = ot(), l(e), f();
	}, [f]);
	ut((e) => {
		a.current.isFocusVisible = e, f();
	}, [n, o], {
		enabled: o,
		isTextInput: n
	});
	let { focusProps: m } = vt({
		isDisabled: i,
		onFocusChange: p
	}), { focusWithinProps: h } = ln({
		isDisabled: !i,
		onFocusWithinChange: p
	});
	return {
		isFocused: o,
		isFocusVisible: u,
		focusProps: i ? h : m
	};
}
//#endregion
//#region node_modules/react-aria/dist/private/interactions/useHover.mjs
var dn = !1, fn = 0;
function pn() {
	dn = !0, setTimeout(() => {
		dn = !1;
	}, 500);
}
function mn(e) {
	e.pointerType === "touch" && pn();
}
function hn() {
	let e = L(null);
	if (e !== void 0) return fn === 0 && (typeof PointerEvent < "u" ? e.addEventListener("pointerup", mn) : process.env.NODE_ENV === "test" && e.addEventListener("touchend", pn)), fn++, () => {
		fn--, !(fn > 0) && (typeof PointerEvent < "u" ? e.removeEventListener("pointerup", mn) : process.env.NODE_ENV === "test" && e.removeEventListener("touchend", pn));
	};
}
function gn(e) {
	let { onHoverStart: t, onHoverChange: n, onHoverEnd: r, isDisabled: i } = e, [l, u] = c(!1), d = s({
		isHovered: !1,
		ignoreEmulatedMouseEvents: !1,
		pointerType: "",
		target: null
	}).current;
	a(hn, []);
	let { addGlobalListener: f, removeAllGlobalListeners: p } = Ut(), { hoverProps: m, triggerHoverEnd: h } = o(() => {
		let e = (e, r) => {
			if (d.pointerType = r, i || r === "touch" || d.isHovered || !z(e.currentTarget, V(e))) return;
			d.isHovered = !0;
			let o = e.currentTarget;
			d.target = o, f(L(V(e)), "pointerover", (e) => {
				d.isHovered && d.target && !z(d.target, V(e)) && a(e, e.pointerType);
			}, { capture: !0 }), t && t({
				type: "hoverstart",
				target: o,
				pointerType: r
			}), n && n(!0), u(!0);
		}, a = (e, t) => {
			let i = d.target;
			d.pointerType = "", d.target = null, !(t === "touch" || !d.isHovered || !i) && (d.isHovered = !1, p(), r && r({
				type: "hoverend",
				target: i,
				pointerType: t
			}), n && n(!1), u(!1));
		}, o = {};
		return typeof PointerEvent < "u" ? (o.onPointerEnter = (t) => {
			dn && t.pointerType === "mouse" || e(t, t.pointerType);
		}, o.onPointerLeave = (e) => {
			!i && z(e.currentTarget, V(e)) && a(e, e.pointerType);
		}) : process.env.NODE_ENV === "test" && (o.onTouchStart = () => {
			d.ignoreEmulatedMouseEvents = !0;
		}, o.onMouseEnter = (t) => {
			!d.ignoreEmulatedMouseEvents && !dn && e(t, "mouse"), d.ignoreEmulatedMouseEvents = !1;
		}, o.onMouseLeave = (e) => {
			!i && z(e.currentTarget, V(e)) && a(e, "mouse");
		}), {
			hoverProps: o,
			triggerHoverEnd: a
		};
	}, [
		t,
		n,
		r,
		i,
		d,
		f,
		p
	]);
	return a(() => {
		i && h({ currentTarget: d.target }, d.pointerType);
	}, [i]), {
		hoverProps: m,
		isHovered: l
	};
}
//#endregion
//#region node_modules/react-aria-components/dist/private/ProgressBar.mjs
var _n = /* @__PURE__ */ t(null), vn = 7e3, yn = null;
function bn(e, t = "assertive", n = vn) {
	yn ? yn.announce(e, t, n) : (yn = new xn(), (typeof IS_REACT_ACT_ENVIRONMENT == "boolean" ? IS_REACT_ACT_ENVIRONMENT : typeof jest < "u") ? yn.announce(e, t, n) : setTimeout(() => {
		yn?.isAttached() && yn?.announce(e, t, n);
	}, 100));
}
var xn = class {
	constructor() {
		this.node = null, this.assertiveLog = null, this.politeLog = null, typeof document < "u" && (this.node = document.createElement("div"), this.node.dataset.liveAnnouncer = "true", Object.assign(this.node.style, {
			border: 0,
			clip: "rect(0 0 0 0)",
			clipPath: "inset(50%)",
			height: "1px",
			margin: "-1px",
			overflow: "hidden",
			padding: 0,
			position: "absolute",
			width: "1px",
			whiteSpace: "nowrap"
		}), this.assertiveLog = this.createLog("assertive"), this.node.appendChild(this.assertiveLog), this.politeLog = this.createLog("polite"), this.node.appendChild(this.politeLog), document.body.prepend(this.node));
	}
	isAttached() {
		return this.node?.isConnected;
	}
	createLog(e) {
		let t = document.createElement("div");
		return t.setAttribute("role", "log"), t.setAttribute("aria-live", e), t.setAttribute("aria-relevant", "additions"), t;
	}
	destroy() {
		this.node &&= (document.body.removeChild(this.node), null);
	}
	announce(e, t = "assertive", n = vn) {
		if (!this.node) return;
		let r = document.createElement("div");
		typeof e == "object" ? (r.setAttribute("role", "img"), r.setAttribute("aria-labelledby", e["aria-labelledby"])) : r.textContent = e, t === "assertive" ? this.assertiveLog?.appendChild(r) : this.politeLog?.appendChild(r), e !== "" && setTimeout(() => {
			r.remove();
		}, n);
	}
	clear(e) {
		this.node && ((!e || e === "assertive") && this.assertiveLog && (this.assertiveLog.innerHTML = ""), (!e || e === "polite") && this.politeLog && (this.politeLog.innerHTML = ""));
	}
};
//#endregion
//#region node_modules/react-aria/dist/private/button/useButton.mjs
function Sn(e, t) {
	let { elementType: n = "button", isDisabled: r, onPress: i, onPressStart: a, onPressEnd: o, onPressUp: s, onPressChange: c, preventFocusOnPress: l, allowFocusWhenDisabled: u, onClick: d, href: f, target: p, rel: m, type: h = "button" } = e, g;
	g = n === "button" ? {
		type: h,
		disabled: r,
		form: e.form,
		formAction: e.formAction,
		formEncType: e.formEncType,
		formMethod: e.formMethod,
		formNoValidate: e.formNoValidate,
		formTarget: e.formTarget,
		name: e.name,
		value: e.value
	} : {
		role: "button",
		href: n === "a" && !r ? f : void 0,
		target: n === "a" ? p : void 0,
		type: n === "input" ? h : void 0,
		disabled: n === "input" ? r : void 0,
		"aria-disabled": !r || n === "input" ? void 0 : r,
		rel: n === "a" ? m : void 0
	};
	let { pressProps: _, isPressed: v } = Yt({
		onPressStart: a,
		onPressEnd: o,
		onPressChange: c,
		onPress: i,
		onPressUp: s,
		onClick: d,
		isDisabled: r,
		preventFocusOnPress: l,
		ref: t
	}), { focusableProps: y } = wt(e, t);
	u && (y.tabIndex = r ? -1 : y.tabIndex);
	let b = N(y, _, Nt(e, { labelable: !0 }));
	return {
		isPressed: v,
		buttonProps: N(g, b, {
			"aria-haspopup": e["aria-haspopup"],
			"aria-expanded": e["aria-expanded"],
			"aria-controls": e["aria-controls"],
			"aria-pressed": e["aria-pressed"],
			"aria-current": e["aria-current"],
			"aria-disabled": e["aria-disabled"]
		})
	};
}
//#endregion
//#region node_modules/react-aria-components/dist/private/Button.mjs
var Cn = /* @__PURE__ */ t({}), wn = /* @__PURE__ */ Et(function(t, n) {
	[t, n] = se(t, n, Cn);
	let r = t, { isPending: i } = r, { buttonProps: o, isPressed: c } = Sn(t, n);
	o = En(o, i);
	let { focusProps: l, isFocused: u, isFocusVisible: d } = un(t), { hoverProps: f, isHovered: p } = gn({
		...t,
		isDisabled: t.isDisabled || i
	}), m = {
		isHovered: p,
		isPressed: (r.isPressed || c) && !i,
		isFocused: u,
		isFocusVisible: d,
		isDisabled: t.isDisabled || !1,
		isPending: i ?? !1
	}, h = P({
		...t,
		values: m,
		defaultClassName: "react-aria-Button"
	}), g = k(o.id), _ = k(), v = o["aria-labelledby"];
	i && (v ? v = `${v} ${_}` : o["aria-label"] && (v = `${g} ${_}`));
	let y = s(i);
	a(() => {
		let e = { "aria-labelledby": v || g };
		(!y.current && u && i || y.current && u && !i) && bn(e, "assertive"), y.current = i;
	}, [
		i,
		u,
		v,
		g
	]);
	let b = Nt(t, { global: !0 });
	return delete b.onClick, /* @__PURE__ */ e.createElement(le.button, {
		...N(b, h, o, l, f),
		type: o.type === "submit" && i ? "button" : o.type,
		id: g,
		ref: n,
		"aria-labelledby": v,
		slot: t.slot || void 0,
		"aria-disabled": i ? "true" : o["aria-disabled"],
		"data-disabled": t.isDisabled || void 0,
		"data-pressed": m.isPressed || void 0,
		"data-hovered": p || void 0,
		"data-focused": u || void 0,
		"data-pending": i || void 0,
		"data-focus-visible": d || void 0
	}, /* @__PURE__ */ e.createElement(_n.Provider, { value: { id: _ } }, h.children));
}), Tn = /Focus|Blur|Hover|Pointer(Enter|Leave|Over|Out)|Mouse(Enter|Leave|Over|Out)/;
function En(e, t) {
	if (t) {
		for (let t in e) t.startsWith("on") && !Tn.test(t) && (e[t] = void 0);
		e.href = void 0, e.target = void 0;
	}
	return e;
}
//#endregion
//#region node_modules/react-aria-components/dist/private/Input.mjs
var Dn = /* @__PURE__ */ t({}), On = (e) => {
	let { onHoverStart: t, onHoverChange: n, onHoverEnd: r, ...i } = e;
	return i;
}, kn = /* @__PURE__ */ Et(function(t, n) {
	[t, n] = se(t, n, Dn);
	let { hoverProps: r, isHovered: i } = gn({
		...t,
		isDisabled: t.disabled
	}), { isFocused: a, isFocusVisible: o, focusProps: s } = un({
		isTextInput: !0,
		autoFocus: t.autoFocus
	}), c = !!t["aria-invalid"] && t["aria-invalid"] !== "false", l = P({
		...t,
		values: {
			isHovered: i,
			isFocused: a,
			isFocusVisible: o,
			isDisabled: t.disabled || !1,
			isInvalid: c
		},
		defaultClassName: "react-aria-Input"
	});
	return /* @__PURE__ */ e.createElement(le.input, {
		...N(On(t), s, r),
		...l,
		ref: n,
		"data-focused": a || void 0,
		"data-disabled": t.disabled || void 0,
		"data-hovered": i || void 0,
		"data-focus-visible": o || void 0,
		"data-invalid": c || void 0
	});
}), An = (e, t) => {
	let n = Array(e.length + t.length);
	for (let t = 0; t < e.length; t++) n[t] = e[t];
	for (let r = 0; r < t.length; r++) n[e.length + r] = t[r];
	return n;
}, jn = (e, t) => ({
	classGroupId: e,
	validator: t
}), Mn = (e = /* @__PURE__ */ new Map(), t = null, n) => ({
	nextPart: e,
	validators: t,
	classGroupId: n
}), Nn = "-", Pn = [], Fn = "arbitrary..", In = (e) => {
	let t = zn(e), { conflictingClassGroups: n, conflictingClassGroupModifiers: r } = e;
	return {
		getClassGroupId: (e) => {
			if (e.startsWith("[") && e.endsWith("]")) return Rn(e);
			let n = e.split(Nn);
			return Ln(n, +(n[0] === "" && n.length > 1), t);
		},
		getConflictingClassGroupIds: (e, t) => {
			if (t) {
				let t = r[e], i = n[e];
				return t ? i ? An(i, t) : t : i || Pn;
			}
			return n[e] || Pn;
		}
	};
}, Ln = (e, t, n) => {
	if (e.length - t === 0) return n.classGroupId;
	let r = e[t], i = n.nextPart.get(r);
	if (i) {
		let n = Ln(e, t + 1, i);
		if (n) return n;
	}
	let a = n.validators;
	if (a === null) return;
	let o = t === 0 ? e.join(Nn) : e.slice(t).join(Nn), s = a.length;
	for (let e = 0; e < s; e++) {
		let t = a[e];
		if (t.validator(o)) return t.classGroupId;
	}
}, Rn = (e) => e.slice(1, -1).indexOf(":") === -1 ? void 0 : (() => {
	let t = e.slice(1, -1), n = t.indexOf(":"), r = t.slice(0, n);
	return r ? Fn + r : void 0;
})(), zn = (e) => {
	let { theme: t, classGroups: n } = e;
	return Bn(n, t);
}, Bn = (e, t) => {
	let n = Mn();
	for (let r in e) {
		let i = e[r];
		Vn(i, n, r, t);
	}
	return n;
}, Vn = (e, t, n, r) => {
	let i = e.length;
	for (let a = 0; a < i; a++) {
		let i = e[a];
		Hn(i, t, n, r);
	}
}, Hn = (e, t, n, r) => {
	if (typeof e == "string") {
		Un(e, t, n);
		return;
	}
	if (typeof e == "function") {
		Wn(e, t, n, r);
		return;
	}
	Gn(e, t, n, r);
}, Un = (e, t, n) => {
	let r = e === "" ? t : Kn(t, e);
	r.classGroupId = n;
}, Wn = (e, t, n, r) => {
	if (qn(e)) {
		Vn(e(r), t, n, r);
		return;
	}
	t.validators === null && (t.validators = []), t.validators.push(jn(n, e));
}, Gn = (e, t, n, r) => {
	let i = Object.entries(e), a = i.length;
	for (let e = 0; e < a; e++) {
		let [a, o] = i[e];
		Vn(o, Kn(t, a), n, r);
	}
}, Kn = (e, t) => {
	let n = e, r = t.split(Nn), i = r.length;
	for (let e = 0; e < i; e++) {
		let t = r[e], i = n.nextPart.get(t);
		i || (i = Mn(), n.nextPart.set(t, i)), n = i;
	}
	return n;
}, qn = (e) => "isThemeGetter" in e && e.isThemeGetter === !0, Jn = (e) => {
	if (e < 1) return {
		get: () => void 0,
		set: () => {}
	};
	let t = 0, n = Object.create(null), r = Object.create(null), i = (i, a) => {
		n[i] = a, t++, t > e && (t = 0, r = n, n = Object.create(null));
	};
	return {
		get(e) {
			let t = n[e];
			if (t !== void 0) return t;
			if ((t = r[e]) !== void 0) return i(e, t), t;
		},
		set(e, t) {
			e in n ? n[e] = t : i(e, t);
		}
	};
}, Yn = "!", Xn = ":", Zn = [], Qn = (e, t, n, r, i) => ({
	modifiers: e,
	hasImportantModifier: t,
	baseClassName: n,
	maybePostfixModifierPosition: r,
	isExternal: i
}), $n = (e) => {
	let { prefix: t, experimentalParseClassName: n } = e, r = (e) => {
		let t = [], n = 0, r = 0, i = 0, a, o = e.length;
		for (let s = 0; s < o; s++) {
			let o = e[s];
			if (n === 0 && r === 0) {
				if (o === Xn) {
					t.push(e.slice(i, s)), i = s + 1;
					continue;
				}
				if (o === "/") {
					a = s;
					continue;
				}
			}
			o === "[" ? n++ : o === "]" ? n-- : o === "(" ? r++ : o === ")" && r--;
		}
		let s = t.length === 0 ? e : e.slice(i), c = s, l = !1;
		s.endsWith(Yn) ? (c = s.slice(0, -1), l = !0) : s.startsWith(Yn) && (c = s.slice(1), l = !0);
		let u = a && a > i ? a - i : void 0;
		return Qn(t, l, c, u);
	};
	if (t) {
		let e = t + Xn, n = r;
		r = (t) => t.startsWith(e) ? n(t.slice(e.length)) : Qn(Zn, !1, t, void 0, !0);
	}
	if (n) {
		let e = r;
		r = (t) => n({
			className: t,
			parseClassName: e
		});
	}
	return r;
}, er = (e) => {
	let t = /* @__PURE__ */ new Map();
	return e.orderSensitiveModifiers.forEach((e, n) => {
		t.set(e, 1e6 + n);
	}), (e) => {
		let n = [], r = [];
		for (let i = 0; i < e.length; i++) {
			let a = e[i], o = a[0] === "[", s = t.has(a);
			o || s ? (r.length > 0 && (r.sort(), n.push(...r), r = []), n.push(a)) : r.push(a);
		}
		return r.length > 0 && (r.sort(), n.push(...r)), n;
	};
}, tr = (e) => ({
	cache: Jn(e.cacheSize),
	parseClassName: $n(e),
	sortModifiers: er(e),
	...In(e)
}), nr = /\s+/, rr = (e, t) => {
	let { parseClassName: n, getClassGroupId: r, getConflictingClassGroupIds: i, sortModifiers: a } = t, o = [], s = e.trim().split(nr), c = "";
	for (let e = s.length - 1; e >= 0; --e) {
		let t = s[e], { isExternal: l, modifiers: u, hasImportantModifier: d, baseClassName: f, maybePostfixModifierPosition: p } = n(t);
		if (l) {
			c = t + (c.length > 0 ? " " + c : c);
			continue;
		}
		let m = !!p, h = r(m ? f.substring(0, p) : f);
		if (!h) {
			if (!m) {
				c = t + (c.length > 0 ? " " + c : c);
				continue;
			}
			if (h = r(f), !h) {
				c = t + (c.length > 0 ? " " + c : c);
				continue;
			}
			m = !1;
		}
		let g = u.length === 0 ? "" : u.length === 1 ? u[0] : a(u).join(":"), _ = d ? g + Yn : g, v = _ + h;
		if (o.indexOf(v) > -1) continue;
		o.push(v);
		let y = i(h, m);
		for (let e = 0; e < y.length; ++e) {
			let t = y[e];
			o.push(_ + t);
		}
		c = t + (c.length > 0 ? " " + c : c);
	}
	return c;
}, ir = (...e) => {
	let t = 0, n, r, i = "";
	for (; t < e.length;) (n = e[t++]) && (r = ar(n)) && (i && (i += " "), i += r);
	return i;
}, ar = (e) => {
	if (typeof e == "string") return e;
	let t, n = "";
	for (let r = 0; r < e.length; r++) e[r] && (t = ar(e[r])) && (n && (n += " "), n += t);
	return n;
}, or = (e, ...t) => {
	let n, r, i, a, o = (o) => (n = tr(t.reduce((e, t) => t(e), e())), r = n.cache.get, i = n.cache.set, a = s, s(o)), s = (e) => {
		let t = r(e);
		if (t) return t;
		let a = rr(e, n);
		return i(e, a), a;
	};
	return a = o, (...e) => a(ir(...e));
}, sr = [], K = (e) => {
	let t = (t) => t[e] || sr;
	return t.isThemeGetter = !0, t;
}, cr = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, lr = /^\((?:(\w[\w-]*):)?(.+)\)$/i, ur = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/, dr = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, fr = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, pr = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/, mr = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, hr = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, q = (e) => ur.test(e), J = (e) => !!e && !Number.isNaN(Number(e)), Y = (e) => !!e && Number.isInteger(Number(e)), gr = (e) => e.endsWith("%") && J(e.slice(0, -1)), X = (e) => dr.test(e), _r = () => !0, vr = (e) => fr.test(e) && !pr.test(e), yr = () => !1, br = (e) => mr.test(e), xr = (e) => hr.test(e), Sr = (e) => !Z(e) && !Q(e), Cr = (e) => $(e, Vr, yr), Z = (e) => cr.test(e), wr = (e) => $(e, Hr, vr), Tr = (e) => $(e, Ur, J), Er = (e) => $(e, Gr, _r), Dr = (e) => $(e, Wr, yr), Or = (e) => $(e, zr, yr), kr = (e) => $(e, Br, xr), Ar = (e) => $(e, Kr, br), Q = (e) => lr.test(e), jr = (e) => Rr(e, Hr), Mr = (e) => Rr(e, Wr), Nr = (e) => Rr(e, zr), Pr = (e) => Rr(e, Vr), Fr = (e) => Rr(e, Br), Ir = (e) => Rr(e, Kr, !0), Lr = (e) => Rr(e, Gr, !0), $ = (e, t, n) => {
	let r = cr.exec(e);
	return r ? r[1] ? t(r[1]) : n(r[2]) : !1;
}, Rr = (e, t, n = !1) => {
	let r = lr.exec(e);
	return r ? r[1] ? t(r[1]) : n : !1;
}, zr = (e) => e === "position" || e === "percentage", Br = (e) => e === "image" || e === "url", Vr = (e) => e === "length" || e === "size" || e === "bg-size", Hr = (e) => e === "length", Ur = (e) => e === "number", Wr = (e) => e === "family-name", Gr = (e) => e === "number" || e === "weight", Kr = (e) => e === "shadow", qr = /* @__PURE__ */ or(() => {
	let e = K("color"), t = K("font"), n = K("text"), r = K("font-weight"), i = K("tracking"), a = K("leading"), o = K("breakpoint"), s = K("container"), c = K("spacing"), l = K("radius"), u = K("shadow"), d = K("inset-shadow"), f = K("text-shadow"), p = K("drop-shadow"), m = K("blur"), h = K("perspective"), g = K("aspect"), _ = K("ease"), v = K("animate"), y = () => [
		"auto",
		"avoid",
		"all",
		"avoid-page",
		"page",
		"left",
		"right",
		"column"
	], b = () => [
		"center",
		"top",
		"bottom",
		"left",
		"right",
		"top-left",
		"left-top",
		"top-right",
		"right-top",
		"bottom-right",
		"right-bottom",
		"bottom-left",
		"left-bottom"
	], ee = () => [
		...b(),
		Q,
		Z
	], te = () => [
		"auto",
		"hidden",
		"clip",
		"visible",
		"scroll"
	], x = () => [
		"auto",
		"contain",
		"none"
	], S = () => [
		Q,
		Z,
		c
	], C = () => [
		q,
		"full",
		"auto",
		...S()
	], w = () => [
		Y,
		"none",
		"subgrid",
		Q,
		Z
	], ne = () => [
		"auto",
		{ span: [
			"full",
			Y,
			Q,
			Z
		] },
		Y,
		Q,
		Z
	], T = () => [
		Y,
		"auto",
		Q,
		Z
	], E = () => [
		"auto",
		"min",
		"max",
		"fr",
		Q,
		Z
	], D = () => [
		"start",
		"end",
		"center",
		"between",
		"around",
		"evenly",
		"stretch",
		"baseline",
		"center-safe",
		"end-safe"
	], O = () => [
		"start",
		"end",
		"center",
		"stretch",
		"center-safe",
		"end-safe"
	], k = () => ["auto", ...S()], A = () => [
		q,
		"auto",
		"full",
		"dvw",
		"dvh",
		"lvw",
		"lvh",
		"svw",
		"svh",
		"min",
		"max",
		"fit",
		...S()
	], j = () => [
		q,
		"screen",
		"full",
		"dvw",
		"lvw",
		"svw",
		"min",
		"max",
		"fit",
		...S()
	], re = () => [
		q,
		"screen",
		"full",
		"lh",
		"dvh",
		"lvh",
		"svh",
		"min",
		"max",
		"fit",
		...S()
	], M = () => [
		e,
		Q,
		Z
	], ie = () => [
		...b(),
		Nr,
		Or,
		{ position: [Q, Z] }
	], N = () => ["no-repeat", { repeat: [
		"",
		"x",
		"y",
		"space",
		"round"
	] }], ae = () => [
		"auto",
		"cover",
		"contain",
		Pr,
		Cr,
		{ size: [Q, Z] }
	], oe = () => [
		gr,
		jr,
		wr
	], P = () => [
		"",
		"none",
		"full",
		l,
		Q,
		Z
	], F = () => [
		"",
		J,
		jr,
		wr
	], se = () => [
		"solid",
		"dashed",
		"dotted",
		"double"
	], ce = () => [
		"normal",
		"multiply",
		"screen",
		"overlay",
		"darken",
		"lighten",
		"color-dodge",
		"color-burn",
		"hard-light",
		"soft-light",
		"difference",
		"exclusion",
		"hue",
		"saturation",
		"color",
		"luminosity"
	], I = () => [
		J,
		gr,
		Nr,
		Or
	], le = () => [
		"",
		"none",
		m,
		Q,
		Z
	], L = () => [
		"none",
		J,
		Q,
		Z
	], R = () => [
		"none",
		J,
		Q,
		Z
	], ue = () => [
		J,
		Q,
		Z
	], de = () => [
		q,
		"full",
		...S()
	];
	return {
		cacheSize: 500,
		theme: {
			animate: [
				"spin",
				"ping",
				"pulse",
				"bounce"
			],
			aspect: ["video"],
			blur: [X],
			breakpoint: [X],
			color: [_r],
			container: [X],
			"drop-shadow": [X],
			ease: [
				"in",
				"out",
				"in-out"
			],
			font: [Sr],
			"font-weight": [
				"thin",
				"extralight",
				"light",
				"normal",
				"medium",
				"semibold",
				"bold",
				"extrabold",
				"black"
			],
			"inset-shadow": [X],
			leading: [
				"none",
				"tight",
				"snug",
				"normal",
				"relaxed",
				"loose"
			],
			perspective: [
				"dramatic",
				"near",
				"normal",
				"midrange",
				"distant",
				"none"
			],
			radius: [X],
			shadow: [X],
			spacing: ["px", J],
			text: [X],
			"text-shadow": [X],
			tracking: [
				"tighter",
				"tight",
				"normal",
				"wide",
				"wider",
				"widest"
			]
		},
		classGroups: {
			aspect: [{ aspect: [
				"auto",
				"square",
				q,
				Z,
				Q,
				g
			] }],
			container: ["container"],
			columns: [{ columns: [
				J,
				Z,
				Q,
				s
			] }],
			"break-after": [{ "break-after": y() }],
			"break-before": [{ "break-before": y() }],
			"break-inside": [{ "break-inside": [
				"auto",
				"avoid",
				"avoid-page",
				"avoid-column"
			] }],
			"box-decoration": [{ "box-decoration": ["slice", "clone"] }],
			box: [{ box: ["border", "content"] }],
			display: [
				"block",
				"inline-block",
				"inline",
				"flex",
				"inline-flex",
				"table",
				"inline-table",
				"table-caption",
				"table-cell",
				"table-column",
				"table-column-group",
				"table-footer-group",
				"table-header-group",
				"table-row-group",
				"table-row",
				"flow-root",
				"grid",
				"inline-grid",
				"contents",
				"list-item",
				"hidden"
			],
			sr: ["sr-only", "not-sr-only"],
			float: [{ float: [
				"right",
				"left",
				"none",
				"start",
				"end"
			] }],
			clear: [{ clear: [
				"left",
				"right",
				"both",
				"none",
				"start",
				"end"
			] }],
			isolation: ["isolate", "isolation-auto"],
			"object-fit": [{ object: [
				"contain",
				"cover",
				"fill",
				"none",
				"scale-down"
			] }],
			"object-position": [{ object: ee() }],
			overflow: [{ overflow: te() }],
			"overflow-x": [{ "overflow-x": te() }],
			"overflow-y": [{ "overflow-y": te() }],
			overscroll: [{ overscroll: x() }],
			"overscroll-x": [{ "overscroll-x": x() }],
			"overscroll-y": [{ "overscroll-y": x() }],
			position: [
				"static",
				"fixed",
				"absolute",
				"relative",
				"sticky"
			],
			inset: [{ inset: C() }],
			"inset-x": [{ "inset-x": C() }],
			"inset-y": [{ "inset-y": C() }],
			start: [{
				"inset-s": C(),
				start: C()
			}],
			end: [{
				"inset-e": C(),
				end: C()
			}],
			"inset-bs": [{ "inset-bs": C() }],
			"inset-be": [{ "inset-be": C() }],
			top: [{ top: C() }],
			right: [{ right: C() }],
			bottom: [{ bottom: C() }],
			left: [{ left: C() }],
			visibility: [
				"visible",
				"invisible",
				"collapse"
			],
			z: [{ z: [
				Y,
				"auto",
				Q,
				Z
			] }],
			basis: [{ basis: [
				q,
				"full",
				"auto",
				s,
				...S()
			] }],
			"flex-direction": [{ flex: [
				"row",
				"row-reverse",
				"col",
				"col-reverse"
			] }],
			"flex-wrap": [{ flex: [
				"nowrap",
				"wrap",
				"wrap-reverse"
			] }],
			flex: [{ flex: [
				J,
				q,
				"auto",
				"initial",
				"none",
				Z
			] }],
			grow: [{ grow: [
				"",
				J,
				Q,
				Z
			] }],
			shrink: [{ shrink: [
				"",
				J,
				Q,
				Z
			] }],
			order: [{ order: [
				Y,
				"first",
				"last",
				"none",
				Q,
				Z
			] }],
			"grid-cols": [{ "grid-cols": w() }],
			"col-start-end": [{ col: ne() }],
			"col-start": [{ "col-start": T() }],
			"col-end": [{ "col-end": T() }],
			"grid-rows": [{ "grid-rows": w() }],
			"row-start-end": [{ row: ne() }],
			"row-start": [{ "row-start": T() }],
			"row-end": [{ "row-end": T() }],
			"grid-flow": [{ "grid-flow": [
				"row",
				"col",
				"dense",
				"row-dense",
				"col-dense"
			] }],
			"auto-cols": [{ "auto-cols": E() }],
			"auto-rows": [{ "auto-rows": E() }],
			gap: [{ gap: S() }],
			"gap-x": [{ "gap-x": S() }],
			"gap-y": [{ "gap-y": S() }],
			"justify-content": [{ justify: [...D(), "normal"] }],
			"justify-items": [{ "justify-items": [...O(), "normal"] }],
			"justify-self": [{ "justify-self": ["auto", ...O()] }],
			"align-content": [{ content: ["normal", ...D()] }],
			"align-items": [{ items: [...O(), { baseline: ["", "last"] }] }],
			"align-self": [{ self: [
				"auto",
				...O(),
				{ baseline: ["", "last"] }
			] }],
			"place-content": [{ "place-content": D() }],
			"place-items": [{ "place-items": [...O(), "baseline"] }],
			"place-self": [{ "place-self": ["auto", ...O()] }],
			p: [{ p: S() }],
			px: [{ px: S() }],
			py: [{ py: S() }],
			ps: [{ ps: S() }],
			pe: [{ pe: S() }],
			pbs: [{ pbs: S() }],
			pbe: [{ pbe: S() }],
			pt: [{ pt: S() }],
			pr: [{ pr: S() }],
			pb: [{ pb: S() }],
			pl: [{ pl: S() }],
			m: [{ m: k() }],
			mx: [{ mx: k() }],
			my: [{ my: k() }],
			ms: [{ ms: k() }],
			me: [{ me: k() }],
			mbs: [{ mbs: k() }],
			mbe: [{ mbe: k() }],
			mt: [{ mt: k() }],
			mr: [{ mr: k() }],
			mb: [{ mb: k() }],
			ml: [{ ml: k() }],
			"space-x": [{ "space-x": S() }],
			"space-x-reverse": ["space-x-reverse"],
			"space-y": [{ "space-y": S() }],
			"space-y-reverse": ["space-y-reverse"],
			size: [{ size: A() }],
			"inline-size": [{ inline: ["auto", ...j()] }],
			"min-inline-size": [{ "min-inline": ["auto", ...j()] }],
			"max-inline-size": [{ "max-inline": ["none", ...j()] }],
			"block-size": [{ block: ["auto", ...re()] }],
			"min-block-size": [{ "min-block": ["auto", ...re()] }],
			"max-block-size": [{ "max-block": ["none", ...re()] }],
			w: [{ w: [
				s,
				"screen",
				...A()
			] }],
			"min-w": [{ "min-w": [
				s,
				"screen",
				"none",
				...A()
			] }],
			"max-w": [{ "max-w": [
				s,
				"screen",
				"none",
				"prose",
				{ screen: [o] },
				...A()
			] }],
			h: [{ h: [
				"screen",
				"lh",
				...A()
			] }],
			"min-h": [{ "min-h": [
				"screen",
				"lh",
				"none",
				...A()
			] }],
			"max-h": [{ "max-h": [
				"screen",
				"lh",
				...A()
			] }],
			"font-size": [{ text: [
				"base",
				n,
				jr,
				wr
			] }],
			"font-smoothing": ["antialiased", "subpixel-antialiased"],
			"font-style": ["italic", "not-italic"],
			"font-weight": [{ font: [
				r,
				Lr,
				Er
			] }],
			"font-stretch": [{ "font-stretch": [
				"ultra-condensed",
				"extra-condensed",
				"condensed",
				"semi-condensed",
				"normal",
				"semi-expanded",
				"expanded",
				"extra-expanded",
				"ultra-expanded",
				gr,
				Z
			] }],
			"font-family": [{ font: [
				Mr,
				Dr,
				t
			] }],
			"font-features": [{ "font-features": [Z] }],
			"fvn-normal": ["normal-nums"],
			"fvn-ordinal": ["ordinal"],
			"fvn-slashed-zero": ["slashed-zero"],
			"fvn-figure": ["lining-nums", "oldstyle-nums"],
			"fvn-spacing": ["proportional-nums", "tabular-nums"],
			"fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
			tracking: [{ tracking: [
				i,
				Q,
				Z
			] }],
			"line-clamp": [{ "line-clamp": [
				J,
				"none",
				Q,
				Tr
			] }],
			leading: [{ leading: [a, ...S()] }],
			"list-image": [{ "list-image": [
				"none",
				Q,
				Z
			] }],
			"list-style-position": [{ list: ["inside", "outside"] }],
			"list-style-type": [{ list: [
				"disc",
				"decimal",
				"none",
				Q,
				Z
			] }],
			"text-alignment": [{ text: [
				"left",
				"center",
				"right",
				"justify",
				"start",
				"end"
			] }],
			"placeholder-color": [{ placeholder: M() }],
			"text-color": [{ text: M() }],
			"text-decoration": [
				"underline",
				"overline",
				"line-through",
				"no-underline"
			],
			"text-decoration-style": [{ decoration: [...se(), "wavy"] }],
			"text-decoration-thickness": [{ decoration: [
				J,
				"from-font",
				"auto",
				Q,
				wr
			] }],
			"text-decoration-color": [{ decoration: M() }],
			"underline-offset": [{ "underline-offset": [
				J,
				"auto",
				Q,
				Z
			] }],
			"text-transform": [
				"uppercase",
				"lowercase",
				"capitalize",
				"normal-case"
			],
			"text-overflow": [
				"truncate",
				"text-ellipsis",
				"text-clip"
			],
			"text-wrap": [{ text: [
				"wrap",
				"nowrap",
				"balance",
				"pretty"
			] }],
			indent: [{ indent: S() }],
			"vertical-align": [{ align: [
				"baseline",
				"top",
				"middle",
				"bottom",
				"text-top",
				"text-bottom",
				"sub",
				"super",
				Q,
				Z
			] }],
			whitespace: [{ whitespace: [
				"normal",
				"nowrap",
				"pre",
				"pre-line",
				"pre-wrap",
				"break-spaces"
			] }],
			break: [{ break: [
				"normal",
				"words",
				"all",
				"keep"
			] }],
			wrap: [{ wrap: [
				"break-word",
				"anywhere",
				"normal"
			] }],
			hyphens: [{ hyphens: [
				"none",
				"manual",
				"auto"
			] }],
			content: [{ content: [
				"none",
				Q,
				Z
			] }],
			"bg-attachment": [{ bg: [
				"fixed",
				"local",
				"scroll"
			] }],
			"bg-clip": [{ "bg-clip": [
				"border",
				"padding",
				"content",
				"text"
			] }],
			"bg-origin": [{ "bg-origin": [
				"border",
				"padding",
				"content"
			] }],
			"bg-position": [{ bg: ie() }],
			"bg-repeat": [{ bg: N() }],
			"bg-size": [{ bg: ae() }],
			"bg-image": [{ bg: [
				"none",
				{
					linear: [
						{ to: [
							"t",
							"tr",
							"r",
							"br",
							"b",
							"bl",
							"l",
							"tl"
						] },
						Y,
						Q,
						Z
					],
					radial: [
						"",
						Q,
						Z
					],
					conic: [
						Y,
						Q,
						Z
					]
				},
				Fr,
				kr
			] }],
			"bg-color": [{ bg: M() }],
			"gradient-from-pos": [{ from: oe() }],
			"gradient-via-pos": [{ via: oe() }],
			"gradient-to-pos": [{ to: oe() }],
			"gradient-from": [{ from: M() }],
			"gradient-via": [{ via: M() }],
			"gradient-to": [{ to: M() }],
			rounded: [{ rounded: P() }],
			"rounded-s": [{ "rounded-s": P() }],
			"rounded-e": [{ "rounded-e": P() }],
			"rounded-t": [{ "rounded-t": P() }],
			"rounded-r": [{ "rounded-r": P() }],
			"rounded-b": [{ "rounded-b": P() }],
			"rounded-l": [{ "rounded-l": P() }],
			"rounded-ss": [{ "rounded-ss": P() }],
			"rounded-se": [{ "rounded-se": P() }],
			"rounded-ee": [{ "rounded-ee": P() }],
			"rounded-es": [{ "rounded-es": P() }],
			"rounded-tl": [{ "rounded-tl": P() }],
			"rounded-tr": [{ "rounded-tr": P() }],
			"rounded-br": [{ "rounded-br": P() }],
			"rounded-bl": [{ "rounded-bl": P() }],
			"border-w": [{ border: F() }],
			"border-w-x": [{ "border-x": F() }],
			"border-w-y": [{ "border-y": F() }],
			"border-w-s": [{ "border-s": F() }],
			"border-w-e": [{ "border-e": F() }],
			"border-w-bs": [{ "border-bs": F() }],
			"border-w-be": [{ "border-be": F() }],
			"border-w-t": [{ "border-t": F() }],
			"border-w-r": [{ "border-r": F() }],
			"border-w-b": [{ "border-b": F() }],
			"border-w-l": [{ "border-l": F() }],
			"divide-x": [{ "divide-x": F() }],
			"divide-x-reverse": ["divide-x-reverse"],
			"divide-y": [{ "divide-y": F() }],
			"divide-y-reverse": ["divide-y-reverse"],
			"border-style": [{ border: [
				...se(),
				"hidden",
				"none"
			] }],
			"divide-style": [{ divide: [
				...se(),
				"hidden",
				"none"
			] }],
			"border-color": [{ border: M() }],
			"border-color-x": [{ "border-x": M() }],
			"border-color-y": [{ "border-y": M() }],
			"border-color-s": [{ "border-s": M() }],
			"border-color-e": [{ "border-e": M() }],
			"border-color-bs": [{ "border-bs": M() }],
			"border-color-be": [{ "border-be": M() }],
			"border-color-t": [{ "border-t": M() }],
			"border-color-r": [{ "border-r": M() }],
			"border-color-b": [{ "border-b": M() }],
			"border-color-l": [{ "border-l": M() }],
			"divide-color": [{ divide: M() }],
			"outline-style": [{ outline: [
				...se(),
				"none",
				"hidden"
			] }],
			"outline-offset": [{ "outline-offset": [
				J,
				Q,
				Z
			] }],
			"outline-w": [{ outline: [
				"",
				J,
				jr,
				wr
			] }],
			"outline-color": [{ outline: M() }],
			shadow: [{ shadow: [
				"",
				"none",
				u,
				Ir,
				Ar
			] }],
			"shadow-color": [{ shadow: M() }],
			"inset-shadow": [{ "inset-shadow": [
				"none",
				d,
				Ir,
				Ar
			] }],
			"inset-shadow-color": [{ "inset-shadow": M() }],
			"ring-w": [{ ring: F() }],
			"ring-w-inset": ["ring-inset"],
			"ring-color": [{ ring: M() }],
			"ring-offset-w": [{ "ring-offset": [J, wr] }],
			"ring-offset-color": [{ "ring-offset": M() }],
			"inset-ring-w": [{ "inset-ring": F() }],
			"inset-ring-color": [{ "inset-ring": M() }],
			"text-shadow": [{ "text-shadow": [
				"none",
				f,
				Ir,
				Ar
			] }],
			"text-shadow-color": [{ "text-shadow": M() }],
			opacity: [{ opacity: [
				J,
				Q,
				Z
			] }],
			"mix-blend": [{ "mix-blend": [
				...ce(),
				"plus-darker",
				"plus-lighter"
			] }],
			"bg-blend": [{ "bg-blend": ce() }],
			"mask-clip": [{ "mask-clip": [
				"border",
				"padding",
				"content",
				"fill",
				"stroke",
				"view"
			] }, "mask-no-clip"],
			"mask-composite": [{ mask: [
				"add",
				"subtract",
				"intersect",
				"exclude"
			] }],
			"mask-image-linear-pos": [{ "mask-linear": [J] }],
			"mask-image-linear-from-pos": [{ "mask-linear-from": I() }],
			"mask-image-linear-to-pos": [{ "mask-linear-to": I() }],
			"mask-image-linear-from-color": [{ "mask-linear-from": M() }],
			"mask-image-linear-to-color": [{ "mask-linear-to": M() }],
			"mask-image-t-from-pos": [{ "mask-t-from": I() }],
			"mask-image-t-to-pos": [{ "mask-t-to": I() }],
			"mask-image-t-from-color": [{ "mask-t-from": M() }],
			"mask-image-t-to-color": [{ "mask-t-to": M() }],
			"mask-image-r-from-pos": [{ "mask-r-from": I() }],
			"mask-image-r-to-pos": [{ "mask-r-to": I() }],
			"mask-image-r-from-color": [{ "mask-r-from": M() }],
			"mask-image-r-to-color": [{ "mask-r-to": M() }],
			"mask-image-b-from-pos": [{ "mask-b-from": I() }],
			"mask-image-b-to-pos": [{ "mask-b-to": I() }],
			"mask-image-b-from-color": [{ "mask-b-from": M() }],
			"mask-image-b-to-color": [{ "mask-b-to": M() }],
			"mask-image-l-from-pos": [{ "mask-l-from": I() }],
			"mask-image-l-to-pos": [{ "mask-l-to": I() }],
			"mask-image-l-from-color": [{ "mask-l-from": M() }],
			"mask-image-l-to-color": [{ "mask-l-to": M() }],
			"mask-image-x-from-pos": [{ "mask-x-from": I() }],
			"mask-image-x-to-pos": [{ "mask-x-to": I() }],
			"mask-image-x-from-color": [{ "mask-x-from": M() }],
			"mask-image-x-to-color": [{ "mask-x-to": M() }],
			"mask-image-y-from-pos": [{ "mask-y-from": I() }],
			"mask-image-y-to-pos": [{ "mask-y-to": I() }],
			"mask-image-y-from-color": [{ "mask-y-from": M() }],
			"mask-image-y-to-color": [{ "mask-y-to": M() }],
			"mask-image-radial": [{ "mask-radial": [Q, Z] }],
			"mask-image-radial-from-pos": [{ "mask-radial-from": I() }],
			"mask-image-radial-to-pos": [{ "mask-radial-to": I() }],
			"mask-image-radial-from-color": [{ "mask-radial-from": M() }],
			"mask-image-radial-to-color": [{ "mask-radial-to": M() }],
			"mask-image-radial-shape": [{ "mask-radial": ["circle", "ellipse"] }],
			"mask-image-radial-size": [{ "mask-radial": [{
				closest: ["side", "corner"],
				farthest: ["side", "corner"]
			}] }],
			"mask-image-radial-pos": [{ "mask-radial-at": b() }],
			"mask-image-conic-pos": [{ "mask-conic": [J] }],
			"mask-image-conic-from-pos": [{ "mask-conic-from": I() }],
			"mask-image-conic-to-pos": [{ "mask-conic-to": I() }],
			"mask-image-conic-from-color": [{ "mask-conic-from": M() }],
			"mask-image-conic-to-color": [{ "mask-conic-to": M() }],
			"mask-mode": [{ mask: [
				"alpha",
				"luminance",
				"match"
			] }],
			"mask-origin": [{ "mask-origin": [
				"border",
				"padding",
				"content",
				"fill",
				"stroke",
				"view"
			] }],
			"mask-position": [{ mask: ie() }],
			"mask-repeat": [{ mask: N() }],
			"mask-size": [{ mask: ae() }],
			"mask-type": [{ "mask-type": ["alpha", "luminance"] }],
			"mask-image": [{ mask: [
				"none",
				Q,
				Z
			] }],
			filter: [{ filter: [
				"",
				"none",
				Q,
				Z
			] }],
			blur: [{ blur: le() }],
			brightness: [{ brightness: [
				J,
				Q,
				Z
			] }],
			contrast: [{ contrast: [
				J,
				Q,
				Z
			] }],
			"drop-shadow": [{ "drop-shadow": [
				"",
				"none",
				p,
				Ir,
				Ar
			] }],
			"drop-shadow-color": [{ "drop-shadow": M() }],
			grayscale: [{ grayscale: [
				"",
				J,
				Q,
				Z
			] }],
			"hue-rotate": [{ "hue-rotate": [
				J,
				Q,
				Z
			] }],
			invert: [{ invert: [
				"",
				J,
				Q,
				Z
			] }],
			saturate: [{ saturate: [
				J,
				Q,
				Z
			] }],
			sepia: [{ sepia: [
				"",
				J,
				Q,
				Z
			] }],
			"backdrop-filter": [{ "backdrop-filter": [
				"",
				"none",
				Q,
				Z
			] }],
			"backdrop-blur": [{ "backdrop-blur": le() }],
			"backdrop-brightness": [{ "backdrop-brightness": [
				J,
				Q,
				Z
			] }],
			"backdrop-contrast": [{ "backdrop-contrast": [
				J,
				Q,
				Z
			] }],
			"backdrop-grayscale": [{ "backdrop-grayscale": [
				"",
				J,
				Q,
				Z
			] }],
			"backdrop-hue-rotate": [{ "backdrop-hue-rotate": [
				J,
				Q,
				Z
			] }],
			"backdrop-invert": [{ "backdrop-invert": [
				"",
				J,
				Q,
				Z
			] }],
			"backdrop-opacity": [{ "backdrop-opacity": [
				J,
				Q,
				Z
			] }],
			"backdrop-saturate": [{ "backdrop-saturate": [
				J,
				Q,
				Z
			] }],
			"backdrop-sepia": [{ "backdrop-sepia": [
				"",
				J,
				Q,
				Z
			] }],
			"border-collapse": [{ border: ["collapse", "separate"] }],
			"border-spacing": [{ "border-spacing": S() }],
			"border-spacing-x": [{ "border-spacing-x": S() }],
			"border-spacing-y": [{ "border-spacing-y": S() }],
			"table-layout": [{ table: ["auto", "fixed"] }],
			caption: [{ caption: ["top", "bottom"] }],
			transition: [{ transition: [
				"",
				"all",
				"colors",
				"opacity",
				"shadow",
				"transform",
				"none",
				Q,
				Z
			] }],
			"transition-behavior": [{ transition: ["normal", "discrete"] }],
			duration: [{ duration: [
				J,
				"initial",
				Q,
				Z
			] }],
			ease: [{ ease: [
				"linear",
				"initial",
				_,
				Q,
				Z
			] }],
			delay: [{ delay: [
				J,
				Q,
				Z
			] }],
			animate: [{ animate: [
				"none",
				v,
				Q,
				Z
			] }],
			backface: [{ backface: ["hidden", "visible"] }],
			perspective: [{ perspective: [
				h,
				Q,
				Z
			] }],
			"perspective-origin": [{ "perspective-origin": ee() }],
			rotate: [{ rotate: L() }],
			"rotate-x": [{ "rotate-x": L() }],
			"rotate-y": [{ "rotate-y": L() }],
			"rotate-z": [{ "rotate-z": L() }],
			scale: [{ scale: R() }],
			"scale-x": [{ "scale-x": R() }],
			"scale-y": [{ "scale-y": R() }],
			"scale-z": [{ "scale-z": R() }],
			"scale-3d": ["scale-3d"],
			skew: [{ skew: ue() }],
			"skew-x": [{ "skew-x": ue() }],
			"skew-y": [{ "skew-y": ue() }],
			transform: [{ transform: [
				Q,
				Z,
				"",
				"none",
				"gpu",
				"cpu"
			] }],
			"transform-origin": [{ origin: ee() }],
			"transform-style": [{ transform: ["3d", "flat"] }],
			translate: [{ translate: de() }],
			"translate-x": [{ "translate-x": de() }],
			"translate-y": [{ "translate-y": de() }],
			"translate-z": [{ "translate-z": de() }],
			"translate-none": ["translate-none"],
			accent: [{ accent: M() }],
			appearance: [{ appearance: ["none", "auto"] }],
			"caret-color": [{ caret: M() }],
			"color-scheme": [{ scheme: [
				"normal",
				"dark",
				"light",
				"light-dark",
				"only-dark",
				"only-light"
			] }],
			cursor: [{ cursor: [
				"auto",
				"default",
				"pointer",
				"wait",
				"text",
				"move",
				"help",
				"not-allowed",
				"none",
				"context-menu",
				"progress",
				"cell",
				"crosshair",
				"vertical-text",
				"alias",
				"copy",
				"no-drop",
				"grab",
				"grabbing",
				"all-scroll",
				"col-resize",
				"row-resize",
				"n-resize",
				"e-resize",
				"s-resize",
				"w-resize",
				"ne-resize",
				"nw-resize",
				"se-resize",
				"sw-resize",
				"ew-resize",
				"ns-resize",
				"nesw-resize",
				"nwse-resize",
				"zoom-in",
				"zoom-out",
				Q,
				Z
			] }],
			"field-sizing": [{ "field-sizing": ["fixed", "content"] }],
			"pointer-events": [{ "pointer-events": ["auto", "none"] }],
			resize: [{ resize: [
				"none",
				"",
				"y",
				"x"
			] }],
			"scroll-behavior": [{ scroll: ["auto", "smooth"] }],
			"scroll-m": [{ "scroll-m": S() }],
			"scroll-mx": [{ "scroll-mx": S() }],
			"scroll-my": [{ "scroll-my": S() }],
			"scroll-ms": [{ "scroll-ms": S() }],
			"scroll-me": [{ "scroll-me": S() }],
			"scroll-mbs": [{ "scroll-mbs": S() }],
			"scroll-mbe": [{ "scroll-mbe": S() }],
			"scroll-mt": [{ "scroll-mt": S() }],
			"scroll-mr": [{ "scroll-mr": S() }],
			"scroll-mb": [{ "scroll-mb": S() }],
			"scroll-ml": [{ "scroll-ml": S() }],
			"scroll-p": [{ "scroll-p": S() }],
			"scroll-px": [{ "scroll-px": S() }],
			"scroll-py": [{ "scroll-py": S() }],
			"scroll-ps": [{ "scroll-ps": S() }],
			"scroll-pe": [{ "scroll-pe": S() }],
			"scroll-pbs": [{ "scroll-pbs": S() }],
			"scroll-pbe": [{ "scroll-pbe": S() }],
			"scroll-pt": [{ "scroll-pt": S() }],
			"scroll-pr": [{ "scroll-pr": S() }],
			"scroll-pb": [{ "scroll-pb": S() }],
			"scroll-pl": [{ "scroll-pl": S() }],
			"snap-align": [{ snap: [
				"start",
				"end",
				"center",
				"align-none"
			] }],
			"snap-stop": [{ snap: ["normal", "always"] }],
			"snap-type": [{ snap: [
				"none",
				"x",
				"y",
				"both"
			] }],
			"snap-strictness": [{ snap: ["mandatory", "proximity"] }],
			touch: [{ touch: [
				"auto",
				"none",
				"manipulation"
			] }],
			"touch-x": [{ "touch-pan": [
				"x",
				"left",
				"right"
			] }],
			"touch-y": [{ "touch-pan": [
				"y",
				"up",
				"down"
			] }],
			"touch-pz": ["touch-pinch-zoom"],
			select: [{ select: [
				"none",
				"text",
				"all",
				"auto"
			] }],
			"will-change": [{ "will-change": [
				"auto",
				"scroll",
				"contents",
				"transform",
				Q,
				Z
			] }],
			fill: [{ fill: ["none", ...M()] }],
			"stroke-w": [{ stroke: [
				J,
				jr,
				wr,
				Tr
			] }],
			stroke: [{ stroke: ["none", ...M()] }],
			"forced-color-adjust": [{ "forced-color-adjust": ["auto", "none"] }]
		},
		conflictingClassGroups: {
			overflow: ["overflow-x", "overflow-y"],
			overscroll: ["overscroll-x", "overscroll-y"],
			inset: [
				"inset-x",
				"inset-y",
				"inset-bs",
				"inset-be",
				"start",
				"end",
				"top",
				"right",
				"bottom",
				"left"
			],
			"inset-x": ["right", "left"],
			"inset-y": ["top", "bottom"],
			flex: [
				"basis",
				"grow",
				"shrink"
			],
			gap: ["gap-x", "gap-y"],
			p: [
				"px",
				"py",
				"ps",
				"pe",
				"pbs",
				"pbe",
				"pt",
				"pr",
				"pb",
				"pl"
			],
			px: ["pr", "pl"],
			py: ["pt", "pb"],
			m: [
				"mx",
				"my",
				"ms",
				"me",
				"mbs",
				"mbe",
				"mt",
				"mr",
				"mb",
				"ml"
			],
			mx: ["mr", "ml"],
			my: ["mt", "mb"],
			size: ["w", "h"],
			"font-size": ["leading"],
			"fvn-normal": [
				"fvn-ordinal",
				"fvn-slashed-zero",
				"fvn-figure",
				"fvn-spacing",
				"fvn-fraction"
			],
			"fvn-ordinal": ["fvn-normal"],
			"fvn-slashed-zero": ["fvn-normal"],
			"fvn-figure": ["fvn-normal"],
			"fvn-spacing": ["fvn-normal"],
			"fvn-fraction": ["fvn-normal"],
			"line-clamp": ["display", "overflow"],
			rounded: [
				"rounded-s",
				"rounded-e",
				"rounded-t",
				"rounded-r",
				"rounded-b",
				"rounded-l",
				"rounded-ss",
				"rounded-se",
				"rounded-ee",
				"rounded-es",
				"rounded-tl",
				"rounded-tr",
				"rounded-br",
				"rounded-bl"
			],
			"rounded-s": ["rounded-ss", "rounded-es"],
			"rounded-e": ["rounded-se", "rounded-ee"],
			"rounded-t": ["rounded-tl", "rounded-tr"],
			"rounded-r": ["rounded-tr", "rounded-br"],
			"rounded-b": ["rounded-br", "rounded-bl"],
			"rounded-l": ["rounded-tl", "rounded-bl"],
			"border-spacing": ["border-spacing-x", "border-spacing-y"],
			"border-w": [
				"border-w-x",
				"border-w-y",
				"border-w-s",
				"border-w-e",
				"border-w-bs",
				"border-w-be",
				"border-w-t",
				"border-w-r",
				"border-w-b",
				"border-w-l"
			],
			"border-w-x": ["border-w-r", "border-w-l"],
			"border-w-y": ["border-w-t", "border-w-b"],
			"border-color": [
				"border-color-x",
				"border-color-y",
				"border-color-s",
				"border-color-e",
				"border-color-bs",
				"border-color-be",
				"border-color-t",
				"border-color-r",
				"border-color-b",
				"border-color-l"
			],
			"border-color-x": ["border-color-r", "border-color-l"],
			"border-color-y": ["border-color-t", "border-color-b"],
			translate: [
				"translate-x",
				"translate-y",
				"translate-none"
			],
			"translate-none": [
				"translate",
				"translate-x",
				"translate-y",
				"translate-z"
			],
			"scroll-m": [
				"scroll-mx",
				"scroll-my",
				"scroll-ms",
				"scroll-me",
				"scroll-mbs",
				"scroll-mbe",
				"scroll-mt",
				"scroll-mr",
				"scroll-mb",
				"scroll-ml"
			],
			"scroll-mx": ["scroll-mr", "scroll-ml"],
			"scroll-my": ["scroll-mt", "scroll-mb"],
			"scroll-p": [
				"scroll-px",
				"scroll-py",
				"scroll-ps",
				"scroll-pe",
				"scroll-pbs",
				"scroll-pbe",
				"scroll-pt",
				"scroll-pr",
				"scroll-pb",
				"scroll-pl"
			],
			"scroll-px": ["scroll-pr", "scroll-pl"],
			"scroll-py": ["scroll-pt", "scroll-pb"],
			touch: [
				"touch-x",
				"touch-y",
				"touch-pz"
			],
			"touch-x": ["touch"],
			"touch-y": ["touch"],
			"touch-pz": ["touch"]
		},
		conflictingClassGroupModifiers: { "font-size": ["leading"] },
		orderSensitiveModifiers: [
			"*",
			"**",
			"after",
			"backdrop",
			"before",
			"details-content",
			"file",
			"first-letter",
			"first-line",
			"marker",
			"placeholder",
			"selection"
		]
	};
});
//#endregion
//#region src/utils/cn.ts
function Jr(...e) {
	return qr(ie(e));
}
//#endregion
//#region src/components/base/Button.tsx
function Yr({ className: e, variant: t = "primary", ...n }) {
	return /* @__PURE__ */ l(wn, {
		...n,
		className: (n) => Jr("inline-flex items-center justify-center rounded-radius-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring-brand focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 px-4 py-2 cursor-pointer", {
			"bg-bg-brand-solid text-text-primary_on-brand hover:bg-bg-brand-solid_hover": t === "primary",
			"bg-bg-secondary text-text-secondary hover:bg-bg-secondary_hover": t === "secondary",
			"bg-bg-error-solid text-text-white hover:bg-bg-error-solid_hover": t === "danger"
		}, typeof e == "function" ? e(n) : e)
	});
}
//#endregion
//#region src/components/form/Input.tsx
function Xr({ className: e, hasError: t, ...n }) {
	return /* @__PURE__ */ l(kn, {
		...n,
		className: (n) => Jr("flex h-10 w-full rounded-radius-md border border-border-primary bg-bg-primary px-3 py-2 text-sm text-text-primary ring-offset-bg-primary file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-text-placeholder focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring-brand focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50", t && "border-border-error focus-visible:ring-ring-error", typeof e == "function" ? e(n) : e)
	});
}
//#endregion
//#region src/components/containers/Card.tsx
function Zr({ className: e, ...t }) {
	return /* @__PURE__ */ l("div", {
		className: Jr("rounded-radius-lg border border-border-secondary bg-bg-primary text-text-primary shadow-sm", e),
		...t
	});
}
function Qr({ className: e, ...t }) {
	return /* @__PURE__ */ l("div", {
		className: Jr("flex flex-col space-y-1.5 p-6", e),
		...t
	});
}
function $r({ className: e, ...t }) {
	return /* @__PURE__ */ l("h3", {
		className: Jr("text-lg font-semibold leading-none tracking-tight", e),
		...t
	});
}
function ei({ className: e, ...t }) {
	return /* @__PURE__ */ l("div", {
		className: Jr("p-6 pt-0", e),
		...t
	});
}
//#endregion
export { Yr as Button, Zr as Card, ei as CardContent, Qr as CardHeader, $r as CardTitle, Xr as Input, f as ThemeProvider, Jr as cn, p as useTheme };
