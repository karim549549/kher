import React from "react";
import Link from "next/link";
import { SITE_NAME } from "@/src/common/constants/site";

export default function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 group">
      <div className="relative w-10 h-10 flex items-center justify-center rounded-xl bg-brand shadow-lg shadow-brand/20 group-hover:scale-105 transition-transform duration-300">
        <span className="text-[#1C1C1C] font-bold text-xl uppercase italic">
          AG
        </span>
      </div>
      <span className="text-2xl font-black text-white tracking-tight">
        {SITE_NAME}
      </span>
    </Link>
  );
}
