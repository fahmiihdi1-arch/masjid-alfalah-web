"use client";
import { motion } from "motion/react";

export default function AnimatedCard({ children, index = 0, className = "" }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut", delay: (index % 3) * 0.1 } }}
      viewport={{ once: true, amount: 0.25 }}
      whileHover={{ y: -8, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
    >
      {children}
    </motion.div>
  );
}
