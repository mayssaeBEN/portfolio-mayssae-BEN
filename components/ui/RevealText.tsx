"use client";

import { Fragment } from "react";
import { motion, type Variants } from "framer-motion";
import { cn } from "@/lib/utils";

interface RevealTextProps {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  once?: boolean;
}

export default function RevealText({
  text,
  className,
  delay = 0,
  stagger = 0.04,
  once = true,
}: RevealTextProps) {
  const words = text.split(" ");

  const wordVariants: Variants = {
    hidden: { y: "115%" },
    visible: (i: number) => ({
      y: "0%",
      transition: {
        duration: 0.8,
        delay: delay + i * stagger,
        ease: [0.16, 1, 0.3, 1],
      },
    }),
  };

  // The visibility check runs on the wrapper, not on each word: a word that starts
  // fully hidden inside its overflow-hidden mask never counts as "in view", so
  // observing the words directly left the titles invisible.
  return (
    <motion.span
      className={cn("inline", className)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: "0px 0px -10% 0px" }}
    >
      {words.map((word, i) => (
        <Fragment key={`${word}-${i}`}>
          <span className="reveal-mask">
            <motion.span className="inline-block" custom={i} variants={wordVariants}>
              {word}
            </motion.span>
          </span>
          {/* The space lives outside the inline-block, otherwise the browser drops it */}
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </motion.span>
  );
}
