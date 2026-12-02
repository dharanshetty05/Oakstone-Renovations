
"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { typography } from "@/design/typography";
import { cn } from "@/lib/utils";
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
            relative overflow-hidden
            rounded-[20px]
            bg-[#193B2D]
            sm:rounded-[24px]
            lg:rounded-[28px]
          "
        >
          {/* CONTENT */}

          <div
            className="
              grid grid-cols-1
              gap-12
              px-7 py-12
              sm:px-12 sm:py-16
              lg:grid-cols-[1.2fr_0.8fr]
              lg:items-end
              lg:gap-16
              lg:px-16 lg:py-16
              xl:px-20 xl:py-20
            "
          >

            {/* LEFT: HEADLINE + CTA */}

            <div className="flex flex-col items-start">

              <h2
                id="final-cta-heading"
                className={cn(
                  typography.h2,
                  "max-w-[760px]",
                  "!text-[clamp(2.7rem,5.5vw,5rem)]",
                  "!leading-[1.08]",
                  "!tracking-[-0.045em]",
                  "!text-[#F3EEE3]",
                  "text-balance"
                )}
              >
                A better home begins
                <br className="hidden sm:block" />
                with a{" "}
                <span className="italic font-normal">
                  thoughtful
                </span>{" "}
                renovation.
              </h2>

              {/* PRIMARY CTA */}

              <motion.a
                href={emailHref}
                whileHover={
                  reduceMotion ? undefined : { y: -2 }
                }
                whileTap={
                  reduceMotion ? undefined : { scale: 0.98 }
                }
                transition={{
                  duration: 0.25,
                  ease,
                }}
                className={cn(
                  "group mt-9",
                  "inline-flex min-h-[60px]",
                  "w-full sm:w-auto",
                  "items-center justify-center gap-3",
                  "rounded-full",
                  "border border-[#F3EEE3]",
                  "bg-[#F3EEE3]",
                  "px-8 py-4",
                  "text-[15px] font-semibold",
                  "tracking-[-0.015em]",
                  "text-[#193B2D]",
                  "shadow-[0_8px_28px_rgba(0,0,0,0.12)]",
                  "transition-colors duration-300",
                  "hover:border-white hover:bg-white",
                  "focus-visible:outline-none",
                  "focus-visible:ring-2",
                  "focus-visible:ring-[#D6A18A]",
                  "focus-visible:ring-offset-2",
                  "focus-visible:ring-offset-[#193B2D]"
                )}
              >
                <span>Discuss Your Project</span>

                <ArrowRight
                  size={19}
                  strokeWidth={1.8}
                  aria-hidden="true"
                  className="
                    transition-transform duration-300
                    group-hover:translate-x-1
                  "
                />
              </motion.a>

            </div>

            {/* RIGHT: SUPPORTING COPY */}

            <motion.div
              initial={reduceMotion ? false : "hidden"}
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={revealVariants}
              className="
                flex items-end
                lg:justify-end
                lg:pb-2
              "
            >
              <p
                className={cn(
                  typography.small,
                  "max-w-[460px]",
                  "!text-[15px]",
                  "sm:!text-[17px]",
                  "!leading-[1.8]",
                  "!text-[#F3EEE3]/80",
                  "text-pretty"
                )}
              >
                From reimagining a single room to
                transforming your entire home, we
                create spaces that feel considered,
                comfortable and distinctly yours.
              </p>
            </motion.div>

          </div>
        </motion.div>
      </div>
    </section>
  );
}
