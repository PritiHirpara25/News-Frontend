
import * as React from "react";
import { Toast as ToastPrimitive } from "@base-ui/react/toast";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

import {
    XIcon,
    CircleCheckIcon,
    InfoIcon,
    TriangleAlertIcon,
    OctagonXIcon,
    Loader2Icon,
} from "lucide-react";

// Position options
type ToastPosition =
    | "top-right"
    | "top-left"
    | "top-center"
    | "bottom-right"
    | "bottom-left"
    | "bottom-center";

// Toast manager
const toast = ToastPrimitive.createToastManager();

// Position styles
const positionClasses: Record<ToastPosition, string> = {
    "top-right": "top-4 right-4 left-auto",
    "top-left": "top-4 left-4 right-auto",
    "top-center": "top-4 left-1/2 -translate-x-1/2",
    "bottom-right": "bottom-4 right-4 left-auto",
    "bottom-left": "bottom-4 left-4 right-auto",
    "bottom-center": "bottom-4 left-1/2 -translate-x-1/2",
};

// Check whether position is top or bottom
function isTopPosition(position: ToastPosition) {
    return position.startsWith("top");
}

// Notification colors
const toastStyles: Record<string, string> = {
    success:
        "border-green-500/30 bg-green-50 text-green-950 dark:bg-green-950 dark:text-green-100",
    error:
        "border-red-500/30 bg-red-50 text-red-950 dark:bg-red-950 dark:text-red-100",
    warning:
        "border-amber-500/30 bg-amber-50 text-amber-950 dark:bg-amber-950 dark:text-amber-100",
    info:
        "border-blue-500/30 bg-blue-50 text-blue-950 dark:bg-blue-950 dark:text-blue-100",
    loading:
        "border-border bg-popover text-popover-foreground",
};

// Provider
function ToastProvider({ ...props }: ToastPrimitive.Provider.Props) {
    return <ToastPrimitive.Provider {...props} />;
}

// Portal
function ToastPortal({ ...props }: ToastPrimitive.Portal.Props) {
    return (
        <ToastPrimitive.Portal
            data-slot="toast-portal"
            {...props}
        />
    );
}

// Viewport
function ToastViewport({
    className,
    position = "top-right",
    ...props
}: ToastPrimitive.Viewport.Props & {
    position?: ToastPosition;
}) {
    const centered = position.endsWith("center");

    return (
        <ToastPrimitive.Viewport
            data-slot="toast-viewport"
            className={cn(
                "pointer-events-none fixed z-[100] flex max-h-screen flex-col outline-none",
                "w-[calc(100%-2rem)] max-w-sm",
                "sm:w-full",
                positionClasses[position],
                centered && "sm:left-1/2",
                className
            )}
            {...props}
        />
    );
}

// Toast
function Toast({
    className,
    toast: toastItem,
    position = "top-right",
    ...props
}: ToastPrimitive.Root.Props & {
    position?: ToastPosition;
}) {
    const type = toastItem.type ?? "info";
    const isTop = isTopPosition(position);

    const positionStyles = isTop
        ? [
            "top-0 origin-top",
            "[--offset-y:calc(var(--toast-offset-y)+calc(var(--toast-index)*var(--gap))+var(--toast-swipe-movement-y))]",
            "[transform:translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--toast-swipe-movement-y)+(var(--toast-index)*var(--peek))+(var(--shrink)*var(--height))))_scale(var(--scale))]",
            "data-starting-style:[transform:translateY(-150%)]",
            "[&[data-ending-style]:not([data-limited]):not([data-swipe-direction])]:[transform:translateY(-150%)]",
            "data-ending-style:data-[swipe-direction=up]:[transform:translateY(calc(var(--toast-swipe-movement-y)-150%))]",
            "data-ending-style:data-[swipe-direction=down]:[transform:translateY(calc(var(--toast-swipe-movement-y)+150%))]",
            "data-expanded:data-ending-style:data-[swipe-direction=up]:[transform:translateY(calc(var(--toast-swipe-movement-y)-150%))]",
            "data-expanded:data-ending-style:data-[swipe-direction=down]:[transform:translateY(calc(var(--toast-swipe-movement-y)+150%))]",
        ]
        : [
            "bottom-0 origin-bottom",
            "[--offset-y:calc(var(--toast-offset-y)*-1+calc(var(--toast-index)*var(--gap)*-1)+var(--toast-swipe-movement-y))]",
            "[transform:translateX(var(--toast-swipe-movement-x))_translateY(calc(var(--toast-swipe-movement-y)-(var(--toast-index)*var(--peek))-(var(--shrink)*var(--height))))_scale(var(--scale))]",
            "data-starting-style:[transform:translateY(150%)]",
            "[&[data-ending-style]:not([data-limited]):not([data-swipe-direction])]:[transform:translateY(150%)]",
            "data-ending-style:data-[swipe-direction=down]:[transform:translateY(calc(var(--toast-swipe-movement-y)+150%))]",
            "data-ending-style:data-[swipe-direction=up]:[transform:translateY(calc(var(--toast-swipe-movement-y)-150%))]",
            "data-expanded:data-ending-style:data-[swipe-direction=down]:[transform:translateY(calc(var(--toast-swipe-movement-y)+150%))]",
            "data-expanded:data-ending-style:data-[swipe-direction=up]:[transform:translateY(calc(var(--toast-swipe-movement-y)-150%))]",
        ];

    return (
        <ToastPrimitive.Root
            toast={toastItem}
            data-slot="toast"
            className={cn(
                "group/toast pointer-events-auto absolute right-0 z-[calc(1000-var(--toast-index))]",
                "w-full rounded-xl border shadow-lg outline-none",
                "will-change-transform select-none",
                "focus-visible:ring-[3px] focus-visible:ring-ring/50",
                "h-(--height)",
                "transition-[transform,opacity,height] duration-500",
                "[--gap:0.75rem]",
                "[--height:var(--toast-frontmost-height,var(--toast-height))]",
                "[--peek:0.75rem]",
                "[--scale:calc(max(0,1-(var(--toast-index)*0.1)))]",
                "[--shrink:calc(1-var(--scale))]",
                "after:absolute after:left-0 after:h-[calc(var(--gap)+1px)] after:w-full after:content-['']",
                isTop
                    ? "after:bottom-full"
                    : "after:top-full",
                "[transition:transform_500ms_cubic-bezier(0.22,1,0.36,1),opacity_500ms,height_150ms]",
                ...positionStyles,
                "data-limited:opacity-0",
                "data-expanded:h-(--toast-height)",
                isTop
                    ? "data-expanded:[transform:translateX(var(--toast-swipe-movement-x))_translateY(var(--offset-y))_scale(1)]"
                    : "data-expanded:[transform:translateX(var(--toast-swipe-movement-x))_translateY(var(--offset-y))_scale(1)]",
                toastStyles[type] ?? toastStyles.info,
                className
            )}
            {...props}
        />
    );
}

// Content
function ToastContent({
    className,
    ...props
}: ToastPrimitive.Content.Props) {
    return (
        <ToastPrimitive.Content
            data-slot="toast-content"
            className={cn(
                "flex h-full items-center gap-3 overflow-hidden p-4",
                "transition-opacity duration-250",
                "data-behind:opacity-0 data-expanded:opacity-100",
                className
            )}
            {...props}
        />
    );
}

// Title
function ToastTitle({
    className,
    ...props
}: ToastPrimitive.Title.Props) {
    return (
        <ToastPrimitive.Title
            data-slot="toast-title"
            className={cn("text-sm font-semibold", className)}
            {...props}
        />
    );
}

// Description
function ToastDescription({
    className,
    ...props
}: ToastPrimitive.Description.Props) {
    return (
        <ToastPrimitive.Description
            data-slot="toast-description"
            className={cn("text-sm opacity-80", className)}
            {...props}
        />
    );
}

// Action
function ToastAction({
    className,
    render = <Button variant="outline" size="sm" />,
    ...props
}: ToastPrimitive.Action.Props) {
    return (
        <ToastPrimitive.Action
            data-slot="toast-action"
            render={render}
            className={cn("shrink-0", className)}
            {...props}
        />
    );
}

// Close
function ToastClose({
    className,
    children,
    render = <Button variant="ghost" size="icon-sm" />,
    ...props
}: ToastPrimitive.Close.Props) {
    return (
        <ToastPrimitive.Close
            data-slot="toast-close"
            aria-label="Close toast"
            render={render}
            className={cn(
                "relative shrink-0 text-muted-foreground",
                "after:absolute after:-inset-2 after:content-['']",
                "hover:text-foreground",
                className
            )}
            {...props}
        >
            {children ?? <XIcon aria-hidden="true" />}
        </ToastPrimitive.Close>
    );
}

// Icon
function ToastIcon({ type }: { type: string | undefined }) {
    const icons: Record<string, React.ReactNode> = {
        success: <CircleCheckIcon className="text-green-600 dark:text-green-400" />,
        error: <OctagonXIcon className="text-red-600 dark:text-red-400" />,
        warning: <TriangleAlertIcon className="text-amber-600 dark:text-amber-400" />,
        info: <InfoIcon className="text-blue-600 dark:text-blue-400" />,
        loading: <Loader2Icon className="animate-spin text-muted-foreground" />,
    };

    const icon = icons[type ?? ""];

    if (!icon) return null;

    return (
        <span
            data-slot="toast-icon"
            className="shrink-0 [&_svg]:size-5"
        >
            {icon}
        </span>
    );
}

// Toast List
function ToastList({ position }: { position: ToastPosition }) {
    const { toasts } = ToastPrimitive.useToastManager();

    return toasts.map((toastItem) => (
        <Toast
            key={toastItem.id}
            toast={toastItem}
            position={position}
        >
            <ToastContent>
                <ToastIcon type={toastItem.type} />

                <div className="flex min-w-0 flex-1 flex-col gap-1">
                    <ToastTitle />
                    <ToastDescription />
                </div>

                <ToastAction />
                <ToastClose />
            </ToastContent>
        </Toast>
    ));
}

// Toaster
type ToasterProps = ToastPrimitive.Provider.Props & {
    position?: ToastPosition;
};

function Toaster({
    children,
    toastManager = toast,
    position = "top-right",
    ...props
}: ToasterProps) {
    return (
        <ToastProvider toastManager={toastManager} {...props}>
            {children}

            <ToastPortal>
                <ToastViewport position={position}>
                    <ToastList position={position} />
                </ToastViewport>
            </ToastPortal>
        </ToastProvider>
    );
}

const createToastManager = ToastPrimitive.createToastManager;
const useToastManager = ToastPrimitive.useToastManager;

export {
    Toaster,
    Toast,
    ToastAction,
    ToastClose,
    ToastContent,
    ToastDescription,
    ToastPortal,
    ToastProvider,
    ToastTitle,
    ToastViewport,
    createToastManager,
    toast,
    useToastManager,
};

export type { ToastPosition };
