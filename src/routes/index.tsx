import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import {
  Phone, Calendar, ShieldCheck, Clock, Home, Building2, Landmark,
  Wrench, Siren, CheckCircle2, ArrowRight, Mail, Droplets,
  Star, AlertTriangle, Wind, Flame, Award, MapPin, Settings,
} from "lucide-react";
import hero1 from "@/assets/hvac-ac-repair.jpg";
import hero2 from "@/assets/hvac-boiler-repair.jpg";
import hero3 from "@/assets/hvac-refrigerant-gauge.jpg";
import hero4 from "@/assets/hvac-commercial-units.jpg";
import { VoiceWidget } from "@/components/site/VoiceWidget";
import { AlexChat } from "@/components/site/AlexChat";
import { Reveal } from "@/components/site/Reveal";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Call Dave! Emergency HVAC Services — Lanham & Prince George's County, MD" },
      { name: "description", content: "Licensed emergency HVAC service in Lanham, MD and Prince George's County. AC repair, heating, boilers, 24/7 emergency. Call 301-555-1234." },
      { property: "og:title", content: "Call Dave! Emergency HVAC Services — Lanham & PG County, MD" },
      { property: "og:description", content: "Trusted emergency HVAC for homes, businesses and property managers in Prince George's County." },
      { property: "og:image", content: hero1 },
    ],
  }),
});

const PHONE = "301-555-1234";
const EMAIL = "dave@calldaveair.com";
const ADDRESS = "Lanham, MD 20706";
const GHL_BOOKING_URL = "#book";
const GOOGLE_REVIEW_COUNT = 85;
const GOOGLE_REVIEW_URL = "https://www.google.com/search?q=Call+Dave+Emergency+HVAC+Lanham+MD+reviews";

const HERO_SLIDES = [
  {
    img: hero1,
    flip: false,
    badge: "HVAC Service · PG County, MD",
    line1: "Your AC Quit.",
    line2: "We're On The Way.",
    sub: "Call Dave! dispatches licensed HVAC technicians across Lanham and Prince George's County — fast diagnosis, same-day repairs, 24/7 availability.",
  },
  {
    img: hero2,
    flip: true,
    badge: "Heating & Boilers · PG County, MD",
    line1: "Heat Out In January?",
    line2: "We Don't Wait.",
    sub: "Boilers, gas systems, radiators, heat pumps — Call Dave! restores your heat fast. Emergency dispatch available around the clock.",
  },
  {
    img: hero3,
    flip: false,
    badge: "Emergency HVAC · 24/7",
    line1: "HVAC Emergency?",
    line2: "We Come To You.",
    sub: "Broken AC in August. No heat in January. Call Dave! is available 24 hours a day, 7 days a week across Lanham and Prince George's County.",
  },
  {
    img: hero4,
    flip: false,
    badge: "Property Management · Full Service",
    line1: "Emergency HVAC.",
    line2: "One Trusted Team.",
    sub: "Property managers trust Call Dave! for reliable maintenance contracts, fast response, and professional work across Prince George's County.",
  },
] as const;

const SERVICES = [
  { key: "ac_cooling",    label: "AC & Cooling",       icon: Wind,          priority: false },
  { key: "heating",       label: "Heating & Boilers",  icon: Flame,         priority: false },
  { key: "hvac_maint",    label: "HVAC Maintenance",   icon: Settings,      priority: false },
  { key: "emergency",     label: "Emergency HVAC",     icon: Siren,         priority: true  },
  { key: "chiller",       label: "Chiller Systems",    icon: AlertTriangle, priority: false },
  { key: "water_source",  label: "Water Source HVAC",  icon: Droplets,      priority: false },
] as const;

const TIME_SLOTS = [
  { key: "9am-11am",  label: "9am – 11am",  sub: "Standard rate",          emergency: false },
  { key: "11am-1pm",  label: "11am – 1pm",  sub: "Standard rate",          emergency: false },
  { key: "1pm-3pm",   label: "1pm – 3pm",   sub: "Standard rate",          emergency: false },
  { key: "3pm-6pm",   label: "3pm – 6pm",   sub: "Emergency rate applies", emergency: true  },
  { key: "after-7pm", label: "After 7pm",   sub: "Emergency rate applies", emergency: true  },
] as const;

const REVIEWS = [
  { name: "Marcus W.", location: "Lanham, MD", rating: 5, text: "Call Dave! installed a new heat pump in my townhome. Professional crew, spotless cleanup, and the system has run perfectly all summer. Won't call anyone else." },
  { name: "Patricia H.", location: "Bowie, MD", rating: 5, text: "Called them at 10pm when my boiler went out in January. Tech was at my door in under two hours and fixed it the same night. Truly 24/7 — not just a slogan." },
  { name: "David R.", location: "Hyattsville, MD", rating: 5, text: "My AC failed during a heat wave and Call Dave! had a tech out within two hours. Diagnosed a bad capacitor and had it running cold again same day." },
  { name: "Cheryl M.", location: "Upper Marlboro, MD", rating: 5, text: "We use them for our property management portfolio. The maintenance contracts save us money and every HVAC call gets handled right the first time. Reliable every single visit." },
];

function TypeWriter({ text }: { text: string }) {
  const [displayed, setDisplayed] = useState("");
  useEffect(() => {
    let i = 0;
    setDisplayed("");
    const timer = setInterval(() => {
      i++;
      setDisplayed(text.slice(0, i));
      if (i >= text.length) clearInterval(timer);
    }, 60);
    return () => clearInterval(timer);
  }, [text]);
  return <span>{displayed}<span className="animate-pulse">|</span></span>;
}

function Index() {
  const [bookingOpen, setBookingOpen] = useState(false);
  return (
    <div className="min-h-screen bg-background text-charcoal">
      <SiteHeader bookHref="#book-service" />
      <Hero onBook={() => setBookingOpen(true)} />
      <TrustBar />
      <BookingWidget />
      <WhoWeServe />
      <Services />
      <EmergencyProtocol />
      <HowItWorks />
      <GoogleReviews />
      <ServiceArea />
      <FinalCTA onBook={() => setBookingOpen(true)} />
      <SiteFooter />
      <VoiceWidget />
      <AlexChat open={bookingOpen} onClose={() => setBookingOpen(false)} />
    </div>
  );
}

function Hero({ onBook }: { onBook: () => void }) {
  const [slide, setSlide] = useState(0);
  const total = HERO_SLIDES.length;

  useEffect(() => {
    const t = setInterval(() => setSlide((s) => (s + 1) % total), 5500);
    return () => clearInterval(t);
  }, [total]);

  return (
    <>
      {/* Mobile hero */}
      <section className="md:hidden bg-charcoal px-5 py-10 flex flex-col gap-5">
        <div>
          <p className="text-turquoise text-xs font-semibold tracking-[0.2em] uppercase mb-3">
            <TypeWriter text="Here When You Need Us · 24/7" />
          </p>
          <h1 className="font-display font-black text-white leading-none mb-4" style={{ fontSize: "min(14vw, 5rem)" }}>
            Emergency HVAC<br /><span className="text-turquoise">Done Right.</span>
          </h1>
          <p className="text-white/70 text-base leading-relaxed">
            Call Dave! handles AC, heating, boilers, and 24/7 emergencies across Lanham and Prince George's County.
          </p>
        </div>
        <div className="flex flex-col gap-3">
          <button onClick={onBook}
            className="bg-turquoise text-white font-semibold px-6 py-4 rounded-xl text-base flex items-center justify-center gap-2 hover:opacity-90 shadow-turquoise transition">
            <Calendar className="size-5" /> Schedule Service Now!
          </button>
          <a href={`tel:${PHONE}`}
            className="border-2 border-white/30 text-white font-semibold px-6 py-4 rounded-xl flex items-center justify-center gap-2 hover:border-turquoise hover:text-turquoise transition">
            <Phone className="size-5" /> {PHONE}
          </a>
          <a href={GOOGLE_REVIEW_URL} target="_blank" rel="noopener noreferrer"
            className="bg-white px-5 py-3.5 rounded-xl flex items-center justify-center gap-2.5 hover:opacity-90 transition shadow-md">
            <span className="flex gap-0.5">
              {[0,1,2,3,4].map((i) => <Star key={i} className="size-3.5 fill-yellow-400 text-yellow-400" />)}
            </span>
            <span className="text-charcoal font-bold text-sm">5.0</span>
            <span className="text-charcoal/20 text-sm">|</span>
            <span className="font-bold text-sm">
              <span className="text-[#4285F4]">G</span><span className="text-[#EA4335]">o</span><span className="text-[#FBBC05]">o</span><span className="text-[#4285F4]">g</span><span className="text-[#34A853]">l</span><span className="text-[#EA4335]">e</span>
            </span>
            <span className="text-charcoal/50 text-xs font-medium">{GOOGLE_REVIEW_COUNT}+ Reviews</span>
          </a>
        </div>
      </section>

      {/* Desktop hero slideshow */}
      <section className="hidden md:flex relative min-h-[92vh] items-center overflow-hidden">
        {HERO_SLIDES.map((s, i) => (
          <img key={i} src={s.img} alt=""
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${i === slide ? "opacity-100" : "opacity-0"} ${s.flip ? "-scale-x-100" : ""}`}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

        <div className="relative max-w-7xl mx-auto px-5 lg:px-8 py-24 w-full">
          <div className="max-w-2xl relative">
            {HERO_SLIDES.map((s, i) => (
              <div
                key={i}
                className={`transition-all duration-700 ${
                  i === slide
                    ? "opacity-100 translate-y-0 relative"
                    : "opacity-0 translate-y-4 absolute inset-0 pointer-events-none"
                }`}
              >
                <span className="inline-flex items-center gap-2 text-turquoise text-xs font-semibold tracking-[0.2em] uppercase mb-6">
                  <span className="size-1.5 rounded-full bg-turquoise animate-pulse" />
                  {s.badge}
                </span>
                <h1 className="font-display text-6xl font-semibold text-white leading-[1.05] mb-6">
                  {s.line1} <span className="text-turquoise">{s.line2}</span>
                </h1>
                <p className="text-lg text-white/80 leading-relaxed mb-8 max-w-lg">{s.sub}</p>
              </div>
            ))}
            <div className="flex gap-4 mb-6">
              <a href="#book-service"
                className="group bg-turquoise text-white font-semibold px-7 py-4 rounded-xl text-base flex items-center gap-2 hover:opacity-90 shadow-turquoise transition">
                <Calendar className="size-5" /> Book a Service
                <ArrowRight className="size-4 group-hover:translate-x-1 transition" />
              </a>
              <a href={`tel:${PHONE}`}
                className="pulse-ring relative bg-transparent border-2 border-white text-white font-semibold px-7 py-4 rounded-xl flex items-center gap-2 hover:bg-white hover:text-charcoal transition">
                <Phone className="size-5 text-turquoise" /> {PHONE}
              </a>
            </div>
            <div className="flex flex-wrap gap-4 text-sm text-white/70">
              <span className="flex items-center gap-1.5"><CheckCircle2 className="size-4 text-turquoise" /> Open 24 Hours</span>
              <span className="flex items-center gap-1.5"><CheckCircle2 className="size-4 text-turquoise" /> Licensed & Insured</span>
              <span className="flex items-center gap-1.5"><Award className="size-4 text-turquoise" /> Emergency HVAC</span>
            </div>
          </div>
        </div>

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2.5">
          {HERO_SLIDES.map((_, i) => (
            <button key={i} onClick={() => setSlide(i)}
              className={`rounded-full transition-all duration-300 ${i === slide ? "w-8 h-2.5 bg-turquoise" : "w-2.5 h-2.5 bg-white/40 hover:bg-white/70"}`}
            />
          ))}
        </div>
      </section>
    </>
  );
}

function TrustBar() {
  const items = [
    { icon: ShieldCheck, label: "Licensed & Insured" },
    { icon: Clock, label: "Open 24 Hours — 7 Days a Week" },
    { icon: CheckCircle2, label: "Emergency HVAC · One Call" },
  ];
  return (
    <section className="hidden md:block bg-white border-b border-border">
      <div className="max-w-7xl mx-auto px-5 lg:px-8 py-6 flex flex-col sm:flex-row gap-4 sm:gap-8">
        {items.map((it) => (
          <div key={it.label} className="flex items-center gap-2.5 text-sm flex-1">
            <it.icon className="size-5 text-turquoise shrink-0" />
            <span className="text-charcoal font-medium">{it.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function BookingWidget() {
  const [selected, setSelected] = useState<string>("ac_cooling");
  const [timeSlot, setTimeSlot] = useState<string>("9am-11am");

  const isEmergency = TIME_SLOTS.find((s) => s.key === timeSlot)?.emergency ?? false;
  const isUrgent = selected === "emergency";

  return (
    <section id="book-service" className="py-20 bg-secondary/40 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <Reveal>
            <div>
              <h2 className="font-display text-4xl md:text-5xl font-semibold text-charcoal mb-5 leading-tight">
                Book Your Service <br />in Seconds.
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Select your service, pick a time window, and we'll handle the rest. One team, one call.
              </p>
              <ul className="hidden md:block space-y-3">
                {[
                  "9am – 3pm: standard rate for HVAC service",
                  "3pm – 6pm & After 7pm: emergency rate applies",
                  "SMS & email confirmation sent instantly",
                  "Emergency jobs flagged for priority dispatch",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-charcoal/85">
                    <CheckCircle2 className="size-4 text-turquoise shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="bg-white rounded-2xl shadow-2xl p-6 w-full max-w-md mx-auto">
              <div className="flex items-center gap-3 mb-5 pb-4 border-b border-gray-100">
                <div className="size-10 rounded-xl bg-turquoise/10 flex items-center justify-center">
                  <Calendar className="size-5 text-turquoise" />
                </div>
                <div>
                  <p className="font-semibold text-charcoal text-sm">Book a Service</p>
                  <p className="text-xs text-muted-foreground">Call Dave! Emergency HVAC Services</p>
                </div>
              </div>

              <p className="text-xs font-semibold text-charcoal/60 uppercase tracking-wider mb-3">Select Service</p>
              <div className="grid grid-cols-2 gap-2 mb-4">
                {SERVICES.slice(0, 4).map((s) => {
                  const Icon = s.icon;
                  return (
                    <button key={s.key} onClick={() => setSelected(s.key)}
                      className={`flex items-center gap-2 px-3 py-2.5 rounded-xl border text-sm font-medium transition ${
                        selected === s.key
                          ? "border-turquoise bg-turquoise/10 text-turquoise"
                          : "border-gray-200 text-charcoal hover:border-turquoise/50 hover:bg-turquoise/5"
                      }`}>
                      <Icon className="size-4 shrink-0" />
                      <span className="text-left leading-tight">{s.label}</span>
                    </button>
                  );
                })}
              </div>
              <div className="grid grid-cols-2 gap-1.5 mb-5">
                {SERVICES.slice(4).map((s) => (
                  <button key={s.key} onClick={() => setSelected(s.key)}
                    className={`px-2 py-1.5 rounded-lg border text-xs font-medium transition text-center leading-tight ${
                      selected === s.key
                        ? "border-turquoise bg-turquoise/10 text-turquoise"
                        : "border-gray-200 text-charcoal/70 hover:border-turquoise/50"
                    }`}>
                    {s.label}
                  </button>
                ))}
              </div>

              {isUrgent && (
                <div className="flex items-start gap-2 bg-turquoise/8 border border-turquoise/30 rounded-xl px-3 py-2.5 mb-4 text-xs text-charcoal/80">
                  <AlertTriangle className="size-4 text-turquoise shrink-0 mt-0.5" />
                  <span><strong className="text-turquoise">Priority dispatch</strong> — emergencies are flagged for our fastest available technician.</span>
                </div>
              )}

              <p className="text-xs font-semibold text-charcoal/60 uppercase tracking-wider mb-3">Select Appointment Time</p>
              <div className="relative mb-5">
                <select
                  value={timeSlot}
                  onChange={(e) => setTimeSlot(e.target.value)}
                  className={`w-full appearance-none rounded-xl border-2 px-4 py-3 pr-10 text-sm font-semibold focus:outline-none transition cursor-pointer ${
                    isEmergency
                      ? "border-charcoal bg-charcoal text-white"
                      : "border-turquoise bg-turquoise/10 text-turquoise"
                  }`}
                >
                  {TIME_SLOTS.map((slot) => (
                    <option key={slot.key} value={slot.key} className="bg-white text-charcoal font-normal">
                      {slot.emergency ? `${slot.label} — Emergency` : slot.label}
                    </option>
                  ))}
                </select>
                <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2">
                  {isEmergency
                    ? <Siren className="size-4 text-white" />
                    : <Clock className="size-4 text-turquoise" />
                  }
                </div>
              </div>

              {isEmergency && (
                <div className="flex items-start gap-2 bg-charcoal/5 border border-charcoal/20 rounded-xl px-3 py-2.5 mb-4 text-xs text-charcoal/80">
                  <Siren className="size-4 text-charcoal shrink-0 mt-0.5" />
                  <span><strong className="text-charcoal">Emergency rate applies</strong> — priority dispatch for after-hours calls. SMS & email confirmation sent instantly.</span>
                </div>
              )}

              <a href={GHL_BOOKING_URL}
                className="w-full bg-turquoise hover:opacity-90 text-white font-semibold py-3 rounded-xl flex items-center justify-center gap-2 transition shadow-turquoise">
                {isEmergency ? <><Siren className="size-4" /> Request Emergency Service</> : <><Calendar className="size-4" /> Book My Appointment</>}
                <ArrowRight className="size-4" />
              </a>

              <div className="mt-4 space-y-2">
                {[
                  "No payment required to book",
                  "SMS & email confirmation sent instantly",
                  "Licensed & Insured · Open 24 Hours",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-xs text-charcoal/60">
                    <CheckCircle2 className="size-3.5 text-turquoise shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function SectionHeader({ kicker, title, sub }: { kicker?: string; title: string; sub?: string }) {
  return (
    <Reveal>
      <div className="text-center max-w-3xl mx-auto mb-14">
        {kicker && <p className="text-turquoise text-xs font-semibold tracking-[0.2em] uppercase mb-3">{kicker}</p>}
        <h2 className="font-display text-4xl md:text-5xl font-semibold text-charcoal mb-4">{title}</h2>
        {sub && <p className="text-lg text-muted-foreground leading-relaxed">{sub}</p>}
      </div>
    </Reveal>
  );
}

function WhoWeServe() {
  const cards = [
    {
      icon: Home, title: "Residential", tag: "Your home comfort — handled with care.",
      items: ["Emergency HVAC response", "AC install, repair & seasonal tune-ups", "Heating, boiler & furnace service", "Thermostat & smart control installs", "Seasonal AC & heating tune-ups", "24/7 emergency dispatch"],
    },
    {
      icon: Building2, title: "Commercial", tag: "Keeping your business running without interruption.",
      items: ["Commercial HVAC systems & chillers", "Multi-unit building HVAC systems", "Roof-top unit service & repair", "Preventive maintenance contracts", "Water source heat pump systems", "Code-compliant commercial work"],
    },
    {
      icon: Landmark, title: "Property Management", tag: "One team for every property in your portfolio.",
      items: ["Portfolio-wide maintenance contracts", "Priority emergency response", "Scheduled HVAC service", "Vetted & background-checked techs", "Detailed service documentation", "Long-term service agreements"],
    },
  ];
  return (
    <section id="who" className="py-24 bg-white scroll-mt-16">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <SectionHeader kicker="Built for Every Customer" title="One team. Every emergency HVAC need."
          sub="Residential, commercial, and property management across Lanham and Prince George's County — one standard of excellence, every call." />
        <div className="grid md:grid-cols-3 gap-6">
          {cards.map((c, i) => (
            <Reveal key={c.title} delay={i * 100}>
              <div className="group h-full bg-white rounded-2xl border-t-4 border-turquoise p-8 shadow-sm hover:shadow-luxe transition-all hover:-translate-y-1">
                <c.icon className="size-10 text-turquoise mb-5" />
                <h3 className="font-display text-2xl font-semibold text-charcoal mb-1">{c.title}</h3>
                <p className="text-sm text-muted-foreground italic mb-5">{c.tag}</p>
                <ul className="space-y-2.5">
                  {c.items.map((item) => (
                    <li key={item} className="flex gap-2 text-sm text-charcoal/85">
                      <CheckCircle2 className="size-4 text-turquoise shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Services() {
  const groups = [
    { icon: Wind, title: "AC & Cooling", items: ["Split system AC install & repair", "Central air service & replacement", "Refrigerant recharge & leak repair", "Air handler & coil service", "Thermostat & controls installation", "Seasonal AC tune-ups"] },
    { icon: Flame, title: "Heating & Boilers", items: ["Gas & oil boiler repair & replacement", "Oil furnace service & tune-up", "Radiator & baseboard heat service", "Heat pump install & repair", "Emergency heating restoration", "Energy-efficient heating upgrades"] },
    { icon: Settings, title: "Chillers & Commercial HVAC", items: ["Chiller installation & service", "Roof-top unit repair & maintenance", "Commercial split system service", "Preventive maintenance contracts", "Cooling tower service", "Low voltage & controls work"] },
    { icon: ShieldCheck, title: "HVAC Maintenance Plans", items: ["Customized periodic check-ups", "Filter replacement programs", "Duct inspection & cleaning", "IAQ & air quality testing", "UV purifier & humidifier service", "Priority scheduling for members"] },
    { icon: Siren, title: "Emergency HVAC", items: ["24/7 emergency AC repair", "Emergency heat restoration", "After-hours refrigerant leak response", "Emergency thermostat repair", "Commercial HVAC emergencies", "Emergency chiller service"] },
    { icon: Droplets, title: "Water Source HVAC", items: ["Water source heat pump install & repair", "WSHP unit service & maintenance", "Loop temperature & flow diagnosis", "Refrigerant service for WSHP systems", "Cooling tower & boiler interface service", "Multi-unit portfolio management"] },
  ];
  return (
    <section id="services" className="py-24 bg-secondary/40 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <SectionHeader kicker="Emergency HVAC. All In One Place." title="A complete home & commercial service."
          sub="We handle everything — from a failed thermostat to a full chiller system. No subcontracting, no runaround. One trusted team." />
        <div className="grid md:grid-cols-2 gap-6">
          {groups.map((g, i) => (
            <Reveal key={g.title} delay={(i % 2) * 80}>
              <div className="h-full p-8 rounded-2xl border border-border hover:border-turquoise/50 transition bg-white hover:shadow-luxe">
                <div className="flex items-center gap-3 mb-5">
                  <div className="size-12 rounded-xl bg-turquoise/10 flex items-center justify-center">
                    <g.icon className="size-6 text-turquoise" />
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-charcoal">{g.title}</h3>
                </div>
                <ul className="space-y-2.5">
                  {g.items.map((item) => (
                    <li key={item} className="flex gap-2 text-charcoal/85">
                      <CheckCircle2 className="size-4 text-turquoise shrink-0 mt-1" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function EmergencyProtocol() {
  const steps = [
    { icon: Phone, title: "You Call or Book", body: "Reach us by phone, chat, or our booking widget — any time, day or night. Our team answers fast so you never wait when it matters most." },
    { icon: Siren, title: "We Screen & Confirm", body: "We ask about the nature and urgency of your HVAC issue. For after-hours requests, we confirm the situation and dispatch immediately." },
    { icon: CheckCircle2, title: "Confirmation Sent", body: "You receive SMS and email confirmation the moment your appointment is set. Our on-call manager gets a full job summary and your address." },
    { icon: Wrench, title: "Tech Dispatched", body: "A licensed Call Dave! technician heads your way. No-heat and no-AC emergencies get priority dispatch." },
  ];
  return (
    <section className="py-24 bg-charcoal">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <Reveal>
          <div className="text-center max-w-3xl mx-auto mb-14">
            <p className="text-turquoise text-xs font-semibold tracking-[0.2em] uppercase mb-3">After-Hours Emergency Flow</p>
            <h2 className="font-display text-4xl md:text-5xl font-semibold text-white mb-4">We Handle Emergencies Right.</h2>
            <p className="text-lg text-white/70 leading-relaxed">
              Broken AC in August. No heat in January. Refrigerant leak at midnight. Call Dave! is here 24 hours a day, 7 days a week — because comfort emergencies don't follow business hours.
            </p>
          </div>
        </Reveal>
        <div className="grid md:grid-cols-4 gap-6">
          {steps.map((s, i) => (
            <Reveal key={s.title} delay={i * 100}>
              <div className="text-center">
                <div className="size-16 mx-auto rounded-2xl bg-turquoise/10 border border-turquoise/30 flex items-center justify-center mb-4">
                  <s.icon className="size-7 text-turquoise" />
                </div>
                <h3 className="font-display text-lg font-semibold text-white mb-2">{s.title}</h3>
                <p className="text-white/60 text-sm leading-relaxed">{s.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    { n: "01", title: "Select Your Service", body: "Choose your HVAC service from our booking widget — AC, heating, maintenance, and more. One click to get started." },
    { n: "02", title: "Pick a Time Slot", body: "Standard slots from 9am–3pm. Emergency slots from 3pm onwards, same day. Confirmation by SMS and email instantly." },
    { n: "03", title: "Call Dave! Shows Up. Problem Solved.", body: "A licensed tech arrives on time with the right parts. We do the job, walk you through it, and guarantee the work." },
  ];
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <SectionHeader kicker="How It Works" title="From Call to Fixed in 3 Steps" />
        <div className="grid md:grid-cols-3 gap-8 relative">
          <div className="hidden md:block absolute top-10 left-[16%] right-[16%] h-px bg-gradient-to-r from-turquoise/20 via-turquoise to-turquoise/20" />
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 150}>
              <div className="relative bg-secondary/40 rounded-2xl p-8 border border-border text-center">
                <div className="size-20 mx-auto rounded-full bg-white border-2 border-turquoise flex items-center justify-center font-display text-2xl font-bold text-turquoise mb-5 relative z-10 shadow-sm">
                  {s.n}
                </div>
                <h3 className="font-display text-xl font-semibold text-charcoal mb-3">{s.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{s.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function GoogleReviews() {
  return (
    <section className="py-24 bg-secondary/40">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <SectionHeader kicker="Google Reviews · 5★ Rated" title="What Prince George's County Says About Us"
          sub="Trusted by homeowners, businesses, and property managers across Lanham and Prince George's County." />
        <div className="grid md:grid-cols-2 gap-6">
          {REVIEWS.map((r, i) => (
            <Reveal key={r.name} delay={i * 80}>
              <div className="bg-white rounded-2xl p-7 border border-border hover:border-turquoise/30 transition hover:shadow-luxe">
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: r.rating }).map((_, j) => (
                    <Star key={j} className="size-4 text-amber-400 fill-amber-400" />
                  ))}
                  <span className="ml-2 text-xs text-muted-foreground font-medium">Google Review</span>
                </div>
                <p className="text-charcoal/85 leading-relaxed mb-5">"{r.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="size-10 rounded-full bg-turquoise/10 flex items-center justify-center text-turquoise font-bold text-sm">
                    {r.name[0]}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-charcoal">{r.name}</p>
                    <p className="text-xs text-muted-foreground flex items-center gap-1">
                      <MapPin className="size-3" /> {r.location}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <p className="text-center text-sm text-muted-foreground mt-8">Verified reviews from Google · Call Dave! Emergency HVAC Services</p>
        </Reveal>
      </div>
    </section>
  );
}

function ServiceArea() {
  const areas = ["Lanham", "Bowie", "Upper Marlboro", "College Park", "Hyattsville", "Greenbelt", "Landover", "Riverdale Park", "Beltsville", "Laurel"];
  return (
    <section id="area" className="py-24 bg-white scroll-mt-16">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <SectionHeader kicker="Service Area — Prince George's County, MD" title="Proudly Serving Prince George's County"
          sub="Based in Lanham, MD — covering Prince George's County and the surrounding area." />
        <Reveal>
          <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
            {areas.map((a) => (
              <span key={a} className="bg-secondary/60 border border-border hover:border-turquoise px-5 py-2.5 rounded-full text-sm font-medium text-charcoal flex items-center gap-2 transition hover:shadow-sm">
                <MapPin className="size-4 text-turquoise" /> {a}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function FinalCTA({ onBook }: { onBook: () => void }) {
  return (
    <section id="book" className="bg-charcoal py-24 relative overflow-hidden scroll-mt-16">
      <div className="absolute inset-0 bg-gradient-to-br from-turquoise/10 via-transparent to-transparent" />
      <div className="relative max-w-4xl mx-auto px-5 lg:px-8 text-center">
        <Reveal>
          <h2 className="font-display text-4xl md:text-6xl font-semibold text-white mb-5 leading-tight">
            Here When You Need Us. <span className="text-turquoise">24/7.</span>
          </h2>
          <p className="text-white/75 text-lg md:text-xl mb-10 max-w-2xl mx-auto">
            Book online or call Call Dave! directly — Prince George's County's trusted emergency HVAC team is ready for your home, business, or property portfolio.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <a href="#book-service" className="bg-turquoise text-white font-semibold px-8 py-4 rounded-xl inline-flex items-center justify-center gap-2 hover:opacity-90 shadow-turquoise transition animate-float">
              <Calendar className="size-5" /> Book My Appointment
            </a>
            <a href={`tel:${PHONE}`} className="pulse-ring relative bg-transparent border-2 border-white text-white font-semibold px-8 py-4 rounded-xl inline-flex items-center justify-center gap-2 hover:bg-white hover:text-charcoal transition">
              <Phone className="size-5" />
              <span className="md:hidden">Speak To Live Agent</span>
              <span className="hidden md:inline">{PHONE}</span>
            </a>
          </div>
          <div className="text-white/80 space-y-1">
            <p><a href={`mailto:${EMAIL}`} className="hover:text-turquoise inline-flex items-center gap-2"><Mail className="size-4" /> {EMAIL}</a></p>
            <p className="text-white/50 text-sm">{ADDRESS}</p>
          </div>
          <p className="text-white/50 text-sm mt-6">Licensed. Insured. Open 24 Hours. Serving Lanham & Prince George's County.</p>
        </Reveal>
      </div>
    </section>
  );
}
