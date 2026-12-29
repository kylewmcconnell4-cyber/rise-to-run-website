"use client";

import { MotionConfig, motion } from "motion/react";
import type { ComponentProps, ReactNode } from "react";

const smoothEase = [0.22, 1, 0.36, 1] as const;

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: smoothEase,
      staggerChildren: 0.075,
    },
  },
};

const imageVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.9 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.72, ease: smoothEase },
  },
};

type MotionContainerProps = {
  children: ReactNode;
  className?: string;
  "aria-label"?: string;
};

type RevealProps = MotionContainerProps & {
  delay?: number;
  hero?: boolean;
};

export function Reveal({
  children,
  className,
  delay = 0.04,
  hero = false,
  ...props
}: RevealProps) {
  const variants = {
    hidden: {
      opacity: 0,
      y: hero ? 58 : 52,
      ...(hero ? { scale: 0.96 } : {}),
    },
    visible: {
      opacity: 1,
      y: 0,
      ...(hero ? { scale: 1 } : {}),
      transition: {
        duration: hero ? 0.9 : 0.74,
        ease: smoothEase,
        delayChildren: hero ? 0.14 : delay,
        staggerChildren: hero ? 0.16 : 0.12,
      },
    },
  };

  return (
    <motion.div
      {...props}
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: hero ? 0.12 : 0.16 }}
    >
      {children}
    </motion.div>
  );
}

type RevealItemProps = MotionContainerProps & {
  media?: boolean;
};

export function RevealItem({
  children,
  className,
  media = false,
  ...props
}: RevealItemProps) {
  return (
    <motion.div
      {...props}
      className={className}
      variants={media ? imageVariants : itemVariants}
    >
      {children}
    </motion.div>
  );
}

export function MotionCard({ children, className, ...props }: MotionContainerProps) {
  return (
    <motion.div
      {...props}
      className={className}
      variants={itemVariants}
      whileHover={{
        y: -7,
        scale: 1.035,
        boxShadow: "0 20px 36px -24px rgba(15, 23, 42, 0.45)",
        transition: { type: "spring", stiffness: 320, damping: 22 },
      }}
      transition={{ duration: 0.55, ease: smoothEase }}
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
  return (
    <motion.a
      {...props}
      variants={itemVariants}
      whileHover={{
        y: -2,
        scale: 1.06,
        transition: { type: "spring", stiffness: 360, damping: 22 },
      }}
      whileTap={{
        scale: 0.97,
        transition: { type: "spring", stiffness: 420, damping: 24 },
      }}
    >
      {children}
    </motion.a>
  );
}

export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
