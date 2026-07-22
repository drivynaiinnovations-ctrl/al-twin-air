import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Phone, ChevronDown, AlertTriangle, Wrench, DollarSign, ShieldCheck, Calendar, ArrowRight, Siren, Wind, Building2 } from "lucide-react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";

const PHONE = "301-555-1234";

export const Route = createFileRoute("/faq")({
  component: FaqPage,
  head: () => ({
    meta: [
      { title: "Emergency HVAC FAQ | Call Dave! — Lanham & Prince George's County, MD" },
      { name: "description", content: "Expert HVAC answers from Call Dave! Pricing, financing, SEER ratings, refrigerant, troubleshooting & emergencies. Serving Lanham & Prince George's County 24/7." },
      { property: "og:title", content: "Emergency HVAC FAQ | Call Dave!" },
      { property: "og:description", content: "Straight answers to common HVAC questions — from emergencies to pricing to seasonal maintenance." },
      { name: "robots", content: "index, follow" },
    ],
  }),
});

const EMERGENCY_STEPS = [
  {
    label: "AC Failure (Summer)",
    steps: ["Check thermostat — set to cool, temp below current", "Check circuit breaker for the AC unit", "Check/replace air filter if clogged", "Check outdoor unit — clear debris around it", "Call Dave! — 301-555-1234"],
  },
  {
    label: "No Heat / Boiler Failure",
    steps: ["Check thermostat is set to heat", "Check circuit breaker for furnace/boiler", "Check pilot light (older units)", "Check fuel supply (oil/gas shutoff valve open)", "Call Dave! — priority dispatch"],
  },
  {
    label: "Burning Smell From Vents",
    steps: ["Dust smell at first heating-season startup is normal", "Persistent, electrical, or plastic burning smell is not", "Turn the system off at the thermostat", "Call Dave! immediately — 301-555-1234"],
  },
  {
    label: "Gas Smell",
    steps: ["Evacuate immediately — don't touch switches", "Call 911 from outside", "Call your gas company", "Call us after you're safe"],
  },
];

interface FaqItem { q: string; a: string | React.ReactNode }
interface FaqSection { id: string; label: string; icon: React.ElementType; items: FaqItem[] }

const FAQ_SECTIONS: FaqSection[] = [
  {
    id: "hvac",
    label: "Emergencies",
    icon: Siren,
    items: [
      {
        q: "What counts as an HVAC emergency?",
        a: "We treat these as true emergencies requiring immediate response: no heat when outdoor temps are below 40°F, no AC when indoor temps exceed 90°F (especially with elderly, infants, or medical needs in the home), a gas smell near HVAC equipment, a triggered carbon monoxide alarm, a persistent burning smell from the vents, a refrigerant leak with visible ice buildup, or complete system failure at a commercial property.",
      },
      {
        q: "My heat went out in the middle of the night. Can you help?",
        a: "Yes. Call Dave! provides 24/7 emergency service across Lanham and Prince George's County. Call 301-555-1234 right now and we'll dispatch a technician to you as soon as possible.",
      },
      {
        q: "My AC stopped working during a heat wave. How fast can you get here?",
        a: "We understand this is urgent. Call 301-555-1234 and we'll prioritize your call and get a technician out same day whenever possible — our goal is to restore your comfort as quickly as possible.",
      },
      {
        q: "Do you charge extra for after-hours emergency calls?",
        a: "Call us at 301-555-1234 to discuss current emergency service pricing. We always disclose costs upfront before any work begins — no surprises on the invoice.",
      },
      {
        q: "I smell gas near my HVAC system. What do I do?",
        a: "Leave your home immediately. Do not operate any electrical switches or lights. Call your gas company's emergency line from outside, then call us. A gas smell near HVAC equipment is a serious safety emergency.",
      },
    ],
  },
  {
    id: "equipment",
    label: "Systems & Equipment",
    icon: Wind,
    items: [
      {
        q: "What is a heat pump and how does it work?",
        a: "A heat pump is a highly efficient heating AND cooling system that moves heat rather than generating it. In summer it removes heat from your home; in winter it pulls heat from outside air — even cold air — and moves it inside. Modern cold-climate heat pumps work effectively well below freezing and can significantly reduce energy bills compared to a traditional gas furnace.",
      },
      {
        q: "What is a mini-split system?",
        a: "A ductless mini-split is a heating and cooling system that doesn't require ductwork. It consists of an outdoor compressor unit and one or more indoor air-handling units — ideal for additions, garages, or any space without existing ducts.",
      },
      {
        q: "What refrigerant does my system use?",
        a: "Older systems (pre-2010) often use R-22, which is now phased out and expensive to source. Systems from roughly 2010–2024 typically use R-410A. New systems use newer, lower-impact refrigerants like R-454B or R-32 under current EPA regulations. We'll tell you exactly what your system uses during a service call.",
      },
      {
        q: "What SEER rating should my new AC have?",
        a: "SEER2 (Seasonal Energy Efficiency Ratio) measures efficiency — the higher the number, the more efficient the system. The federal minimum for our region is 14 SEER2. We typically recommend 16–20 SEER2 for meaningful energy savings; higher-SEER systems cost more upfront but save money every month.",
      },
      {
        q: "What size HVAC system do I need?",
        a: "Proper sizing comes from a Manual J load calculation — it accounts for square footage, insulation, windows, ceiling height, and local climate. Never let a system get sized by square footage alone. We run a proper load calculation on every installation.",
      },
      {
        q: "What is a smart thermostat and do I need one?",
        a: "A smart thermostat (Nest, Ecobee, Honeywell) learns your schedule, can be controlled from your phone, and optimizes your system to save energy. Most homeowners save 10–15% on heating and cooling bills after installing one. We install and program all major brands.",
      },
    ],
  },
  {
    id: "common",
    label: "Troubleshooting",
    icon: Wrench,
    items: [
      {
        q: "My AC is running but not cooling. What's wrong?",
        a: "Common causes: a dirty air filter (check and replace first), low refrigerant (needs a professional recharge), a frozen evaporator coil, dirty condenser coils, a failed capacitor, or a thermostat issue. Call us for a diagnostic.",
      },
      {
        q: "My furnace is blowing cold air. What should I check?",
        a: "First check the thermostat — make sure it's set to HEAT, not FAN ON. Check the air filter; a clogged filter can cause the furnace to overheat and shut off. Check the pilot light or igniter. If those are fine, you may have a failed heat exchanger, flame sensor, or gas supply issue — call us.",
      },
      {
        q: "My HVAC system is making strange noises. What do they mean?",
        a: "Banging or clanking usually means a loose or broken part — shut off the system and call immediately. Squealing or screeching points to a belt or bearing issue — schedule service soon. Rattling is often a loose panel or debris — usually a quick fix. Clicking repeatedly suggests an ignition or electrical issue. Hissing can mean a refrigerant leak — call immediately.",
      },
      {
        q: "My energy bills are suddenly much higher. Why?",
        a: "Sudden increases are often caused by a dirty filter restricting airflow, a refrigerant leak making the system work harder, a failing capacitor or compressor, duct leaks losing conditioned air, or an aging system losing efficiency. A tune-up or diagnostic will identify the cause.",
      },
      {
        q: "Why is my AC freezing up / forming ice?",
        a: "Ice is caused by restricted airflow (dirty filter or blocked vents), low refrigerant, or a failing blower motor. Turn the system off and switch the fan to ON (not AUTO) to defrost, then replace the filter. If it returns, call us — low refrigerant usually means a leak.",
      },
      {
        q: "My system keeps cycling on and off. Is that normal?",
        a: "Short-cycling is not normal and adds wear over time. Common causes: an oversized system, a dirty filter, low refrigerant, a failed thermostat, or an electrical issue. It should be addressed promptly.",
      },
      {
        q: "My thermostat isn't responding. What do I do?",
        a: "Check the batteries first if it's battery-powered. Check the circuit breaker for the HVAC system. Make sure it's set to the correct mode and the set temperature is on the correct side of the current room temperature. Still unresponsive? Call us.",
      },
    ],
  },
  {
    id: "pricing",
    label: "Pricing & Financing",
    icon: DollarSign,
    items: [
      {
        q: "How much does an AC tune-up cost?",
        a: "Tune-ups typically range from $69–$99 for a standard seasonal inspection, though pricing can vary with system size and condition. Call 301-555-1234 for current pricing.",
      },
      {
        q: "How much does a new HVAC system cost?",
        a: "Costs vary significantly based on the size of the space, system type, and installation complexity. Residential systems typically range from $4,000 to $12,000+. We provide free estimates — call or book a consultation.",
      },
      {
        q: "Is refrigerant expensive to add?",
        a: "Pricing varies by type — R-410A and newer refrigerants like R-454B have different price points. We always disclose refrigerant cost before adding it and explain whether a recharge is the right call versus system replacement.",
      },
      {
        q: "Do you offer financing?",
        a: "Yes, financing options are available for qualifying customers on new system installations. Ask about current plans when you call or book.",
      },
      {
        q: "Are there tax credits for a new HVAC system?",
        a: "Yes — federal tax credits are available for qualifying high-efficiency equipment including heat pumps and high-SEER air conditioners, up to $2,000 for heat pumps. We can help identify qualifying equipment; always confirm specifics with a tax professional.",
      },
      {
        q: "Should I repair or replace my HVAC system?",
        a: "A good rule of thumb: if the repair cost is more than half the cost of a new system and your system is over 10 years old, replacement is usually the smarter investment. We'll always give you an honest read on both options.",
      },
      {
        q: "Do you price match?",
        a: "We're committed to competitive, fair pricing. If you have a competing quote, call us and we'll do our best to earn your business.",
      },
    ],
  },
  {
    id: "prevention",
    label: "Maintenance Plans",
    icon: ShieldCheck,
    items: [
      {
        q: "How often should I have my HVAC system serviced?",
        a: "Twice a year — once in spring before cooling season and once in fall before heating season. Regular tune-ups catch small problems before they become expensive emergencies.",
      },
      {
        q: "What does a tune-up include?",
        a: "A standard Call Dave! tune-up is a 23-point inspection: refrigerant levels, coil cleaning, electrical connections, lubrication of moving parts, thermostat calibration, heat exchanger inspection, safety controls testing, airflow and ductwork check, and more.",
      },
      {
        q: "How often should I change my air filter?",
        a: "Standard 1-inch filters: every 1–3 months. Thicker 4–5 inch media filters: every 6–12 months. Pets, allergies, or a dusty environment mean changing more often. A clogged filter is the #1 cause of avoidable HVAC problems.",
      },
      {
        q: "Do I need to clean my air ducts?",
        a: "Duct cleaning is recommended every 3–5 years, or sooner if you notice excessive dust, mold smells, pest activity, or after major renovations.",
      },
      {
        q: "Is a maintenance plan worth it?",
        a: "For most homeowners, yes — a plan provides scheduled tune-ups, priority service, and repair discounts, and typically pays for itself by preventing a single emergency repair. Ask us about current maintenance plan pricing and benefits.",
      },
    ],
  },
  {
    id: "commercial",
    label: "Commercial & Property Management",
    icon: Building2,
    items: [
      {
        q: "Do you service commercial buildings?",
        a: "Yes. Call Dave! serves commercial properties across Lanham and Prince George's County — office buildings, retail, restaurants, and warehouses.",
      },
      {
        q: "Can you handle a multi-zone commercial system?",
        a: "Yes. We design, install, and service multi-unit and multi-zone commercial HVAC systems, and our technicians are trained on commercial-grade equipment.",
      },
      {
        q: "Do you offer service contracts for businesses and property managers?",
        a: "Yes. We offer planned maintenance contracts for commercial customers and property managers — scheduled tune-ups, priority service, and preferred pricing on repairs across every property in a portfolio.",
      },
      {
        q: "Are your technicians vetted for commercial and multi-unit properties?",
        a: "Yes. All Call Dave! technicians are licensed, insured, and background-checked before ever stepping onto a commercial or multi-unit site.",
      },
    ],
  },
];

const ALL_FAQ_ITEMS = FAQ_SECTIONS.flatMap((s) => s.items);

function FaqPage() {
  const [openItem, setOpenItem] = useState<string | null>(null);

  const ldFaq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: ALL_FAQ_ITEMS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: typeof f.a === "string" ? f.a : String(f.a) },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ldFaq) }} />
      <div className="min-h-screen bg-background text-charcoal">
        <SiteHeader />

        {/* Hero */}
        <section className="bg-charcoal text-white py-20 px-5 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <span className="inline-flex items-center gap-2 text-turquoise text-xs font-semibold tracking-[0.2em] uppercase mb-5">
              <ShieldCheck className="size-3.5" /> Expert Emergency HVAC Answers
            </span>
            <h1 className="font-display text-4xl md:text-6xl font-semibold leading-[1.05] mb-6">
              Emergency HVAC FAQ<span className="text-turquoise">.</span>
            </h1>
            <p className="text-lg text-white/80 max-w-2xl mx-auto leading-relaxed mb-8">
              Straight answers to the most common HVAC questions — from AC failures to pricing, financing to seasonal maintenance. No fluff.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/#book-service"
                className="bg-turquoise text-white font-semibold px-7 py-4 rounded-xl flex items-center justify-center gap-2 hover:opacity-90 transition">
                <Calendar className="size-5" /> Book a Service <ArrowRight className="size-4" />
              </a>
              <a href={`tel:${PHONE}`}
                className="border-2 border-white text-white font-semibold px-7 py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-white hover:text-charcoal transition">
                <Phone className="size-5" /> {PHONE}
              </a>
            </div>
          </div>
        </section>

        {/* Emergency quick reference */}
        <section className="bg-red-950 text-white py-14 px-5 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center gap-3 mb-8">
              <Siren className="size-6 text-turquoise shrink-0" />
              <h2 className="font-display text-2xl font-semibold">Emergency? What to Do Before We Arrive</h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {EMERGENCY_STEPS.map((e) => (
                <div key={e.label} className="bg-white/5 rounded-xl p-5">
                  <p className="font-semibold text-turquoise text-sm mb-3">{e.label}</p>
                  <ol className="space-y-1.5">
                    {e.steps.map((step, i) => (
                      <li key={i} className="text-sm text-white/80 flex gap-2">
                        <span className="text-turquoise font-bold shrink-0">{i + 1}.</span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section nav */}
        <div className="bg-white border-b border-border sticky top-16 z-30">
          <div className="max-w-4xl mx-auto px-5 lg:px-8 flex gap-1 overflow-x-auto py-3 scrollbar-hide">
            {FAQ_SECTIONS.map((s) => {
              const Icon = s.icon;
              return (
                <a key={s.id} href={`#${s.id}`}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium text-charcoal/70 hover:bg-turquoise/10 hover:text-charcoal whitespace-nowrap transition">
                  <Icon className="size-4 text-turquoise" /> {s.label}
                </a>
              );
            })}
          </div>
        </div>

        {/* FAQ sections */}
        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-5 lg:px-8 space-y-16">
            {FAQ_SECTIONS.map((section) => {
              const Icon = section.icon;
              return (
                <div key={section.id} id={section.id}>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="size-10 rounded-xl bg-turquoise/10 flex items-center justify-center">
                      <Icon className="size-5 text-turquoise" />
                    </div>
                    <h2 className="font-display text-2xl font-semibold text-charcoal">{section.label}</h2>
                  </div>
                  <div className="space-y-3">
                    {section.items.map((item, i) => {
                      const key = `${section.id}-${i}`;
                      const isOpen = openItem === key;
                      return (
                        <div key={key} className="border border-border rounded-xl overflow-hidden">
                          <button
                            onClick={() => setOpenItem(isOpen ? null : key)}
                            className="w-full flex items-center justify-between px-5 py-4 text-left font-medium text-charcoal hover:bg-secondary/40 transition"
                          >
                            <span className="pr-4">{item.q}</span>
                            <ChevronDown className={`size-4 text-turquoise shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`} />
                          </button>
                          {isOpen && (
                            <div className="px-5 pb-5 pt-1 text-sm text-muted-foreground leading-relaxed border-t border-border">
                              {item.a}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 bg-charcoal text-white text-center px-5">
          <div className="max-w-2xl mx-auto">
            <h2 className="font-display text-4xl font-semibold mb-4">Still Have a Question?</h2>
            <p className="text-white/70 mb-8 text-lg">Call us directly or book online — our team is ready 24/7 for emergency HVAC across Lanham and Prince George's County.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/#book-service"
                className="bg-turquoise text-white font-semibold px-8 py-4 rounded-xl flex items-center justify-center gap-2 hover:opacity-90 transition">
                <Calendar className="size-5" /> Book Online
              </a>
              <a href={`tel:${PHONE}`}
                className="border-2 border-white text-white font-semibold px-8 py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-white hover:text-charcoal transition">
                <Phone className="size-5" /> {PHONE}
              </a>
            </div>
          </div>
        </section>

        <SiteFooter />
      </div>
    </>
  );
}
