"use client";
import { useState, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
  PanInfo,
} from "motion/react";
import Image from "next/image";

const MOCK_ORGS = [
  {
    name: "منظمة نماء",
    tag: "عمل عام",
    desc: "نحتاج الدعم لبناء مدرسة جديدة للأطفال في المناطق النائية",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1600",
  },
  {
    name: "مؤسسة مصر",
    tag: "تعليم",
    desc: "مبادرة محو الأمية الرقمية للشباب الخريجين وطلاب الجامعات",
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=1600",
  },
  {
    name: "جمعية الأمل",
    tag: "صحة",
    desc: "توفير الأجهزة الطبية الحديثة للمستشفيات العامة المجانية",
    image:
      "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=1600",
  },
];

export default function OrganizationSection() {
  const [index, setIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    // Animation starts as soon as the top of the container enters the bottom of the screen
    offset: ["start end", "center center"],
  });

  // Balanced spring: enough weight to feel premium, enough speed to be visible
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 25,
    restDelta: 0.001,
  });

  // ENHANCED RANGES:
  // Now goes from a clear 75vw card to a wide 96vw card
  const sectionWidth = useTransform(smoothProgress, [0, 1], ["75vw", "96vw"]);

  // Height increases from 450px to 750px for a more dramatic shift
  const sectionHeight = useTransform(
    smoothProgress,
    [0, 1],
    ["450px", "750px"],
  );

  // Stronger border radius shift
  const borderRadius = useTransform(smoothProgress, [0, 1], ["24px", "56px"]);

  // Increased image zoom to 12% to make the depth more obvious
  const imageScale = useTransform(smoothProgress, [0, 1], [1, 1.12]);

  const handleDragEnd = (
    event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo,
  ) => {
    if (info.offset.x < -50) {
      setIndex((prev) => (prev + 1) % MOCK_ORGS.length);
    } else if (info.offset.x > 50) {
      setIndex((prev) => (prev - 1 + MOCK_ORGS.length) % MOCK_ORGS.length);
    }
  };

  return (
    <section
      ref={containerRef}
      className="relative w-full bg-background py-40 flex flex-col items-center overflow-visible"
    >
      <div className="w-full max-w-[90vw] mb-16 text-right px-4" dir="rtl">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-black text-white mb-3"
        >
          شركاؤنا من <span className="text-brand">المنظمات</span>
        </motion.h2>
        <p className="text-gray-400 text-lg">نعمل يداً بيد مع مؤسسات رائدة.</p>
      </div>

      <div className="relative w-full flex justify-center">
        <motion.div
          style={{
            width: sectionWidth,
            height: sectionHeight,
            borderRadius: borderRadius,
          }}
          className="relative overflow-hidden border border-white/10 bg-[#0A0A0A] shadow-[0_0_100px_rgba(0,0,0,0.8)] z-20"
        >
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div
              key={index}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              onDragEnd={handleDragEnd}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0 cursor-grab active:cursor-grabbing"
            >
              <div className="absolute inset-0 z-0 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-l from-black/95 via-black/40 to-transparent z-10" />
                <motion.div
                  style={{ scale: imageScale }}
                  className="relative w-full h-full"
                >
                  <Image
                    src={MOCK_ORGS[index].image}
                    alt={MOCK_ORGS[index].name}
                    fill
                    priority
                    className="object-cover grayscale-[15%] brightness-[0.5]"
                  />
                </motion.div>
              </div>

              <div
                className="absolute inset-0 z-20 p-8 md:p-16 flex flex-col justify-end items-start text-right"
                dir="rtl"
              >
                <div className="max-w-2xl space-y-4">
                  <span className="inline-block px-3 py-1 rounded-full bg-brand/20 text-brand text-xs font-bold uppercase tracking-wider">
                    {MOCK_ORGS[index].tag}
                  </span>
                  <h3 className="text-3xl md:text-6xl font-black text-white leading-tight">
                    {MOCK_ORGS[index].name} <br />
                    <span className="text-gray-300 text-lg md:text-2xl font-semibold">
                      {MOCK_ORGS[index].desc}
                    </span>
                  </h3>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Pagination */}
      <div className="flex flex-row-reverse gap-3 mt-12">
        {MOCK_ORGS.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className="h-1.5 focus:outline-none"
          >
            <motion.div
              animate={{
                width: i === index ? 48 : 12,
                backgroundColor:
                  i === index ? "#1a7522" : "rgba(255,255,255,0.2)",
              }}
              className="h-full rounded-full transition-colors duration-300"
            />
          </button>
        ))}
      </div>
    </section>
  );
}
