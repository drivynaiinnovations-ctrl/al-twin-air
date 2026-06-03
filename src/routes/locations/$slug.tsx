import { createFileRoute, notFound } from "@tanstack/react-router";
import { Phone, MapPin, CheckCircle2, ArrowRight, Calendar, ShieldCheck, Clock, Star, ChevronDown } from "lucide-react";
import { useState } from "react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";

const PHONE = "202-388-3888";
const EMAIL = "alstwinair.llc@gmail.com";

interface LocationData {
  name: string;
  state: string;
  county: string;
  zip: string;
  title: string;
  description: string;
  badge: string;
  heroLine1: string;
  heroLine2: string;
  heroSub: string;
  intro: string;
  nearbyAreas: string[];
  faq: { q: string; a: string }[];
}

type LocationSlug =
  | "washington-dc"
  | "silver-spring"
  | "bethesda"
  | "college-park"
  | "hyattsville"
  | "rockville"
  | "bowie"
  | "upper-marlboro"
  | "arlington"
  | "alexandria";

const LOCATIONS_DATA: Record<LocationSlug, LocationData> = {
  "washington-dc": {
    name: "Washington",
    state: "DC",
    county: "Washington DC",
    zip: "20002",
    title: "HVAC & Plumbing in Washington DC | Al's Twin Air, LLC",
    description: "Licensed HVAC and plumbing services in Washington DC. AC repair, heating, boilers, drain cleaning, water heaters, 24/7 emergency. Call 202-388-3888.",
    badge: "Washington, DC · Home Base · 24/7",
    heroLine1: "Washington DC's",
    heroLine2: "HVAC & Plumbing Team.",
    heroSub: "Al's Twin Air is based in Washington, DC — HVAC, plumbing, boilers, and 24/7 emergency service for homes, businesses, and property portfolios across the District.",
    intro: "Al's Twin Air, LLC calls Washington, DC home. We know the city's unique mix of historic row houses, modern condos, and commercial properties — and the HVAC and plumbing challenges they bring. Whether you're dealing with a failing boiler in a Capitol Hill row house, a broken AC in a Navy Yard apartment, or a plumbing emergency in a property you manage, we're already in your neighborhood.",
    nearbyAreas: ["Silver Spring", "Bethesda", "Hyattsville", "Rockville", "Arlington", "Alexandria"],
    faq: [
      { q: "Do you offer HVAC and plumbing service in Washington DC?", a: "Yes — Al's Twin Air, LLC is based at 1914 Benning Road NE, Washington DC 20002. We serve residential, commercial, and property management customers across all DC neighborhoods." },
      { q: "Can you handle DC row house boilers?", a: "Absolutely. DC row houses frequently use hot water boilers and radiator systems. Our technicians service all boiler types including gas, oil, and combination systems common throughout the District." },
      { q: "Do you service government buildings and commercial properties in DC?", a: "Yes. Al's Twin Air has experience with government facilities, multi-unit residential, and commercial properties. Our technicians are vetted and background-checked." },
      { q: "Do you offer 24/7 emergency HVAC and plumbing in DC?", a: "Yes — 24 hours a day, 7 days a week. Call 202-388-3888 any time for emergency dispatch across Washington, DC." },
      { q: "Do you provide property management HVAC and plumbing services in DC?", a: "Yes. We maintain portfolios for property managers across DC — maintenance contracts, priority response, and detailed service documentation for every property." },
    ],
  },
  "silver-spring": {
    name: "Silver Spring",
    state: "MD",
    county: "Montgomery County",
    zip: "20901",
    title: "HVAC & Plumbing in Silver Spring, MD | Al's Twin Air, LLC",
    description: "Licensed HVAC and plumbing services in Silver Spring, MD. AC repair, heating, drain cleaning, water heaters, 24/7 emergency service. Call 202-388-3888.",
    badge: "Silver Spring, MD · Montgomery County",
    heroLine1: "Silver Spring HVAC",
    heroLine2: "& Plumbing Done Right.",
    heroSub: "Al's Twin Air serves Silver Spring with licensed HVAC and plumbing technicians — same-day service, 24/7 emergency dispatch, upfront pricing.",
    intro: "Silver Spring is one of the most dynamic communities in the DC Metro area, with a mix of garden apartments, single-family homes, and commercial properties. Al's Twin Air brings the full scope of HVAC and plumbing expertise to Silver Spring — from seasonal AC tune-ups and boiler repairs to emergency drain clearing and water heater replacement.",
    nearbyAreas: ["Washington DC", "Takoma Park", "Wheaton", "Hyattsville", "Bethesda"],
    faq: [
      { q: "Do you serve Silver Spring, MD for HVAC and plumbing?", a: "Yes. Al's Twin Air serves all of Silver Spring, MD including residential neighborhoods and commercial properties. Call 202-388-3888 for same-day and emergency service." },
      { q: "Can you repair AC units in Silver Spring apartments?", a: "Yes. We service split systems, window-unit infrastructure, and central air systems in apartments and condos throughout Silver Spring." },
      { q: "Do you offer emergency plumbing in Silver Spring?", a: "Yes — 24/7. Burst pipes, drain backups, water heater failures — call 202-388-3888 any time." },
      { q: "Do you handle boiler service in Silver Spring?", a: "Yes. Many Silver Spring homes use boiler and radiator systems. Our technicians service, repair, and replace all boiler types." },
      { q: "Can you service HVAC for a multi-unit building in Silver Spring?", a: "Absolutely. We handle HVAC for apartment buildings and commercial properties, including maintenance contracts and emergency response." },
    ],
  },
  "bethesda": {
    name: "Bethesda",
    state: "MD",
    county: "Montgomery County",
    zip: "20814",
    title: "HVAC & Plumbing in Bethesda, MD | Al's Twin Air, LLC",
    description: "Licensed HVAC and plumbing services in Bethesda, MD. AC repair, heating & boilers, drain cleaning, leak detection, emergency service. Call 202-388-3888.",
    badge: "Bethesda, MD · Montgomery County",
    heroLine1: "Bethesda's Trusted",
    heroLine2: "HVAC & Plumbing.",
    heroSub: "Al's Twin Air serves Bethesda homeowners and property managers with licensed HVAC and plumbing — same-day availability and 24/7 emergency response.",
    intro: "Bethesda's mix of luxury homes, mid-century ranches, and high-rise condos demands HVAC and plumbing expertise that covers a wide range of systems. Al's Twin Air provides the full spectrum — from chiller systems in commercial properties to boiler repair in older Bethesda homes — with the professional standard and prompt response the community expects.",
    nearbyAreas: ["Chevy Chase", "Rockville", "Silver Spring", "Washington DC", "Potomac"],
    faq: [
      { q: "Do you provide HVAC and plumbing in Bethesda, MD?", a: "Yes. Al's Twin Air serves Bethesda and Montgomery County with full HVAC and plumbing services — residential and commercial. Call 202-388-3888." },
      { q: "Do you service high-rise and condo HVAC in Bethesda?", a: "Yes. We service fan coil units, water source heat pumps, and central systems common in Bethesda high-rises and condominiums." },
      { q: "Can you handle a plumbing emergency in Bethesda?", a: "Yes — 24/7 emergency dispatch to Bethesda for burst pipes, flooding, drain backups, and heating emergencies." },
      { q: "Do you offer HVAC maintenance contracts in Bethesda?", a: "Yes. Our maintenance contracts cover seasonal tune-ups, priority scheduling, and discounted repair rates — ideal for Bethesda homeowners and property managers." },
      { q: "Do you work on older Bethesda homes with original HVAC and plumbing?", a: "Absolutely. We regularly service homes with older boiler systems, galvanized plumbing, and legacy HVAC equipment throughout Bethesda." },
    ],
  },
  "college-park": {
    name: "College Park",
    state: "MD",
    county: "Prince George's County",
    zip: "20740",
    title: "HVAC & Plumbing in College Park, MD | Al's Twin Air, LLC",
    description: "Licensed HVAC and plumbing services in College Park, MD. AC repair, heating, drain cleaning, water heaters, 24/7 emergency. Call 202-388-3888.",
    badge: "College Park, MD · Prince George's County",
    heroLine1: "College Park HVAC",
    heroLine2: "& Plumbing Experts.",
    heroSub: "Al's Twin Air serves College Park and Prince George's County with licensed HVAC and plumbing — fast response, transparent pricing, 24/7 emergency service.",
    intro: "College Park's mix of student housing, single-family homes, and commercial properties creates a wide range of HVAC and plumbing needs. Al's Twin Air serves College Park with the same professional standard we bring across the DC Metro — quick response, licensed technicians, and full-service HVAC and plumbing under one roof.",
    nearbyAreas: ["Hyattsville", "Greenbelt", "Beltsville", "Lanham", "Berwyn Heights"],
    faq: [
      { q: "Do you serve College Park, MD for HVAC and plumbing?", a: "Yes. Al's Twin Air serves College Park and the surrounding Prince George's County area. Call 202-388-3888 for same-day and emergency service." },
      { q: "Do you service rental properties in College Park?", a: "Yes. We service rental properties and work with property managers throughout College Park — HVAC, plumbing, and maintenance contracts available." },
      { q: "Can you fix a broken AC in College Park fast?", a: "Yes. We offer same-day AC repair throughout College Park. Call early for the best availability." },
      { q: "Do you offer emergency plumbing in College Park?", a: "Yes — 24/7 emergency plumbing dispatch to College Park and surrounding areas. Call 202-388-3888 any time." },
      { q: "Do you service commercial properties in College Park?", a: "Yes. We handle HVAC and plumbing for commercial properties, restaurants, and office buildings in College Park." },
    ],
  },
  "hyattsville": {
    name: "Hyattsville",
    state: "MD",
    county: "Prince George's County",
    zip: "20781",
    title: "HVAC & Plumbing in Hyattsville, MD | Al's Twin Air, LLC",
    description: "Licensed HVAC and plumbing services in Hyattsville, MD. AC repair, heating, drain cleaning, water heaters, 24/7 emergency. Call 202-388-3888.",
    badge: "Hyattsville, MD · Prince George's County",
    heroLine1: "Hyattsville HVAC",
    heroLine2: "& Plumbing — Done.",
    heroSub: "Al's Twin Air serves Hyattsville with licensed HVAC and plumbing — fast, professional, and available around the clock for emergencies.",
    intro: "Hyattsville sits right at the DC border, making it one of the closest and most accessible communities we serve. Al's Twin Air brings the full range of HVAC and plumbing services to Hyattsville — from routine maintenance to emergency callouts — with the speed and professionalism residents expect when they're just minutes from the District.",
    nearbyAreas: ["Bladensburg", "Langley Park", "College Park", "Mount Rainier", "Washington DC"],
    faq: [
      { q: "Do you serve Hyattsville, MD for HVAC and plumbing?", a: "Yes. Al's Twin Air serves Hyattsville and surrounding Prince George's County communities. Call 202-388-3888 for same-day and emergency service." },
      { q: "How fast can you respond to an emergency in Hyattsville?", a: "Hyattsville is very close to our DC base, so we typically have fast response times. Call 202-388-3888 for current availability." },
      { q: "Do you service apartments and multi-family buildings in Hyattsville?", a: "Yes. We handle HVAC and plumbing for multi-family and mixed-use buildings throughout Hyattsville." },
      { q: "Can you replace a water heater in Hyattsville same day?", a: "In most cases, yes — call early and we can often complete a water heater replacement by the evening." },
      { q: "Do you handle boiler service in Hyattsville?", a: "Yes. Many older Hyattsville homes use boiler systems. Our technicians service, repair, and replace all boiler types." },
    ],
  },
  "rockville": {
    name: "Rockville",
    state: "MD",
    county: "Montgomery County",
    zip: "20850",
    title: "HVAC & Plumbing in Rockville, MD | Al's Twin Air, LLC",
    description: "Licensed HVAC and plumbing services in Rockville, MD. AC repair, heating & boilers, drain cleaning, water heaters, emergency service. Call 202-388-3888.",
    badge: "Rockville, MD · Montgomery County",
    heroLine1: "Rockville's HVAC",
    heroLine2: "& Plumbing Pros.",
    heroSub: "Al's Twin Air serves Rockville and Montgomery County with licensed HVAC and plumbing — same-day service, maintenance contracts, 24/7 emergency response.",
    intro: "Rockville is one of Montgomery County's largest cities, with a diverse range of residential homes and major commercial properties. Al's Twin Air serves Rockville with the full scope of HVAC and plumbing services — from split system installations and boiler replacements to drain cleaning and leak detection — backed by 24/7 availability.",
    nearbyAreas: ["Gaithersburg", "Germantown", "Bethesda", "Silver Spring", "North Bethesda"],
    faq: [
      { q: "Do you provide HVAC and plumbing service in Rockville, MD?", a: "Yes. Al's Twin Air serves Rockville and all of Montgomery County. Call 202-388-3888 for residential and commercial service." },
      { q: "Do you offer HVAC maintenance contracts in Rockville?", a: "Yes. Our maintenance plans cover spring AC tune-ups, fall heating check-ups, filter programs, and priority response for Rockville homes and businesses." },
      { q: "Can you service commercial HVAC in Rockville?", a: "Yes. We service commercial HVAC systems including rooftop units, chiller systems, and water source heat pumps for Rockville commercial properties." },
      { q: "Do you offer emergency plumbing and HVAC in Rockville?", a: "Yes — 24/7 emergency service for HVAC and plumbing throughout Rockville and Montgomery County." },
      { q: "Do you handle property management HVAC and plumbing in Rockville?", a: "Yes. We maintain portfolios for property managers in Rockville — covering HVAC, plumbing, and service documentation across all properties." },
    ],
  },
  "bowie": {
    name: "Bowie",
    state: "MD",
    county: "Prince George's County",
    zip: "20715",
    title: "HVAC & Plumbing in Bowie, MD | Al's Twin Air, LLC",
    description: "Licensed HVAC and plumbing services in Bowie, MD. AC repair, heating, drain cleaning, water heaters, 24/7 emergency. Call 202-388-3888.",
    badge: "Bowie, MD · Prince George's County",
    heroLine1: "Bowie HVAC",
    heroLine2: "& Plumbing — Fast.",
    heroSub: "Al's Twin Air serves Bowie homeowners and businesses with licensed HVAC and plumbing — same-day service, 24/7 emergency availability, upfront pricing.",
    intro: "Bowie is Prince George's County's largest city, with a wide range of residential and commercial properties. Al's Twin Air brings the full suite of HVAC and plumbing services to Bowie — from split system AC repair and heating tune-ups to drain cleaning and water heater replacement — with fast response and consistent professional quality.",
    nearbyAreas: ["Upper Marlboro", "Crofton", "Mitchellville", "Laurel", "College Park"],
    faq: [
      { q: "Do you serve Bowie, MD for HVAC and plumbing?", a: "Yes. Al's Twin Air serves all of Bowie, MD. Call 202-388-3888 for same-day and emergency service." },
      { q: "Can you fix AC in Bowie same day?", a: "Yes. We offer same-day AC repair throughout Bowie. Call us early for the best availability." },
      { q: "Do you offer 24/7 emergency HVAC and plumbing in Bowie?", a: "Yes. Call 202-388-3888 any time for emergency HVAC or plumbing dispatch in Bowie and surrounding areas." },
      { q: "Do you handle plumbing for new construction in Bowie?", a: "Yes. We handle plumbing installation, connection, and service for new and recently built homes throughout Bowie." },
      { q: "Do you service commercial HVAC in Bowie?", a: "Yes. We service commercial HVAC systems, rooftop units, and commercial plumbing for businesses in Bowie." },
    ],
  },
  "upper-marlboro": {
    name: "Upper Marlboro",
    state: "MD",
    county: "Prince George's County",
    zip: "20772",
    title: "HVAC & Plumbing in Upper Marlboro, MD | Al's Twin Air, LLC",
    description: "Licensed HVAC and plumbing services in Upper Marlboro, MD. AC repair, heating, drain cleaning, water heaters, 24/7 emergency. Call 202-388-3888.",
    badge: "Upper Marlboro, MD · Prince George's County",
    heroLine1: "Upper Marlboro HVAC",
    heroLine2: "& Plumbing.",
    heroSub: "Al's Twin Air serves Upper Marlboro and Prince George's County with licensed HVAC and plumbing — 24/7 emergency dispatch, same-day service, professional results.",
    intro: "Upper Marlboro is the Prince George's County seat, with a mix of established neighborhoods, newer developments, and government facilities. Al's Twin Air brings full-service HVAC and plumbing to Upper Marlboro — reliable, licensed, and available around the clock.",
    nearbyAreas: ["Bowie", "Largo", "Capitol Heights", "Kettering", "Brandywine"],
    faq: [
      { q: "Do you serve Upper Marlboro, MD for HVAC and plumbing?", a: "Yes. Al's Twin Air serves Upper Marlboro and surrounding Prince George's County communities." },
      { q: "How quickly can you respond to an HVAC emergency in Upper Marlboro?", a: "We dispatch fast from DC across the DC Metro. Call 202-388-3888 for current availability." },
      { q: "Do you service government facilities in Upper Marlboro?", a: "Yes. We service government and municipal facilities with vetted, background-checked technicians." },
      { q: "Can you replace a heating system in Upper Marlboro?", a: "Yes. We install and replace gas boilers, furnaces, and heat pumps throughout Upper Marlboro." },
      { q: "Do you offer plumbing service in Upper Marlboro neighborhoods?", a: "Yes. We serve all Upper Marlboro neighborhoods for drain cleaning, water heater service, pipe repair, and emergency plumbing." },
    ],
  },
  "arlington": {
    name: "Arlington",
    state: "VA",
    county: "Arlington County",
    zip: "22201",
    title: "HVAC & Plumbing in Arlington, VA | Al's Twin Air, LLC",
    description: "Licensed HVAC and plumbing services in Arlington, VA. AC repair, heating & boilers, drain cleaning, water heaters, emergency service. Call 202-388-3888.",
    badge: "Arlington, VA · Arlington County",
    heroLine1: "Arlington HVAC",
    heroLine2: "& Plumbing Experts.",
    heroSub: "Al's Twin Air crosses the river to serve Arlington, VA with licensed HVAC and plumbing — same-day service, emergency response, and maintenance contracts.",
    intro: "Arlington's dense mix of condos, row houses, apartments, and commercial properties creates demanding HVAC and plumbing needs. Al's Twin Air serves Arlington with the full range of services — from water source heat pump maintenance in high-rises to emergency AC repair in Clarendon or Ballston — with the fast response and professional quality the community expects.",
    nearbyAreas: ["Washington DC", "Alexandria", "Falls Church", "Crystal City", "Rosslyn"],
    faq: [
      { q: "Do you provide HVAC and plumbing service in Arlington, VA?", a: "Yes. Al's Twin Air serves Arlington, VA for residential and commercial HVAC and plumbing. Call 202-388-3888." },
      { q: "Do you service water source heat pumps in Arlington high-rises?", a: "Yes. We're experienced with WSHP systems common in Arlington condos and apartment buildings — service, maintenance, and repair." },
      { q: "Can you handle emergency HVAC in Arlington?", a: "Yes — 24/7 emergency HVAC and plumbing service in Arlington. Call 202-388-3888 any time." },
      { q: "Are you licensed to work in Virginia?", a: "Yes. Al's Twin Air holds the licenses required for HVAC and plumbing work in Virginia and carries full liability insurance on all jobs." },
      { q: "Do you offer maintenance contracts for Arlington property managers?", a: "Yes. We maintain HVAC and plumbing portfolios for property managers throughout Arlington — with priority response and service documentation." },
    ],
  },
  "alexandria": {
    name: "Alexandria",
    state: "VA",
    county: "Alexandria City",
    zip: "22301",
    title: "HVAC & Plumbing in Alexandria, VA | Al's Twin Air, LLC",
    description: "Licensed HVAC and plumbing services in Alexandria, VA. AC repair, heating & boilers, drain cleaning, water heaters, emergency service. Call 202-388-3888.",
    badge: "Alexandria, VA · Historic & Modern Properties",
    heroLine1: "Alexandria HVAC",
    heroLine2: "& Plumbing Done Right.",
    heroSub: "Al's Twin Air serves Alexandria, VA — from Old Town's historic townhomes to modern condos — with licensed HVAC and plumbing, same-day service, and 24/7 emergency response.",
    intro: "Alexandria's unique mix of historic Old Town townhomes and modern developments demands HVAC and plumbing expertise that spans generations of systems. Al's Twin Air serves Alexandria with the skill to handle both — from a boiler system in a 19th-century row house to a modern split system installation in a new condo — backed by professional service and 24/7 availability.",
    nearbyAreas: ["Arlington", "Washington DC", "Fairfax", "Mount Vernon", "Crystal City"],
    faq: [
      { q: "Do you serve Alexandria, VA for HVAC and plumbing?", a: "Yes. Al's Twin Air serves Alexandria, VA including Old Town, Del Ray, and surrounding neighborhoods. Call 202-388-3888." },
      { q: "Can you service HVAC in Old Town Alexandria historic homes?", a: "Yes. We work with older HVAC systems — boilers, radiators, and legacy forced-air — common in Old Town Alexandria's historic properties." },
      { q: "Do you offer emergency HVAC and plumbing in Alexandria?", a: "Yes — 24/7. Call 202-388-3888 any time for emergency service in Alexandria." },
      { q: "Are you licensed to work in Alexandria, VA?", a: "Yes. We hold the required Virginia licenses and carry full liability insurance for all work in Alexandria." },
      { q: "Can you maintain HVAC systems for Alexandria property managers?", a: "Yes. We offer maintenance contracts for property managers in Alexandria covering HVAC and plumbing across residential and commercial portfolios." },
    ],
  },
};

export const Route = createFileRoute("/locations/$slug")({
  loader: ({ params }) => {
    const loc = LOCATIONS_DATA[params.slug as LocationSlug] ?? null;
    if (!loc) throw notFound();
    return { loc, slug: params.slug as LocationSlug };
  },
  head: ({ loaderData }) => {
    if (!loaderData?.loc) return {};
    const { loc } = loaderData;
    return {
      meta: [
        { title: loc.title },
        { name: "description", content: loc.description },
        { property: "og:title", content: loc.title },
        { property: "og:description", content: loc.description },
        { name: "robots", content: "index, follow" },
      ],
    };
  },
  component: LocationPage,
});

function LocationPage() {
  const { loc, slug } = Route.useLoaderData();
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const ldLocalBusiness = {
    "@context": "https://schema.org",
    "@type": "HVACBusiness",
    name: "Al's Twin Air, LLC",
    description: `Licensed HVAC and plumbing serving ${loc.name}, ${loc.state} and ${loc.county}.`,
    telephone: "+12023883888",
    email: EMAIL,
    url: `https://ataservices1.com/locations/${slug}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: "1914 Benning Road NE Suite 100",
      addressLocality: "Washington",
      addressRegion: "DC",
      postalCode: "20002",
      addressCountry: "US",
    },
    areaServed: { "@type": "City", name: loc.name, containedInPlace: { "@type": "AdministrativeArea", name: loc.county } },
    openingHours: "Mo-Su 00:00-23:59",
    priceRange: "$$",
  };

  const ldFaq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: loc.faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ldLocalBusiness) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ldFaq) }} />

      <div className="min-h-screen bg-background text-charcoal">
        <SiteHeader />

        {/* Hero */}
        <section className="bg-charcoal text-white py-20 px-5 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <span className="inline-flex items-center gap-2 text-turquoise text-xs font-semibold tracking-[0.2em] uppercase mb-5">
              <MapPin className="size-3.5" /> {loc.badge}
            </span>
            <h1 className="font-display text-4xl md:text-6xl font-semibold leading-[1.05] mb-6">
              {loc.heroLine1} <span className="text-turquoise">{loc.heroLine2}</span>
            </h1>
            <p className="text-lg text-white/80 max-w-2xl leading-relaxed mb-8">{loc.heroSub}</p>
            <div className="flex flex-col sm:flex-row gap-4">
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

        {/* Trust strip */}
        <section className="bg-white border-b border-border py-5">
          <div className="max-w-5xl mx-auto px-5 lg:px-8 flex flex-wrap gap-6 justify-center">
            {[
              [ShieldCheck, "Licensed & Insured"],
              [Clock, "Open 24/7"],
              [Star, "5★ Google Rating"],
              [CheckCircle2, "HVAC & Plumbing"],
              [MapPin, `Serving ${loc.county}`],
            ].map(([Icon, label]) => (
              <div key={label as string} className="flex items-center gap-2 text-sm font-medium text-charcoal">
                <Icon className="size-4 text-turquoise shrink-0" />
                <span>{label as string}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Intro */}
        <section className="py-20 bg-white">
          <div className="max-w-5xl mx-auto px-5 lg:px-8 grid md:grid-cols-2 gap-12 items-start">
            <div>
              <p className="text-turquoise text-xs font-semibold tracking-[0.2em] uppercase mb-3">Your Local HVAC & Plumbing Team</p>
              <h2 className="font-display text-4xl font-semibold text-charcoal mb-5 leading-tight">
                Serving {loc.name}, {loc.county}
              </h2>
              <p className="text-muted-foreground leading-relaxed">{loc.intro}</p>
            </div>
            <div className="bg-secondary/40 rounded-2xl p-6 space-y-3">
              <h3 className="font-semibold text-charcoal mb-4">Services Available in {loc.name}</h3>
              {[
                "AC Repair & Installation",
                "Heating & Boiler Service",
                "HVAC Maintenance Plans",
                "Emergency HVAC (24/7)",
                "Chiller & Commercial HVAC",
                "Drain Cleaning & Hydro-Jetting",
                "Water Heater Install & Repair",
                "Pipe Repair & Leak Detection",
                "Fixture & Toilet Service",
                "Emergency Plumbing (24/7)",
              ].map((s) => (
                <div key={s} className="flex items-center gap-2.5 text-sm text-charcoal/85">
                  <CheckCircle2 className="size-4 text-turquoise shrink-0" />
                  <span>{s}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Al's Twin Air */}
        <section className="py-20 bg-charcoal text-white">
          <div className="max-w-5xl mx-auto px-5 lg:px-8">
            <p className="text-turquoise text-xs font-semibold tracking-[0.2em] uppercase mb-3 text-center">Why {loc.name} Chooses Al's Twin Air</p>
            <h2 className="font-display text-4xl font-semibold text-center mb-12">The Al's Twin Air Difference</h2>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
              {[
                { icon: Clock, title: "24/7 Availability", body: "We don't stop taking calls at 5pm. Emergencies happen at midnight — we're ready." },
                { icon: ShieldCheck, title: "Licensed & Insured", body: "Every tech is licensed and fully insured. No unlicensed subs, ever." },
                { icon: CheckCircle2, title: "Upfront Pricing", body: "You get the price before we touch anything. No surprises, no invoice shock." },
                { icon: Star, title: "5★ Reputation", body: "Our reviews reflect real work done for real customers across the DC Metro." },
                { icon: MapPin, title: "Local Coverage", body: `We know ${loc.name} and ${loc.county} — our response times prove it.` },
                { icon: ArrowRight, title: "HVAC & Plumbing", body: "One team covers both — no more coordinating two different contractors." },
              ].map((c) => (
                <div key={c.title} className="bg-white/5 rounded-2xl p-6">
                  <c.icon className="size-8 text-turquoise mb-4" />
                  <h3 className="font-semibold text-white mb-2">{c.title}</h3>
                  <p className="text-sm text-white/70 leading-relaxed">{c.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-20 bg-white">
          <div className="max-w-3xl mx-auto px-5 lg:px-8">
            <p className="text-turquoise text-xs font-semibold tracking-[0.2em] uppercase mb-3 text-center">Common Questions</p>
            <h2 className="font-display text-4xl font-semibold text-charcoal text-center mb-10">
              HVAC & Plumbing in {loc.name}, {loc.state}
            </h2>
            <div className="space-y-3">
              {loc.faq.map((item, i) => (
                <div key={i} className="border border-border rounded-xl overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full flex items-center justify-between px-5 py-4 text-left font-medium text-charcoal hover:bg-secondary/40 transition"
                  >
                    <span>{item.q}</span>
                    <ChevronDown className={`size-4 text-turquoise shrink-0 transition-transform ml-3 ${openFaq === i ? "rotate-180" : ""}`} />
                  </button>
                  {openFaq === i && (
                    <div className="px-5 pb-4 text-sm text-muted-foreground leading-relaxed">{item.a}</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Nearby areas */}
        <section className="py-14 bg-secondary/40">
          <div className="max-w-5xl mx-auto px-5 lg:px-8 text-center">
            <p className="text-turquoise text-xs font-semibold tracking-[0.2em] uppercase mb-3">Also Serving Nearby</p>
            <h2 className="font-display text-2xl font-semibold text-charcoal mb-6">Neighboring Communities</h2>
            <div className="flex flex-wrap justify-center gap-3">
              {loc.nearbyAreas.map((area) => (
                <span key={area} className="bg-white border border-border rounded-full px-4 py-1.5 text-sm font-medium text-charcoal">
                  {area}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 bg-charcoal text-white text-center px-5">
          <div className="max-w-2xl mx-auto">
            <h2 className="font-display text-4xl font-semibold mb-4">
              Need HVAC or Plumbing in {loc.name}?
            </h2>
            <p className="text-white/70 mb-8 text-lg">Call or book online — Al's Twin Air is ready for your home, business, or property portfolio.</p>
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
