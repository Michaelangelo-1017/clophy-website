"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

const SESSION_KEY = "clophy-session-loaded";
const HOLD_MS = 800;
const FADE_OUT_MS = 500;

/**
 * Intro splash — once per browser session.
 */
export function LoadingScreen() {
  const [show, setShow] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const alreadyShown =
      typeof window !== "undefined"
        ? window.sessionStorage.getItem(SESSION_KEY)
        : "true";
    if (alreadyShown) return;
    setShow(true);
    const timeout = window.setTimeout(() => {
      window.sessionStorage.setItem(SESSION_KEY, "true");
      setShow(false);
    }, HOLD_MS);
    return () => window.clearTimeout(timeout);
  }, []);

  if (!mounted) return null;

  return (
    <AnimatePresence>
      {show ? (
        <motion.div
          key="clophy-loading"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-cream"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: FADE_OUT_MS / 1000, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
        >
          <motion.span
            className="font-tight text-5xl font-semibold leading-none text-navy sm:text-6xl"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            Clophy
          </motion.span>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
