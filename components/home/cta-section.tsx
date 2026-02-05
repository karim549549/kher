"use client";
import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "motion/react";
import Marquee from "react-fast-marquee";
import ReviewCard from "@/components/common/review-card";
import { MOCK_REVIEWS } from "@/src/common/mocks/reviews";

// Simple Skeleton to match the ReviewCard shape
const SkeletonCard = () => (
  <div className="bg-card/40 border border-border/20 rounded-xl p-5 w-[260px] md:w-[300px] min-h-[160px] flex flex-col justify-between animate-pulse">
    <div className="space-y-3">
      <div className="h-3 bg-white/5 rounded w-full" />
      <div className="h-3 bg-white/5 rounded w-5/6" />
    </div>
    <div className="flex items-center gap-3 mt-4">
      <div className="w-10 h-10 rounded-full bg-white/5" />
      <div className="space-y-2">
        <div className="h-3 bg-white/5 rounded w-20" />
        <div className="h-2 bg-white/5 rounded w-12" />
      </div>
    </div>
  </div>
);

export default function CtaSection() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: scrollRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 40,
    damping: 20,
  });

  // Animation values
  const rotateX = useTransform(smoothProgress, [0, 0.8], [45, 0]);
  const rotateZ = useTransform(smoothProgress, [0, 0.8], [-20, 0]);
  const skewX = useTransform(smoothProgress, [0, 0.8], [15, 0]);
  const scale = useTransform(smoothProgress, [0, 0.8], [1.3, 1]);

  // Cross-fade logic: Skeletons fade out, Real cards fade in
  const skeletonOpacity = useTransform(smoothProgress, [0, 0.2], [1, 0]);
  const contentOpacity = useTransform(smoothProgress, [0.1, 0.4], [0, 1]);

  const row1 = MOCK_REVIEWS.slice(0, 13);
  const row2 = MOCK_REVIEWS.slice(13, 26);
  const row3 = MOCK_REVIEWS.slice(26, 40);

  return (
    <section ref={scrollRef} className="relative h-[300vh] bg-background">
      <div className="sticky top-0 h-screen w-full flex flex-col justify-center overflow-hidden">
        <div
          className="max-w-7xl mx-auto px-6 mb-12 text-center space-y-4 relative z-30"
          dir="rtl"
        >
          <h1 className="text-4xl md:text-6xl font-black text-white">
            أصوات <span className="text-brand">شركائنا</span> في النجاح
          </h1>
          <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto">
            تجارب حقيقية من مجتمعنا المتنامي
          </p>
        </div>

        <div className="w-full flex justify-center items-center">
          <motion.div
            style={{ perspective: "1000px", rotateX, rotateZ, skewX, scale }}
            className="relative w-full origin-center"
            dir="ltr"
          >
            {/* 1. SKELETON LAYER (Visible at the start) */}
            <motion.div
              style={{ opacity: skeletonOpacity }}
              className="absolute inset-0 z-10 flex flex-col gap-6 pointer-events-none"
            >
              {[1, 2, 3].map((row) => (
                <Marquee
                  key={row}
                  speed={10}
                  autoFill
                  direction={row % 2 === 0 ? "left" : "right"}
                >
                  {Array(5)
                    .fill(0)
                    .map((_, i) => (
                      <div key={i} className="px-3">
                        <SkeletonCard />
                      </div>
                    ))}
                </Marquee>
              ))}
            </motion.div>

            {/* 2. REAL CONTENT LAYER (Fades in as you scroll) */}
            <motion.div
              style={{ opacity: contentOpacity }}
              className="flex flex-col gap-6"
            >
              <Marquee speed={25} autoFill direction="right" pauseOnHover>
                {row1.map((r, i) => (
                  <div key={i} className="px-3" dir="rtl">
                    <ReviewCard {...r} />
                  </div>
                ))}
              </Marquee>
              <Marquee speed={18} autoFill direction="left" pauseOnHover>
                {row2.map((r, i) => (
                  <div key={i} className="px-3" dir="rtl">
                    <ReviewCard {...r} />
                  </div>
                ))}
              </Marquee>
              <Marquee speed={30} autoFill direction="right" pauseOnHover>
                {row3.map((r, i) => (
                  <div key={i} className="px-3" dir="rtl">
                    <ReviewCard {...r} />
                  </div>
                ))}
              </Marquee>
            </motion.div>

            {/* Gradients */}
            <div className="absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-background via-background/90 to-transparent z-20 pointer-events-none" />
            <div className="absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-background via-background/90 to-transparent z-20 pointer-events-none" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
