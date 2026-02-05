import React from "react";
import Image from "next/image";

interface ReviewCardProps {
  quote: string;
  authorName: string;
  authorRole: string;
  avatarUrl: string; // أصبحت إجبارية الآن للمظهر الاحترافي
}

export default function ReviewCard({
  quote,
  authorName,
  authorRole,
  avatarUrl,
}: ReviewCardProps) {
  return (
    <div
      className="bg-[#111] border border-white/5 rounded-2xl p-6 
                 w-[300px] md:w-[350px] 
                 min-h-[200px] 
                 flex flex-col justify-between 
                 flex-shrink-0 group hover:border-brand/30 transition-all duration-300"
      dir="rtl"
    >
      {/* Quote Section */}
      <div className="relative">
        <svg
          className="absolute -top-2 -right-2 w-8 h-8 text-brand/10 group-hover:text-brand/20 transition-colors"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M14.017 21L14.017 18C14.017 16.899 14.899 16 16 16L19 16L19 14L15 14C13.899 14 13 13.101 13 12L13 8C13 6.899 13.899 6 15 6L19 6C20.101 6 21 6.899 21 8L21 12C21 13.101 20.101 14 19 14L19 16C20.101 16 21 16.899 21 18L21 21L14.017 21ZM5.017 21L5.017 18C5.017 16.899 5.899 16 7 16L10 16L10 14L6 14C4.899 14 4 13.101 4 12L4 8C4 6.899 4.899 6 6 6L10 6C11.101 6 12 6.899 12 8L12 12C12 13.101 11.101 14 10 14L10 16C11.101 16 12 16.899 12 18L12 21L5.017 21Z" />
        </svg>
        <p className="text-gray-300 text-sm md:text-base leading-relaxed line-clamp-4 relative z-10">
          {quote}
        </p>
      </div>

      {/* Author Section */}
      <div className="flex items-center gap-4 mt-6">
        <div className="relative w-12 h-12 shrink-0">
          {/* Decorative Ring */}
          <div className="absolute inset-0 rounded-full bg-brand/20 blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity" />

          <div className="relative w-full h-full rounded-full overflow-hidden border border-white/10 group-hover:border-brand/40 transition-colors">
            <Image
              src={avatarUrl}
              alt={authorName}
              fill
              className="object-cover"
              sizes="48px"
              // تحسين الأداء SEO
              placeholder="blur"
              blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII="
            />
          </div>
        </div>

        <div className="flex flex-col min-w-0">
          <span className="text-white font-black text-sm md:text-base truncate group-hover:text-brand transition-colors">
            {authorName}
          </span>
          <span className="text-gray-500 text-xs font-medium truncate uppercase tracking-wide">
            {authorRole}
          </span>
        </div>
      </div>
    </div>
  );
}
