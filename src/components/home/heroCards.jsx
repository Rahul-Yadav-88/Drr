
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Baby,
  Stethoscope,
  Phone,
  Mail,
  MapPin,
} from "lucide-react";

const cards = [
  {
    id: "development",
    number: "01",
    label: "CHILD DEVELOPMENT",
    title: "Healthy Growth",
    subtitle: "Supporting every stage of childhood",
    description:
      "Guidance and care for children's growth, development, nutrition and overall wellbeing, helping families make informed decisions at every stage.",
    icon: Baby,
    color: "cyan",
    action: "Explore More",
    href: "/services",
    button: true,
  },
  {
  id: "practice",
  number: "02",
  label: "CURRENT PRACTICE",
  title: "Dr. Gaurav Jadon",
  subtitle: "Consultant Pediatrician · Canadian Specialist Hospital",
  description:
    "Currently practising at Canadian Specialist Hospital, Dubai, UAE, providing dedicated pediatric care for infants, children and adolescents.",
  icon: Stethoscope,
  color: "emerald",
  action: "View Hospital & Location",
  href: "/current-practice",
  button: true,
},
  {
    id: "contact",
    number: "03",
    label: "GET IN TOUCH",
    title: "Let's Connect",
    subtitle: "Here to support your child's health",
    description:
      "For professional enquiries and further information, get in touch through the contact details below.",
    icon: Phone,
    color: "cyan",
    action: "Contact Details",
    phone: "+971505870574",
    email: "seemagauravansh@gmail.com",
    button: false,
  },
];

const colorStyles = {
  cyan: {
    icon: "bg-cyan-400/10 text-cyan-300 border-cyan-300/20",
    glow: "group-hover:shadow-[0_20px_70px_rgba(34,211,238,0.10)]",
    line: "bg-cyan-300",
    label: "text-cyan-300",
    button:
      "border-cyan-300/30 bg-cyan-300/10 text-cyan-200 hover:bg-cyan-300 hover:text-[#071D22]",
    hoverBorder: "hover:border-cyan-300/40",
  },
  emerald: {
    icon: "bg-emerald-400/10 text-emerald-300 border-emerald-300/20",
    glow: "group-hover:shadow-[0_20px_70px_rgba(52,211,153,0.10)]",
    line: "bg-emerald-300",
    label: "text-emerald-300",
    button:
      "border-emerald-300/30 bg-emerald-300/10 text-emerald-200 hover:bg-emerald-300 hover:text-[#071D22]",
    hoverBorder: "hover:border-emerald-300/40",
  },
};

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.16,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 35,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut",
    },
  },
};

const HeroCards = () => {
  return (
    <section
      aria-label="Professional information and contact details"
      className="relative overflow-hidden bg-[#071D22] px-5 py-20 sm:px-8 lg:px-12 lg:py-28"
    >
      {/* Background effects */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-40 top-10 h-96 w-96 rounded-full bg-emerald-400/[0.06] blur-[120px]" />
        <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-cyan-400/[0.06] blur-[120px]" />

        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
            backgroundSize: "55px 55px",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-14 max-w-3xl text-center lg:mb-16"
        >
          <div className="mb-5 inline-flex items-center gap-3">
            <span className="h-px w-8 bg-emerald-300" />
            <span className="text-xs font-semibold uppercase tracking-[0.28em] text-emerald-300">
              Discover More
            </span>
            <span className="h-px w-8 bg-emerald-300" />
          </div>

          <h2 className="text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            Dedicated to Children's
            <span className="block bg-gradient-to-r from-emerald-300 to-cyan-300 bg-clip-text text-transparent">
              Health & Wellbeing
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-white/55 sm:text-base">
            Explore professional information, current practice and ways to
            connect with Dr. Gaurav Jadon.
          </p>
        </motion.div>

        {/* Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
          className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3"
        >
          {cards.map((card) => {
            const Icon = card.icon;
            const styles = colorStyles[card.color];

            return (
              <motion.article
                key={card.id}
                variants={cardVariants}
                className={`group relative flex h-full flex-col overflow-hidden rounded-[28px] border border-white/10 bg-gradient-to-br from-[#102D31] to-[#0B2429] p-7 transition-all duration-500 hover:-translate-y-2 sm:p-8 ${styles.hoverBorder} ${styles.glow}`}
              >
                {/* Decorative background */}
                <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full border border-white/[0.035] transition-transform duration-700 group-hover:scale-125" />

                <div className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full border border-white/[0.035]" />

                <div className="relative flex h-full flex-col">
                  {/* Card top */}
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-xs font-bold tracking-[0.2em] ${styles.label}`}
                    >
                      {card.label}
                    </span>

                    <span className="text-sm font-medium tabular-nums text-white/25">
                      {card.number}
                    </span>
                  </div>

                  {/* Icon */}
                  <div
                    className={`mt-9 flex h-14 w-14 items-center justify-center rounded-2xl border transition duration-500 group-hover:scale-110 ${styles.icon}`}
                  >
                    <Icon size={26} strokeWidth={1.6} />
                  </div>

                  {/* Card content */}
                  <div className="mt-8">
                    <div
                      className={`mb-4 h-1 w-10 rounded-full transition-all duration-500 group-hover:w-16 ${styles.line}`}
                    />

                    <h3 className="text-2xl font-semibold leading-tight text-white sm:text-[28px]">
                      {card.title}
                    </h3>

                    <p className="mt-3 text-sm font-medium leading-6 text-white/75">
                      {card.subtitle}
                    </p>

                    <p className="mt-5 text-sm leading-7 text-white/45">
                      {card.description}
                    </p>
                  </div>

                  {/* Contact details */}
                  {card.id === "contact" && (
                    <div className="mt-6 space-y-3">
                      <a
                        href={`tel:${card.phone}`}
                        className="flex items-center gap-3 text-sm text-white/65 transition hover:text-emerald-300"
                      >
                        <Phone
                          size={16}
                          className="shrink-0 text-emerald-300"
                        />
                        <span>{card.phone}</span>
                      </a>

                      <a
                        href={`mailto:${card.email}`}
                        className="flex items-center gap-3 break-all text-sm text-white/65 transition hover:text-cyan-300"
                      >
                        <Mail
                          size={16}
                          className="shrink-0 text-cyan-300"
                        />
                        <span>{card.email}</span>
                      </a>
                    </div>
                  )}

                  {/* Bottom action */}
                  <div className="mt-auto pt-9">
                    {card.button ? (
                      <Link
                        href={card.href}
                        className={`group/button inline-flex w-full items-center justify-between gap-3 rounded-full border px-5 py-3.5 text-sm font-semibold transition-all duration-300 ${styles.button}`}
                      >
                        <span>{card.action}</span>

                        <ArrowUpRight
                          size={18}
                          className="transition-transform duration-300 group-hover/button:translate-x-1 group-hover/button:-translate-y-1"
                        />
                      </Link>
                    ) : (
                      <div className="flex items-center gap-2 border-t border-white/10 pt-5 text-sm font-semibold text-emerald-300">
                        <MapPin size={17} />
                        <span>{card.action}</span>
                      </div>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default HeroCards;
