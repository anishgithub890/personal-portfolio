"use client";

import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import styles from "./home.module.css";

type OrientationEventConstructor = typeof DeviceOrientationEvent & {
  requestPermission?: () => Promise<"granted" | "denied">;
};

const phoneTiltQuery = "(hover: none) and (pointer: coarse) and (prefers-reduced-motion: no-preference)";

function setTilt(frame: HTMLDivElement, x: number, y: number) {
  frame.style.setProperty("--portrait-rotate-x", `${x}deg`);
  frame.style.setProperty("--portrait-rotate-y", `${y}deg`);
}

function clearTilt(frame: HTMLDivElement) {
  frame.style.removeProperty("--portrait-rotate-x");
  frame.style.removeProperty("--portrait-rotate-y");
}

function phoneTiltAngle(delta: number) {
  return Math.max(-7, Math.min(7, delta / 3));
}

export default function PortraitTilt({ children }: { children: ReactNode }) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [permission, setPermission] = useState<"unavailable" | "prompt" | "granted" | "denied">("unavailable");

  useEffect(() => {
    if (!window.isSecureContext || !window.DeviceOrientationEvent) return;

    const orientationEvent: OrientationEventConstructor = window.DeviceOrientationEvent;
    setPermission(typeof orientationEvent.requestPermission === "function" ? "prompt" : "granted");
  }, []);

  useEffect(() => {
    const frame = frameRef.current;
    if (permission !== "granted" || !frame) return;

    const media = window.matchMedia(phoneTiltQuery);
    let neutral: { beta: number; gamma: number; angle: number } | undefined;

    const updateTilt = ({ beta, gamma }: DeviceOrientationEvent) => {
      if (beta === null || gamma === null) return;

      const angle = window.screen.orientation?.angle ?? (Number(window.orientation) || 0);
      if (!neutral || neutral.angle !== angle) {
        neutral = { beta, gamma, angle };
        frame.dataset.deviceTilt = "true";
        setTilt(frame, 0, 0);
        return;
      }

      const pitch = (beta - neutral.beta + 540) % 360 - 180;
      const roll = gamma - neutral.gamma;
      const radians = angle * Math.PI / 180;
      const sin = Math.sin(radians);
      const cos = Math.cos(radians);
      setTilt(frame, phoneTiltAngle(-pitch * cos - roll * sin), phoneTiltAngle(roll * cos - pitch * sin));
    };

    const stopTilt = () => {
      window.removeEventListener("deviceorientation", updateTilt);
      neutral = undefined;
      if (frame.dataset.deviceTilt) {
        delete frame.dataset.deviceTilt;
        clearTilt(frame);
      }
    };

    function syncTilt() {
      if (media.matches) window.addEventListener("deviceorientation", updateTilt);
      else stopTilt();
    }

    syncTilt();
    media.addEventListener("change", syncTilt);
    return () => {
      media.removeEventListener("change", syncTilt);
      stopTilt();
    };
  }, [permission]);

  async function enablePhoneTilt() {
    const orientationEvent: OrientationEventConstructor = window.DeviceOrientationEvent;
    try {
      const result = await orientationEvent.requestPermission?.();
      setPermission(result === "granted" ? "granted" : "denied");
    } catch {
      setPermission("denied");
    }
  }

  function tilt(event: PointerEvent<HTMLDivElement>) {
    const frame = event.currentTarget;
    if (event.pointerType !== "mouse" || frame.dataset.deviceTilt) return;

    const { left, top, width, height } = frame.getBoundingClientRect();
    const x = (event.clientX - left) / width - 0.5;
    const y = (event.clientY - top) / height - 0.5;

    setTilt(frame, -y * 14, x * 14);
  }

  function reset(event: PointerEvent<HTMLDivElement>) {
    if (!event.currentTarget.dataset.deviceTilt) clearTilt(event.currentTarget);
  }

  return (
    <div ref={frameRef} className={styles.portrait} onPointerMove={tilt} onPointerLeave={reset} onPointerCancel={reset}>
      {children}
      {permission === "prompt" && (
        <button className={styles.enableTilt} type="button" onClick={enablePhoneTilt}>
          Enable tilt
        </button>
      )}
    </div>
  );
}
