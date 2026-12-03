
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
      y: reduceMotion ? 0 : 14,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reduceMotion ? 0 : 0.65,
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
      <div className="mx-auto w-full max-w-[1320px]">
        <motion.div
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={revealVariants}
          className="
            overflow-hidden
            rounded-[16px]
            border border-[#F3EEE3]/15
            bg-[#193B2D]
            sm:rounded-[18px]
            lg:rounded-[20px]
          "
        >
          <div
            className="
              flex flex-col
              gap-8
              px-6 py-9
              sm:px-9 sm:py-11
              lg:flex-row
              lg:items-center
              lg:justify-between
              lg:gap-16
              lg:px-12 lg:py-12
              xl:px-16
            "
          >
            {/* LEFT: CONTENT */}

            <div className="min-w-0 flex-1 max-w-[850px]">
              <h2
                id="final-cta-heading"
                className={cn(
                  typography.h2,
                  "max-w-[780px]",
"!text-[clamp(1.75rem,2.8vw,2.5rem)]",
"!leading-[1.2]",
"!tracking-[-0.035em]",
                  "!text-[#F3EEE3]",
                  "text-balance"
                )}
              >
                A better home begins with a{" "}
                <span className="font-normal italic">
                  thoughtful
                </span>{" "}
                renovation.
              </h2>

              <p
                className={cn(
                  typography.small,
                  "mt-3 max-w-[750px]",
                  "!text-[14px] sm:!text-[15px]",
                  "!leading-[1.8]",
                  "!text-[#F3EEE3]/75",
                  "text-pretty"
                )}
              >
                From reimagining a single room to
                transforming your entire home, we
                create spaces that feel considered,
                comfortable and distinctly yours.
              </p>
            </div>

            {/* RIGHT: CTA */}

            <div className="flex shrink-0 flex-col items-start lg:items-end">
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
                  "group inline-flex min-h-[54px]",
                  "w-full sm:w-auto",
                  "items-center justify-center gap-3",
                  "rounded-full",
                  "border border-[#F3EEE3]",
                  "bg-[#F3EEE3]",
                  "px-7 py-3.5",
                  "text-[14px] font-semibold",
                  "tracking-[-0.015em]",
                  "text-[#193B2D]",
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
                  size={17}
                  strokeWidth={1.8}
                  aria-hidden="true"
                  className="
                    transition-transform duration-300
                    group-hover:translate-x-1
                  "
                />
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
