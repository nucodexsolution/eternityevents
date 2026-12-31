import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";
import { SITE_INFO } from "@/data/siteData";
import EnquiryForm from "@/components/EnquiryForm";

export const metadata: Metadata = {
  title: "Contact & Plan Your Event | Eternity Events Nashik",
  description:
    "Reach out to Eternity Events in Nashik to plan your wedding, decor, birthday, baby shower, or corporate event.",
};

export default function ContactPage() {
  const waPrefill = encodeURIComponent(
    "Hello Eternity Events Team, I would like to discuss planning an upcoming event."
  );

  return (
    <>
      {/* Intro */}
      <section className="pt-32 pb-12 bg-ivory text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-4">
          <span className="editorial-divider">Contact &amp; Plan Your Event</span>
          <h1 className="font-editorial text-4xl sm:text-6xl text-charcoal leading-tight">
            Let’s plan something <br />
            <span className="italic text-gold-dark">unforgettable.</span>
          </h1>
          <p className="text-sm sm:text-base text-muted">
            Whether you are dreaming of a grand wedding, corporate gala, or an
            intimate celebration, share your details and our team will get back
            to you within 24 hours.
          </p>
        </div>
      </section>

      {/* Main Split Section */}
      <section className="pb-16 bg-ivory">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Enquiry Form */}
            <div className="lg:col-span-7 bg-ivory-card border border-border-warm rounded-3xl p-6 sm:p-10 shadow-sm">
              <div className="mb-6">
                <h2 className="font-editorial text-3xl text-charcoal">
                  Tell Us About Your Celebration
                </h2>
                <p className="text-xs text-muted mt-1">Enquiry Form</p>
              </div>
              <EnquiryForm sourcePage="/contact" />
            </div>

            {/* Right: Dark Direct Contact Card */}
            <div className="lg:col-span-5 bg-[#1A1512] text-[#FAF6F0] rounded-3xl p-6 sm:p-8 border border-gold/25 shadow-xl space-y-6">
              <div>
                <h2 className="font-editorial text-3xl text-[#FAF6F0]">
                  Direct Contact
                </h2>
                <p className="text-xs text-[#FAF6F0]/70 mt-1">
                  Reach out to our Nashik event specialists directly
                </p>
              </div>

              <div className="space-y-5 text-sm">
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-gold shrink-0 mt-1" />
                  <div>
                    <span className="block text-xs uppercase tracking-wider text-gold font-semibold">
                      Call Us
                    </span>
                    {SITE_INFO.phones.map((ph) => (
                      <a
                        key={ph}
                        href={`tel:${ph.replace(/\s+/g, "")}`}
                        className="block text-[#FAF6F0]/90 hover:text-gold transition-colors"
                      >
                        {ph}
                      </a>
                    ))}
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MessageCircle className="w-4 h-4 text-gold shrink-0 mt-1" />
                  <div className="space-y-2">
                    <span className="block text-xs uppercase tracking-wider text-gold font-semibold">
                      Chat on WhatsApp
                    </span>
                    <a
                      href={`https://wa.me/${SITE_INFO.whatsappNumber}?text=${waPrefill}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gold/50 text-xs font-semibold text-gold hover:bg-gold hover:text-charcoal transition-colors"
                    >
                      Chat on WhatsApp →
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-gold shrink-0 mt-1" />
                  <div>
                    <span className="block text-xs uppercase tracking-wider text-gold font-semibold">
                      Email Us
                    </span>
                    {SITE_INFO.emails.map((em) => (
                      <a
                        key={em}
                        href={`mailto:${em}`}
                        className="block text-[#FAF6F0]/90 hover:text-gold transition-colors"
                      >
                        {em}
                      </a>
                    ))}
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-gold shrink-0 mt-1" />
                  <div>
                    <span className="block text-xs uppercase tracking-wider text-gold font-semibold">
                      Visit Our Office
                    </span>
                    <p className="text-[#FAF6F0]/85 leading-relaxed">
                      {SITE_INFO.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-gold shrink-0 mt-1" />
                  <div>
                    <span className="block text-xs uppercase tracking-wider text-gold font-semibold">
                      Working Hours
                    </span>
                    <p className="text-[#FAF6F0]/85">
                      {SITE_INFO.workingHours}
                    </p>
                  </div>
                </div>
              </div>

              <div className="relative aspect-[16/9] rounded-2xl overflow-hidden border border-white/10">
                <Image
                  src="/images/portfolio-reception-tablescape.png"
                  alt="Eternity Events celebration setup"
                  fill
                  sizes="(max-width: 1024px) 100vw, 400px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Visit Our Office / Map Section */}
      <section className="py-14 bg-ivory-deep/60 border-t border-border-warm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="space-y-2">
            <span className="editorial-divider">Visit Our Office</span>
            <h2 className="font-editorial text-3xl sm:text-4xl text-charcoal">
              Find Us in Nashik
            </h2>
            <p className="text-sm text-muted">
              {SITE_INFO.address}
            </p>
          </div>

          <div className="rounded-3xl overflow-hidden border border-border-warm shadow-sm bg-ivory-card">
            <iframe
              title="Eternity Events Nashik Office Location"
              src="https://www.google.com/maps?q=Jehan+Circle+Road,+Gangapur+Road,+Nashik,+Maharashtra+422013&output=embed"
              className="w-full h-[340px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  );
}
