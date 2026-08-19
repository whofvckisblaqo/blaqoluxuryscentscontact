"use client";

import { useEffect, useState } from "react";
import { QRCodeSVG } from "qrcode.react";

const links = [
  {
    name: "Instagram",
    url: "https://www.instagram.com/blaqoluxuryscents?igsh=bXF5enliZDNhbzYx&utm_source=qr",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        className="w-6 h-6"
      >
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: "TikTok",
    url: "https://www.tiktok.com/@blaqoluxuryscents?_r=1&_t=ZS-98uZDZDc6Sn",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-6 h-6"
      >
        <path d="M19.589 6.686a4.793 4.793 0 0 1-3.77-3.77A4.9 4.9 0 0 1 15.74 2h-3.823v13.64a2.88 2.88 0 1 1-2.88-2.88c.168 0 .333.015.493.043v-3.89a6.76 6.76 0 0 0-.493-.018A6.746 6.746 0 1 0 15.783 15.64V8.722a8.62 8.62 0 0 0 5.047 1.626V6.525a4.82 4.82 0 0 1-1.241.161Z" />
      </svg>
    ),
  },
  {
    name: "WhatsApp",
    url: "https://wa.me/2348118054969",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        className="w-6 h-6"
      >
        <path d="M20 11.5a8.5 8.5 0 0 1-12.7 7.4L4 20l1.1-3.2A8.5 8.5 0 1 1 20 11.5Z" />
        <path d="M8.5 8.5c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.7c.1.2 0 .4-.1.6l-.5.6c.7 1.2 1.6 2 2.8 2.6l.5-.5c.2-.2.4-.2.6-.1l1.6.8c.2.1.3.3.2.6-.2.7-.8 1.2-1.5 1.3-1.1.1-2.9-.7-4.3-1.9-1.3-1.1-2.4-2.7-2.7-3.8-.2-.7-.1-1.3.1-1.9Z" />
      </svg>
    ),
  },
];

export default function QRCodePage() {
  const [pageUrl, setPageUrl] = useState("");

  useEffect(() => {
    setPageUrl(window.location.href);
  }, []);

  return (
    <main className="min-h-screen bg-black text-[#D4AF37] flex items-center justify-center px-5 py-10">
      <div className="w-full max-w-md text-center">

        {/* Logo / Brand */}
        <div className="mb-8">
         <div className="mx-auto mb-5 flex items-center justify-center">
  <img
    src="/logo.png"
    alt="Blaqo Luxury Scents"
    className="h-28 w-auto object-contain"
  />
</div>

          <h1 className="text-3xl font-semibold tracking-[0.25em]">
            BLAQO
          </h1>

          <p className="mt-2 text-sm tracking-[0.38em] text-[#D4AF37]/80">
            LUXURY SCENTS
          </p>

          <div className="mx-auto mt-5 h-px w-20 bg-[#D4AF37]/60" />

          <p className="mt-5 text-sm text-gray-400">
            Discover luxury. Experience the scent.
          </p>
        </div>

        {/* Social Links */}
        <div className="space-y-4">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex w-full items-center justify-center gap-4 rounded-xl border border-[#D4AF37]/70 bg-[#0b0b0b] px-6 py-4 text-[#D4AF37] transition-all duration-300 hover:bg-[#D4AF37] hover:text-black hover:shadow-[0_0_25px_rgba(212,175,55,0.18)]"
            >
              {link.icon}

              <span className="font-medium tracking-wide">
                {link.name}
              </span>
            </a>
          ))}
        </div>

        {/* QR Code */}
        <div className="mt-10">
          <p className="mb-4 text-xs uppercase tracking-[0.25em] text-gray-500">
            Scan to connect
          </p>

          {pageUrl && (
            <div className="inline-flex rounded-2xl bg-white p-4 shadow-[0_0_30px_rgba(212,175,55,0.12)]">
              <QRCodeSVG
                value={pageUrl}
                size={170}
                bgColor="#ffffff"
                fgColor="#000000"
                level="H"
              />
            </div>
          )}

          <p className="mt-4 text-xs text-gray-600">
            Scan this code to access all our links
          </p>
        </div>

        {/* Footer */}
        <div className="mt-10">
          <p className="text-xs tracking-wider text-gray-600">
            © {new Date().getFullYear()} BLAQO LUXURY SCENTS
          </p>
        </div>

      </div>
    </main>
  );
}
          