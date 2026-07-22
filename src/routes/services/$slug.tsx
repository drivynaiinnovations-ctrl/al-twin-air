import { createFileRoute, notFound } from "@tanstack/react-router";
import { useState } from "react";
import {
  Phone, Calendar, CheckCircle2, ArrowRight, ChevronDown, ChevronUp,
  MapPin, Wind, Flame, Settings, Siren, Droplets, AlertTriangle,
} from "lucide-react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { Reveal } from "@/components/site/Reveal";
import { VoiceWidget } from "@/components/site/VoiceWidget";

const PHONE = "301-555-1234";
const GHL_BOOKING_URL = "#book";
const AREA = "Lanham, Bowie, Upper Marlboro, College Park, Hyattsville, Greenbelt, Landover, Riverdale Park, Beltsville & Laurel";

const SERVICES_DATA = {
  "ac-cooling": {
    name: "AC & Cooling",
    icon: Wind,
    title: "AC Repair & Installation in Lanham, MD | Call Dave! Emergency HVAC Services",
    description: "Licensed AC repair, installation & maintenance in Lanham, MD and across Prince George's County. Split systems, central air, refrigerant service. 24/7 emergency. Call 301-555-1234.",
    badge: "AC & Cooling Specialists · PG County, MD",
    heroLine1: "AC Down?",
    heroLine2: "We Fix It Fast.",
    heroSub: "Call Dave! dispatches licensed HVAC techs across Lanham and Prince George's County — same-day AC repair, installation, and emergency service 24/7.",
    intro: "When your air conditioning fails in Maryland's summer heat, every hour counts. Call Dave!'s licensed HVAC technicians respond fast throughout Lanham and Prince George's County — diagnosing and repairing split systems, central air units, air handlers, and all major cooling equipment. Whether it's a refrigerant leak, a failed capacitor, or a full system replacement, we carry parts on our trucks and resolve most issues in a single visit.",
    offers: [
      "Split system AC repair & installation",
      "Central air conditioning service & replacement",
      "Refrigerant recharge & leak detection/repair",
      "Air handler and evaporator coil service",
      "Thermostat & controls installation",
      "Seasonal AC tune-up & inspection",
    ],
    signs: [
      "AC running but not cooling the space",
      "Ice forming on the indoor unit or refrigerant lines",
      "AC unit cycling on and off every few minutes",
      "Strange noises — banging, squealing, or grinding",
      "Significant spike in electric bills without usage change",
    ],
    process: [
      { n: "01", title: "Diagnose the System", body: "We check refrigerant levels, electrical components, coils, filters, and airflow to pinpoint exactly what's failing." },
      { n: "02", title: "Provide an Upfront Quote", body: "Before any work begins, you get a clear price — no surprises on the invoice." },
      { n: "03", title: "Repair or Replace", body: "Most repairs are completed on the spot. For systems beyond repair, we size and install a replacement correctly." },
      { n: "04", title: "Test & Verify Cooling", body: "We verify the system is reaching set temperature, check all electrical connections, and confirm airflow before leaving." },
    ],
    faq: [
      { q: "How quickly can you respond to an AC emergency in Lanham?", a: "We dispatch across Lanham and Prince George's County and aim to respond as fast as possible. Call 301-555-1234 for availability — emergency slots are available after 3pm at an emergency rate." },
      { q: "My AC is running but not cooling. What's wrong?", a: "Most common causes: low refrigerant (usually a leak), a dirty or frozen evaporator coil, a clogged air filter, or a failing capacitor. Check your filter first — a severely clogged filter can freeze the coil and kill cooling. If the filter is clean, call us." },
      { q: "Should I repair or replace my AC unit?", a: "If the system is under 10 years old and the repair is isolated, repair usually makes sense. If it's over 12 years old, has needed multiple repairs, or the repair cost exceeds half the replacement cost, a new system is likely the better investment." },
      { q: "How often should I service my AC?", a: "Once a year before cooling season — spring is ideal. A tune-up includes coil cleaning, refrigerant check, filter replacement, electrical connection inspection, and thermostat calibration." },
      { q: "Do you service all brands?", a: "Yes. Call Dave! services all major brands including Carrier, Trane, Lennox, Goodman, York, Rheem, and others." },
    ],
  },

  "heating-boilers": {
    name: "Heating & Boilers",
    icon: Flame,
    title: "Heating & Boiler Service in Lanham, MD | Call Dave! Emergency HVAC Services",
    description: "Gas & oil boiler repair, furnace service & heating installation in Lanham, MD and Prince George's County. Emergency heat restoration 24/7. Call 301-555-1234.",
    badge: "Heating & Boiler Specialists · PG County, MD",
    heroLine1: "No Heat?",
    heroLine2: "We're On The Way.",
    heroSub: "Gas boilers, oil furnaces, radiators, baseboard heat — Call Dave! restores your heat fast across Lanham and Prince George's County. Emergency service available 24/7.",
    intro: "Prince George's County winters demand reliable heat. Call Dave! specializes in all types of residential and commercial heating systems — gas and oil boilers, forced-air furnaces, radiator systems, baseboard heat, and heat pumps. When your heating system fails, we respond fast with licensed technicians who carry parts for the most common systems. Emergency heat restoration is available around the clock.",
    offers: [
      "Gas & oil boiler repair and replacement",
      "Oil furnace service & tune-up",
      "Radiator and baseboard heating system service",
      "Heat pump installation and repair",
      "Emergency heating restoration (24/7)",
      "Heating system tune-up & annual maintenance",
    ],
    signs: [
      "No heat or heat not reaching set temperature",
      "Boiler not firing or displaying error codes",
      "Radiators staying cold or heating unevenly",
      "Banging, clanking or hissing from the boiler",
      "Higher-than-usual fuel bills without explanation",
    ],
    process: [
      { n: "01", title: "Diagnose the System", body: "We check the thermostat, controls, pilot or ignition, heat exchanger, and fuel supply to identify the failure." },
      { n: "02", title: "Safe & Complete Repair", body: "All heating repairs follow safety protocol — gas and oil systems are tested for combustion safety after every repair." },
      { n: "03", title: "Restore Heat", body: "We get your heat back on as fast as possible — for emergencies, that means same-night restoration where parts allow." },
      { n: "04", title: "Test & Safety Check", body: "Before we leave, we confirm proper temperatures, check for gas/oil leaks, and verify safe flue operation." },
    ],
    faq: [
      { q: "My boiler isn't firing — what should I check first?", a: "Verify the thermostat is set to heat above current room temp. Check the circuit breaker. For older boilers, check the pilot light. Check the fuel shutoff valve near the unit is open (handle parallel to the pipe). If none of this helps, call us." },
      { q: "Is a no-heat call an emergency?", a: "Yes — especially in winter. Call Dave! treats no-heat calls with priority dispatch. Call 301-555-1234 any time." },
      { q: "How long do boilers last?", a: "Well-maintained boilers last 20–30 years. Furnaces average 15–20 years. Regular annual tune-ups are the most important factor in longevity." },
      { q: "Do you work on oil heating systems?", a: "Yes. Call Dave! services oil boilers, oil furnaces, and oil storage tanks throughout Lanham and Prince George's County." },
      { q: "My radiators heat unevenly — some are hot, some cold. Why?", a: "Usually an air lock in the system (steam/one-pipe systems) or a zone valve issue (hot water systems). Bleeding the radiators often resolves it for hot water systems. Call us if the problem persists." },
    ],
  },

  "hvac-maintenance": {
    name: "HVAC Maintenance Plans",
    icon: Settings,
    title: "HVAC Maintenance Plans in Lanham, MD | Call Dave! Emergency HVAC Services",
    description: "Customized HVAC maintenance contracts for Lanham and Prince George's County homes, businesses & property managers. AC & heating tune-ups, priority service, filter programs. Call 301-555-1234.",
    badge: "HVAC Maintenance & Service Contracts",
    heroLine1: "Prevent the Problem",
    heroLine2: "Before It Happens.",
    heroSub: "Call Dave! maintenance plans cover your HVAC system year-round — spring AC tune-ups, fall heating check-ups, and priority response when you need it most.",
    intro: "The most expensive HVAC repairs are the ones that could have been prevented. Call Dave! offers customized maintenance plans for residential homeowners, commercial properties, and property management portfolios across Lanham and Prince George's County. Our maintenance contracts include seasonal tune-ups, priority scheduling, discounted labor on repairs, and detailed service records — so you always know the condition of every system we maintain.",
    offers: [
      "Spring AC tune-up (coil cleaning, refrigerant check, electrical inspection)",
      "Fall heating tune-up (boiler/furnace service, safety check)",
      "Filter replacement program",
      "Priority scheduling for contract customers",
      "Discounted labor rates on repairs",
      "Detailed service documentation for each visit",
    ],
    signs: [
      "HVAC system hasn't been serviced in over a year",
      "Recurring breakdowns that seem to catch you off-guard",
      "Property management portfolio needing consistent service",
      "Manufacturer warranty requiring annual maintenance",
      "Rising energy bills without a change in usage",
    ],
    process: [
      { n: "01", title: "Custom Contract Design", body: "We assess your system(s), discuss your needs, and build a contract that fits — single home or multi-property portfolio." },
      { n: "02", title: "Spring AC Tune-Up", body: "Before cooling season: coil cleaning, refrigerant check, filter replacement, electrical inspection, thermostat calibration." },
      { n: "03", title: "Fall Heating Tune-Up", body: "Before heating season: boiler/furnace service, combustion safety check, heat exchanger inspection, controls verification." },
      { n: "04", title: "Priority Response", body: "Contract customers receive priority scheduling for repairs and access to our fastest dispatch during peak seasons." },
    ],
    faq: [
      { q: "What's included in a maintenance visit?", a: "A full tune-up includes coil cleaning, refrigerant check (AC), filter replacement, electrical connection inspection, thermostat calibration, lubrication of moving parts, and a written report of system condition." },
      { q: "How much does a maintenance plan cost?", a: "Plans vary based on system type, number of units, and property type. Contact us for a custom quote — residential plans start at competitive rates, and property management packages are discounted by volume." },
      { q: "Do maintenance plans cover repairs?", a: "Plans include the tune-up visits. Repairs are discounted for contract customers. Major part replacements are quoted separately and upfront." },
      { q: "Do you offer maintenance plans for commercial and multi-unit properties?", a: "Yes. Call Dave! builds maintenance contracts for property managers and commercial accounts across Prince George's County — single building or full portfolio." },
      { q: "Do you manage portfolios for property managers?", a: "Absolutely. We maintain portfolios across Lanham and Prince George's County — tracking service history, flagging aging equipment, and providing priority response across all properties." },
    ],
  },

  "emergency-hvac": {
    name: "Emergency HVAC",
    icon: Siren,
    title: "24/7 Emergency HVAC in Lanham, MD | Call Dave! Emergency HVAC Services",
    description: "24/7 emergency HVAC service in Lanham, MD and Prince George's County. AC failure, no heat, boiler emergencies — fast dispatch, licensed techs. Call 301-555-1234.",
    badge: "24/7 Emergency HVAC Dispatch · PG County, MD",
    heroLine1: "HVAC Emergency?",
    heroLine2: "We Come to You.",
    heroSub: "Broken AC in August. No heat in January. Call Dave! is available 24 hours a day, 7 days a week across Lanham and Prince George's County — because comfort emergencies don't follow a schedule.",
    intro: "HVAC emergencies are real emergencies — a Maryland summer without air conditioning or a January night without heat can be dangerous, not just uncomfortable. Call Dave! provides 24/7 emergency HVAC service throughout Lanham and Prince George's County. We screen every after-hours call with care, dispatch fast, and arrive with parts on the truck to resolve most emergencies the same night.",
    offers: [
      "Emergency AC repair — same day/night response",
      "Emergency heat restoration for boilers and furnaces",
      "After-hours refrigerant leak response",
      "Emergency thermostat and controls repair",
      "Commercial HVAC emergency response",
      "Emergency chiller and rooftop unit service",
    ],
    signs: [
      "AC completely failed during extreme heat",
      "No heat during extreme cold weather",
      "Boiler leaking water or making alarming noises",
      "Strong burning smell from HVAC equipment",
      "Complete loss of heating or cooling in a commercial space",
    ],
    process: [
      { n: "01", title: "Call or Book", body: "Call 301-555-1234 any time. After 3pm, our emergency line connects you to a live team member immediately." },
      { n: "02", title: "We Screen & Confirm", body: "We ask about the nature of the emergency, confirm urgency, and make sure you know this is an after-hours service with emergency rate." },
      { n: "03", title: "Dispatch & Confirm", body: "A licensed Call Dave! tech is dispatched immediately. You get SMS and email confirmation." },
      { n: "04", title: "Restore Comfort Tonight", body: "Our tech arrives, diagnoses and resolves the emergency, and confirms your system is stable before leaving." },
    ],
    faq: [
      { q: "How quickly can you respond to an HVAC emergency in Lanham?", a: "We dispatch across Lanham and Prince George's County and aim for fast response. Call 301-555-1234 for current availability — we always aim to have someone at your door as quickly as possible." },
      { q: "Is there an extra charge for after-hours HVAC service?", a: "Yes — emergency slots after 3pm carry a higher rate. We're transparent about this upfront before any work begins." },
      { q: "Is a broken AC in summer an emergency?", a: "In Maryland summer heat, yes — especially for the elderly, infants, or people with health conditions. We treat AC failures during heat waves with full emergency priority." },
      { q: "What should I do while waiting for the HVAC tech?", a: "For AC failure: keep blinds closed, use fans, move to the coolest room. For heat failure: use space heaters safely if available, keep interior doors closed to retain warmth." },
      { q: "Do you handle commercial HVAC emergencies?", a: "Yes. Call Dave! responds to commercial HVAC emergencies — restaurants, offices, retail, multi-unit buildings — across Prince George's County." },
    ],
  },

  "chiller-systems": {
    name: "Chiller Systems",
    icon: Wind,
    title: "Chiller Installation & Service in Lanham, MD | Call Dave! Emergency HVAC Services",
    description: "Commercial chiller installation, maintenance and repair in Lanham, MD and Prince George's County. Water-cooled, air-cooled, and absorption chillers. Call 301-555-1234.",
    badge: "Commercial Chiller Specialists · PG County, MD",
    heroLine1: "Chiller Down?",
    heroLine2: "We Handle It.",
    heroSub: "Call Dave! provides commercial chiller installation, service, and emergency repair across Prince George's County — keeping commercial properties and facilities cool year-round.",
    intro: "Commercial cooling systems require a different level of expertise than residential HVAC. Call Dave!'s licensed technicians specialize in commercial chiller systems — from water-cooled and air-cooled chillers to absorption units and associated cooling towers. We provide installation, preventive maintenance, and emergency repair service for commercial properties, office buildings, and property management portfolios across Lanham and Prince George's County.",
    offers: [
      "Water-cooled and air-cooled chiller installation",
      "Chiller preventive maintenance and inspection",
      "Emergency chiller repair and diagnostics",
      "Cooling tower service and treatment",
      "Chiller controls and automation service",
      "Commercial refrigerant management",
    ],
    signs: [
      "Chiller not reaching set-point temperatures",
      "Unusual refrigerant system pressures",
      "Condenser or evaporator tube scaling or fouling",
      "Controls showing fault codes or alarms",
      "Increased energy consumption without load change",
    ],
    process: [
      { n: "01", title: "System Assessment", body: "We evaluate system pressures, temperatures, refrigerant charge, and mechanical condition to diagnose the issue." },
      { n: "02", title: "Maintenance or Repair Plan", body: "We provide a detailed scope of work with upfront pricing before any maintenance or repair begins." },
      { n: "03", title: "Execute the Work", body: "Our licensed commercial HVAC technicians complete the work to manufacturer spec and industry standards." },
      { n: "04", title: "Performance Verification", body: "We verify the system reaches proper operating parameters and document all work with service records." },
    ],
    faq: [
      { q: "Do you service chillers for commercial properties in Prince George's County?", a: "Yes. Call Dave! services commercial chillers across Lanham and Prince George's County for office buildings and large commercial properties." },
      { q: "What chiller brands do you service?", a: "We service all major brands including Carrier, Trane, York, Daikin, McQuay, and Climacool, among others." },
      { q: "How often do commercial chillers need maintenance?", a: "At minimum, an annual comprehensive inspection and service. For high-use commercial systems, semi-annual or quarterly maintenance is recommended." },
      { q: "Do you handle cooling tower service as well?", a: "Yes. Cooling towers are part of the chiller system — we service both together for integrated commercial cooling maintenance." },
      { q: "Can you handle chiller emergencies 24/7?", a: "Yes. Call Dave! provides 24/7 emergency commercial HVAC service including chiller emergencies. Call 301-555-1234 any time." },
    ],
  },

  "water-source": {
    name: "Water Source HVAC",
    icon: Droplets,
    title: "Water Source Heat Pump Service in Lanham, MD | Call Dave! Emergency HVAC Services",
    description: "Water source heat pump installation, service & repair in Lanham, MD and Prince George's County. Residential and commercial WSHP systems. Call 301-555-1234.",
    badge: "Water Source HVAC Specialists",
    heroLine1: "Water Source System",
    heroLine2: "Needs Service?",
    heroSub: "Call Dave! installs and services water source heat pump systems for residential and commercial properties throughout Lanham and Prince George's County.",
    intro: "Water source heat pump systems provide highly efficient heating and cooling by transferring heat to and from a water loop rather than outdoor air. These systems are common in multi-family buildings, commercial properties, and some residential applications in the Prince George's County area. Call Dave!'s licensed technicians are experienced with WSHP systems — installation, maintenance, repair, and emergency service — for all property types.",
    offers: [
      "Water source heat pump installation & replacement",
      "WSHP unit service and maintenance",
      "Loop temperature and flow diagnosis",
      "Refrigerant service for water source systems",
      "Cooling tower and boiler interface service",
      "Multi-unit building WSHP portfolio management",
    ],
    signs: [
      "Unit not heating or cooling to set point",
      "Unusual loop water temperatures",
      "Water source unit making noise or vibrating",
      "High energy bills in a water source building",
      "Unit cycling on and off rapidly",
    ],
    process: [
      { n: "01", title: "System Diagnosis", body: "We check refrigerant charge, water temperatures, flow rates, and electrical components specific to water source systems." },
      { n: "02", title: "Loop Assessment", body: "We verify that the building loop is delivering proper water temperature and flow — critical for WSHP performance." },
      { n: "03", title: "Repair or Maintain", body: "Whether it's a refrigerant issue, controls failure, or water loop problem, we resolve it with WSHP-specific expertise." },
      { n: "04", title: "Document & Report", body: "All work is documented with system readings before and after — essential for property management record-keeping." },
    ],
    faq: [
      { q: "What is a water source heat pump?", a: "A water source heat pump uses a water loop (instead of outdoor air) as the heat exchange medium. They're common in multi-family buildings and commercial properties in the Prince George's County area and are highly energy efficient." },
      { q: "Do you service water source systems in apartment buildings?", a: "Yes. Call Dave! manages WSHP service for multi-unit residential buildings and commercial properties throughout Lanham and Prince George's County." },
      { q: "How often should water source heat pumps be serviced?", a: "Annually at minimum — ideally twice per year. The water loop infrastructure (cooling towers, boilers) should also be checked as part of the overall system." },
      { q: "Do you handle the building loop as well as individual units?", a: "Yes. We service individual units and can evaluate the overall loop system including cooling towers and heat rejection equipment." },
      { q: "Can you help property managers maintain all units in a building?", a: "Absolutely. We offer portfolio maintenance contracts that cover every unit in a building — tracking service history and flagging units approaching end of life." },
    ],
  },
} as const;

type ServiceSlug = keyof typeof SERVICES_DATA;

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const svc = SERVICES_DATA[params.slug as ServiceSlug] ?? null;
    if (!svc) throw notFound();
    return { svc, slug: params.slug as ServiceSlug };
  },
  head: ({ loaderData }) => {
    if (!loaderData?.svc) return {};
    const { svc } = loaderData;
    return {
      meta: [
        { title: svc.title },
        { name: "description", content: svc.description },
        { property: "og:title", content: svc.title },
        { property: "og:description", content: svc.description },
        { property: "og:type", content: "website" },
        { name: "robots", content: "index, follow" },
      ],
    };
  },
  component: ServicePage,
});

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-border rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between px-5 py-4 text-left font-semibold text-charcoal hover:bg-secondary/50 transition"
      >
        <span>{q}</span>
        {open ? <ChevronUp className="size-4 text-turquoise shrink-0" /> : <ChevronDown className="size-4 text-turquoise shrink-0" />}
      </button>
      {open && <div className="px-5 pb-4 text-charcoal/80 text-sm leading-relaxed">{a}</div>}
    </div>
  );
}

function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

function buildSchemas(svc: (typeof SERVICES_DATA)[ServiceSlug]) {
  const localBusiness = {
    "@context": "https://schema.org",
    "@type": "HVACBusiness",
    name: "Call Dave! Emergency HVAC Services",
    telephone: "+13015551234",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Lanham",
      addressRegion: "MD",
      postalCode: "20706",
      addressCountry: "US",
    },
    openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"], opens: "00:00", closes: "23:59" }],
    priceRange: "$$",
    areaServed: ["Prince George's County MD", "Lanham MD", "Bowie MD", "Upper Marlboro MD", "College Park MD", "Hyattsville MD"],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: svc.faq.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: svc.name,
    provider: { "@type": "HVACBusiness", name: "Call Dave! Emergency HVAC Services" },
    areaServed: { "@type": "City", name: "Lanham" },
    description: svc.description,
  };

  return { localBusiness, faqSchema, serviceSchema };
}

function ServicePage() {
  const { svc } = Route.useLoaderData();
  const Icon = svc.icon;
  const schemas = buildSchemas(svc);

  return (
    <div className="min-h-screen bg-background text-charcoal">
      <JsonLd data={schemas.localBusiness} />
      <JsonLd data={schemas.faqSchema} />
      <JsonLd data={schemas.serviceSchema} />

      <SiteHeader bookHref="/#book-service" />

      {/* Service Hero */}
      <section className="bg-charcoal py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-turquoise/10 via-transparent to-transparent" />
        <div className="relative max-w-7xl mx-auto px-5 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 text-turquoise text-xs font-semibold tracking-[0.2em] uppercase mb-5">
              <Icon className="size-4" /> {svc.badge}
            </span>
            <h1 className="font-display text-4xl md:text-6xl font-semibold text-white leading-[1.05] mb-5">
              {svc.heroLine1} <span className="text-turquoise">{svc.heroLine2}</span>
            </h1>
            <p className="text-xl text-white/75 leading-relaxed mb-8 max-w-2xl">{svc.heroSub}</p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="/#book-service"
                className="group bg-turquoise text-white font-semibold px-7 py-4 rounded-xl flex items-center justify-center gap-2 hover:opacity-90 shadow-turquoise transition">
                <Calendar className="size-5" /> Book a Service
                <ArrowRight className="size-4 group-hover:translate-x-1 transition" />
              </a>
              <a href={`tel:${PHONE}`}
                className="bg-transparent border-2 border-white text-white font-semibold px-7 py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-white hover:text-charcoal transition">
                <Phone className="size-5 text-turquoise" /> {PHONE}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <div className="bg-white border-b border-border">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-4 flex flex-wrap gap-6">
          {["Licensed & Insured", "Prince George's County, MD", "Open 24 Hours", "Same-Day Service", "No Hidden Fees"].map((t) => (
            <span key={t} className="flex items-center gap-2 text-sm text-charcoal/80 font-medium">
              <CheckCircle2 className="size-4 text-turquoise" /> {t}
            </span>
          ))}
        </div>
      </div>

      {/* Intro */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 grid lg:grid-cols-2 gap-14 items-start">
          <Reveal>
            <div>
              <p className="text-turquoise text-xs font-semibold tracking-[0.2em] uppercase mb-3">About This Service</p>
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-charcoal mb-5">{svc.name} by Call Dave!</h2>
              <p className="text-lg text-charcoal/75 leading-relaxed">{svc.intro}</p>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="bg-secondary/40 rounded-2xl p-7 border border-border">
              <p className="text-xs font-semibold text-charcoal/60 uppercase tracking-wider mb-4">What's Included</p>
              <ul className="space-y-3">
                {svc.offers.map((o) => (
                  <li key={o} className="flex items-start gap-3 text-charcoal/85">
                    <CheckCircle2 className="size-4 text-turquoise shrink-0 mt-0.5" />
                    <span>{o}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Warning Signs */}
      <section className="py-20 bg-secondary/40">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto mb-12">
              <p className="text-turquoise text-xs font-semibold tracking-[0.2em] uppercase mb-3">Warning Signs</p>
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-charcoal">Do You Need {svc.name}?</h2>
            </div>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
            {svc.signs.map((sign, i) => (
              <Reveal key={sign} delay={i * 60}>
                <div className="bg-white rounded-xl border border-border p-5 flex items-start gap-3">
                  <AlertTriangle className="size-5 text-turquoise shrink-0 mt-0.5" />
                  <span className="text-sm text-charcoal/85">{sign}</span>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <div className="mt-10 text-center">
              <p className="text-muted-foreground mb-4">Recognizing any of these? Don't wait — call us now.</p>
              <a href={`tel:${PHONE}`}
                className="bg-turquoise text-white font-semibold px-7 py-3.5 rounded-xl inline-flex items-center gap-2 hover:opacity-90 shadow-turquoise transition">
                <Phone className="size-4" /> Call {PHONE}
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto mb-12">
              <p className="text-turquoise text-xs font-semibold tracking-[0.2em] uppercase mb-3">Our Process</p>
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-charcoal">How Call Dave! Gets It Done</h2>
            </div>
          </Reveal>
          <div className="grid md:grid-cols-4 gap-6">
            {svc.process.map((s, i) => (
              <Reveal key={s.n} delay={i * 100}>
                <div className="text-center bg-secondary/40 rounded-2xl p-7 border border-border">
                  <div className="size-16 mx-auto rounded-full bg-white border-2 border-turquoise flex items-center justify-center font-display text-xl font-bold text-turquoise mb-4 shadow-sm">
                    {s.n}
                  </div>
                  <h3 className="font-display text-lg font-semibold text-charcoal mb-2">{s.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{s.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why Call Dave! */}
      <section className="py-20 bg-charcoal">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
          <Reveal>
            <div>
              <p className="text-turquoise text-xs font-semibold tracking-[0.2em] uppercase mb-3">Why Call Dave!</p>
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-white mb-5">Prince George's County's Trusted Emergency HVAC Team</h2>
              <p className="text-white/70 leading-relaxed mb-6">
                Call Dave! is based in Lanham, MD and serves Prince George's County — Bowie, Upper Marlboro, College Park, Hyattsville, Greenbelt, and everywhere in between. We're licensed, insured, and available 24 hours a day, 7 days a week.
              </p>
              <ul className="space-y-3">
                {["Licensed & fully insured", "Same-day and emergency service available", "Upfront pricing — no surprises on your invoice", "SMS & email confirmation on every booking", "Local, PG County-based HVAC team"].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-white/80 text-sm">
                    <CheckCircle2 className="size-4 text-turquoise shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "24/7", sub: "Emergency Service" },
                { label: "5★", sub: "Google Rated" },
                { label: "PG County", sub: "Service Area" },
                { label: "Same Day", sub: "Appointments" },
              ].map((stat) => (
                <div key={stat.label} className="bg-turquoise/10 border border-turquoise/30 rounded-2xl p-6 text-center">
                  <p className="font-display text-3xl font-bold text-turquoise mb-1">{stat.label}</p>
                  <p className="text-white/70 text-sm">{stat.sub}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-5 lg:px-8">
          <Reveal>
            <div className="text-center mb-12">
              <p className="text-turquoise text-xs font-semibold tracking-[0.2em] uppercase mb-3">Common Questions</p>
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-charcoal">{svc.name} FAQ</h2>
            </div>
          </Reveal>
          <div className="space-y-3">
            {svc.faq.map((item) => (
              <Reveal key={item.q}>
                <FaqItem q={item.q} a={item.a} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Local Service Area */}
      <section className="py-16 bg-secondary/40">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 text-center">
          <Reveal>
            <p className="text-turquoise text-xs font-semibold tracking-[0.2em] uppercase mb-3">Service Area</p>
            <h2 className="font-display text-2xl md:text-3xl font-semibold text-charcoal mb-4">
              {svc.name} — Lanham & Prince George's County
            </h2>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Call Dave! provides {svc.name.toLowerCase()} services throughout {AREA} — and everywhere in between across Prince George's County.
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              {["Lanham", "Bowie", "Upper Marlboro", "College Park", "Hyattsville", "Greenbelt", "Landover", "Riverdale Park", "Beltsville", "Laurel"].map((city) => (
                <span key={city} className="inline-flex items-center gap-1.5 bg-white border border-border px-4 py-2 rounded-full text-sm text-charcoal font-medium">
                  <MapPin className="size-3 text-turquoise" /> {city}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-charcoal relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-turquoise/10 via-transparent to-transparent" />
        <div className="relative max-w-3xl mx-auto px-5 lg:px-8 text-center">
          <Reveal>
            <h2 className="font-display text-4xl md:text-5xl font-semibold text-white mb-4 leading-tight">
              Ready to Book Your <span className="text-turquoise">{svc.name}?</span>
            </h2>
            <p className="text-white/75 text-lg mb-8">Schedule online or give us a call — same-day service across Lanham and Prince George's County.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-6">
              <a href={GHL_BOOKING_URL}
                className="bg-turquoise text-white font-semibold px-8 py-4 rounded-xl inline-flex items-center justify-center gap-2 hover:opacity-90 shadow-turquoise transition">
                <Calendar className="size-5" /> Book Online
              </a>
              <a href={`tel:${PHONE}`}
                className="bg-transparent border-2 border-white text-white font-semibold px-8 py-4 rounded-xl inline-flex items-center justify-center gap-2 hover:bg-white hover:text-charcoal transition">
                <Phone className="size-5" /> {PHONE}
              </a>
            </div>
            <p className="text-white/50 text-sm">Licensed. Insured. Open 24 Hours. Lanham, MD 20706.</p>
          </Reveal>
        </div>
      </section>

      <SiteFooter />
      <VoiceWidget />
    </div>
  );
}
