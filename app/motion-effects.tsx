"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ComponentProps, ReactNode } from "react";

type MotionContainerProps = {
  children: ReactNode;
  className?: string;
  "aria-label"?: string;
};

export function Reveal({ children, className, ...props }: MotionContainerProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      {...props}
      className={className}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

export function MotionCard({ children, className, ...props }: MotionContainerProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      {...props}
      className={className}
      whileHover={shouldReduceMotion ? undefined : { y: -3, scale: 1.01 }}
      transition={{ duration: 0.18, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

type MotionLinkProps = Pick<
  ComponentProps<"a">,
  "children" | "className" | "href" | "rel" | "target"
>;

export function MotionLink({ children, ...props }: MotionLinkProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.a
      {...props}
      whileHover={shouldReduceMotion ? undefined : { scale: 1.025 }}
      whileTap={shouldReduceMotion ? undefined : { scale: 0.985 }}
      transition={{ duration: 0.16, ease: "easeOut" }}
    >
      {children}
    </motion.a>
  );
}
