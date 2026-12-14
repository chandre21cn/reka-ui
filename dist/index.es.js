import { cva as e } from "class-variance-authority";
import { Comment as t, Fragment as n, computed as r, createBlock as i, createCommentVNode as a, createElementBlock as o, createElementVNode as s, createTextVNode as c, createVNode as l, defineComponent as u, getCurrentInstance as d, getCurrentScope as f, guardReactiveProps as p, h as m, isRef as h, mergeModels as g, mergeProps as _, nextTick as v, normalizeClass as y, normalizeProps as b, normalizeStyle as x, onBeforeUnmount as S, onMounted as C, onScopeDispose as w, openBlock as T, reactive as E, ref as D, render as O, renderList as k, renderSlot as A, shallowReadonly as j, shallowRef as M, toDisplayString as N, toValue as P, unref as F, useModel as I, useTemplateRef as L, vModelDynamic as ee, vShow as te, watch as R, watchEffect as z, withCtx as B, withDirectives as ne, withKeys as re, withModifiers as V } from "vue";
import { AutocompleteAnchor as ie, AutocompleteContent as ae, AutocompleteInput as oe, AutocompleteItem as H, AutocompletePortal as U, AutocompleteRoot as se, AutocompleteTrigger as W, AutocompleteViewport as ce, CheckboxIndicator as le, CheckboxRoot as ue, DialogContent as de, DialogDescription as fe, DialogOverlay as pe, DialogPortal as me, DialogRoot as he, DialogTitle as ge, DialogTrigger as _e, DropdownMenuContent as ve, DropdownMenuItem as ye, DropdownMenuPortal as be, DropdownMenuRoot as xe, DropdownMenuSeparator as Se, DropdownMenuTrigger as Ce, Primitive as we, ProgressIndicator as Te, ProgressRoot as Ee, ScrollAreaRoot as De, ScrollAreaScrollbar as Oe, ScrollAreaThumb as ke, ScrollAreaViewport as Ae, SelectContent as je, SelectItem as Me, SelectItemIndicator as Ne, SelectItemText as Pe, SelectPortal as Fe, SelectRoot as Ie, SelectScrollDownButton as Le, SelectScrollUpButton as Re, SelectTrigger as ze, SelectValue as Be, SelectViewport as Ve, SliderRange as He, SliderRoot as Ue, SliderThumb as We, SliderTrack as Ge, SplitterGroup as Ke, SplitterPanel as qe, SplitterResizeHandle as Je, TabsIndicator as Ye, TabsList as Xe, TabsRoot as Ze, TabsTrigger as Qe, ToastDescription as $e, ToastProvider as et, ToastRoot as tt, ToastViewport as nt, useForwardPropsEmits as G } from "reka-ui";
import { AlertCircleIcon as rt, ArrowRight as it, Check as at, CheckCircle2 as ot, ChevronDown as st, ChevronUp as ct, Eye as lt, EyeClosed as ut, InfoIcon as dt, Loader2 as ft, Loader2Icon as pt, X as mt, XCircleIcon as ht } from "lucide-vue-next";
//#endregion
//#region src/components/Button/Button.vue
var K = /* @__PURE__ */ u({
	__name: "Button",
	props: {
		variant: { default: "secondary" },
		status: { default: "normal" },
		size: { default: "base" },
		isLoading: {
			type: Boolean,
			default: !1
		},
		loadingText: { default: "" },
		long: { type: Boolean },
		asChild: { type: Boolean },
		as: { default: "button" }
	},
	setup(e) {
		let t = e;
		return (r, s) => (T(), i(F(we), {
			as: e.as,
			"as-child": e.asChild,
			class: y([F(gt)(t), r.$attrs.class]),
			disabled: e.isLoading || r.$attrs.disabled,
			onKeydown: s[0] ||= re(V(() => {}, ["prevent", "stop"]), ["enter", "space"])
		}, {
			default: B(() => [e.isLoading ? (T(), i(F(pt), {
				key: 0,
				class: "ui-button_loader"
			})) : a("", !0), !e.isLoading || e.isLoading && !e.loadingText ? A(r.$slots, "default", {}, void 0, void 0, 1) : (T(), o(n, { key: 2 }, [c(N(e.loadingText), 1)], 64))]),
			_: 3
		}, 8, [
			"as",
			"as-child",
			"class",
			"disabled"
		]));
	}
}), gt = e("ui-button", {
	variants: {
		variant: {
			primary: "ui-button-primary",
			secondary: "ui-button-secondary",
			text: "ui-button-text"
		},
		status: {
			normal: "ui-button-status_normal",
			primary: "ui-button-status_primary",
			success: "ui-button-status_success",
			danger: "ui-button-status_danger",
			warning: "ui-button-status_warning"
		},
		size: {
			base: "ui-button-size_base",
			small: "ui-button-size_small",
			medium: "ui-button-size_medium",
			large: "ui-button-size_large"
		},
		long: { true: "ui-button-long" }
	},
	defaultVariants: {
		variant: "secondary",
		status: "normal",
		size: "base",
		long: !1
	}
}), _t = {
	key: 0,
	class: "ui-dialog-footer"
}, vt = /* @__PURE__ */ u({
	__name: "Dialog",
	props: {
		title: { default: "标题" },
		width: { default: "500px" },
		description: {},
		closable: {
			type: Boolean,
			default: !0
		},
		hideTitle: { type: Boolean },
		hideFooter: { type: Boolean },
		hideOverlay: { type: Boolean },
		hideCancel: { type: Boolean },
		hideConfirm: { type: Boolean },
		confirmText: { default: "确定" },
		cancelText: { default: "取消" },
		escToClose: { type: Boolean },
		overlayToClose: { type: Boolean },
		draggable: {
			type: Boolean,
			default: !1
		},
		onCancel: {},
		onConfirm: {}
	},
	emits: ["close"],
	setup(e, { expose: t, emit: n }) {
		let u = D(!1), d = e, f = n;
		t({
			show() {
				u.value = !0;
			},
			hide() {
				u.value = !1;
			}
		}), R(u, (e) => {
			e ? (g.x = 0, g.y = 0, b = performance.now(), window.addEventListener("resize", w)) : (window.removeEventListener("resize", w), f("close"));
		});
		let p = r(() => {
			let e = "auto";
			return typeof d.width == "number" && (e = d.width + "px"), d.draggable ? {
				width: e,
				"--ui-dialog-drag-x": `${g.x}px`,
				"--ui-dialog-drag-y": `${g.y}px`,
				transform: "translate(calc(-50% + var(--ui-dialog-drag-x)), calc(-50% + var(--ui-dialog-drag-y)))"
			} : { width: e };
		}), m = L("headerEl"), h = D(!1), g = E({
			x: 0,
			y: 0
		}), _ = {
			x: 0,
			y: 0,
			ox: 0,
			oy: 0,
			pointerId: -1
		}, v = {
			width: 0,
			height: 0
		}, b = 0;
		function C(e, t) {
			let n = Math.max(0, (window.innerWidth - v.width) / 2), r = Math.max(0, (window.innerHeight - v.height) / 2);
			return {
				x: Math.min(Math.max(e, -n), n),
				y: Math.min(Math.max(t, -r), r)
			};
		}
		function w() {
			let e = C(g.x, g.y);
			g.x = e.x, g.y = e.y;
		}
		function O(e) {
			if (!d.draggable || e.button !== 0 || performance.now() - b < 250 || e.target.closest("button, a, input, textarea, select, [contenteditable=\"true\"]")) return;
			let t = e.currentTarget, n = t.closest(".ui-dialog-content");
			if (n) {
				let e = n.getBoundingClientRect();
				v.width = e.width, v.height = e.height;
			}
			h.value = !0, _.x = e.clientX, _.y = e.clientY, _.ox = g.x, _.oy = g.y, _.pointerId = e.pointerId, t.setPointerCapture(e.pointerId), window.addEventListener("pointermove", k), window.addEventListener("pointerup", j), window.addEventListener("pointercancel", j), e.preventDefault();
		}
		function k(e) {
			if (!h.value || e.pointerId !== _.pointerId) return;
			let t = C(_.ox + e.clientX - _.x, _.oy + e.clientY - _.y);
			g.x = t.x, g.y = t.y;
		}
		function j(e) {
			if (e.pointerId !== _.pointerId) return;
			h.value = !1, _.pointerId = -1, window.removeEventListener("pointermove", k), window.removeEventListener("pointerup", j), window.removeEventListener("pointercancel", j);
			let t = m.value;
			t?.hasPointerCapture(e.pointerId) && t.releasePointerCapture(e.pointerId);
		}
		S(() => {
			window.removeEventListener("resize", w), window.removeEventListener("pointermove", k), window.removeEventListener("pointerup", j), window.removeEventListener("pointercancel", j);
		});
		function M(e) {
			d.escToClose || e.preventDefault();
		}
		function P(e) {
			d.overlayToClose || e.preventDefault();
		}
		function I(e) {
			e.preventDefault(), u.value = !1;
		}
		async function ee() {
			d.onCancel && typeof d.onCancel == "function" ? await d.onCancel() ? u.value = !1 : u.value = !0 : u.value = !1;
		}
		async function z(e) {
			e.preventDefault(), d.onConfirm && typeof d.onConfirm == "function" ? await d.onConfirm() ? u.value = !1 : u.value = !0 : u.value = !1;
		}
		return (t, n) => (T(), i(F(he), {
			open: u.value,
			"onUpdate:open": n[0] ||= (e) => u.value = e
		}, {
			default: B(() => [t.$slots.trigger ? (T(), i(F(_e), {
				key: 0,
				"as-child": ""
			}, {
				default: B(() => [A(t.$slots, "trigger")]),
				_: 3
			})) : a("", !0), l(F(me), null, {
				default: B(() => [e.hideOverlay ? a("", !0) : (T(), i(F(pe), {
					key: 0,
					class: "ui-dialog-overlay"
				})), l(F(de), {
					class: y(["ui-dialog-content", {
						"is-draggable": e.draggable,
						"is-dragging": h.value
					}]),
					style: x(p.value),
					onEscapeKeyDown: M,
					onPointerDownOutside: P
				}, {
					default: B(() => [
						s("div", {
							ref_key: "headerEl",
							ref: m,
							class: "ui-dialog-header",
							onPointerdown: O
						}, [l(F(ge), { class: "ui-dialog-header_title" }, {
							default: B(() => [A(t.$slots, "title", {}, () => [c(N(e.title), 1)])]),
							_: 3
						}), ne(l(F(fe), { class: "ui-dialog-header_description" }, {
							default: B(() => [A(t.$slots, "description", {}, () => [c(N(e.description), 1)])]),
							_: 3
						}, 512), [[te, !!e.description]])], 544),
						A(t.$slots, "default"),
						e.hideFooter ? a("", !0) : (T(), o("div", _t, [A(t.$slots, "footer", {}, () => [e.hideCancel ? a("", !0) : (T(), i(F(K), {
							key: 0,
							onClick: ee
						}, {
							default: B(() => [c(N(e.cancelText), 1)]),
							_: 1
						})), e.hideConfirm ? a("", !0) : (T(), i(F(K), {
							key: 1,
							variant: "primary",
							onClick: z
						}, {
							default: B(() => [c(N(e.confirmText), 1)]),
							_: 1
						}))])])),
						e.closable ? (T(), o("button", {
							key: 1,
							class: "ui-dialog-close",
							onClick: I
						}, [l(F(mt), { size: 16 })])) : a("", !0)
					]),
					_: 3
				}, 8, ["class", "style"])]),
				_: 3
			})]),
			_: 3
		}, 8, ["open"]));
	}
}), q = E({
	type: "info",
	title: "",
	message: "",
	confirmText: "确定",
	cancelText: "取消",
	onCancel: void 0,
	onConfirm: void 0,
	hideCancel: !1,
	hideConfirm: !1
}), yt = null, J = null;
function bt() {
	return J || (J = document.createElement("div"), J.className = "ui-alert", document.body.appendChild(J)), J;
}
function xt(e = "info", t, n, r) {
	let i = bt();
	q.type = e, q.title = t, q.message = n, q.confirmText = r?.confirmText ?? "确定", q.cancelText = r?.cancelText ?? "取消", q.onCancel = r?.onCancel, q.onConfirm = r?.onConfirm, q.hideCancel = r?.hideCancel, q.hideConfirm = r?.hideConfirm;
	let a = l(Ct, q);
	O(a, i), yt = a.component?.exposed, yt?.open();
}
var St = {
	info(e, t, n) {
		xt("info", e, t, n);
	},
	success(e, t, n) {
		xt("success", e, t, n);
	},
	warn(e, t, n) {
		xt("warn", e, t, n);
	},
	error(e, t, n) {
		xt("error", e, t, n);
	}
}, Ct = /* @__PURE__ */ u({
	__name: "Alert",
	props: {
		type: { default: "info" },
		title: {},
		message: {},
		confirmText: { default: "确定" },
		cancelText: { default: "取消" },
		hideCancel: { type: Boolean },
		hideConfirm: { type: Boolean },
		onCancel: {},
		onConfirm: {}
	},
	setup(e, { expose: t }) {
		let n = e, o = r(() => {
			switch (n.type) {
				case "error": return "danger";
				case "warn": return "warning";
				case "success": return "success";
				default: return "normal";
			}
		}), s = L("dialogRef");
		t({
			open: () => s.value?.show(),
			close: () => s.value?.hide()
		});
		async function l() {
			n.onCancel && typeof n.onCancel == "function" && !await n.onCancel() || s.value?.hide();
		}
		async function u() {
			n.onConfirm && typeof n.onConfirm == "function" && !await n.onConfirm() || s.value?.hide();
		}
		return (t, r) => (T(), i(F(vt), {
			ref_key: "dialogRef",
			ref: s,
			width: 360,
			title: n.title,
			description: n.message,
			closable: !1
		}, {
			footer: B(() => [e.hideCancel ? a("", !0) : (T(), i(F(K), {
				key: 0,
				onClick: l
			}, {
				default: B(() => [c(N(n.cancelText), 1)]),
				_: 1
			})), e.hideConfirm ? a("", !0) : (T(), i(F(K), {
				key: 1,
				variant: "primary",
				status: o.value,
				onClick: u
			}, {
				default: B(() => [c(N(n.confirmText), 1)]),
				_: 1
			}, 8, ["status"]))]),
			_: 1
		}, 8, ["title", "description"]));
	}
}), wt = /* @__PURE__ */ u({
	__name: "DropdownMenu",
	props: {
		isDark: { type: Boolean },
		forceMount: { type: Boolean },
		loop: { type: Boolean },
		memoDependencies: {},
		side: { default: "bottom" },
		sideOffset: { default: 4 },
		sideFlip: { type: Boolean },
		align: { default: "start" },
		alignOffset: {},
		alignFlip: { type: Boolean },
		avoidCollisions: { type: Boolean },
		collisionBoundary: {},
		collisionPadding: {},
		arrowPadding: {},
		hideShiftedArrow: { type: Boolean },
		sticky: {},
		hideWhenDetached: { type: Boolean },
		positionStrategy: {},
		updatePositionStrategy: {},
		disableUpdateOnLayoutShift: { type: Boolean },
		prioritizePosition: { type: Boolean },
		reference: {},
		asChild: { type: Boolean },
		as: {}
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"closeAutoFocus"
	],
	setup(e, { emit: t }) {
		let n = G(e, t);
		function r(e) {
			e || setTimeout(() => {
				document.activeElement?.blur();
			}, 30);
		}
		return (t, a) => (T(), i(F(xe), { "onUpdate:open": r }, {
			default: B(({ open: r }) => [l(F(Ce), { "as-child": "" }, {
				default: B(() => [A(t.$slots, "default", { open: r })]),
				_: 2
			}, 1024), l(F(be), null, {
				default: B(() => [l(F(ve), _({ class: "ui-listbox-content" }, F(n), { "data-theme": e.isDark ? "dark" : void 0 }), {
					default: B(() => [A(t.$slots, "content")]),
					_: 3
				}, 16, ["data-theme"])]),
				_: 3
			})]),
			_: 3
		}));
	}
}), Tt = /* @__PURE__ */ u({
	__name: "DropdownMenuItem",
	props: {
		disabled: { type: Boolean },
		textValue: {},
		asChild: { type: Boolean },
		as: {}
	},
	emits: ["select"],
	setup(e, { emit: t }) {
		let n = G(e, t);
		return (e, t) => (T(), i(F(ye), _({ class: "ui-listbox-item no-indicator" }, F(n)), {
			default: B(() => [A(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), Et = (e, t) => {
	let n = e.__vccOpts || e;
	for (let [e, r] of t) n[e] = r;
	return n;
}, Dt = {}, Ot = { class: "ui-listbox-shortcut" };
function kt(e, t) {
	return T(), o("span", Ot, [A(e.$slots, "default")]);
}
var At = /*#__PURE__*/ Et(Dt, [["render", kt]]), jt = /* @__PURE__ */ u({
	__name: "DropdownMenuSeparator",
	setup(e) {
		return (e, t) => (T(), i(F(Se)));
	}
}), Mt = {}, Nt = { class: "ui-form" };
function Pt(e, t) {
	return T(), o("div", Nt, [A(e.$slots, "default")]);
}
var Ft = /*#__PURE__*/ Et(Mt, [["render", Pt]]), It = { class: "ui-form-item" }, Lt = {
	key: 0,
	class: "ui-form-item-header"
}, Rt = {
	key: 0,
	class: "ui-form-item_title"
}, zt = {
	key: 1,
	class: "ui-form-item_description"
}, Bt = {
	key: 2,
	class: "ui-form-item_extra"
}, Vt = { class: "ui-form-item-container" }, Ht = { class: "ui-form-item_content" }, Ut = {
	key: 0,
	class: "ui-form-item_helper"
}, Wt = /* @__PURE__ */ u({
	__name: "FormItem",
	props: {
		label: {},
		description: {}
	},
	setup(e) {
		return (t, n) => (T(), o("div", It, [e.label || e.description || t.$slots.extra ? (T(), o("div", Lt, [
			e.label ? (T(), o("span", Rt, N(e.label), 1)) : a("", !0),
			e.description ? (T(), o("span", zt, N(e.description), 1)) : a("", !0),
			t.$slots.extra ? (T(), o("div", Bt, [A(t.$slots, "extra")])) : a("", !0)
		])) : a("", !0), s("div", Vt, [s("div", Ht, [A(t.$slots, "default")]), t.$slots.helper ? (T(), o("div", Ut, [A(t.$slots, "helper")])) : a("", !0)])]));
	}
}), Gt = {
	key: 0,
	class: "ui-input-prefix"
}, Kt = {
	key: 0,
	class: "ui-input-icon"
}, qt = [
	"placeholder",
	"name",
	"type",
	"disabled"
], Jt = {
	key: 1,
	class: "ui-input-suffix"
}, Yt = ["disabled"], Xt = /* @__PURE__ */ u({
	__name: "Input",
	props: /*@__PURE__*/ g({
		name: {},
		type: {},
		size: {},
		placeholder: { default: "" },
		disabled: { type: Boolean }
	}, {
		modelValue: {},
		modelModifiers: {}
	}),
	emits: /*@__PURE__*/ g(["input", "change"], ["update:modelValue"]),
	setup(e, { emit: t }) {
		let n = e, c = L("inputRef"), l = D(!1), u = I(e, "modelValue"), d = r(() => n.type === "password" ? l.value ? "text" : "password" : n.type);
		function f() {
			l.value = !l.value;
			let e = c.value;
			if (!e) return;
			let t = e.value.length;
			requestAnimationFrame(() => {
				try {
					e.setSelectionRange(t, t);
				} catch {}
				e.focus();
			});
		}
		function p(e) {
			if (e.target.closest("input, button, a")) return;
			let t = c.value;
			if (!t) return;
			let n = t.value.length;
			requestAnimationFrame(() => {
				try {
					t.setSelectionRange(n, n);
				} catch {}
				t.focus();
			});
		}
		return (t, r) => (T(), o("div", {
			class: y([F(on)(n), t.$attrs.class]),
			onPointerdown: p
		}, [
			t.$slots.prefix || t.$slots.icon ? (T(), o("span", Gt, [t.$slots.icon ? (T(), o("span", Kt, [A(t.$slots, "icon")])) : A(t.$slots, "prefix", {}, void 0, void 0, 1)])) : a("", !0),
			ne(s("input", {
				ref_key: "inputRef",
				ref: c,
				"onUpdate:modelValue": r[0] ||= (e) => u.value = e,
				autocomplete: "off",
				spellCheck: "false",
				class: "ui-input-native",
				placeholder: e.placeholder,
				name: e.name,
				type: d.value,
				disabled: e.disabled
			}, null, 8, qt), [[ee, u.value]]),
			t.$slots.suffix ? (T(), o("span", Jt, [A(t.$slots, "suffix")])) : a("", !0),
			e.type === "password" ? (T(), o("button", {
				key: 2,
				type: "button",
				tabindex: "-1",
				class: "ui-input-button",
				disabled: e.disabled,
				onPointerdown: r[1] ||= V(() => {}, ["prevent"]),
				onMousedown: r[2] ||= V(() => {}, ["prevent"]),
				onClick: V(f, ["stop"])
			}, [l.value ? (T(), i(F(lt), {
				key: 0,
				class: "ui-input-icon"
			})) : (T(), i(F(ut), {
				key: 1,
				class: "ui-input-icon"
			}))], 40, Yt)) : a("", !0)
		], 34));
	}
}), Zt = {
	key: 0,
	class: "ui-input-prefix"
}, Qt = {
	key: 0,
	class: "ui-input-icon"
}, $t = { class: "ui-listbox-label" }, en = ["onClick"], tn = /* @__PURE__ */ u({
	__name: "Autocomplete",
	props: {
		size: {},
		name: {},
		placeholder: {},
		options: {},
		modelValue: {},
		defaultValue: {},
		open: { type: Boolean },
		defaultOpen: { type: Boolean },
		disabled: { type: Boolean },
		dir: {},
		required: { type: Boolean },
		resetSearchTermOnBlur: { type: Boolean },
		openOnFocus: { type: Boolean },
		openOnClick: { type: Boolean },
		ignoreFilter: { type: Boolean },
		highlightOnHover: { type: Boolean },
		asChild: {
			type: Boolean,
			default: !0
		},
		as: {}
	},
	emits: [
		"remove",
		"update:modelValue",
		"highlight",
		"update:open"
	],
	setup(e, { emit: t }) {
		let c = e, u = t, d = G(c, u), f = L("inputRef"), m = r(() => c.options?.map((e) => typeof e == "string" || typeof e == "number" ? {
			value: e,
			label: String(e)
		} : e) ?? []);
		function h(e) {
			if (e.target.closest("input, button, a")) return;
			let t = f.value?.$el;
			if (!t) return;
			let n = t.value.length;
			requestAnimationFrame(() => {
				try {
					t.setSelectionRange(n, n);
				} catch {}
				t.focus();
			});
		}
		function g(e) {
			u("remove", e);
		}
		return (t, r) => (T(), i(F(se), b(p(F(d))), {
			default: B(() => [l(F(ie), {
				class: y([F(on)(c), t.$attrs.class]),
				onPointerdown: h
			}, {
				default: B(() => [
					t.$slots.prefix || t.$slots.icon ? (T(), o("span", Zt, [t.$slots.icon ? (T(), o("span", Qt, [A(t.$slots, "icon")])) : A(t.$slots, "prefix", {}, void 0, void 0, 1)])) : a("", !0),
					l(F(oe), {
						ref_key: "inputRef",
						ref: f,
						name: e.name,
						placeholder: e.placeholder,
						type: "text",
						class: "ui-input-native"
					}, null, 8, ["name", "placeholder"]),
					l(F(W), { class: "ui-input-button" }, {
						default: B(() => [l(F(st), { class: "ui-input-icon" })]),
						_: 1
					})
				]),
				_: 3
			}, 8, ["class"]), l(F(U), null, {
				default: B(() => [l(F(ae), {
					position: "popper",
					"side-offset": 4,
					align: "start",
					class: "ui-listbox-content"
				}, {
					default: B(() => [l(F(ce), { class: "ui-listbox-viewport" }, {
						default: B(() => [(T(!0), o(n, null, k(m.value, (e) => (T(), i(F(H), {
							class: "ui-listbox-item no-indicator",
							value: e.value
						}, {
							default: B(() => [s("span", $t, N(e.label), 1), s("button", {
								class: "ui-listbox-right-button",
								onClick: V((t) => g(e), ["stop"])
							}, " 删除 ", 8, en)]),
							_: 2
						}, 1032, ["value"]))), 256))]),
						_: 1
					})]),
					_: 1
				})]),
				_: 1
			})]),
			_: 3
		}, 16));
	}
}), nn = {
	key: 0,
	class: "ui-input-prefix"
}, rn = { class: "ui-input-suffix" }, an = /* @__PURE__ */ u({
	__name: "Select",
	props: {
		placeholder: { default: "" },
		size: { default: "base" },
		data: {},
		modelValue: {},
		open: { type: Boolean },
		defaultOpen: { type: Boolean },
		defaultValue: {},
		nullableValue: {},
		by: {},
		dir: {},
		multiple: { type: Boolean },
		autocomplete: {},
		disabled: { type: Boolean },
		name: {},
		required: { type: Boolean }
	},
	emits: ["update:modelValue", "update:open"],
	setup(e, { emit: t }) {
		let u = e, d = t, f = r(() => {
			let { data: e, placeholder: t, size: n, modelValue: r, ...i } = u;
			return i;
		}), p = G(f, d), m = r(() => u.data.map((e) => typeof e == "string" || typeof e == "number" ? {
			value: String(e),
			label: String(e)
		} : {
			...e,
			value: String(e.value),
			label: e.label ?? String(e.value)
		})), h = r(() => {
			if (u.modelValue === void 0 || u.modelValue === null || u.modelValue === "") return;
			let e = String(u.modelValue), t = m.value.find((t) => t.value === e);
			return t ? t.label : void 0;
		});
		function g(e) {
			e || setTimeout(() => {
				document.activeElement?.blur();
			});
		}
		return (e, t) => (T(), i(F(Ie), _(F(p), {
			"model-value": u.modelValue ? String(u.modelValue) : void 0,
			"onUpdate:open": g
		}), {
			default: B(() => [l(F(ze), {
				class: y([
					"ui-select",
					F(on)(u),
					e.$attrs.class
				]),
				style: x(e.$attrs.style)
			}, {
				default: B(() => [
					e.$slots.prefix ? (T(), o("span", nn, [A(e.$slots, "prefix")])) : a("", !0),
					h.value ? (T(), i(F(Be), {
						key: 2,
						class: "ui-input-native"
					}, {
						default: B(() => [c(N(h.value), 1)]),
						_: 1
					})) : (T(), i(F(Be), {
						key: 1,
						placeholder: u.placeholder,
						class: "ui-input-native"
					}, null, 8, ["placeholder"])),
					s("span", rn, [A(e.$slots, "suffix", {}, () => [l(F(st), {
						size: 14,
						class: "ui-input-icon"
					})])])
				]),
				_: 3
			}, 8, ["class", "style"]), l(F(Fe), null, {
				default: B(() => [l(F(je), {
					position: "popper",
					"side-offset": 4,
					class: "ui-listbox-content"
				}, {
					default: B(() => [
						l(F(Re), { class: "ui-listbox-scroll-button" }, {
							default: B(() => [l(F(ct), { size: 14 })]),
							_: 1
						}),
						l(F(Ve), null, {
							default: B(() => [(T(!0), o(n, null, k(m.value, (e) => (T(), i(F(Me), {
								key: e.value,
								class: "ui-listbox-item",
								value: e.value
							}, {
								default: B(() => [l(F(Ne), { class: "ui-listbox-indicator" }, {
									default: B(() => [l(F(at), { size: 14 })]),
									_: 1
								}), l(F(Pe), { class: "ui-listbox-label" }, {
									default: B(() => [c(N(e.label), 1)]),
									_: 2
								}, 1024)]),
								_: 2
							}, 1032, ["value"]))), 128))]),
							_: 1
						}),
						l(F(Le), { class: "ui-listbox-scroll-button" }, {
							default: B(() => [l(F(st), { size: 14 })]),
							_: 1
						})
					]),
					_: 1
				})]),
				_: 1
			})]),
			_: 3
		}, 16, ["model-value"]));
	}
}), on = e("ui-input", {
	variants: { size: {
		base: "ui-input-base",
		small: "ui-input-small",
		medium: "ui-input-medium",
		large: "ui-input-large"
	} },
	defaultVariants: { size: "base" }
}), sn = {
	key: 0,
	class: "ui-checkbox-label"
}, cn = /* @__PURE__ */ u({
	__name: "Checkbox",
	props: /*@__PURE__*/ g({
		trueValue: {},
		falseValue: {},
		value: {},
		defaultValue: {},
		disabled: {
			type: Boolean,
			default: !1
		},
		required: {
			type: Boolean,
			default: !1
		},
		name: {}
	}, {
		modelValue: {},
		modelModifiers: {}
	}),
	emits: /*@__PURE__*/ g(["change"], ["update:modelValue"]),
	setup(e, { emit: t }) {
		let n = t, r = I(e, "modelValue");
		return (t, i) => (T(), o("label", { class: y(["ui-checkbox", { "is-disabled": e.disabled }]) }, [l(F(ue), {
			"model-value": r.value,
			"onUpdate:modelValue": i[0] ||= (e) => {
				r.value = e, n("change", e);
			},
			"true-value": e.trueValue,
			"false-value": e.falseValue,
			"default-value": e.defaultValue,
			value: e.value,
			disabled: e.disabled,
			required: e.required,
			name: e.name,
			class: "ui-checkbox-root"
		}, {
			default: B(() => [l(F(le), { class: "ui-checkbox-indicator" }, {
				default: B(() => [l(F(at), { size: 14 })]),
				_: 1
			})]),
			_: 1
		}, 8, [
			"model-value",
			"true-value",
			"false-value",
			"default-value",
			"value",
			"disabled",
			"required",
			"name"
		]), t.$slots.default ? (T(), o("span", sn, [A(t.$slots, "default")])) : a("", !0)], 2));
	}
}), ln = /* @__PURE__ */ u({
	__name: "Progress",
	props: {
		modelValue: {},
		max: {},
		getValueLabel: {},
		getValueText: {},
		asChild: { type: Boolean },
		as: {}
	},
	emits: ["update:modelValue", "update:max"],
	setup(e, { emit: t }) {
		let n = e, a = G(n, t), o = L("progressRef"), s = r(() => o.value?.getValueLabel ? o.value.getValueLabel(n.modelValue, n.max ?? 100) : 0);
		return (e, t) => (T(), i(F(Ee), _({
			class: "ui-progress",
			ref_key: "progressRef",
			ref: o
		}, F(a)), {
			default: B(() => [l(F(Te), {
				class: "ui-progress-indicator",
				style: x({ width: s.value })
			}, null, 8, ["style"])]),
			_: 1
		}, 16));
	}
}), un = /* @__PURE__ */ u({
	__name: "Segmented",
	props: {
		modelValue: {},
		size: { default: "base" },
		defaultValue: {},
		orientation: {},
		dir: {},
		activationMode: { default: "automatic" },
		unmountOnHide: { type: Boolean },
		asChild: {
			type: Boolean,
			default: !0
		},
		as: {}
	},
	emits: ["update:modelValue"],
	setup(e, { emit: t }) {
		let n = e, r = G(n, t);
		function a() {
			document.activeElement?.blur();
		}
		return (e, t) => (T(), i(F(Ze), _({ class: [F(fn)(n), e.$attrs.class] }, F(r), { "onUpdate:modelValue": a }), {
			default: B(() => [l(F(Xe), null, {
				default: B(() => [l(F(Ye), { class: "ui-segmented-indicator" }), A(e.$slots, "default")]),
				_: 3
			})]),
			_: 3
		}, 16, ["class"]));
	}
}), dn = /* @__PURE__ */ u({
	__name: "SegmentedItem",
	props: {
		label: {},
		value: {},
		disabled: { type: Boolean },
		asChild: { type: Boolean },
		as: {}
	},
	setup(e) {
		let t = G(e);
		return (n, r) => (T(), i(F(Qe), _(F(t), { class: "ui-segmented-item" }), {
			default: B(() => [c(N(e.label), 1)]),
			_: 1
		}, 16));
	}
}), fn = e("ui-segmented", {
	variants: { size: {
		base: "",
		small: "ui-segmented_small",
		medium: "ui-segmented_medium",
		large: "ui-segmented_large"
	} },
	defaultVariants: { size: "base" }
}), pn = /* @__PURE__ */ u({
	__name: "Slider",
	props: /*@__PURE__*/ g({
		min: { default: 0 },
		max: { default: 100 },
		step: { default: 1 },
		disabled: {
			type: Boolean,
			default: !1
		},
		values: {},
		hideThumb: {
			type: Boolean,
			default: !1
		}
	}, {
		modelValue: {},
		modelModifiers: {}
	}),
	emits: /*@__PURE__*/ g(["change"], ["update:modelValue"]),
	setup(e, { emit: t }) {
		let a = e, s = I(e, "modelValue"), c = t, u = r(() => Array.isArray(a.values) && a.values.length > 0), d = r(() => u.value ? 0 : a.min), f = r(() => u.value ? a.values.length - 1 : a.max), p = r(() => u.value ? 1 : a.step), m = r({
			get() {
				let e = s.value;
				if (u.value) {
					let t = a.values;
					if (e === void 0) return [0];
					let n = t.findIndex((t) => t === e);
					return n === -1 ? e <= t[0] ? [0] : e >= t[t.length - 1] ? [t.length - 1] : [t.reduce((n, r, i) => Math.abs(r - e) < Math.abs(t[n] - e) ? i : n, 0)] : [n];
				}
				let t = typeof e == "number" ? e : a.min;
				return [Math.max(a.min, Math.min(a.max, t))];
			},
			set(e) {
				let t = e[0] ?? 0, n;
				n = u.value ? a.values[t] ?? a.values[0] : t, s.value = n, c("change", n);
			}
		});
		return (e, t) => (T(), i(F(Ue), {
			class: "ui-slider",
			modelValue: m.value,
			"onUpdate:modelValue": t[0] ||= (e) => m.value = e,
			min: d.value,
			max: f.value,
			step: p.value,
			disabled: a.disabled
		}, {
			default: B(() => [l(F(Ge), { class: "ui-slider_track" }, {
				default: B(() => [l(F(He), { class: "ui-slider_range" })]),
				_: 1
			}), (T(!0), o(n, null, k(m.value, (e, t) => (T(), i(F(We), {
				key: t,
				class: y(["ui-slider_thumb"])
			}))), 128))]),
			_: 1
		}, 8, [
			"modelValue",
			"min",
			"max",
			"step",
			"disabled"
		]));
	}
}), mn = u({
	name: "Space",
	props: {
		size: {
			type: Number,
			default: 8
		},
		direction: {
			type: String,
			default: "horizontal"
		},
		fill: {
			type: Boolean,
			default: !1
		}
	},
	setup(e, { slots: r, attrs: i }) {
		let a = (e) => {
			let r = [];
			return e.forEach((e) => {
				e.type !== t && (e.type === n && Array.isArray(e.children) ? r.push(...a(e.children)) : r.push(e));
			}), r;
		};
		return () => {
			let t = r.default ? r.default() : [], n = a(t);
			return m("div", {
				...i,
				class: [hn(e), i.class],
				style: [{ gap: `${e.size}px` }, i.style || {}]
			}, n.map((e, t) => {
				let n = e.key !== null && e.key !== void 0 ? e.key : typeof e.type == "object" && e.type.__name || t;
				return m("div", {
					class: "ui-space-item",
					key: `space-item-${n}-${t}`
				}, [e]);
			}));
		};
	}
}), hn = e("ui-space", {
	variants: {
		direction: {
			horizontal: "ui-space-horizontal",
			vertical: "ui-space-vertical"
		},
		fill: { true: "ui-space-fill" }
	},
	defaultVariants: { direction: "horizontal" }
}), gn = { class: "ui-splitter-extra" }, _n = /* @__PURE__ */ u({
	__name: "Splitter",
	props: {
		main: {},
		aside: {},
		asideTop: {},
		asideBottom: {}
	},
	emits: [
		"collapse",
		"expand",
		"resize"
	],
	setup(e, { emit: t }) {
		let n = t;
		function r(e, t) {
			n("resize", e, t);
		}
		return (t, a) => (T(), i(F(Ke), { direction: "horizontal" }, {
			default: B(() => [
				l(F(qe), _({ class: "ui-splitter-panel" }, e.main), {
					default: B(() => [A(t.$slots, "default")]),
					_: 3
				}, 16),
				l(F(Je), { class: "ui-splitter-handle" }),
				l(F(qe), _({ class: "ui-splitter-aside" }, e.aside, {
					onCollapse: a[0] ||= (e) => n("collapse"),
					onExpand: a[1] ||= (e) => n("expand"),
					onResize: r
				}), {
					default: B(() => [l(F(Ke), { direction: "vertical" }, {
						default: B(() => [
							l(F(qe), _({ class: "ui-splitter-panel" }, e.asideTop), {
								default: B(() => [A(t.$slots, "top")]),
								_: 3
							}, 16),
							l(F(Je), { class: "ui-splitter-handle" }),
							l(F(qe), _({ class: "ui-splitter-panel" }, e.asideBottom), {
								default: B(() => [A(t.$slots, "bottom")]),
								_: 3
							}, 16)
						]),
						_: 3
					}), s("div", gn, [A(t.$slots, "extra")])]),
					_: 3
				}, 16)
			]),
			_: 3
		}));
	}
}), vn = /* @__PURE__ */ u({
	__name: "Toast",
	props: {
		message: { default: "" },
		type: { default: "info" },
		duration: { default: 3e3 },
		persistent: {
			type: Boolean,
			default: !1
		}
	},
	emits: ["destroy"],
	setup(e, { emit: t }) {
		let n = e, o = t, s = D(!1), l = r(() => n.persistent ? Infinity : n.duration);
		C(() => {
			s.value = !0;
		});
		let u = (e) => {
			s.value = e, e || setTimeout(() => {
				o("destroy");
			}, 200);
		};
		return (t, r) => (T(), i(F(tt), {
			open: s.value,
			"onUpdate:open": u,
			type: "background",
			duration: l.value,
			class: "ui-toast-root"
		}, {
			default: B(() => [e.type === "success" ? (T(), i(F(ot), {
				key: 0,
				class: y(["ui-toast-icon", e.type])
			}, null, 8, ["class"])) : e.type === "error" ? (T(), i(F(ht), {
				key: 1,
				class: y(["ui-toast-icon", e.type])
			}, null, 8, ["class"])) : e.type === "warning" ? (T(), i(F(rt), {
				key: 2,
				class: y(["ui-toast-icon", e.type])
			}, null, 8, ["class"])) : e.type === "loading" ? (T(), i(F(pt), {
				key: 3,
				class: y(["ui-toast-icon", e.type])
			}, null, 8, ["class"])) : (T(), i(F(dt), {
				key: 4,
				class: y(["ui-toast-icon", e.type])
			}, null, 8, ["class"])), n.message ? (T(), i(F($e), {
				key: 5,
				class: "ui-toast-message"
			}, {
				default: B(() => [c(N(n.message), 1)]),
				_: 1
			})) : a("", !0)]),
			_: 1
		}, 8, ["open", "duration"]));
	}
}), Y = D([]), yn = !1, bn = u({
	name: "GlobalToastContainer",
	setup() {
		return () => m(et, { swipeDirection: "up" }, () => [Y.value.map((e) => m(vn, {
			key: e.id,
			...e,
			onDestroy: () => {
				Y.value = Y.value.filter((t) => t.id !== e.id);
			}
		})), m(nt, { class: "ui-toast-viewport" })]);
	}
}), xn = () => {
	if (!yn) {
		let e = document.createElement("div");
		e.id = "ui-toast-global-container", document.body.appendChild(e), O(m(bn), e), yn = !0;
	}
}, Sn = 0, Cn = (e) => {
	xn();
	let t = `ui-toast-${Date.now()}_${Sn++}`;
	Y.value.push({
		...e,
		id: t
	});
}, wn = {
	info(e, t) {
		Cn({
			type: "info",
			message: e,
			duration: t
		});
	},
	success(e, t) {
		Cn({
			type: "success",
			message: e,
			duration: t
		});
	},
	error(e, t) {
		Cn({
			type: "error",
			message: e,
			duration: t
		});
	},
	warning(e, t) {
		Cn({
			type: "warning",
			message: e,
			duration: t
		});
	},
	loading(e) {
		xn();
		let t = `ui-toast-${Date.now()}_${Sn++}`, n = E({
			id: t,
			type: "loading",
			message: e,
			persistent: !0
		});
		return Y.value.push(n), {
			id: t,
			update(e) {
				Object.assign(n, e);
			},
			hide() {
				Y.value = Y.value.filter((e) => e.id !== t);
			}
		};
	}
}, Tn = /* @__PURE__ */ u({
	__name: "Tag",
	props: { type: { default: "default" } },
	setup(e) {
		return (t, n) => (T(), o("span", { class: y(["ui-tag", `ui-tag_${e.type}`]) }, [A(t.$slots, "default")], 2));
	}
}), En = ["href", "fill"], Dn = /* @__PURE__ */ u({
	__name: "Icon",
	props: {
		prefix: { default: "icon" },
		name: {},
		color: { default: "currentColor" },
		size: { default: 14 }
	},
	setup(e) {
		let t = e, n = r(() => {
			let e = typeof t.size == "string" ? t.size : t.size + "px";
			return {
				width: e,
				height: e
			};
		}), i = r(() => `#${t.prefix}-${t.name}`);
		return (t, r) => (T(), o("svg", {
			"aria-hidden": "true",
			style: x(n.value)
		}, [s("use", {
			href: i.value,
			fill: e.color
		}, null, 8, En)], 4));
	}
}), On = /* @__PURE__ */ u({
	__name: "ScrollArea",
	setup(e) {
		return (e, t) => (T(), i(F(De), { class: "ui-scrollArea" }, {
			default: B(() => [
				l(F(Ae), { class: "ui-scrollArea-viewport" }, {
					default: B(() => [A(e.$slots, "default")]),
					_: 3
				}),
				l(F(Oe), {
					class: "ui-scrollArea-bar",
					orientation: "vertical"
				}, {
					default: B(() => [l(F(ke), { class: "ui-scrollArea-thumb" })]),
					_: 1
				}),
				l(F(Oe), {
					class: "ui-scrollArea-bar",
					orientation: "horizontal"
				}, {
					default: B(() => [l(F(ke), { class: "ui-scrollArea-thumb" })]),
					_: 1
				})
			]),
			_: 3
		}));
	}
}), kn = {
	fp: function(e) {
		let t = [];
		for (let n in e) Object.prototype.hasOwnProperty.call(e, n) && t.push(encodeURIComponent(n) + "=" + encodeURIComponent(String(e[n])));
		return t.push(("v=" + Math.random()).replace(".", "")), t.join("&");
	},
	st: function(e) {
		let t = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ-~".split(""), n = t.length, r = Math.floor(+e), i = [];
		do {
			let e = r % n;
			r = (r - e) / n, i.unshift(t[e]);
		} while (r);
		return i.join("");
	},
	pi: function(e, t) {
		return (Array(t).join("0") + e).slice(-t);
	},
	pm: function(e, t, n) {
		let r = this.st(Math.abs(e)), i = "";
		return n || (i += e >= 0 ? "1" : "0"), i += this.pi(r, t), i;
	},
	encrypt: function(e) {
		let t = [];
		for (let n = 0; n < e.length; n++) if (n === 0) t.push(this.pm(e[n][0] < 262143 ? e[n][0] : 262143, 3, !0)), t.push(this.pm(e[n][1] < 16777215 ? e[n][1] : 16777215, 4, !0)), t.push(this.pm(e[n][2] < 4398046511103 ? e[n][2] : 4398046511103, 7, !0));
		else {
			let r = e[n][0] - e[n - 1][0], i = e[n][1] - e[n - 1][1], a = e[n][2] - e[n - 1][2];
			t.push(this.pm(Math.abs(r) < 4095 ? r : r > 0 ? 4095 : -4095, 2, !1)), t.push(this.pm(Math.abs(i) < 4095 ? i : i > 0 ? 4095 : -4095, 2, !1)), t.push(this.pm(a < 16777215 ? a : 16777215, 4, !0));
		}
		return t.join("");
	},
	parseSt: function(e, t) {
		let n = 0, r = t.length;
		for (let i of e) {
			let e = t.indexOf(i);
			if (e === -1) throw Error(`无效字符: ${i}`);
			n = n * r + e;
		}
		return n;
	},
	decrypt: function(e) {
		let t = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ-~".split(""), n = [], r = 0, i = this.parseSt(e.substring(r, r + 3), t);
		r += 3;
		let a = this.parseSt(e.substring(r, r + 4), t);
		r += 4;
		let o = this.parseSt(e.substring(r, r + 7), t);
		for (r += 7, n.push([
			i,
			a,
			o
		]); r + 10 <= e.length;) {
			let i = n[n.length - 1], a = e[r] === "1" ? 1 : -1, o = this.parseSt(e.substring(r + 1, r + 3), t);
			r += 3;
			let s = e[r] === "1" ? 1 : -1, c = this.parseSt(e.substring(r + 1, r + 3), t);
			r += 3;
			let l = this.parseSt(e.substring(r, r + 4), t);
			r += 4, n.push([
				i[0] + a * o,
				i[1] + s * c,
				i[2] + l
			]);
		}
		return n;
	}
}, An = { key: 0 }, jn = { key: 1 }, Mn = { key: 2 }, Nn = { key: 3 }, Pn = /* @__PURE__ */ u({
	__name: "SliderCaptcha",
	props: {
		size: { default: "base" },
		request: {}
	},
	setup(e) {
		let t = {
			READY: 1,
			PENDING: 2,
			CHECKING: 3,
			SUCCESS: 4,
			ERROR: 5
		}, n = e, a = D(null), c = D(null), l = D(0), u = D(t.READY), d = 0, f = 0, p = 0, m = [], h = null, g = r(() => u.value === t.READY), _ = r(() => u.value === t.PENDING), v = r(() => u.value === t.CHECKING), b = r(() => u.value === t.SUCCESS), w = r(() => u.value === t.ERROR), E = r(() => l.value + (c.value?.offsetWidth ? c.value.offsetWidth - 1 : 0));
		function O(e, t) {
			let n = Date.now();
			n - p > 16 && (m.push([
				e,
				t,
				n
			]), p = n);
		}
		function k() {
			u.value = t.READY, l.value = 0, f = 0, p = 0, m = [], h &&= (clearTimeout(h), null);
		}
		async function A() {
			if (n.request) {
				u.value = t.CHECKING;
				try {
					let e = kn.encrypt(m), r = await n.request(e);
					u.value = t.SUCCESS, h = setTimeout(k, r.ttl * 999);
				} catch {
					u.value = t.ERROR, setTimeout(() => {
						k();
					}, 1e3);
				}
			}
		}
		function j() {
			a.value && c.value && (d = a.value.offsetWidth - c.value.offsetWidth);
		}
		function M(e) {
			g.value && (j(), u.value = t.PENDING, c.value && c.value.setPointerCapture(e.pointerId), f = e.clientX, O(Math.floor(e.clientX), Math.floor(e.clientY)));
		}
		function N(e) {
			if (!_.value) return;
			let t = Math.max(0, Math.min(d, e.clientX - f));
			O(Math.floor(e.clientX), Math.floor(e.clientY)), l.value = t;
		}
		function P(e) {
			if (_.value) {
				if (c.value && c.value.releasePointerCapture(e.pointerId), O(Math.floor(e.clientX), Math.floor(e.clientY)), l.value < d || m.length < 8) {
					k();
					return;
				}
				A();
			}
		}
		return C(() => {
			document.addEventListener("pointermove", N), document.addEventListener("pointerup", P), document.addEventListener("pointercancel", P), j();
		}), S(() => {
			h && clearTimeout(h), document.removeEventListener("pointermove", N), document.removeEventListener("pointerup", P), document.removeEventListener("pointercancel", P);
		}), (t, n) => (T(), o("div", {
			class: y(["SliderCaptcha", `SliderCaptcha-${e.size}`]),
			ref_key: "wrapRef",
			ref: a
		}, [
			s("div", {
				class: y(["SliderCaptcha-Mask", {
					error: w.value,
					success: b.value,
					transition: g.value
				}]),
				style: x({ width: E.value + "px" })
			}, null, 6),
			s("div", { class: y(["SliderCaptcha-Tips", { ready: g.value || _.value }]) }, [v.value ? (T(), o("span", An, "验证中...")) : b.value ? (T(), o("span", jn, "验证成功")) : w.value ? (T(), o("span", Mn, "验证失败")) : (T(), o("span", Nn, "拖动滑块到最右边"))], 2),
			s("div", {
				ref_key: "btnRef",
				ref: c,
				class: y(["SliderCaptcha-Btn", {
					transition: g.value,
					checking: v.value,
					error: w.value,
					success: b.value
				}]),
				style: x({
					left: l.value + "px",
					"touch-action": "none"
				}),
				onPointerdown: M
			}, [v.value ? (T(), i(F(ft), {
				key: 0,
				size: 16,
				class: "SliderCaptcha_loader"
			})) : b.value ? (T(), i(F(at), {
				key: 1,
				size: 16
			})) : w.value ? (T(), i(F(mt), {
				key: 2,
				size: 16
			})) : (T(), i(F(it), {
				key: 3,
				size: 16
			}))], 38)
		], 2));
	}
});
//#endregion
//#region node_modules/@vueuse/shared/dist/index.js
function Fn(e, t) {
	return f() ? (w(e, t), !0) : !1;
}
var In = typeof window < "u" && typeof document < "u";
typeof WorkerGlobalScope < "u" && globalThis instanceof WorkerGlobalScope;
var Ln = (e) => e != null, Rn = Object.prototype.toString, zn = (e) => Rn.call(e) === "[object Object]", X = () => {};
function Bn(e, t) {
	function n(...n) {
		return new Promise((r, i) => {
			Promise.resolve(e(() => t.apply(this, n), {
				fn: t,
				thisArg: this,
				args: n
			})).then(r).catch(i);
		});
	}
	return "cancel" in e && Object.assign(n, {
		cancel: e.cancel,
		flush: e.flush,
		isPending: e.isPending
	}), n;
}
var Vn = (e) => e();
function Hn(e, t = {}) {
	let n, r, i = X, a = X, o = M(!1), s = (e) => {
		clearTimeout(e), i(), i = X;
	}, c;
	return Object.assign((l) => {
		let u = P(e), d = P(t.maxWait);
		return n && s(n), u <= 0 || d !== void 0 && d <= 0 ? (r &&= (s(r), void 0), o.value = !1, Promise.resolve(l())) : (o.value = !0, new Promise((e, f) => {
			i = t.rejectOnCancel ? f : e, a = e, c = l, d && !r && (r = setTimeout(() => {
				n && s(n), r = void 0, o.value = !1, e(c());
			}, d)), n = setTimeout(() => {
				r && s(r), r = void 0, o.value = !1, e(l());
			}, u);
		}));
	}, {
		cancel: () => {
			n &&= (s(n), void 0), r &&= (s(r), void 0), o.value = !1, a = X;
		},
		flush: () => {
			if (o.value) {
				n &&= (clearTimeout(n), void 0), r &&= (clearTimeout(r), void 0), o.value = !1;
				let e = a;
				i = X, a = X, e(c());
			}
		},
		isPending: j(o)
	});
}
function Un(...e) {
	let t = 0, n, r = !0, i = X, a, o, s, c, l;
	!h(e[0]) && typeof e[0] == "object" ? {delay: o, trailing: s = !0, leading: c = !0, rejectOnCancel: l = !1} = e[0] : [o, s = !0, c = !0, l = !1] = e;
	let u = () => {
		n && (clearTimeout(n), n = void 0, i(), i = X);
	};
	return (e) => {
		let d = P(o), f = Date.now() - t, p = () => a = e();
		return u(), d <= 0 ? (t = Date.now(), p()) : (f > d ? (t = Date.now(), (c || !r) && p()) : s && (a = new Promise((e, a) => {
			i = l ? a : e, n = setTimeout(() => {
				t = Date.now(), r = !0, e(p()), u();
			}, Math.max(0, d - f));
		})), !c && !n && (n = setTimeout(() => r = !0, d)), r = !1, a);
	};
}
function Wn(e) {
	return Array.isArray(e) ? e : [e];
}
function Gn(e, t = 200, n = !1, r = !0, i = !1) {
	return Bn(Un(t, n, r, i), e);
}
function Kn(e, t, n = {}) {
	let { eventFilter: r = Vn, ...i } = n;
	return R(e, Bn(r, t), i);
}
function qn(e, t, n = {}) {
	let { debounce: r = 0, maxWait: i = void 0, ...a } = n;
	return Kn(e, t, {
		...a,
		eventFilter: Hn(r, { maxWait: i })
	});
}
function Jn(e, t, n) {
	return R(e, t, {
		...n,
		immediate: !0
	});
}
//#endregion
//#region node_modules/@vueuse/core/dist/index.js
var Z = In ? window : void 0;
In && window.document, In && window.navigator, In && window.location;
function Q(e) {
	let t = P(e);
	return t?.$el ?? t;
}
function $(...e) {
	let t = (e, t, n, r) => (e.addEventListener(t, n, r), () => e.removeEventListener(t, n, r)), n = r(() => {
		let t = Wn(P(e[0])).filter((e) => e != null);
		return t.every((e) => typeof e != "string") ? t : void 0;
	});
	return Jn(() => [
		n.value?.map((e) => Q(e)) ?? [Z].filter((e) => e != null),
		Wn(P(n.value ? e[1] : e[0])),
		Wn(F(n.value ? e[2] : e[1])),
		P(n.value ? e[3] : e[2])
	], ([e, n, r, i], a, o) => {
		if (!e?.length || !n?.length || !r?.length) return;
		let s = zn(i) ? { ...i } : i, c = e.flatMap((e) => n.flatMap((n) => r.map((r) => t(e, n, r, s))));
		o(() => {
			c.forEach((e) => e());
		});
	}, { flush: "post" });
}
function Yn() {
	let e = M(!1), t = d();
	return t && C(() => {
		e.value = !0;
	}, t), e;
}
/* @__NO_SIDE_EFFECTS__ */
function Xn(e) {
	let t = Yn();
	return r(() => (t.value, !!e()));
}
function Zn(e, t, n = {}) {
	let { window: i = Z, ...a } = n, o, s = /* @__PURE__ */ Xn(() => i && "MutationObserver" in i), c = () => {
		o &&= (o.disconnect(), void 0);
	}, l = R(r(() => {
		let t = Wn(P(e)).map(Q).filter(Ln);
		return new Set(t);
	}), (e) => {
		c(), s.value && e.size && (o = new MutationObserver(t), e.forEach((e) => o.observe(e, a)));
	}, {
		immediate: !0,
		flush: "post"
	}), u = () => o?.takeRecords(), d = () => {
		l(), c();
	};
	return Fn(d), {
		isSupported: s,
		stop: d,
		takeRecords: u
	};
}
function Qn(e, t, n = {}) {
	let { window: r = Z, document: i = r?.document, flush: a = "sync" } = n;
	if (!r || !i) return X;
	let o, s = (e) => {
		o?.(), o = e;
	}, c = z(() => {
		let n = Q(e);
		if (n) {
			let { stop: e } = Zn(i, (e) => {
				e.map((e) => [...e.removedNodes]).flat().some((e) => e === n || e.contains(n)) && t(e);
			}, {
				window: r,
				childList: !0,
				subtree: !0
			});
			s(e);
		}
	}, { flush: a }), l = () => {
		c(), s();
	};
	return Fn(l), l;
}
function $n(e, t, n = {}) {
	let { window: i = Z, ...a } = n, o, s = /* @__PURE__ */ Xn(() => i && "ResizeObserver" in i), c = () => {
		o &&= (o.disconnect(), void 0);
	}, l = R(r(() => {
		let t = P(e);
		return Array.isArray(t) ? t.map((e) => Q(e)) : [Q(t)];
	}), (e) => {
		if (c(), s.value && i) {
			o = new ResizeObserver(t);
			for (let t of e) t && o.observe(t, a);
		}
	}, {
		immediate: !0,
		flush: "post"
	}), u = () => {
		c(), l();
	};
	return Fn(u), {
		isSupported: s,
		stop: u
	};
}
function er(e, t = {}) {
	let { delayEnter: n = 0, delayLeave: i = 0, triggerOnRemoval: a = !1, window: o = Z } = t, s = M(!1), c, l = (e) => {
		let t = e ? n : i;
		c &&= (clearTimeout(c), void 0), t ? c = setTimeout(() => s.value = e, t) : s.value = e;
	};
	return o ? ($(e, "mouseenter", () => l(!0), { passive: !0 }), $(e, "mouseleave", () => l(!1), { passive: !0 }), a && Qn(r(() => Q(e)), () => l(!1)), s) : s;
}
var tr = {
	ctrl: "control",
	command: "meta",
	cmd: "meta",
	option: "alt",
	up: "arrowup",
	down: "arrowdown",
	left: "arrowleft",
	right: "arrowright"
};
function nr(e = {}) {
	let { reactive: t = !1, target: n = Z, aliasMap: i = tr, passive: a = !0, onEventFired: o = X } = e, s = E(/* @__PURE__ */ new Set()), c = {
		toJSON() {
			return {};
		},
		current: s
	}, l = t ? E(c) : c, u = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Map([
		["Meta", u],
		["Shift", /* @__PURE__ */ new Set()],
		["Alt", /* @__PURE__ */ new Set()]
	]), f = /* @__PURE__ */ new Set();
	function p(e, n) {
		e in l && (t ? l[e] = n : l[e].value = n);
	}
	function m() {
		s.clear();
		for (let e of f) p(e, !1);
	}
	function h(e, t, n) {
		if (!(!e || typeof t.getModifierState != "function")) {
			for (let [e, r] of d) if (t.getModifierState(e)) {
				n.forEach((e) => r.add(e));
				break;
			}
		}
	}
	function g(e, t) {
		if (e) return;
		let n = `${t[0].toUpperCase()}${t.slice(1)}`, r = d.get(n);
		if (!["shift", "alt"].includes(t) || !r) return;
		let i = Array.from(r), a = i.indexOf(t);
		i.forEach((e, t) => {
			t >= a && (s.delete(e), p(e, !1));
		}), r.clear();
	}
	function _(e, t) {
		let n = e.key?.toLowerCase(), r = [e.code?.toLowerCase(), n].filter(Boolean);
		if (n) {
			n && (t ? s.add(n) : s.delete(n));
			for (let e of r) f.add(e), p(e, t);
			h(t, e, [...s, ...r]), g(t, n), n === "meta" && !t && (u.forEach((e) => {
				s.delete(e), p(e, !1);
			}), u.clear());
		}
	}
	$(n, "keydown", (e) => (_(e, !0), o(e)), { passive: a }), $(n, "keyup", (e) => (_(e, !1), o(e)), { passive: a }), $("blur", m, { passive: a }), $("focus", m, { passive: a });
	let v = new Proxy(l, { get(e, n, a) {
		if (typeof n != "string") return Reflect.get(e, n, a);
		if (n = n.toLowerCase(), n in i && (n = i[n]), !(n in l)) {
			if (/[+_-]/.test(n)) {
				let e = n.split(/[+_-]/g).map((e) => e.trim());
				l[n] = r(() => e.map((e) => P(v[e])).every(Boolean));
			} else l[n] = M(!1);
		}
		let o = Reflect.get(e, n, a);
		return t ? P(o) : o;
	} });
	return v;
}
//#endregion
//#region src/components/Zoom/Zoom.vue?vue&type=script&setup=true&lang.ts
var rr = 1, ir = /* @__PURE__ */ u({
	__name: "Zoom",
	props: {
		enable: {
			type: Boolean,
			default: !0
		},
		maxScale: { default: 5 }
	},
	emits: [
		"left",
		"right",
		"wheel",
		"change"
	],
	setup(e, { expose: t, emit: n }) {
		let i = e, a = n, c = L("zoomRef"), l = L("containerRef"), u = D({
			width: 0,
			height: 0
		}), d = D(null), f = er(c), p = D({
			scale: 1,
			tx: 0,
			ty: 0
		}), m = D(!1), h = D(!1), g = D(!1), _ = D({
			scale: 1,
			centerX: .5,
			centerY: .5
		}), v = null, y = (e) => Number(e.toFixed(5)), b = () => {
			if (d.value && u.value.width > 0 && u.value.height > 0) {
				let { center: e, scale: t } = d.value;
				d.value = null, k(e, t);
			}
		}, S = () => {
			let { width: e, height: t } = u.value;
			if (e === 0 || t === 0) return;
			let n = -p.value.tx / p.value.scale / e + .5, r = -p.value.ty / p.value.scale / t + .5, i = y(Math.max(0, Math.min(1, n))), o = y(Math.max(0, Math.min(1, r))), s = y(p.value.scale);
			(s !== _.value.scale || i !== _.value.centerX || o !== _.value.centerY) && (_.value = {
				scale: s,
				centerX: i,
				centerY: o
			}, a("change", {
				scale: s,
				center: {
					x: i,
					y: o
				}
			}));
		}, w = () => {
			let { scale: e, tx: t, ty: n } = p.value, { width: r, height: i } = u.value;
			if (r === 0 || i === 0) return;
			let a = Math.max(0, (r * e - r) / 2), o = Math.max(0, (i * e - i) / 2);
			p.value.tx = Math.max(-a, Math.min(a, t)), p.value.ty = Math.max(-o, Math.min(o, n)), S();
		};
		$n(c, (e) => {
			let { width: t, height: n } = e[0].contentRect;
			u.value.width !== 0 && (p.value.tx *= t / u.value.width, p.value.ty *= n / u.value.height), u.value = {
				width: t,
				height: n
			}, w(), b();
		});
		let E = () => {
			O(), p.value = {
				scale: 1,
				tx: 0,
				ty: 0
			}, S();
		}, O = () => {
			v && clearTimeout(v), g.value = !0, v = setTimeout(() => {
				g.value = !1;
			}, 300);
		}, k = (e, t, n = !1) => {
			let { width: r, height: a } = u.value;
			if (r === 0 || a === 0) {
				d.value = {
					center: e,
					scale: t
				};
				return;
			}
			let o = Math.min(Math.max(t, rr), i.maxScale);
			if (n) {
				g.value = !1;
				let t = o / p.value.scale, n = (e.x - .5) * r, i = (e.y - .5) * a;
				p.value.tx = n - (n - p.value.tx) * t, p.value.ty = i - (i - p.value.ty) * t, p.value.scale = o;
			} else {
				O();
				let t = Math.max(0, Math.min(1, e.x)), n = Math.max(0, Math.min(1, e.y)), i = -(t - .5) * r * o, s = -(n - .5) * a * o, c = Math.max(0, (r * o - r) / 2), l = Math.max(0, (a * o - a) / 2);
				p.value.tx = Math.max(-c, Math.min(c, i)), p.value.ty = Math.max(-l, Math.min(l, s)), p.value.scale = o;
			}
			w();
		};
		t({
			reset: E,
			setZoom: k
		});
		let j = r(() => ({
			transform: `matrix(${p.value.scale}, 0, 0, ${p.value.scale}, ${p.value.tx}, ${p.value.ty})`,
			cursor: i.enable ? m.value ? "grabbing" : "grab" : "default",
			transition: g.value ? "transform 0.15s cubic-bezier(0.25, 1, 0.5, 1)" : "none"
		})), M = (e) => {
			h.value ? (e.stopImmediatePropagation(), e.preventDefault(), h.value = !1) : a("left", e);
		}, N = (e) => a("right", e);
		return $(c, "wheel", (e) => {
			if (e.shiftKey || e.ctrlKey) return;
			if (!i.enable) {
				a("wheel", e);
				return;
			}
			if (e.preventDefault(), !c.value) return;
			let t = 1.1 ** (e.deltaY > 0 ? -1 : 1), n = p.value.scale, r = Math.min(Math.max(n * t, rr), i.maxScale), o = c.value.getBoundingClientRect(), s = o.width / u.value.width, l = o.height / u.value.height, d = (e.clientX - o.left) / (s || 1), f = (e.clientY - o.top) / (l || 1), m = d / u.value.width, h = f / u.value.height;
			k({
				x: m,
				y: h
			}, r, !0);
		}, { passive: !1 }), $(window, "keydown", (e) => {
			if (!f.value) return;
			let t = document.activeElement;
			if (t) {
				let e = t.tagName.toLowerCase();
				if (e === "input" || e === "textarea" || t.hasAttribute("contenteditable")) return;
			}
			e.key === "ArrowLeft" ? (e.preventDefault(), a("left", e)) : e.key === "ArrowRight" && (e.preventDefault(), a("right", e));
		}), $(c, "pointerdown", (e) => {
			if (!i.enable || e.pointerType === "mouse" && e.button !== 0 || !c.value) return;
			g.value = !1, v && clearTimeout(v);
			let t = c.value.getBoundingClientRect(), n = t.width / u.value.width, r = t.height / u.value.height, a = e.clientX - p.value.tx * (n || 1), o = e.clientY - p.value.ty * (r || 1), s = e.clientX, l = e.clientY;
			h.value = !1, m.value = !0;
			let d = e.target;
			try {
				d.setPointerCapture(e.pointerId);
			} catch {}
			let f = (e) => {
				(Math.abs(e.clientX - s) > 3 || Math.abs(e.clientY - l) > 3) && (h.value = !0), p.value.tx = (e.clientX - a) / (n || 1), p.value.ty = (e.clientY - o) / (r || 1), w();
			}, _ = (e) => {
				m.value = !1, window.removeEventListener("pointermove", f), window.removeEventListener("pointerup", _), window.removeEventListener("pointercancel", _);
				try {
					d.releasePointerCapture(e.pointerId);
				} catch {}
			};
			window.addEventListener("pointermove", f), window.addEventListener("pointerup", _), window.addEventListener("pointercancel", _);
		}), C(() => {
			let e = l.value;
			e && (u.value = {
				width: e.clientWidth,
				height: e.clientHeight
			}, b());
		}), (e, t) => (T(), o("div", {
			class: "ui-zoom",
			ref_key: "zoomRef",
			ref: c,
			onContextmenu: V(N, ["prevent"]),
			onClickCapture: M
		}, [s("div", {
			class: "ui-zoom-container",
			ref_key: "containerRef",
			ref: l,
			style: x(j.value)
		}, [A(e.$slots, "default")], 4)], 544));
	}
}), ar = ["data-view-id"], or = 1, sr = 5, cr = .2, lr = /* @__PURE__ */ u({
	__name: "ZoomGrid",
	props: {
		activeViewId: {},
		gridLayoutStyles: {
			type: [
				Boolean,
				null,
				String,
				Object,
				Array
			],
			default: ""
		},
		data: { default: () => [] }
	},
	emits: ["zoom"],
	setup(e, { expose: t, emit: i }) {
		let a = e, c = i, l = L("scrollerRef"), u = L("wrapperRef"), d = D(1), f = D(0), p = D(0), m = D(!1), h = D(!1), g = {
			width: 0,
			height: 0,
			left: 0,
			top: 0
		}, _ = {
			width: 0,
			height: 0
		}, b = null, w = null, E = null, O = 0, j = !1, M = null, { shift: N } = nr(), P = r(() => N.value), F = r(() => ({
			transform: `translate3d(${f.value.toFixed(2)}px, ${p.value.toFixed(2)}px, 0) scale(${d.value.toFixed(4)})`,
			transformOrigin: "0 0",
			transition: h.value ? "transform 0.2s cubic-bezier(0.25, 1, 0.5, 1)" : "none"
		})), I = r(() => d.value !== 1 || Math.round(f.value) !== 0 || Math.round(p.value) !== 0), ee = () => {
			if (I.value) {
				if (E === !0) return;
				w &&= (clearTimeout(w), null), E = !0, c("zoom", !0);
				return;
			}
			if (P.value) {
				j = !0;
				return;
			}
			j = !1, E !== !1 && (w &&= (clearTimeout(w), null), w = setTimeout(() => {
				E = !1, c("zoom", !1), w = null;
			}, 250));
		};
		qn(P, (e) => {
			e || (m.value && U(), j && (j = !1, ee()));
		}, { debounce: 50 }), R(() => [
			d.value,
			f.value,
			p.value
		], () => ee(), { flush: "sync" });
		let te = (e, t, n) => Math.min(n, Math.max(t, e)), z = () => {
			if (!l.value || !u.value) return;
			let e = l.value.getBoundingClientRect();
			g.width = e.width, g.height = e.height, g.left = e.left, g.top = e.top, _.width = u.value.scrollWidth, _.height = u.value.scrollHeight;
		}, B = () => {
			M = null;
		}, ne = () => M || (M = a.data.map((e) => {
			let t = l.value?.querySelector(`[data-view-id="${e.viewId}"]`);
			return t ? {
				viewId: e.viewId,
				left: t.offsetLeft,
				top: t.offsetTop,
				width: t.clientWidth,
				height: t.clientHeight
			} : null;
		}).filter((e) => e !== null), M), re = (e, t) => {
			if (g.width <= 0 || _.width === 0) return 0;
			let n = g.width - _.width * t;
			return n >= 0 ? 0 : te(e, n, 0);
		}, V = (e, t) => {
			if (g.height <= 0 || _.height === 0) return 0;
			let n = g.height - _.height * t;
			return n >= 0 ? 0 : te(e, n, 0);
		}, ie = (e) => u.value ? {
			left: e.offsetLeft,
			top: e.offsetTop,
			width: e.clientWidth,
			height: e.clientHeight
		} : null, ae = (e) => {
			let t = ie(e);
			return !t || g.height <= 0 || t.height <= 0 ? sr : Math.min(sr, Math.max(or, g.height / t.height));
		}, oe = (e) => {
			let t = l.value?.querySelector(`[data-view-id="${e}"]`);
			if (!t || g.width === 0) return;
			let n = ie(t);
			if (!n) return;
			let r = g.width / 2 - (n.left + n.width / 2) * d.value, i = g.height / 2 - (n.top + n.height / 2) * d.value;
			f.value = re(r, d.value), p.value = V(i, d.value);
		};
		R([
			() => a.data?.length,
			() => a.data,
			() => a.gridLayoutStyles
		], () => ue(), { deep: !1 }), R(() => a.activeViewId, () => {
			h.value || m.value || v(() => oe(a.activeViewId));
		}, { immediate: !1 }), $n(l, () => {
			if (m.value) return;
			B();
			let e = d.value, t = g.width || 1, n = g.height || 1, r = _.width || 1, i = _.height || 1, a = t - r * e, o = n - i * e, s = a < 0 ? f.value / a : .5, c = o < 0 ? p.value / o : .5;
			z(), d.value = e;
			let l = g.width - _.width * e, u = g.height - _.height * e, h = l < 0 ? s * l : 0, v = u < 0 ? c * u : 0;
			f.value = re(h, e), p.value = V(v, e);
		}), $(l, "wheel", (e) => {
			if (!l.value || !e.shiftKey) return;
			e.preventDefault();
			let t = e.clientX - g.left, n = e.clientY - g.top, r = d.value, i = (t - f.value) / r, a = (n - p.value) / r, o = null;
			for (let e of ne()) if (i >= e.left && i <= e.left + e.width && a >= e.top && a <= e.top + e.height) {
				o = e;
				break;
			}
			if (!o) return;
			let s = l.value.querySelector(`[data-view-id="${o.viewId}"]`);
			if (!s) return;
			let c = (Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX) < 0, u = c ? ae(s) : sr, m = Math.min(u, Math.max(or, r + (c ? cr : -.2)));
			if (m === r) return;
			b && clearTimeout(b);
			let _ = m / r, v = t - (t - f.value) * _, y = n - (n - p.value) * _;
			if (c) {
				let e = o.left * m + v, t = e + o.width * m, n = o.top * m + y, r = n + o.height * m;
				o.width * m <= g.width ? e < 0 ? v -= e : t > g.width && (v -= t - g.width) : e > 0 ? v -= e : t < g.width && (v += g.width - t), o.height * m <= g.height ? n < 0 ? y -= n : r > g.height && (y -= r - g.height) : n > 0 ? y -= n : r < g.height && (y += g.height - r);
			}
			f.value = re(v, m), p.value = V(y, m), d.value = m, h.value = !0, b = setTimeout(() => {
				h.value = !1, b = null;
			}, 150);
		}, {
			passive: !1,
			capture: !0
		});
		let H = {
			x: 0,
			y: 0,
			tx: 0,
			ty: 0,
			pointerId: -1
		}, U = () => {
			m.value && (H.tx = f.value, H.ty = p.value), m.value = !1, H.pointerId = -1, window.removeEventListener("pointermove", se, { capture: !0 }), window.removeEventListener("pointerup", W, { capture: !0 }), window.removeEventListener("pointercancel", W, { capture: !0 }), window.removeEventListener("blur", ce, { capture: !0 });
		}, se = (e) => {
			!m.value || e.pointerId !== H.pointerId || (f.value = re(H.tx + e.clientX - H.x, d.value), p.value = V(H.ty + e.clientY - H.y, d.value));
		}, W = (e) => {
			e.pointerId === H.pointerId && U();
		}, ce = () => U(), le = (e) => {
			!e.shiftKey || e.button !== 0 || !l.value || (m.value = !0, H.x = e.clientX, H.y = e.clientY, H.tx = f.value, H.ty = p.value, H.pointerId = e.pointerId, window.addEventListener("pointermove", se, {
				capture: !0,
				passive: !0
			}), window.addEventListener("pointerup", W, { capture: !0 }), window.addEventListener("pointercancel", W, { capture: !0 }), window.addEventListener("blur", ce, { capture: !0 }), e.preventDefault());
		};
		C(() => {
			v(() => {
				z(), a.activeViewId !== void 0 && oe(a.activeViewId);
			});
		}), S(() => {
			U(), b && clearTimeout(b), w && clearTimeout(w);
		});
		let ue = () => {
			let e = ++O;
			B(), d.value = 1, f.value = 0, p.value = 0, U(), h.value = !1, b && clearTimeout(b), w && clearTimeout(w), v(() => {
				e === O && (z(), E !== !1 && (E = !1, c("zoom", !1)));
			});
		};
		return t({ reset: ue }), (t, r) => (T(), o("div", {
			ref_key: "scrollerRef",
			ref: l,
			class: y(["ui-ZoomGrid-scroller", { "is-grabbing": m.value }]),
			onPointerdown: le
		}, [s("div", {
			ref_key: "wrapperRef",
			ref: u,
			class: "ui-ZoomGrid-wrapper",
			style: x(F.value)
		}, [s("div", {
			class: y(["ui-ZoomGrid-grid", { "is-shift-active": P.value }]),
			style: x(e.gridLayoutStyles)
		}, [(T(!0), o(n, null, k(e.data, (e) => (T(), o("div", {
			key: e.viewId,
			"data-view-id": e.viewId,
			class: "ui-ZoomGrid-item"
		}, [A(t.$slots, "default", { item: e })], 8, ar))), 128))], 6)], 4)], 34));
	}
}), ur = /* @__PURE__ */ u({
	__name: "Ruler",
	props: /*@__PURE__*/ g({ values: {} }, {
		modelValue: {},
		modelModifiers: {}
	}),
	emits: /*@__PURE__*/ g(["change"], ["update:modelValue"]),
	setup(e, { emit: t }) {
		let i = e, a = I(e, "modelValue"), c = t, l = L("rulerRef"), u = D(0), d = D(!1), f = r(() => i.values.length - 1);
		R(() => a.value, (e) => {
			let t = i.values.indexOf(e);
			u.value = t === -1 ? 0 : t;
		}, { immediate: !0 });
		let p = Gn((e) => {
			let t = i.values[e];
			a.value != t && (a.value = t, c("change", t));
		}, 80), m = (e) => {
			if (!l.value) return;
			let t = l.value.getBoundingClientRect(), n = Math.max(0, Math.min(e.clientX - t.left, t.width)) / t.width, r = Math.round(n * f.value);
			u.value = r, p(r);
		}, h = (e) => {
			d.value = !0, e.target.setPointerCapture(e.pointerId), m(e);
		}, g = (e) => {
			d.value && m(e);
		}, _ = (e) => {
			d.value && (d.value = !1, e.target.releasePointerCapture(e.pointerId));
		};
		return (t, r) => (T(), o("div", {
			class: "ui-ruler",
			ref_key: "rulerRef",
			ref: l,
			onPointerdown: h,
			onPointermove: g,
			onPointerup: _,
			onPointerleave: _,
			onPointercancel: _
		}, [(T(!0), o(n, null, k(e.values, (e, t) => (T(), o("span", {
			class: "ui-ruler_tick",
			key: t,
			style: x({ left: `${t / f.value * 100}%` })
		}, null, 4))), 128)), s("span", {
			class: "ui-ruler_indicator",
			style: x({ left: `${u.value / f.value * 100}%` })
		}, null, 4)], 544));
	}
});
//#endregion
export { St as Alert, tn as Autocomplete, K as Button, cn as Checkbox, vt as Dialog, wt as DropdownMenu, Tt as DropdownMenuItem, jt as DropdownMenuSeparator, At as DropdownMenuShortcut, Ft as Form, Wt as FormItem, Dn as Icon, Xt as Input, ln as Progress, ur as Ruler, On as ScrollArea, un as Segmented, dn as SegmentedItem, an as Select, pn as Slider, Pn as SliderCaptcha, mn as Space, _n as Splitter, Tn as Tag, wn as Toast, ir as Zoom, lr as ZoomGrid, gt as buttonVariants, on as inputVariants, fn as segmentedVariants, hn as spaceVariants };
