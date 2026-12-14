import { ZoomData, ZoomExpose, ZoomProps } from '.';
declare var __VLS_1: {};
type __VLS_Slots = {} & {
    default?: (props: typeof __VLS_1) => any;
};
declare const __VLS_base: import('vue').DefineComponent<ZoomProps, ZoomExpose, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {} & {
    change: (data: ZoomData) => any;
    wheel: (event: WheelEvent) => any;
    right: (event: MouseEvent | KeyboardEvent) => any;
    left: (event: MouseEvent | KeyboardEvent) => any;
}, string, import('vue').PublicProps, Readonly<ZoomProps> & Readonly<{
    onChange?: ((data: ZoomData) => any) | undefined;
    onWheel?: ((event: WheelEvent) => any) | undefined;
    onRight?: ((event: MouseEvent | KeyboardEvent) => any) | undefined;
    onLeft?: ((event: MouseEvent | KeyboardEvent) => any) | undefined;
}>, {
    enable: boolean;
    maxScale: number;
}, {}, {}, {}, string, import('vue').ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
