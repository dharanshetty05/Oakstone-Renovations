
"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { company } from "@/constants/company";

export function FinalCTA() {
  const shouldReduceMotion = useReducedMotion();
  const reduceMotion = shouldReduceMotion ?? false;

  const emailHref = `mailto:${company.email}?subject=${encodeURIComponent(
    "Renovation enquiry"
  )}`;

  const ease = [0.22, 1, 0.36, 1] as const;

  const revealVariants = {
    hidden: {
      opacity: 0,
      y: reduceMotion ? 0 : 16,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reduceMotion ? 0 : 0.7,
        ease,
      },
    },
  };

  return (
    <section
      id="contact"
      aria-labelledby="final-cta-heading"
      className="
        bg-[#F4F1E8]
        px-4 py-12
        sm:px-6 sm:py-16
        lg:px-10 lg:py-20
      "
    >
      <div className="mx-auto w-full max-w-[1440px]">

        {/* CTA PANEL */}

        <motion.div
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={revealVariants}
          className="
            relative isolate
            overflow-hidden
            rounded-[20px]
            border border-[#193B2D]/[0.09]
            bg-[#E5EAE2]
            sm:rounded-[24px]
            lg:rounded-[28px]
          "
        >

          {/* BACKGROUND DETAIL */}

          <div
            aria-hidden="true"
            className="
              pointer-events-none
              absolute inset-0 -z-10
              overflow-hidden
            "
          >
            <div
              className="
                absolute
                -right-48 -top-64
                size-[480px]
                rounded-full
                border border-[#193B2D]/[0.055]
                sm:-right-40 sm:-top-80
                sm:size-[650px]
                lg:-right-24 lg:-top-[420px]
                lg:size-[850px]
              "
            />

            <div
              className="
                absolute
                -right-32 -top-48
                size-[340px]
                rounded-full
                border border-[#193B2D]/[0.045]
                sm:-right-24 sm:-top-64
                sm:size-[480px]
                lg:-right-8 lg:-top-[320px]
                lg:size-[650px]
              "
            />
          </div>

          {/* CONTENT */}

          <div
            className="
              relative z-10
              max-w-[960px]
              px-7 py-12
              sm:px-12 sm:py-16
              lg:px-20 lg:py-20
              xl:px-24 xl:py-24
            "
          >

            {/* HEADING */}

            <h2
              id="final-cta-heading"
              className="
                max-w-[850px]
                font-[family-name:var(--font-manrope)]
                text-[clamp(2.5rem,5.5vw,5rem)]
                font-semibold
                leading-[1.08]
                tracking-[-0.055em]
                text-[#193B2D]
              "
            >
              A better home begins
              <br className="hidden sm:block" />
              with a{" "}
              <span className="font-medium italic">
                thoughtful renovation.
              </span>
            </h2>

            {/* DESCRIPTION */}

            <p
              className="
                mt-6
                max-w-[490px]
                font-[family-name:var(--font-inter)]
                text-[13px]
                leading-[1.9]
                text-[#687267]
                sm:mt-7 sm:text-[14px]
              "
            >
              Whether you're reimagining a single room
              or transforming your entire home, let's
              talk about what you have in mind.
            </p>

            {/* CTA ACTION */}

            <div className="mt-9 sm:mt-11">

              <motion.a
                href={emailHref}
                whileHover={
                  reduceMotion ? {} : { y: -2 }
                }
                whileTap={
                  reduceMotion ? {} : { scale: 0.98 }
                }
                transition={{
                  duration: 0.3,
                  ease,
                }}
                className="
                  group
                  inline-flex
                  min-h-[52px]
                  items-center
                  justify-center
                  gap-6
                  rounded-full
                  bg-[#193B2D]
                  py-1.5 pl-6 pr-1.5
                  font-[family-name:var(--font-inter)]
                  text-[12px]
                  font-semibold
                  text-[#F4F1E8]
                  transition-colors duration-300
                  hover:bg-[#254C3C]
                  focus-visible:outline-none
                  focus-visible:ring-2
                  focus-visible:ring-[#193B2D]
                  focus-visible:ring-offset-4
                  focus-visible:ring-offset-[#E5EAE2]
                "
              >
                <span>Discuss Your Project</span>

                <span
                  aria-hidden="true"
                  className="
                    flex size-[40px] shrink-0
                    items-center justify-center
                    rounded-full
                    bg-[#76A98D]
                    text-white
                    transition-colors duration-300
                    group-hover:bg-[#91B79E]
                  "
                >
                  <ArrowUpRight
                    size={19}
                    strokeWidth={1.8}
                    className="
                      transition-transform duration-300
                      group-hover:translate-x-0.5
                      group-hover:-translate-y-0.5
                    "
                  />
                </span>
              </motion.a>

            </div>

            {/* REASSURANCE */}

            <p
              className="
                mt-5
                font-[family-name:var(--font-inter)]
                text-[10px]
                tracking-[0.015em]
                text-[#7A8478]
              "
            >
              Let's start with a conversation.
            </p>

          </div>
        </motion.div>
      </div>
    </section>
  );
}
