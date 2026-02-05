import React from "react";
import Navbar from "@/components/common/navbar";
import Footer from "@/components/common/footer";
import CtaSection from "@/components/home/cta-section";
import OrganizationSection from "@/components/home/organization-section";
import SeoSection from "@/components/home/seo-section";

export default function Page() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />

      <OrganizationSection />
      <SeoSection />
      <CtaSection />

      <Footer />
    </main>
  );
}
