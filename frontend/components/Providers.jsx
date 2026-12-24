"use client";
import { MotionConfig } from "motion/react";
import SmoothScroll from "./SmoothScroll";

export default function Providers({ children }) {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll>{children}</SmoothScroll>
    </MotionConfig>
  );
}
