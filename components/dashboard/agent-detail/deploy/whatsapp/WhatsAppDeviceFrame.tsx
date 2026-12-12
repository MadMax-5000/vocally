"use client";

import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

const DEVICE = {
  mobile: { width: 320, height: 640 },
  desktop: { width: 420, height: 720 },
} as const;

export type WhatsAppViewport = keyof typeof DEVICE;

type WhatsAppDeviceFrameProps = {
  viewport: WhatsAppViewport;
  /** Upper bound for the fit scale: 1 keeps the inline preview at natural size. */
  maxScale?: number;
  className?: string;
  children: React.ReactNode;
};

/**
 * Phone chrome for the WhatsApp preview. Content is laid out at a fixed logical
 * size and the whole frame is scaled to fit the available box, so the chat never
 * gets cropped or looks zoomed when the panel is small.
 */
export function WhatsAppDeviceFrame({
  viewport,
  maxScale = 1,
  className,
  children,
}: WhatsAppDeviceFrameProps) {
  const [scale, setScale] = useState(0);
  const stageRef = useRef<HTMLDivElement>(null);
  const device = DEVICE[viewport];

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const update = () => {
      const { width, height } = stage.getBoundingClientRect();
      setScale(Math.min(maxScale, width / device.width, height / device.height));
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(stage);
    return () => observer.disconnect();
  }, [device.width, device.height, maxScale]);

  return (
    <div
      ref={stageRef}
      className={cn("flex min-h-0 flex-1 items-center justify-center", className)}
    >
      <div
        className="shrink-0"
        style={{ width: device.width * scale, height: device.height * scale }}
      >
        <div
          className="relative flex flex-col overflow-hidden rounded-[28px] border border-hairline bg-[#0B141A] shadow-[0_2px_8px_rgba(0,0,0,0.06),0_12px_32px_rgba(0,0,0,0.08)]"
          style={{
            width: device.width,
            height: device.height,
            transform: `scale(${scale})`,
            transformOrigin: "top left",
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
