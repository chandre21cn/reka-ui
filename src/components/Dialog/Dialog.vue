<template>
    <DialogRoot v-model:open="visible">
        <DialogTrigger v-if="$slots.trigger" as-child>
            <slot name="trigger" />
        </DialogTrigger>

        <DialogPortal>
            <!-- 遮罩层 -->
            <DialogOverlay class="ui-dialog-overlay" v-if="!hideOverlay" />

            <!-- 窗口 -->
            <DialogContent 
                class="ui-dialog-content" 
                :class="{ 'is-draggable': draggable, 'is-dragging': isDragging }"
                :style="contentStyles"
                @escape-key-down="onEscapeKeyDown"
                @pointer-down-outside="onClickOverlay"
            >
                <!-- 头栏 -->
                <div 
                    ref="headerEl"
                    class="ui-dialog-header"
                    @pointerdown="onHeaderPointerDown"
                >
                    <!-- 标题 -->
                    <DialogTitle class="ui-dialog-header_title">
                        <slot name="title">
                            {{ title }}
                        </slot>
                    </DialogTitle>
                    <!-- 描述信息 -->
                    <DialogDescription class="ui-dialog-header_description" v-show="!!description">
                        <slot name="description">
                            {{ description }}
                        </slot>
                    </DialogDescription>
                </div>

                <!-- 主体内容 -->
                <slot />
                
                <!-- 底栏 -->
                <div class="ui-dialog-footer" v-if="!hideFooter">
                    <slot name="footer">
                        
                        <!-- 取消 -->
                        <Button @click="onClickCancel" v-if="!hideCancel">
                            {{  cancelText  }}
                        </Button>

                        <!-- 确定 -->
                        <Button variant="primary" @click="onClickConfirm" v-if="!hideConfirm">
                            {{ confirmText }}
                        </Button>
                    </slot>
                </div>

                <!-- 关闭 -->
                <button class="ui-dialog-close" @click="onClickClose" v-if="closable">
                    <X :size="16" />
                </button>
            </DialogContent>
        </DialogPortal>
    </DialogRoot>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, reactive, ref, useTemplateRef, watch } from 'vue';
import { DialogRoot, DialogContent, DialogDescription, DialogPortal, DialogOverlay, DialogTitle, DialogTrigger } from 'reka-ui';
import { X } from 'lucide-vue-next';
import { Button } from '../Button';
import type { PointerDownOutsideEvent } from 'reka-ui'

const visible = ref(false)

interface DialogProps {
    // 标题
    title?: string;
    // 宽度
    width?: string | number;
    // 描述
    description?: string;
    // 是否显示关闭按钮
    closable?: boolean;
    // 是否隐藏标题
    hideTitle?: boolean;
    // 是否展示页脚部分
    hideFooter?: boolean;
    // 隐藏遮罩层
    hideOverlay?: boolean;
    // 是否隐藏取消按钮
    hideCancel?: boolean;
    // 是否隐藏确定按钮
    hideConfirm?: boolean;
    // 确认按钮的内容
    confirmText?: string;
    // 取消按钮的内容
    cancelText?: string;
    // 是否支持 ESC 键关闭对话框
    escToClose?: boolean;
    // 是否点击遮罩层可以关闭对话框
    overlayToClose?: boolean;
    // 是否支持拖动头栏移动窗口
    draggable?: boolean;
    // 取消回调
    onCancel?: () => boolean | Promise<boolean>;
    // 确定回调
    onConfirm?: () => boolean | Promise<boolean>;
}

const props = withDefaults(defineProps<DialogProps>(), {
    title: '标题',
    width: '500px',
    confirmText: '确定',
    cancelText: '取消',
    closable: true,
    draggable: false,
});

const emits = defineEmits<{
    close: []
}>();

defineExpose({
    show() {
        visible.value = true
    },
    hide() {
        visible.value = false
    }
})

// 监听可见状态
watch(visible, (value) => {
    if (!value) {
        window.removeEventListener('resize', onWindowResize)
        emits('close')
    } else {
        // 每次打开都回到居中位置
        dragOffset.x = 0
        dragOffset.y = 0
        openedAt = performance.now()
        window.addEventListener('resize', onWindowResize)
    }
})

const contentStyles = computed(() => {
    let width = 'auto'
    if (typeof props.width == 'number') {
        width = props.width + 'px'
    }
    if (!props.draggable) {
        return { width }
    }
    return { 
        width,
        // 偏移写成 CSS 变量：入场/出场动画的 keyframes 也引用它，关闭时保持在当前位置
        '--ui-dialog-drag-x': `${dragOffset.x}px`,
        '--ui-dialog-drag-y': `${dragOffset.y}px`,
        transform: 'translate(calc(-50% + var(--ui-dialog-drag-x)), calc(-50% + var(--ui-dialog-drag-y)))',
    }
})

// 拖动头栏移动窗口
const headerEl = useTemplateRef<HTMLElement>('headerEl')
const isDragging = ref(false)
const dragOffset = reactive({ x: 0, y: 0 })
const dragStart = { x: 0, y: 0, ox: 0, oy: 0, pointerId: -1 }
// 拖动开始时记录的内容尺寸，用于计算可移动范围
const dragSize = { width: 0, height: 0 }
// 入场动画期间 animation 会覆盖内联 transform，这段时间内忽略拖动
let openedAt = 0

// 弹窗以视口居中为基准，偏移对称限制在 ±(视口 - 尺寸) / 2，移不出窗口
function clampOffset(x: number, y: number) {
    const maxX = Math.max(0, (window.innerWidth - dragSize.width) / 2)
    const maxY = Math.max(0, (window.innerHeight - dragSize.height) / 2)
    return {
        x: Math.min(Math.max(x, -maxX), maxX),
        y: Math.min(Math.max(y, -maxY), maxY),
    }
}

function onWindowResize() {
    const next = clampOffset(dragOffset.x, dragOffset.y)
    dragOffset.x = next.x
    dragOffset.y = next.y
}

function onHeaderPointerDown(event: PointerEvent) {
    if (!props.draggable || event.button !== 0) return
    if (performance.now() - openedAt < 250) return
    // 头栏里的按钮等交互元素不触发拖动
    const target = event.target as HTMLElement
    if (target.closest('button, a, input, textarea, select, [contenteditable="true"]')) return
    const header = event.currentTarget as HTMLElement
    const content = header.closest('.ui-dialog-content')
    if (content) {
        const rect = content.getBoundingClientRect()
        dragSize.width = rect.width
        dragSize.height = rect.height
    }
    isDragging.value = true
    dragStart.x = event.clientX
    dragStart.y = event.clientY
    dragStart.ox = dragOffset.x
    dragStart.oy = dragOffset.y
    dragStart.pointerId = event.pointerId
    header.setPointerCapture(event.pointerId)
    // move/up 挂 window，指针移出头栏或捕获失效时也能继续
    window.addEventListener('pointermove', onDragPointerMove)
    window.addEventListener('pointerup', onDragPointerUp)
    window.addEventListener('pointercancel', onDragPointerUp)
    event.preventDefault()
}

function onDragPointerMove(event: PointerEvent) {
    if (!isDragging.value || event.pointerId !== dragStart.pointerId) return
    const next = clampOffset(
        dragStart.ox + event.clientX - dragStart.x,
        dragStart.oy + event.clientY - dragStart.y,
    )
    dragOffset.x = next.x
    dragOffset.y = next.y
}

function onDragPointerUp(event: PointerEvent) {
    if (event.pointerId !== dragStart.pointerId) return
    isDragging.value = false
    dragStart.pointerId = -1
    window.removeEventListener('pointermove', onDragPointerMove)
    window.removeEventListener('pointerup', onDragPointerUp)
    window.removeEventListener('pointercancel', onDragPointerUp)
    const header = headerEl.value
    if (header?.hasPointerCapture(event.pointerId)) {
        header.releasePointerCapture(event.pointerId)
    }
}

onBeforeUnmount(() => {
    window.removeEventListener('resize', onWindowResize)
    window.removeEventListener('pointermove', onDragPointerMove)
    window.removeEventListener('pointerup', onDragPointerUp)
    window.removeEventListener('pointercancel', onDragPointerUp)
})

// 键盘 ESC 关闭
function onEscapeKeyDown(event: KeyboardEvent) {
    if (!props.escToClose) {
        event.preventDefault()
    }
}

// 点击遮罩层
function onClickOverlay(event: PointerDownOutsideEvent) {
    if (!props.overlayToClose) {
        event.preventDefault()
    }
}

// 点击关闭
function onClickClose(event: PointerEvent) {
    event.preventDefault()
    visible.value = false
}

// 点击取消
async function onClickCancel() {
    if (props.onCancel && typeof props.onCancel == 'function') {
        const status = await props.onCancel()
        if (status) {
            visible.value = false
        } else {
            visible.value = true
        }
    } else {
        visible.value = false
    }
}

// 点击确定
async function onClickConfirm(event: PointerEvent) {
    event.preventDefault()
    if (props.onConfirm && typeof props.onConfirm == 'function') {
        const status = await props.onConfirm()
        if (status) {
            visible.value = false
        } else {
            visible.value = true
        }
    } else {
        visible.value = false
    }
}
</script>

<style lang="less">
.ui-dialog {

    &-overlay {
        position: fixed;
        z-index: 50;
        inset: 0;
        animation: ui-fade-in 0.2s ease-out;
        background-color: var(--color-black-a7);
        &[data-state="open"] {
            animation: ui-fade-in 0.2s ease-out;
        }
        &[data-state="closed"] {
            animation: ui-fade-out 0.2s ease-in;
        }
    }

    &-close {
        position: absolute;
        top: var(--size-3);
        right: var(--size-3);
        display: flex;
        align-items: center;
        justify-content: center;
        width: var(--control-height-small);
        height: var(--control-height-small);
        border-radius: var(--border-radius-small);
        padding: 0;
        transition-duration: 150ms;
        transition-property: opacity;
        transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
        cursor: pointer;
        color: var(--color-text-3);
        &:hover {
            color: var(--color-text-2);
        }
    }

    &-content {
        position: fixed;
        z-index: 50;
        top: 50%;
        left: 50%;
        display: grid;
        max-width: 80vw;
        transform: translate(-50%, -50%);
        transition-duration: 200ms;
        font-size: var(--font-size-base);
        background-color: var(--color-fill-2);
        box-shadow: var(--shadow-6);
        border-radius: var(--border-radius-large);
        padding: var(--size-6);
        gap: var(--size-4);

        &[data-state="open"] {
            animation: ui-dialog-show 0.2s ease-out;
        }
        &[data-state="closed"] {
            animation: ui-dialog-hide 0.2s ease-in;
        }

        &.is-draggable .ui-dialog-header {
            cursor: grab;
            user-select: none;
            touch-action: none;
            // 负边距扩大抓取热区，不改变布局
            margin: calc(var(--size-3) * -1) calc(var(--size-4) * -1);
            padding: var(--size-3) var(--size-4);
            border-radius: var(--border-radius-base);
        }

        &.is-dragging {
            user-select: none;
            // 拖动时不能有过渡，否则位置会滞后指针
            transition: none;
            .ui-dialog-header {
                cursor: grabbing;
            }
        }
    }

    &-header {
        display: flex;
        flex-direction: column;
        gap: var(--size-2);
        &_title {
            color: var(--color-text-1);
            font-size: var(--font-size-medium);
            font-weight: 600;
            letter-spacing: -0.025em;
            line-height: 1;
        }

        &_description {
            color: var(--color-text-3);
        }
    }

    &-footer {
        display: flex;
        flex-direction: row;
        justify-content: flex-end;
        gap: var(--size-2)
    }
}

</style>