"use client";

import { useRef, type ReactNode } from "react";
import {
  motion,
  MotionConfig,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from "framer-motion";

/* Shared easing: a soft "expo out" curve used across the site */
export const ease = [0.22, 1, 0.36, 1] as const;

const viewport = { once: true, margin: "0px 0px -12% 0px" } as const;

/* ---------- Variants ---------- */

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40, filter: "blur(6px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.9, ease },
  },
};

const staggerContainer = (stagger = 0.12, delay = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: stagger, delayChildren: delay } },
});

/* ---------- Provider: respects the OS "reduce motion" setting ---------- */

export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/* ---------- Scroll progress bar ---------- */

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[100] h-[3px] origin-left bg-red-600"
    />
  );
}

/* ---------- Single element fade-up ---------- */

type RevealProps = {
  children?: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "p" | "h2" | "h3" | "span" | "blockquote";
};

export function Reveal({ children, className, delay = 0, as = "div" }: RevealProps) {
  const Comp = motion[as] as typeof motion.div;
  return (
    <Comp
      className={className}
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={viewport}
      transition={{ duration: 0.9, ease, delay }}
    >
      {children}
    </Comp>
  );
}

/* ---------- Staggered group ---------- */

type StaggerProps = {
  children?: ReactNode;
  className?: string;
  stagger?: number;
  delay?: number;
  as?: "div" | "ul";
};

export function Stagger({ children, className, stagger, delay, as = "div" }: StaggerProps) {
  const Comp = motion[as] as typeof motion.div;
  return (
    <Comp
      className={className}
      variants={staggerContainer(stagger, delay)}
      initial="hidden"
      whileInView="show"
      viewport={viewport}
    >
      {children}
    </Comp>
  );
}

type StaggerItemProps = {
  children?: ReactNode;
  className?: string;
  as?: "div" | "li" | "p" | "h2" | "h3" | "span";
};

export function StaggerItem({ children, className, as = "div" }: StaggerItemProps) {
  const Comp = motion[as] as typeof motion.div;
  return (
    <Comp className={className} variants={fadeUp}>
      {children}
    </Comp>
  );
}

/* ---------- Red accent line that draws in ---------- */

export function AccentLine({ className, delay = 0 }: { className?: string; delay?: number }) {
  return (
    <motion.span
      aria-hidden="true"
      className={`block origin-left ${className ?? ""}`}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={viewport}
      transition={{ duration: 1, ease, delay }}
    />
  );
}

/* ---------- Image panel: wipe-up reveal, zoom-out and optional parallax ---------- */

type ImageRevealProps = {
  image: ReactNode;
  children?: ReactNode;
  className?: string;
  delay?: number;
  parallax?: boolean;
};

export function ImageReveal({
  image,
  children,
  className,
  delay = 0,
  parallax = false,
}: ImageRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-7%", "7%"]);

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
      viewport={viewport}
      transition={{ duration: 1.2, ease, delay }}
    >
      <motion.div
        className={parallax ? "absolute inset-x-0 -inset-y-[8%]" : "absolute inset-0"}
        style={parallax ? { y } : undefined}
      >
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.25 }}
          whileInView={{ scale: 1 }}
          viewport={viewport}
          transition={{ duration: 1.6, ease, delay }}
        >
          {image}
        </motion.div>
      </motion.div>
      {children}
    </motion.div>
  );
}

/* ---------- Background parallax (for full-bleed section backgrounds) ---------- */

export function ParallaxBackground({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.15, 1.05, 1.15]);

  return (
    <div ref={ref} className={`overflow-hidden ${className ?? ""}`}>
      <motion.div className="absolute inset-x-0 -inset-y-[14%]" style={{ y, scale }}>
        {children}
      </motion.div>
    </div>
  );
}
