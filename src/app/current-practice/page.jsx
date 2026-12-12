
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  MapPin,
  Stethoscope,
  Hospital,
  Navigation,
  ShieldCheck,
  HeartPulse,
  ExternalLink,
} from "lucide-react";

const MAP_URL =
  "https://www.google.com/maps/search/?api=1&query=Dubai%2C+United+Arab+Emirates";

const MAP_EMBED_URL =
  "https://maps.google.com/maps?q=Dubai%2C%20United%20Arab%20Emirates&t=&z=12&ie=UTF8&iwloc=&output=embed";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const details = [
  {
    icon: Stethoscope,
    label: "Designation",
    value: "Consultant Pediatrician",
  },
  {
    icon: HeartPulse,
    label: "Professional Practice",
    value: "Pediatric Healthcare",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Dubai, United Arab Emirates",
    href: MAP_URL,
  },
];

const highlights = [
  {
    icon: HeartPulse,
    title: "Comprehensive Pediatric Care",
    description:
      "Dedicated care focused on the health, growth and development of infants, children and adolescents.",
  },
  {
    icon: ShieldCheck,
    title: "Evidence-Based Approach",
    description:
      "A commitment to compassionate, responsible and evidence-based pediatric healthcare.",
  },
  {
    icon: Stethoscope,
    title: "Experienced Specialist",
    description:
      "Bringing extensive experience in pediatrics and child healthcare to every consultation.",
  },
];

export default function CurrentPracticePage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#071B1C] text-white">

      {/* Background Effects */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-40 top-20 h-[450px] w-[450px] rounded-full bg-emerald-500/10 blur-[130px]" />

        <div className="absolute -right-40 top-[500px] h-[450px] w-[450px] rounded-full bg-cyan-500/10 blur-[130px]" />

        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
            backgroundSize: "55px 55px",
          }}
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

        {/* Navigation */}
        <motion.nav
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-between border-b border-white/10 py-6"
        >
          <Link
            href="/"
            className="group inline-flex items-center gap-3 text-sm font-medium text-white/70 transition hover:text-white"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 transition group-hover:border-emerald-400/50 group-hover:bg-emerald-400/10">
              <ArrowLeft size={17} />
            </span>
            Back to Home
          </Link>

          <span className="hidden text-xs font-semibold uppercase tracking-[0.25em] text-emerald-300 sm:block">
            Current Practice
          </span>
        </motion.nav>

        {/* Hero Section */}
        <section className="grid min-h-[620px] items-center gap-14 py-20 lg:grid-cols-[1.15fr_0.85fr] lg:py-24">

          <motion.div
            variants={stagger}
            initial="hidden"
            animate="visible"
            className="max-w-3xl"
          >

            <motion.div
              variants={fadeUp}
              className="mb-7 inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-300/[0.07] px-4 py-2"
            >
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />

              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-200">
                Professional Practice
              </span>
            </motion.div>

            <motion.p
              variants={fadeUp}
              className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-cyan-300"
            >
              Meet Your Pediatric Specialist
            </motion.p>

            <motion.h1
              variants={fadeUp}
              className="text-5xl font-semibold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl"
            >
              Dr. Gaurav

              <span className="block bg-gradient-to-r from-emerald-300 via-cyan-300 to-teal-200 bg-clip-text text-transparent">
                Jadon
              </span>
            </motion.h1>

            <motion.div
              variants={fadeUp}
              className="mt-7 flex items-center gap-3"
            >
              <span className="h-px w-12 bg-emerald-400" />

              <p className="text-lg font-medium text-white/80 sm:text-xl">
                Consultant Pediatrician
              </p>
            </motion.div>

            <motion.p
              variants={fadeUp}
              className="mt-7 max-w-2xl text-base leading-8 text-white/60 sm:text-lg"
            >
              Dr. Gaurav Jadon is a Consultant Pediatrician based in Dubai,
              UAE. With extensive experience in pediatrics, he is committed
              to providing compassionate and comprehensive healthcare for
              infants, children and adolescents.
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="mt-10 flex flex-wrap gap-4"
            >
              <a
                href={MAP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 rounded-full bg-emerald-400 px-7 py-4 text-sm font-bold text-[#071B1C] transition duration-300 hover:-translate-y-1 hover:bg-emerald-300"
              >
                Explore Location

                <ArrowUpRight
                  size={18}
                  className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </a>

              <a
                href="#hospital-location"
                className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/[0.04] px-7 py-4 text-sm font-semibold text-white transition duration-300 hover:border-cyan-300/50 hover:bg-cyan-300/10"
              >
                View Map
                <MapPin size={17} />
              </a>
            </motion.div>

          </motion.div>

          {/* Right Side Visual Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, x: 30 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="relative mx-auto w-full max-w-md"
          >

            <div className="absolute -inset-5 rounded-[40px] bg-gradient-to-br from-emerald-400/20 to-cyan-400/10 blur-2xl" />

            <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-br from-[#123638] to-[#0B2426] p-7 shadow-2xl sm:p-9">

              <div className="absolute -right-16 -top-16 h-52 w-52 rounded-full border border-emerald-300/10" />

              <div className="absolute -right-8 -top-8 h-36 w-36 rounded-full border border-cyan-300/10" />

              <div className="relative">

                <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl border border-emerald-300/20 bg-emerald-300/10 text-emerald-300">
                  <Hospital size={30} strokeWidth={1.5} />
                </div>

                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-emerald-300">
                  Professional Practice
                </p>

                <h2 className="mt-4 text-3xl font-semibold leading-tight sm:text-4xl">
                  Pediatric

                  <span className="block text-emerald-300">
                    Healthcare
                  </span>
                </h2>

                <a
                  href={MAP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-7 flex items-center gap-3 text-white/60 transition hover:text-emerald-300"
                >
                  <MapPin size={19} className="shrink-0 text-cyan-300" />

                  <span className="text-sm">
                    Dubai, United Arab Emirates
                  </span>

                  <ArrowUpRight size={16} />
                </a>

                <div className="my-8 h-px bg-white/10" />

                <div className="flex items-center justify-between gap-4">

                  <div>
                    <p className="text-sm font-semibold text-white">
                      Dr. Gaurav Jadon
                    </p>

                    <p className="mt-1 text-xs text-white/50">
                      Consultant Pediatrician
                    </p>
                  </div>

                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-emerald-300/20 bg-emerald-300/10 text-emerald-300">
                    <Stethoscope size={22} />
                  </div>

                </div>

              </div>
            </div>

            {/* Floating Card */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -bottom-6 -left-5 hidden items-center gap-3 rounded-2xl border border-white/10 bg-[#102C2D] p-4 shadow-xl sm:flex"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-300/10 text-cyan-300">
                <HeartPulse size={21} />
              </div>

              <div>
                <p className="text-sm font-semibold">
                  Pediatric Care
                </p>

                <p className="text-xs text-white/50">
                  Children's Health
                </p>
              </div>
            </motion.div>

          </motion.div>

        </section>

        {/* Details Section */}
        <motion.section
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid gap-4 border-y border-white/10 py-10 md:grid-cols-3"
        >

          {details.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={index}
                variants={fadeUp}
                className="group"
              >
                {item.href ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-full items-start gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.025] p-5 transition duration-300 hover:-translate-y-1 hover:border-emerald-300/30 hover:bg-white/[0.05]"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-300/10 text-emerald-300 transition group-hover:bg-emerald-300/15">
                      <Icon size={22} />
                    </div>

                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/40">
                        {item.label}
                      </p>

                      <p className="mt-2 text-sm font-semibold leading-6 text-white/90">
                        {item.value}
                      </p>

                      <span className="mt-2 inline-flex items-center gap-1 text-xs text-emerald-300">
                        View on Google Maps
                        <ArrowUpRight size={13} />
                      </span>
                    </div>
                  </a>
                ) : (
                  <div className="flex h-full items-start gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.025] p-5 transition duration-300 hover:-translate-y-1 hover:border-emerald-300/20 hover:bg-white/[0.05]">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-300/10 text-emerald-300">
                      <Icon size={22} />
                    </div>

                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/40">
                        {item.label}
                      </p>

                      <p className="mt-2 text-sm font-semibold leading-6 text-white/90">
                        {item.value}
                      </p>
                    </div>
                  </div>
                )}
              </motion.div>
            );
          })}

        </motion.section>

        {/* About Practice */}
        <section className="py-24">

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={stagger}
            className="mx-auto max-w-3xl text-center"
          >

            <motion.p
              variants={fadeUp}
              className="text-xs font-bold uppercase tracking-[0.25em] text-emerald-300"
            >
              Dedicated to Children's Health
            </motion.p>

            <motion.h2
              variants={fadeUp}
              className="mt-5 text-3xl font-semibold tracking-tight sm:text-5xl"
            >
              Care that supports

              <span className="block text-emerald-300">
                every stage of childhood.
              </span>
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="mt-6 text-base leading-8 text-white/55"
            >
              From preventive healthcare to the management of childhood
              health concerns, the focus remains on supporting healthy growth,
              development and wellbeing through informed and compassionate
              pediatric care.
            </motion.p>

          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="mt-14 grid gap-5 md:grid-cols-3"
          >

            {highlights.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={index}
                  variants={fadeUp}
                  className="group rounded-3xl border border-white/10 bg-white/[0.035] p-7 transition duration-300 hover:-translate-y-2 hover:border-emerald-300/25 hover:bg-white/[0.06]"
                >

                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-300/10 text-emerald-300">
                    <Icon size={26} strokeWidth={1.6} />
                  </div>

                  <h3 className="mt-7 text-xl font-semibold">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-white/50">
                    {item.description}
                  </p>

                </motion.div>
              );
            })}

          </motion.div>

        </section>

        {/* Location and Map */}
        <section
          id="hospital-location"
          className="scroll-mt-10 pb-24"
        >

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end"
          >

            <div>

              <p className="text-xs font-bold uppercase tracking-[0.25em] text-cyan-300">
                Practice Location
              </p>

              <h2 className="mt-4 text-3xl font-semibold sm:text-5xl">
                Explore

                <span className="block text-emerald-300">
                  Dubai, UAE
                </span>
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-7 text-white/50 sm:text-base">
                Explore the location in Dubai using the interactive map below.
                Open Google Maps for navigation.
              </p>

            </div>

            <a
              href={MAP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-3 rounded-full border border-emerald-300/30 bg-emerald-300/10 px-6 py-3.5 text-sm font-semibold text-emerald-200 transition hover:bg-emerald-300 hover:text-[#071B1C]"
            >
              Open in Google Maps
              <ExternalLink size={17} />
            </a>

          </motion.div>

          {/* Google Maps */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.8 }}
            className="overflow-hidden rounded-[28px] border border-white/10 bg-[#102C2D] p-2 shadow-2xl sm:rounded-[36px] sm:p-3"
          >

            <div className="relative h-[350px] overflow-hidden rounded-[22px] sm:h-[480px] sm:rounded-[28px]">

              <iframe
                title="Dubai, United Arab Emirates location"
                src={MAP_EMBED_URL}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />

            </div>

          </motion.div>

          <div className="mt-5 flex flex-col gap-3 text-sm text-white/45 sm:flex-row sm:items-center sm:justify-between">

            <a
              href={MAP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 transition hover:text-emerald-300"
            >
              <MapPin size={16} className="text-emerald-300" />
              Dubai, United Arab Emirates
            </a>

            <a
              href={MAP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-emerald-300 transition hover:text-emerald-200"
            >
              Get Directions
              <ArrowUpRight size={16} />
            </a>

          </div>

        </section>

        {/* Bottom CTA */}
        <motion.section
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative mb-20 overflow-hidden rounded-[32px] border border-emerald-300/15 bg-gradient-to-br from-[#123D3A] to-[#102829] px-7 py-12 text-center sm:px-12 sm:py-16"
        >

          <div className="absolute -right-20 -top-28 h-72 w-72 rounded-full bg-emerald-300/10 blur-3xl" />

          <div className="absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-cyan-300/10 blur-3xl" />

          <div className="relative">

            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-300/20 bg-emerald-300/10 text-emerald-300">
              <Stethoscope size={26} />
            </div>

            <p className="mt-6 text-xs font-bold uppercase tracking-[0.25em] text-emerald-300">
              Dr. Gaurav Jadon
            </p>

            <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-semibold leading-tight sm:text-5xl">
              Committed to better health for every child.
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/55 sm:text-base">
              Explore the professional practice and location of Dr. Gaurav
              Jadon in Dubai, UAE.
            </p>

            <a
              href={MAP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-emerald-300 px-7 py-4 text-sm font-bold text-[#071B1C] transition hover:-translate-y-1 hover:bg-emerald-200"
            >
              View Location
              <Navigation size={17} />
            </a>

          </div>

        </motion.section>

        {/* Footer */}
        <footer className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-7 text-center sm:flex-row sm:text-left">

          <p className="text-xs text-white/40">
            © {new Date().getFullYear()} Dr. Gaurav Jadon. All rights reserved.
          </p>

          <Link
            href="/"
            className="text-xs font-semibold text-emerald-300 transition hover:text-emerald-200"
          >
            Back to Home
          </Link>

        </footer>

      </div>
    </main>
  );
}
