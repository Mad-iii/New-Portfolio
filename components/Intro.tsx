"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ease } from "@/lib/motion";

export default function Intro() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => {
      setShow(false);
      document.body.style.overflow = "";
    }, 900);
    return () => { clearTimeout(t); document.body.style.overflow = ""; };
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="intro"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.7, ease }}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-[#0a1f44] text-white"
        >
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease }}
            className="text-3xl font-bold tracking-tight"
          >
            Mahd Sadiq
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}