
"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Facebook,
  Instagram,
  Linkedin,
  Share2,
  X,
} from "lucide-react";

const socialLinks = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/drgauravjadon/",
    Icon: Facebook,
    color: "#1877F2",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/drgauravjadon",
    Icon: Instagram,
    color: "#E1306C",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/authwall?trk=gf&trkInfo=AQG6SVSq9zfg8wAAAaKIXv_oRLQxVSLPbINhJatLsaESrIo3KTlFj4jvk-UtPERT7TxyYzHXiELTTdZ0q-bQm4Ca0VumTx6Ni1UIu9QSF2T_zKgmj6hYIVvuulftaS9LEohpYFM=&original_referer=&sessionRedirect=https%3A%2F%2Fwww.linkedin.com%2Fin%2Fgauravjadon",
    Icon: Linkedin,
    color: "#0A66C2",
  },
];

export default function FloatingSocialLinks() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-5 sm:right-8 z-[9999] flex flex-col items-center gap-3">

      <AnimatePresence>
        {open &&
          socialLinks.map(({ name, href, Icon, color }, index) => (
            <motion.a
              key={name}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit ${name}`}
              initial={{ opacity: 0, y: 25, scale: 0.5 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 15, scale: 0.5 }}
              transition={{
                delay: index * 0.08,
                type: "spring",
                stiffness: 250,
                damping: 17,
              }}
              whileHover={{ scale: 1.15, x: -5 }}
              whileTap={{ scale: 0.9 }}
              style={{ backgroundColor: color }}
              className="relative flex h-12 w-12 items-center justify-center rounded-full text-white shadow-lg"
            >
              <Icon size={23} />

              <span className="absolute right-14 whitespace-nowrap rounded-md bg-slate-900 px-3 py-2 text-xs font-semibold text-white opacity-0 transition-opacity group-hover:opacity-100">
                {name}
              </span>
            </motion.a>
          ))}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={() => setOpen(!open)}
        aria-label={open ? "Close social links" : "Open social links"}
        aria-expanded={open}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        animate={{ rotate: open ? 90 : 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 12 }}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#0D7285] to-[#073B52] text-white shadow-[0_8px_30px_rgba(7,59,82,0.35)] ring-4 ring-white/70"
      >
        {open ? <X size={25} /> : <Share2 size={25} />}
      </motion.button>

    </div>
  );
}
