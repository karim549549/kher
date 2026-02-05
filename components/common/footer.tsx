import React from "react";
import Link from "next/link";
import {
  Mail,
  Phone,
  MapPin,
  Facebook,
  Instagram,
  Twitter,
} from "lucide-react";
import Logo from "./logo";
import { FOOTER_LINKS } from "@/src/common/constants/footer";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="w-full bg-[#171717] border-t border-border pt-20 pb-10 px-6"
      dir="rtl"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 text-right">
        {/* Logo and Description */}
        <div className="space-y-6">
          <Logo />
          <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
            منصة خيرية رقمية تهدف إلى تسهيل عملية التبرع وربط المتبرعين
            بالمحتاجين بشفافية ومصداقية عالية.
          </p>
          <div className="flex items-center gap-4 text-gray-400">
            <Facebook className="w-5 h-5 hover:text-brand cursor-pointer transition-colors" />
            <Instagram className="w-5 h-5 hover:text-brand cursor-pointer transition-colors" />
            <Twitter className="w-5 h-5 hover:text-brand cursor-pointer transition-colors" />
          </div>
        </div>

        {/* Quick Links */}
        <div className="space-y-6">
          <h3 className="text-white font-bold text-lg">روابط سريعة</h3>
          <ul className="space-y-4">
            {FOOTER_LINKS.QUICK_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div className="space-y-6">
          <h3 className="text-white font-bold text-lg">خدماتنا</h3>
          <ul className="space-y-4">
            {FOOTER_LINKS.SERVICES.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Us */}
        <div className="space-y-6">
          <h3 className="text-white font-bold text-lg">تواصل معنا</h3>
          <ul className="space-y-4">
            <li className="flex items-center gap-3 text-gray-400 justify-start">
              <Mail className="w-5 h-5 text-brand" />
              <span className="[direction:ltr]">
                {FOOTER_LINKS.CONTACT.EMAIL}
              </span>
            </li>
            <li className="flex items-center gap-3 text-gray-400 justify-start">
              <Phone className="w-5 h-5 text-brand" />
              <span className="[direction:ltr]">
                {FOOTER_LINKS.CONTACT.PHONE}
              </span>
            </li>
            <li className="flex items-center gap-3 text-gray-400 justify-start">
              <MapPin className="w-5 h-5 text-brand" />
              <span>{FOOTER_LINKS.CONTACT.LOCATION}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-border text-center text-gray-500 text-sm">
        <p>© {currentYear} منصة خيّر. جميع الحقوق محفوظة.</p>
      </div>
    </footer>
  );
}
