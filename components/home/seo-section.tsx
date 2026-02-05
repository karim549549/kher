import React from "react";
import Image from "next/image";
import { SEO_ORGS } from "@/src/common/mocks/seo-orgs";

export default function SeoSection() {
  // Structured Data for Google Rich Snippets
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "DirectoryOfOrganizations",
    name: "دليل المنظمات المعتمدة",
    description: "قائمة المؤسسات والجمعيات الخيرية المرخصة والموثوقة",
    itemListElement: SEO_ORGS.map((org, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "NGO",
        name: org.name,
        image: org.image,
        description: org.description,
      },
    })),
  };

  return (
    <section
      className="py-32 bg-[#0A0A0A] text-white overflow-hidden"
      dir="rtl"
    >
      {/* Schema.org injection */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header - Increased hierarchy for SEO impact */}
        <header className="text-right mb-24 space-y-6">
          <h2 className="text-4xl md:text-6xl font-black tracking-tight leading-tight">
            دليل <span className="text-brand">المنظمات الخيرية</span> المعتمدة
          </h2>
          <p className="text-gray-400 text-lg md:text-xl max-w-3xl leading-relaxed border-r-2 border-brand/30 pr-6">
            نحن نطبق معايير صارمة في اختيار شركائنا لضمان الشفافية الكاملة
            وتوجيه التبرعات لمساراتها الصحيحة.
          </p>
        </header>

        {/* Grid Structure */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-20 gap-y-16">
          {SEO_ORGS.map((org) => (
            <article
              key={org.id}
              className="group relative flex flex-col sm:flex-row items-start gap-8 pb-12 border-b border-white/5 last:border-0 lg:[&:nth-last-child(-n+2)]:border-0"
            >
              {/* Image Container - Enhanced with subtle glow on hover */}
              <div className="relative w-32 h-32 shrink-0">
                <div className="absolute inset-0 bg-brand/20 rounded-2xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative w-full h-full overflow-hidden rounded-2xl bg-[#111] border border-white/10 group-hover:border-brand/50 transition-all duration-500">
                  <Image
                    src={org.image}
                    alt={`شعار ${org.name}`}
                    fill
                    sizes="128px"
                    className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
                  />
                </div>
              </div>

              {/* Content Area */}
              <div className="flex-1 pt-1">
                <header className="flex flex-col gap-1 mb-4">
                  <span className="text-brand text-[10px] font-black tracking-[0.2em] uppercase bg-brand/5 w-fit px-2 py-0.5 rounded">
                    {org.category}
                  </span>
                  <h3 className="text-2xl font-black group-hover:text-brand transition-colors duration-300">
                    {org.name}
                  </h3>
                </header>

                <p className="text-gray-400 text-sm md:text-base leading-relaxed mb-6 line-clamp-3 group-hover:text-gray-300 transition-colors">
                  {org.description}
                </p>

                {/* Styled Link */}
                <a
                  href={`/orgs/${org.id}`}
                  className="inline-flex items-center gap-2 text-white text-xs font-black uppercase tracking-widest group/link"
                >
                  <span className="border-b border-white/20 group-hover/link:border-brand transition-colors pb-1">
                    عرض ملف المنظمة
                  </span>
                  <svg
                    className="w-4 h-4 transform transition-transform group-hover/link:-translate-x-2 text-brand"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="15 18 9 12 15 6"></polyline>
                  </svg>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
