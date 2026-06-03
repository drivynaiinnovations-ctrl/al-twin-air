import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Phone, ChevronDown, AlertTriangle, Wrench, DollarSign, ShieldCheck, Calendar, ArrowRight, Siren, Wind } from "lucide-react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";

const PHONE = "202-388-3888";

export const Route = createFileRoute("/faq")({
  component: FaqPage,
  head: () => ({
    meta: [
      { title: "HVAC & Plumbing FAQ | Al's Twin Air, LLC — Washington DC Metro" },
      { name: "description", content: "Expert HVAC and plumbing answers from Al's Twin Air. AC failures, boiler issues, drain emergencies, water heaters, pricing, and prevention tips. Serving Washington DC Metro 24/7." },
      { property: "og:title", content: "HVAC & Plumbing FAQ | Al's Twin Air, LLC" },
      { property: "og:description", content: "Straight answers to common HVAC and plumbing questions — from emergencies to seasonal maintenance." },
      { name: "robots", content: "index, follow" },
    ],
  }),
});

const EMERGENCY_STEPS = [
  {
    label: "AC Failure (Summer)",
    steps: ["Check thermostat — set to cool, temp below current", "Check circuit breaker for the AC unit", "Check/replace air filter if clogged", "Check outdoor unit — clear debris around it", "Call Al's Twin Air — 202-388-3888"],
  },
  {
    label: "No Heat / Boiler Failure",
    steps: ["Check thermostat is set to heat", "Check circuit breaker for furnace/boiler", "Check pilot light (older units)", "Check fuel supply (oil/gas shutoff valve open)", "Call Al's Twin Air — priority dispatch"],
  },
  {
    label: "Burst Pipe / Major Leak",
    steps: ["Shut main water valve immediately (clockwise)", "Turn off electricity near affected area", "Open lowest faucet to release pressure", "Take photos for insurance", "Call Al's Twin Air — 202-388-3888"],
  },
  {
    label: "Sewage Backup",
    steps: ["Stop ALL water use immediately", "Don't touch backed-up water", "Open windows for ventilation", "Call Al's Twin Air — priority dispatch"],
  },
  {
    label: "Gas Smell",
    steps: ["Evacuate immediately — don't touch switches", "Call 911 from outside", "Call your gas company", "Call us after you're safe"],
  },
  {
    label: "Water Heater Leaking",
    steps: ["Shut cold water supply line to heater", "Turn off power (breaker or gas to pilot)", "Call Al's Twin Air — 202-388-3888"],
  },
];

interface FaqItem { q: string; a: string | React.ReactNode }
interface FaqSection { id: string; label: string; icon: React.ElementType; items: FaqItem[] }

const FAQ_SECTIONS: FaqSection[] = [
  {
    id: "hvac",
    label: "HVAC Emergencies",
    icon: Wind,
    items: [
      {
        q: "My AC stopped working in the middle of summer — what do I do first?",
        a: "Start at the thermostat: confirm it's set to COOL and the temperature is below the current room temp. Check your circuit breaker — AC units frequently trip breakers. Check or replace your air filter if it looks clogged (a choked filter can shut the system down). Check the outdoor unit for debris blocking airflow. If none of that restores cooling, the issue is mechanical — refrigerant, compressor, or electrical. Call us and we'll diagnose it fast.",
      },
      {
        q: "My heat went out — the boiler isn't firing. What should I check?",
        a: "Verify the thermostat is set to HEAT and the temperature is set above the room temperature. Check the circuit breaker — boilers have dedicated circuits that can trip. For older boilers, check whether the pilot light is out and attempt to relight per the manufacturer's label. Verify the gas shutoff valve near the boiler is open (handle parallel to the pipe = open). If you have an oil system, check the fuel level. If none of this helps — or if you see error codes on the display — call us immediately. No heat in DC winter is an emergency.",
      },
      {
        q: "My AC is running but not cooling. What's wrong?",
        a: "The most common causes: low refrigerant (usually a leak somewhere in the system), a dirty or frozen evaporator coil, a clogged air filter restricting airflow, or a failing capacitor on the compressor. Check your filter first — a severely clogged filter can freeze the coil and cut cooling significantly. If the filter is clean, the issue is inside the system and needs a licensed tech. Do not add refrigerant without a leak check — you'll just lose it again.",
      },
      {
        q: "How often should I service my HVAC system?",
        a: "Twice a year is the industry standard: once before cooling season (spring) and once before heating season (fall). A tune-up includes coil cleaning, refrigerant check, filter replacement, electrical connections, thermostat calibration, and lubrication of moving parts. Regular maintenance extends equipment life, maintains efficiency, and catches issues before they become expensive failures. Al's Twin Air offers customized maintenance contracts — one call covers your whole season.",
      },
      {
        q: "My furnace or air handler is making a loud banging, squealing, or rattling noise.",
        a: "Banging on startup: usually a delayed ignition — gas builds up before lighting, causing a small explosion. Don't ignore this — it can crack the heat exchanger over time. Squealing: worn blower belt or failing motor bearing. Rattling: loose panel, debris in the blower, or loose ductwork. Any of these noises warrant a service call before they escalate. A squealing motor bearing will fail completely if ignored; a cracked heat exchanger is a carbon monoxide risk.",
      },
    ],
  },
  {
    id: "plumbing",
    label: "Plumbing Emergencies",
    icon: AlertTriangle,
    items: [
      {
        q: "My pipe burst — water is everywhere. What do I do right now?",
        a: "First, shut the main water valve immediately — clockwise until it stops. It's usually near the water meter, in the basement, or outside at the foundation. If water is near outlets or an electrical panel, flip the breaker for that area before touching anything. Open a faucet on the lowest floor to release remaining pressure, move valuables, take photos for insurance, and call us. Once the main valve is off, the flooding stops — you've handled the hard part.",
      },
      {
        q: "Sewage is coming up through my drains. What should I do?",
        a: "Your main sewer line is blocked. Stop all water use immediately — no flushing, no sinks, no showers. Don't use chemical drain cleaners; they won't reach a main line blockage. Avoid contact with backed-up water, open windows to ventilate, and call us for emergency drain camera inspection and hydro-jetting. Common causes include grease buildup, tree roots, flushed wipes, or collapsed pipes.",
      },
      {
        q: "My toilet keeps running constantly.",
        a: "That constant hiss wastes up to 200 gallons a day. It's almost always a worn flapper valve or failing fill valve. Quick test: put a few drops of food coloring in the tank. If color appears in the bowl without flushing, the flapper is leaking. A toilet that flushes randomly ('ghost flushing') is the same issue. Don't ignore it — the water loss is real and it shows on your bill.",
      },
      {
        q: "My sink or shower drains really slowly.",
        a: "Slow drains are the early warning sign of a bigger clog forming. In bathrooms, hair and soap scum are almost always the cause. In kitchens, grease and food particles are the culprit. Warning: if two or more drains in the house are slow simultaneously, that's a blockage in the main line — beyond any plunger or home remedy. Call us for a camera inspection.",
      },
      {
        q: "I have no hot water at all.",
        a: "Gas heater: check if the pilot light went out — most modern heaters have an ignition button. If it won't relight or you smell gas, stop and call us. Electric heater: the breaker may have tripped — reset it and wait 45 minutes. If it keeps tripping, that's a wiring or element issue. Tankless: check for an error code on the display. Water heaters last 8–12 years — if yours is in that range and struggling, we can help you weigh repair vs. replacement.",
      },
    ],
  },
  {
    id: "common",
    label: "Common Problems",
    icon: Wrench,
    items: [
      {
        q: "My HVAC system is short-cycling — turning on and off every few minutes.",
        a: "Short-cycling is hard on compressors and significantly shortens equipment life. Causes include: an oversized system (too powerful for the space — cools too fast, shuts off before completing a full cycle), a refrigerant leak, a dirty evaporator coil, or a failing thermostat. If the system is older and has been short-cycling for a while, the compressor may already be strained. A technician visit will identify whether it's a dirty coil (cleanable) or a sizing/refrigerant issue that requires more involved work.",
      },
      {
        q: "My water pressure dropped suddenly.",
        a: "The location of the drop tells us everything. One faucet only: clogged aerator. Hot water only: sediment in the water heater or a failing pressure valve. Whole house suddenly: a hidden leak, damaged main line, or failing pressure regulator. Do the meter test — write down the reading, use zero water for 30 minutes, check again. If the number moved, water is escaping somewhere.",
      },
      {
        q: "There's ice forming on my AC's indoor coil or outdoor unit.",
        a: "Ice on the indoor coil almost always means restricted airflow — a clogged filter, closed vents, or a blower problem. Ice on the outdoor unit in summer means refrigerant is too low. Either way, shut the system off and run it in FAN ONLY mode to defrost for 2–3 hours. Do not run the compressor with ice on it — you can damage the compressor permanently. Replace the filter and recheck. If it freezes again, you need a refrigerant check or airflow diagnosis.",
      },
      {
        q: "My water bill spiked but I can't find any leak.",
        a: "Check the toilet first — drop food coloring in the tank; color in the bowl without flushing means a leaking flapper. Do the meter test: note the reading, use zero water for 30 minutes, check again. Any movement means an active leak. Check under all sinks and behind appliances for moisture. If the meter confirms loss but you can't find the source, we use sound amplification equipment to locate hidden leaks without opening walls.",
      },
      {
        q: "My pipes make a loud banging noise when I use water.",
        a: "That's 'water hammer' — when water flow stops suddenly, the pressure wave slams the pipe walls. Not dangerous short-term, but repeated vibration loosens fittings over time. The fix is a water hammer arrestor — a small device installed at the supply line of the affected fixture. If it only happens with hot water, the pipe may be rubbing against a bracket as it expands with heat — a different but equally easy fix.",
      },
    ],
  },
  {
    id: "pricing",
    label: "Pricing & Estimates",
    icon: DollarSign,
    items: [
      {
        q: "How much will this cost?",
        a: "Every job is different — and the only way to give you an accurate price is to see the situation in person. We don't quote prices over the phone because we'd rather be honest with you than throw out a number that changes when our tech shows up. The age of the equipment, accessibility, what we find inside the system, and what parts are needed all affect the true cost. We assess everything properly and give you a clear quote before any work begins. No surprises.",
      },
      {
        q: "Does homeowner's insurance cover HVAC or plumbing repairs?",
        a: "It depends on the cause. Usually covered: sudden, accidental events — a pipe bursts unexpectedly, an AC unit shorts out and damages the surrounding area. Usually not covered: gradual wear and tear, lack of maintenance, or flooding from outside the home (requires separate flood insurance). Document everything with photos before and after, save all receipts, and report to your insurer quickly. We can provide detailed documentation of what we found and repaired, which significantly helps with claims.",
      },
      {
        q: "Should I repair or replace my HVAC system?",
        a: "That's exactly the question we answer during an inspection — and we always give you the honest answer, not the more expensive one. Lean toward repair when: the system is under 10 years old, the repair is isolated, and no other components show wear. Lean toward replacement when: the unit is over 12–15 years old, you've had the same issue repaired more than once, or the repair cost exceeds half the system's remaining value. Modern systems are significantly more energy efficient — replacement often pays for itself faster than expected.",
      },
      {
        q: "What are the benefits of a maintenance contract?",
        a: "Al's Twin Air maintenance contracts include scheduled tune-ups (spring AC check, fall heating check), priority scheduling, discounted labor rates on repairs, and detailed service records for your system. Property managers in particular find contracts invaluable — we track every unit across a portfolio and alert you to aging equipment before it becomes an emergency. The savings in avoided emergency calls alone typically more than cover the contract cost.",
      },
    ],
  },
  {
    id: "prevention",
    label: "Prevention & Maintenance",
    icon: ShieldCheck,
    items: [
      {
        q: "What's my seasonal HVAC & plumbing checklist?",
        a: "Spring (before cooling season): replace HVAC filter, schedule AC tune-up, inspect outdoor unit and clear debris, check refrigerant levels, turn on outdoor hose bibs and check for winter damage. Fall (before heating season): schedule heating tune-up, check boiler/furnace, test thermostat, inspect hot water heater, insulate outdoor pipes and disconnect hoses, confirm everyone knows where the main water shutoff is. Year-round: change HVAC filters every 1–3 months, test smoke/CO detectors monthly.",
      },
      {
        q: "How do I know if I have a hidden water leak?",
        a: "The most reliable method is the water meter test: write down the meter reading, use zero water for 30 minutes, then check again. Any movement means water is escaping somewhere. After confirming a leak, check toilets first (food coloring test in the tank), then under all sinks and behind appliances for moisture or staining, then the yard for wet patches or unusually lush grass above where the water or sewer line runs. If you can't find the source, we use sound amplification equipment to locate hidden leaks precisely — no guessing, no unnecessary wall cuts.",
      },
      {
        q: "What is a maintenance plan and why do I need one?",
        a: "A maintenance plan schedules regular check-ups for your HVAC and plumbing systems before problems develop. For HVAC, that's twice a year: spring (AC) and fall (heat). For plumbing, that's an annual inspection of supply lines, shutoff valves, water heater, and visible pipe connections. Regular maintenance catches worn parts, refrigerant issues, and sediment buildup before they become emergency calls. It also maintains manufacturer warranties on newer equipment and extends overall system life.",
      },
      {
        q: "My HVAC filter — how often should I really change it?",
        a: "For standard 1-inch filters: every 1–3 months depending on use, pets, and dust levels. For thicker media filters (4–5 inch): every 6–12 months. A clogged filter is the number one cause of avoidable HVAC problems — it starves the system of airflow, causes the coil to freeze, forces the blower to work harder, and reduces efficiency. Check the filter monthly. If you hold it up to the light and can't see through it, replace it. It's the cheapest maintenance you can do.",
      },
      {
        q: "What should I do every year to keep my plumbing healthy?",
        a: "Flush your water heater annually to remove sediment — extends life significantly. Test all shutoff valves (sinks, toilets, water heater) with a quarter turn and back to prevent seizing. Check under every sink and behind every toilet for moisture or soft flooring. Clean faucet aerators and showerheads to remove mineral buildup. Know where your main shutoff valve is — every adult in the home should know too.",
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
              <ShieldCheck className="size-3.5" /> Expert HVAC & Plumbing Answers
            </span>
            <h1 className="font-display text-4xl md:text-6xl font-semibold leading-[1.05] mb-6">
              HVAC &amp; Plumbing FAQ<span className="text-turquoise">.</span>
            </h1>
            <p className="text-lg text-white/80 max-w-2xl mx-auto leading-relaxed mb-8">
              Straight answers to the most common HVAC and plumbing questions — from AC failures to burst pipes, seasonal maintenance to pricing. No fluff.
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
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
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
            <p className="text-white/70 mb-8 text-lg">Call us directly or book online — our team is ready 24/7 for HVAC and plumbing across the DC Metro.</p>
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
