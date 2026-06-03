import { createFileRoute, notFound } from "@tanstack/react-router";
import { useState } from "react";
import {
  Phone, Calendar, CheckCircle2, ArrowRight, ChevronDown, ChevronUp,
  MapPin, Wind, Flame, Settings, Siren, ShieldCheck, Droplets, Gauge, Wrench, AlertTriangle,
} from "lucide-react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { Reveal } from "@/components/site/Reveal";
import { VoiceWidget } from "@/components/site/VoiceWidget";

const PHONE = "202-388-3888";
const GHL_BOOKING_URL = "#book";
const AREA = "Washington DC, Silver Spring, Bethesda, College Park, Hyattsville, Rockville, Bowie, Upper Marlboro, Arlington & Alexandria";

const SERVICES_DATA = {
  "ac-cooling": {
    name: "AC & Cooling",
    icon: Wind,
    title: "AC Repair & Installation in Washington DC Metro | Al's Twin Air",
    description: "Licensed AC repair, installation & maintenance across Washington DC, Maryland & Virginia. Split systems, central air, refrigerant service. 24/7 emergency. Call 202-388-3888.",
    badge: "AC & Cooling Specialists · DC Metro",
    heroLine1: "AC Down?",
    heroLine2: "We Fix It Fast.",
    heroSub: "Al's Twin Air dispatches licensed HVAC techs across DC, Maryland & Virginia — same-day AC repair, installation, and emergency service 24/7.",
    intro: "When your air conditioning fails in DC's summer heat, every hour counts. Al's Twin Air's licensed HVAC technicians respond fast throughout the Washington DC Metro area — diagnosing and repairing split systems, central air units, air handlers, and all major cooling equipment. Whether it's a refrigerant leak, a failed capacitor, or a full system replacement, we carry parts on our trucks and resolve most issues in a single visit.",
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
      { q: "How quickly can you respond to an AC emergency in DC?", a: "We dispatch across the DC Metro area and aim to respond as fast as possible. Call 202-388-3888 for availability — emergency slots are available after 3pm at an emergency rate." },
      { q: "My AC is running but not cooling. What's wrong?", a: "Most common causes: low refrigerant (usually a leak), a dirty or frozen evaporator coil, a clogged air filter, or a failing capacitor. Check your filter first — a severely clogged filter can freeze the coil and kill cooling. If the filter is clean, call us." },
      { q: "Should I repair or replace my AC unit?", a: "If the system is under 10 years old and the repair is isolated, repair usually makes sense. If it's over 12 years old, has needed multiple repairs, or the repair cost exceeds half the replacement cost, a new system is likely the better investment." },
      { q: "How often should I service my AC?", a: "Once a year before cooling season — spring is ideal. A tune-up includes coil cleaning, refrigerant check, filter replacement, electrical connection inspection, and thermostat calibration." },
      { q: "Do you service all brands?", a: "Yes. Al's Twin Air services all major brands including Carrier, Trane, Lennox, Goodman, York, Rheem, and others." },
    ],
  },

  "heating-boilers": {
    name: "Heating & Boilers",
    icon: Flame,
    title: "Heating & Boiler Service in Washington DC Metro | Al's Twin Air",
    description: "Gas & oil boiler repair, furnace service & heating installation across DC, Maryland & Virginia. Emergency heat restoration 24/7. Call 202-388-3888.",
    badge: "Heating & Boiler Specialists · DC Metro",
    heroLine1: "No Heat?",
    heroLine2: "We're On The Way.",
    heroSub: "Gas boilers, oil furnaces, radiators, baseboard heat — Al's Twin Air restores your heat fast across the DC Metro. Emergency service available 24/7.",
    intro: "Washington DC winters demand reliable heat. Al's Twin Air specializes in all types of residential and commercial heating systems — gas and oil boilers, forced-air furnaces, radiator systems, baseboard heat, and heat pumps. When your heating system fails, we respond fast with licensed technicians who carry parts for the most common systems. Emergency heat restoration is available around the clock.",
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
      { q: "Is a no-heat call an emergency?", a: "Yes — especially in winter. Al's Twin Air treats no-heat calls with priority dispatch. Call 202-388-3888 any time." },
      { q: "How long do boilers last?", a: "Well-maintained boilers last 20–30 years. Furnaces average 15–20 years. Regular annual tune-ups are the most important factor in longevity." },
      { q: "Do you work on oil heating systems?", a: "Yes. Al's Twin Air services oil boilers, oil furnaces, and oil storage tanks throughout the DC Metro area." },
      { q: "My radiators heat unevenly — some are hot, some cold. Why?", a: "Usually an air lock in the system (steam/one-pipe systems) or a zone valve issue (hot water systems). Bleeding the radiators often resolves it for hot water systems. Call us if the problem persists." },
    ],
  },

  "hvac-maintenance": {
    name: "HVAC Maintenance Plans",
    icon: Settings,
    title: "HVAC Maintenance Plans in Washington DC Metro | Al's Twin Air",
    description: "Customized HVAC maintenance contracts for DC Metro homes, businesses & property managers. AC & heating tune-ups, priority service, filter programs. Call 202-388-3888.",
    badge: "HVAC Maintenance & Service Contracts",
    heroLine1: "Prevent the Problem",
    heroLine2: "Before It Happens.",
    heroSub: "Al's Twin Air maintenance plans cover your HVAC system year-round — spring AC tune-ups, fall heating check-ups, and priority response when you need it most.",
    intro: "The most expensive HVAC repairs are the ones that could have been prevented. Al's Twin Air offers customized maintenance plans for residential homeowners, commercial properties, and property management portfolios across the DC Metro area. Our maintenance contracts include seasonal tune-ups, priority scheduling, discounted labor on repairs, and detailed service records — so you always know the condition of every system we maintain.",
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
      { q: "Can you maintain both HVAC and plumbing?", a: "Yes. Al's Twin Air handles HVAC and plumbing, so you can combine both into one maintenance relationship — one call for everything." },
      { q: "Do you manage portfolios for property managers?", a: "Absolutely. We maintain portfolios across the DC Metro area — tracking service history, flagging aging equipment, and providing priority response across all properties." },
    ],
  },

  "emergency-hvac": {
    name: "Emergency HVAC",
    icon: Siren,
    title: "24/7 Emergency HVAC in Washington DC Metro | Al's Twin Air",
    description: "24/7 emergency HVAC service in Washington DC, Maryland & Virginia. AC failure, no heat, boiler emergencies — fast dispatch, licensed techs. Call 202-388-3888.",
    badge: "24/7 Emergency HVAC Dispatch · DC Metro",
    heroLine1: "HVAC Emergency?",
    heroLine2: "We Come to You.",
    heroSub: "Broken AC in August. No heat in January. Al's Twin Air is available 24 hours a day, 7 days a week across the DC Metro — because comfort emergencies don't follow a schedule.",
    intro: "HVAC emergencies are real emergencies — a DC summer without air conditioning or a January night without heat can be dangerous, not just uncomfortable. Al's Twin Air provides 24/7 emergency HVAC service throughout Washington DC, Maryland, and Northern Virginia. We screen every after-hours call with care, dispatch fast, and arrive with parts on the truck to resolve most emergencies the same night.",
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
      { n: "01", title: "Call or Book", body: "Call 202-388-3888 or 301-996-4274 any time. After 3pm, our emergency line connects you to a live team member immediately." },
      { n: "02", title: "We Screen & Confirm", body: "We ask about the nature of the emergency, confirm urgency, and make sure you know this is an after-hours service with emergency rate." },
      { n: "03", title: "Dispatch & Confirm", body: "A licensed Al's Twin Air tech is dispatched immediately. You get SMS and email confirmation." },
      { n: "04", title: "Restore Comfort Tonight", body: "Our tech arrives, diagnoses and resolves the emergency, and confirms your system is stable before leaving." },
    ],
    faq: [
      { q: "How quickly can you respond to an HVAC emergency in DC?", a: "We dispatch across the DC Metro area and aim for fast response. Call 202-388-3888 for current availability — we always aim to have someone at your door as quickly as possible." },
      { q: "Is there an extra charge for after-hours HVAC service?", a: "Yes — emergency slots after 3pm carry a higher rate. We're transparent about this upfront before any work begins." },
      { q: "Is a broken AC in summer an emergency?", a: "In DC summer heat, yes — especially for the elderly, infants, or people with health conditions. We treat AC failures during heat waves with full emergency priority." },
      { q: "What should I do while waiting for the HVAC tech?", a: "For AC failure: keep blinds closed, use fans, move to the coolest room. For heat failure: use space heaters safely if available, keep interior doors closed to retain warmth." },
      { q: "Do you handle commercial HVAC emergencies?", a: "Yes. Al's Twin Air responds to commercial HVAC emergencies — restaurants, offices, retail, multi-unit buildings — across the DC Metro area." },
    ],
  },

  "chiller-systems": {
    name: "Chiller Systems",
    icon: Wind,
    title: "Chiller Installation & Service in Washington DC Metro | Al's Twin Air",
    description: "Commercial chiller installation, maintenance and repair across Washington DC, Maryland & Virginia. Water-cooled, air-cooled, and absorption chillers. Call 202-388-3888.",
    badge: "Commercial Chiller Specialists · DC Metro",
    heroLine1: "Chiller Down?",
    heroLine2: "We Handle It.",
    heroSub: "Al's Twin Air provides commercial chiller installation, service, and emergency repair across the DC Metro — keeping commercial properties and facilities cool year-round.",
    intro: "Commercial cooling systems require a different level of expertise than residential HVAC. Al's Twin Air's licensed technicians specialize in commercial chiller systems — from water-cooled and air-cooled chillers to absorption units and associated cooling towers. We provide installation, preventive maintenance, and emergency repair service for commercial properties, office buildings, government facilities, and property management portfolios across the Washington DC Metro area.",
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
      { q: "Do you service chillers for commercial properties in DC?", a: "Yes. Al's Twin Air services commercial chillers across Washington DC, Maryland, and Northern Virginia for office buildings, government facilities, and large commercial properties." },
      { q: "What chiller brands do you service?", a: "We service all major brands including Carrier, Trane, York, Daikin, McQuay, and Climacool, among others." },
      { q: "How often do commercial chillers need maintenance?", a: "At minimum, an annual comprehensive inspection and service. For high-use commercial systems, semi-annual or quarterly maintenance is recommended." },
      { q: "Do you handle cooling tower service as well?", a: "Yes. Cooling towers are part of the chiller system — we service both together for integrated commercial cooling maintenance." },
      { q: "Can you handle chiller emergencies 24/7?", a: "Yes. Al's Twin Air provides 24/7 emergency commercial HVAC service including chiller emergencies. Call 202-388-3888 any time." },
    ],
  },

  "water-source": {
    name: "Water Source HVAC",
    icon: Droplets,
    title: "Water Source Heat Pump Service in Washington DC Metro | Al's Twin Air",
    description: "Water source heat pump installation, service & repair across Washington DC, Maryland & Virginia. Residential and commercial WSHP systems. Call 202-388-3888.",
    badge: "Water Source HVAC Specialists",
    heroLine1: "Water Source System",
    heroLine2: "Needs Service?",
    heroSub: "Al's Twin Air installs and services water source heat pump systems for residential and commercial properties throughout the DC Metro area.",
    intro: "Water source heat pump systems provide highly efficient heating and cooling by transferring heat to and from a water loop rather than outdoor air. These systems are common in multi-family buildings, commercial properties, and some residential applications in the Washington DC area. Al's Twin Air's licensed technicians are experienced with WSHP systems — installation, maintenance, repair, and emergency service — for all property types.",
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
      { q: "What is a water source heat pump?", a: "A water source heat pump uses a water loop (instead of outdoor air) as the heat exchange medium. They're common in multi-family buildings and commercial properties in the DC area and are highly energy efficient." },
      { q: "Do you service water source systems in apartment buildings?", a: "Yes. Al's Twin Air manages WSHP service for multi-unit residential buildings and commercial properties throughout the DC Metro." },
      { q: "How often should water source heat pumps be serviced?", a: "Annually at minimum — ideally twice per year. The water loop infrastructure (cooling towers, boilers) should also be checked as part of the overall system." },
      { q: "Do you handle the building loop as well as individual units?", a: "Yes. We service individual units and can evaluate the overall loop system including cooling towers and heat rejection equipment." },
      { q: "Can you help property managers maintain all units in a building?", a: "Absolutely. We offer portfolio maintenance contracts that cover every unit in a building — tracking service history and flagging units approaching end of life." },
    ],
  },

  "drain-cleaning": {
    name: "Drain Cleaning",
    icon: Droplets,
    title: "Drain Cleaning in Washington DC Metro | Al's Twin Air",
    description: "Professional drain cleaning in Washington DC, Maryland & Virginia. Hydro-jetting, sewer snaking, clogged sinks & toilets cleared same day. Call 202-388-3888.",
    badge: "Drain & Sewer Specialists",
    heroLine1: "Clogged Drain?",
    heroLine2: "Fixed Today.",
    heroSub: "Standing water, slow drains, backed-up sinks — Al's Twin Air clears the clog the same day across the DC Metro. No runaround, no guesswork.",
    intro: "A clogged drain never waits for a good time. Whether it's a kitchen sink backing up, a shower that won't drain, or a main sewer line showing trouble, Al's Twin Air's licensed plumbers respond fast with professional hydro-jetting, snaking, and camera inspection to clear your drains completely — not just push the problem further down the line.",
    offers: [
      "Hydro-jetting for complete sewer line cleaning",
      "Drain snaking for sinks, tubs & toilets",
      "Main sewer line clearing & inspection",
      "Sewer camera inspection to find hidden blockages",
      "Grease trap cleaning for commercial kitchens",
      "Root intrusion cutting & removal",
    ],
    signs: [
      "Water draining slowly in sinks, tubs or showers",
      "Gurgling sounds from drains or toilets",
      "Multiple fixtures clogging at the same time",
      "Sewage smell inside or outside the home",
      "Water backing up into tubs when toilet is flushed",
    ],
    process: [
      { n: "01", title: "Diagnose the Block", body: "We run a camera through your line to pinpoint exactly where and what the blockage is — grease, roots, or debris." },
      { n: "02", title: "Choose the Right Method", body: "Snaking for simple blockages. Hydro-jetting for grease buildup and root intrusion. We use the right tool every time." },
      { n: "03", title: "Clear It Completely", body: "We don't just poke a hole — we fully clear the line so water flows like new." },
      { n: "04", title: "Verify & Prevent", body: "Final camera pass confirms the line is clear. We'll advise on preventing future clogs." },
    ],
    faq: [
      { q: "Can you clear drains same day in DC?", a: "Yes — we offer same-day drain cleaning throughout the DC Metro. Call 202-388-3888 and we'll get a tech to you fast." },
      { q: "Is hydro-jetting safe for older pipes?", a: "Yes, when done by a trained technician. We inspect pipe condition first and adjust water pressure accordingly." },
      { q: "Why does my drain keep clogging?", a: "Recurring clogs usually mean a deeper buildup or a structural issue like root intrusion or a partially collapsed pipe. Camera inspection will find it." },
      { q: "Do you serve commercial properties?", a: "Absolutely. Al's Twin Air handles grease trap cleaning and commercial sewer line service throughout the DC Metro area." },
      { q: "How long does drain cleaning take?", a: "Most drain cleanings take 1–2 hours. Hydro-jetting a full sewer line may take 2–3 hours depending on line length and severity." },
    ],
  },

  "water-heater": {
    name: "Water Heater Service",
    icon: Gauge,
    title: "Water Heater Repair & Replacement in Washington DC Metro | Al's Twin Air",
    description: "Water heater repair, replacement & installation in Washington DC, Maryland & Virginia. Tank & tankless, same-day service. Licensed plumbers — call 202-388-3888.",
    badge: "Water Heater Experts · Same-Day Service",
    heroLine1: "No Hot Water?",
    heroLine2: "Fixed Today.",
    heroSub: "From emergency repairs to full tank replacements — Al's Twin Air's licensed plumbers arrive stocked and ready to restore your hot water, fast.",
    intro: "When your water heater fails, it affects everything — showers, dishes, laundry. Al's Twin Air specializes in fast water heater diagnosis, repair, and same-day replacement throughout the Washington DC Metro. Whether you have a traditional tank, a tankless system, or an aging unit running out of time, our licensed technicians will get your hot water back on quickly.",
    offers: [
      "Tank water heater repair & replacement (all brands)",
      "Tankless water heater installation & service",
      "Thermostat & heating element replacement",
      "Anode rod inspection & replacement",
      "Pressure relief valve testing & repair",
      "Energy-efficient water heater upgrades",
    ],
    signs: [
      "No hot water or water that's only lukewarm",
      "Rusty or discolored water from hot taps",
      "Rumbling, popping or banging sounds from the tank",
      "Water pooling around the base of the heater",
      "Water heater over 10 years old and running slower",
    ],
    process: [
      { n: "01", title: "Diagnose the Problem", body: "We inspect the unit — thermostat, elements, valves, and tank condition — and tell you honestly whether repair or replacement makes sense." },
      { n: "02", title: "Repair or Replace", body: "Many repairs are handled on the spot. Replacements are done same day — we carry common tank sizes on our trucks." },
      { n: "03", title: "Proper Installation", body: "All water heaters are installed to code with correct venting, pressure, and temperature settings." },
      { n: "04", title: "Test & Walk You Through", body: "We test the unit thoroughly before we leave and walk you through maintenance to extend its life." },
    ],
    faq: [
      { q: "Can you replace a water heater same day in DC?", a: "Yes. For standard tank replacements, we typically complete same-day installation throughout the DC Metro. Call 202-388-3888 to confirm availability." },
      { q: "Should I repair or replace my water heater?", a: "If the tank is leaking, heavily corroded, or over 10 years old, replacement is usually the smarter investment. We'll give you an honest recommendation." },
      { q: "Do you service tankless water heaters?", a: "Absolutely. We install, repair, and perform annual descaling on all major tankless brands including Navien, Rinnai, and Rheem." },
      { q: "What size water heater do I need?", a: "A 40-gallon tank works for 1–3 people; 50 gallons for 3–5. For larger households or commercial use, we'll size the unit correctly during the visit." },
      { q: "How long does a water heater last?", a: "Traditional tank heaters last 8–12 years. Tankless units last 15–20 years with proper maintenance." },
    ],
  },

  "pipe-repair": {
    name: "Pipe Repair & Repiping",
    icon: Wrench,
    title: "Pipe Repair & Repiping in Washington DC Metro | Al's Twin Air",
    description: "Burst pipe repair, leak detection & whole-house repiping in Washington DC, Maryland & Virginia. Fast emergency response. Licensed plumbers — call 202-388-3888.",
    badge: "Pipe & Leak Repair Specialists",
    heroLine1: "Burst Pipe?",
    heroLine2: "We Fix It Fast.",
    heroSub: "Leaking, bursting, or corroded pipes cause damage by the minute. Al's Twin Air responds fast across the DC Metro to stop the leak and protect your home.",
    intro: "A leaking or burst pipe can cause thousands of dollars in water damage within hours. Al's Twin Air's emergency pipe repair team responds fast throughout the Washington DC Metro — locating leaks with minimal wall damage, repairing or replacing damaged sections, and completing whole-house repiping when aging infrastructure needs a full upgrade.",
    offers: [
      "Emergency burst & leaking pipe repair",
      "Slab leak detection & repair",
      "Whole-house repiping (copper, PEX, CPVC)",
      "Pipe rerouting around problem areas",
      "Pinhole leak repair & copper pipe work",
      "Water pressure testing & balancing",
    ],
    signs: [
      "Sudden drop in water pressure throughout the house",
      "Wet spots on walls, ceilings, or floors",
      "Unusually high water bills without a usage change",
      "Discolored or rust-colored water",
      "Sound of running water when nothing is on",
    ],
    process: [
      { n: "01", title: "Locate the Leak", body: "We use pressure testing and leak detection equipment to pinpoint the exact source — even inside walls or under slabs." },
      { n: "02", title: "Minimize Access", body: "We make the smallest possible opening to reach the damaged pipe, protecting your walls, floors, and finishes." },
      { n: "03", title: "Repair or Replace", body: "Isolated damage gets repaired in-place. If aging pipes are the underlying issue, we'll discuss repiping options honestly." },
      { n: "04", title: "Test & Restore Pressure", body: "After repair, we pressure-test the entire system to confirm no additional leaks and correct water pressure." },
    ],
    faq: [
      { q: "What should I do if a pipe bursts?", a: "Shut off your main water valve immediately, then call Al's Twin Air at 202-388-3888. We offer emergency dispatch 24/7 across the DC Metro." },
      { q: "How do you find a slab leak without tearing up the floor?", a: "We use electronic leak detection and pressure testing to locate slab leaks precisely, minimizing concrete removal and repair costs." },
      { q: "Is whole-house repiping worth it?", a: "For homes over 40 years old with original galvanized or polybutylene pipes, repiping prevents chronic leaks, improves water quality, and protects your home's value." },
      { q: "How long does pipe repair take?", a: "Simple repairs take 1–3 hours. Slab leaks or repiping projects are planned over 1–3 days depending on home size." },
      { q: "Do you serve commercial properties?", a: "Yes. We handle commercial pipe repair and repiping across the DC Metro for offices, apartment buildings, and property management portfolios." },
    ],
  },

  "fixture-install": {
    name: "Fixture Installation",
    icon: Wrench,
    title: "Plumbing Fixture Installation in Washington DC Metro | Al's Twin Air",
    description: "Professional faucet, sink, toilet & shower fixture installation in Washington DC, Maryland & Virginia. Licensed plumbers, clean work guaranteed. Call 202-388-3888.",
    badge: "Fixture & Appliance Specialists",
    heroLine1: "New Fixtures.",
    heroLine2: "Done Right.",
    heroSub: "Faucets, sinks, showers, toilets — Al's Twin Air installs them cleanly and correctly the first time, across the DC Metro.",
    intro: "Whether you're upgrading your bathroom fixtures, installing a new kitchen faucet, or replacing outdated hardware throughout your home, Al's Twin Air handles fixture installation with precision. We work with all major brands and can install customer-supplied hardware. Every installation is leak-checked and fully tested before we leave.",
    offers: [
      "Kitchen & bathroom faucet installation & replacement",
      "Sink and vanity installation",
      "Toilet installation & replacement",
      "Shower & tub fixtures and valves",
      "Garbage disposal installation",
      "Dishwasher & appliance water line hookup",
    ],
    signs: [
      "Faucet dripping constantly even when fully closed",
      "Fixture handles that are stiff or corroded",
      "Visible rust, cracks, or chips in porcelain fixtures",
      "Slow toilet fill after flushing",
      "Dishwasher or appliance hookup needed for renovation",
    ],
    process: [
      { n: "01", title: "Review Your Fixtures", body: "We assess the existing plumbing connections, water supply lines, and drain configurations to confirm compatibility." },
      { n: "02", title: "Shut Off & Remove", body: "Supply lines are shut off, old fixtures are removed cleanly, and connections are inspected for corrosion or damage." },
      { n: "03", title: "Install & Seal", body: "New fixtures are installed, sealed, and connected to code. We don't leave anything dripping or loose." },
      { n: "04", title: "Test Thoroughly", body: "We run through every function — hot, cold, drainage — and check under-sink connections before we call it done." },
    ],
    faq: [
      { q: "Can I supply my own fixtures?", a: "Yes. Al's Twin Air installs customer-supplied fixtures. Just make sure the fixture matches your existing rough-in dimensions — we'll confirm during scheduling." },
      { q: "How long does fixture installation take?", a: "A standard faucet or toilet replacement takes 1–2 hours. Full bathroom fixture packages vary by scope." },
      { q: "Do you handle full bathroom remodeling plumbing?", a: "Yes — we handle the rough-in plumbing for bathroom additions and remodels, coordinating with your contractor." },
      { q: "What brands do you work with?", a: "We work with all major brands — Moen, Delta, Kohler, American Standard, Toto, and more." },
      { q: "Can you replace a toilet without shutting off water to the whole house?", a: "In most cases, yes — toilets have their own supply shutoff. We close the local valve and replace the toilet without affecting the rest of the house." },
    ],
  },

  "leak-detection": {
    name: "Leak Detection",
    icon: AlertTriangle,
    title: "Leak Detection Services in Washington DC Metro | Al's Twin Air",
    description: "Professional water leak detection in Washington DC, Maryland & Virginia. Slab leaks, hidden pipe leaks & wall leaks found with minimal damage. Call 202-388-3888.",
    badge: "Precision Leak Detection · Minimal Damage",
    heroLine1: "Hidden Leak?",
    heroLine2: "We'll Find It.",
    heroSub: "High water bills, wet walls, or mysterious water sounds — Al's Twin Air locates hidden leaks precisely with minimal damage to your home.",
    intro: "Hidden leaks are silent destroyers. Behind walls, under slabs, and in ceilings, undetected leaks cause mold, structural damage, and sky-high water bills before you ever see a drop. Al's Twin Air uses electronic leak detection, pressure testing, and thermal imaging to locate leaks precisely — so we open only what we need to open.",
    offers: [
      "Electronic leak detection for hidden pipe leaks",
      "Slab leak detection & repair",
      "Wall & ceiling leak location",
      "Pressure testing to confirm suspected leaks",
      "Water meter testing for invisible supply leaks",
      "Post-repair leak verification",
    ],
    signs: [
      "Unexplained spike in your monthly water bill",
      "Sound of water running when all fixtures are off",
      "Damp spots, discoloration or soft areas on walls or ceilings",
      "Mold or mildew odor without a visible source",
      "Warm spots on the floor (possible hot water slab leak)",
    ],
    process: [
      { n: "01", title: "Pressure Test the System", body: "We isolate zones and pressure-test each section to determine where the system is losing water." },
      { n: "02", title: "Electronic Leak Location", body: "We use acoustic and electronic detection equipment to listen for and locate the leak without cutting or digging." },
      { n: "03", title: "Targeted Access Only", body: "We open only the specific wall section, slab area, or ceiling panel needed — not a large exploratory hole." },
      { n: "04", title: "Repair & Verify", body: "The leak is repaired and the system is pressure-tested again to confirm complete resolution before we leave." },
    ],
    faq: [
      { q: "How do I know if I have a hidden water leak?", a: "Check your water meter with all fixtures off — if it's still moving, water is escaping. Other signs: higher water bills, warm spots on floors, or unexplained mold." },
      { q: "Can you detect a slab leak without breaking concrete?", a: "Yes. Electronic and acoustic leak detection equipment locates the leak precisely first. We then open only the minimal amount of concrete required for the repair." },
      { q: "Does insurance cover hidden leak damage?", a: "Typically yes — sudden and accidental water damage from hidden leaks is often covered. Al's Twin Air can provide documentation for your insurance claim." },
      { q: "How accurate is leak detection?", a: "Using professional-grade equipment, we can pinpoint leaks within inches in most cases — dramatically reducing damage compared to exploratory opening." },
      { q: "What causes slab leaks?", a: "Corrosion of copper pipes, high water pressure, shifting soil, and poor original installation are common causes in DC Metro homes." },
    ],
  },

  "emergency-plumbing": {
    name: "Emergency Plumbing",
    icon: Siren,
    title: "24/7 Emergency Plumbing in Washington DC Metro | Al's Twin Air",
    description: "24/7 emergency plumber in Washington DC, Maryland & Virginia. Burst pipes, flood response, sewer backup — fast dispatch, licensed techs. Call 202-388-3888.",
    badge: "24/7 Emergency Dispatch · Fast Response",
    heroLine1: "Plumbing Emergency?",
    heroLine2: "We Come to You.",
    heroSub: "Day or night, Al's Twin Air dispatches fast across the DC Metro. We screen every call, confirm urgency, and get a licensed tech to you — no waiting.",
    intro: "Plumbing emergencies don't wait for business hours. Al's Twin Air provides 24/7 emergency plumbing service throughout Washington DC, Maryland, and Northern Virginia. We screen every after-hours call with care, confirm the nature and urgency of your situation, and dispatch a licensed technician. Emergency slots start at 3pm — and we treat every one with the speed and professionalism they deserve.",
    offers: [
      "Burst pipe emergency response & repair",
      "Flood & water overflow mitigation",
      "Sewer backup emergency clearing",
      "Emergency leak detection & isolation",
      "Shut-off valve service & emergency isolation",
      "After-hours water heater failure response",
    ],
    signs: [
      "Water actively spraying or flooding in the home",
      "Sewage backing up through floor drains or toilets",
      "Complete loss of water supply",
      "Gas-line related water heater failure",
      "Toilet leaking at base with water on floor",
    ],
    process: [
      { n: "01", title: "Call or Book", body: "Call 202-388-3888 or 301-996-4274 any time. After 3pm, our emergency line connects you to a live team member immediately." },
      { n: "02", title: "We Screen & Confirm", body: "We ask about the nature of the emergency, confirm urgency with empathy, and confirm this is an after-hours service." },
      { n: "03", title: "Dispatch & Update", body: "A licensed Al's Twin Air tech is dispatched immediately. You get SMS and email confirmation." },
      { n: "04", title: "Fix It Tonight", body: "Our tech arrives, resolves the emergency, and ensures your home is stable before leaving — no partial fixes." },
    ],
    faq: [
      { q: "How quickly can Al's Twin Air respond to a plumbing emergency?", a: "We dispatch across the DC Metro and aim for fast response. Call 202-388-3888 — we'll give you an honest ETA." },
      { q: "Is there an extra charge for emergency service?", a: "Yes — after-hours emergency slots carry a higher rate. We're transparent about this upfront before any work begins." },
      { q: "What counts as a plumbing emergency?", a: "Burst pipes, active flooding, sewer backups into the home, no water supply, and toilet leaks with water on the floor are all true emergencies." },
      { q: "What should I do while waiting for the plumber?", a: "Shut off the main water supply valve if water is flooding. Place towels or containers to limit damage. Don't use any drains if sewage is backing up." },
      { q: "Do you serve commercial properties for emergency plumbing?", a: "Yes. Al's Twin Air responds to plumbing emergencies for commercial properties, apartment buildings, and property management portfolios across the DC Metro." },
    ],
  },

  "inspections": {
    name: "Plumbing Inspections",
    icon: ShieldCheck,
    title: "Plumbing Inspections & Preventive Maintenance in DC Metro | Al's Twin Air",
    description: "Pre-purchase plumbing inspections, backflow testing & preventive maintenance in Washington DC, Maryland & Virginia. Licensed plumbers — call 202-388-3888.",
    badge: "Inspections & Preventive Maintenance",
    heroLine1: "Catch Problems",
    heroLine2: "Before They Start.",
    heroSub: "Pre-purchase inspections, backflow testing, and preventive maintenance across the DC Metro — Al's Twin Air keeps your plumbing healthy year-round.",
    intro: "The best plumbing repair is the one you never need. Al's Twin Air offers comprehensive plumbing inspections and preventive maintenance programs for homeowners, property managers, and commercial clients throughout the Washington DC Metro. From pre-purchase inspections to annual backflow testing, we help you avoid expensive surprises.",
    offers: [
      "Pre-purchase home plumbing inspections",
      "Backflow prevention device testing & certification",
      "Water pressure testing & regulation",
      "Full plumbing system health inspection",
      "Water quality testing & analysis",
      "Annual preventive maintenance plans for properties",
    ],
    signs: [
      "Purchasing a home and wanting plumbing peace of mind",
      "Commercial property requiring annual backflow certification",
      "Older home with unknown pipe condition",
      "High water bills without an obvious explanation",
      "Property management needing regular maintenance scheduling",
    ],
    process: [
      { n: "01", title: "Schedule & Scope", body: "We discuss what you need — full home inspection, backflow test, or targeted evaluation — and schedule at your convenience." },
      { n: "02", title: "Full System Review", body: "We inspect supply lines, drains, water heater, fixtures, visible pipes, water pressure, and accessible connections." },
      { n: "03", title: "Written Report", body: "You receive a detailed written report of findings, condition ratings, and prioritized recommendations." },
      { n: "04", title: "Repair or Monitor", body: "If issues are found, we provide honest repair quotes. For healthy systems, we'll recommend a maintenance schedule." },
    ],
    faq: [
      { q: "Do I need a plumbing inspection before buying a home?", a: "Strongly recommended. A standard home inspection often overlooks plumbing-specific issues. Al's Twin Air's inspection gives you a complete picture." },
      { q: "How long does a plumbing inspection take?", a: "A thorough residential inspection takes 1.5–2.5 hours. Commercial inspections vary by property size and complexity." },
      { q: "What is backflow testing and who needs it?", a: "Backflow preventers protect your drinking water from contamination. Commercial properties and some residential connections require annual backflow testing and certification." },
      { q: "How often should I have my plumbing inspected?", a: "For older homes (30+ years), annual inspection is smart. For newer construction, every 2–3 years is sufficient unless you notice a problem." },
      { q: "Can you provide documentation for insurance or code compliance?", a: "Yes — Al's Twin Air provides written inspection reports, backflow test certificates, and compliance documentation." },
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
    name: "Al's Twin Air, LLC",
    telephone: "+12023883888",
    address: {
      "@type": "PostalAddress",
      streetAddress: "1914 Benning Road NE Suite 100",
      addressLocality: "Washington",
      addressRegion: "DC",
      postalCode: "20002",
      addressCountry: "US",
    },
    openingHoursSpecification: [{ "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"], opens: "00:00", closes: "23:59" }],
    priceRange: "$$",
    areaServed: ["Washington DC", "Montgomery County MD", "Prince George's County MD", "Arlington VA", "Alexandria VA"],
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
    provider: { "@type": "HVACBusiness", name: "Al's Twin Air, LLC" },
    areaServed: { "@type": "City", name: "Washington DC" },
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
          {["Licensed & Insured", "Washington DC Metro", "Open 24 Hours", "Same-Day Service", "No Hidden Fees"].map((t) => (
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
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-charcoal mb-5">{svc.name} by Al's Twin Air</h2>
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
              <p className="text-muted-foreground mb-4">Recognizing any of these? Don't wait — call Al's Twin Air now.</p>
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
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-charcoal">How Al's Twin Air Gets It Done</h2>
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

      {/* Why Al's Twin Air */}
      <section className="py-20 bg-charcoal">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
          <Reveal>
            <div>
              <p className="text-turquoise text-xs font-semibold tracking-[0.2em] uppercase mb-3">Why Al's Twin Air</p>
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-white mb-5">Washington DC Metro's Trusted HVAC & Plumbing Team</h2>
              <p className="text-white/70 leading-relaxed mb-6">
                Al's Twin Air, LLC is based in Washington, DC and serves the entire DC Metro area — District, Maryland suburbs, and Northern Virginia. We're licensed, insured, and available 24 hours a day, 7 days a week. HVAC and plumbing from one trusted team.
              </p>
              <ul className="space-y-3">
                {["Licensed & fully insured", "Same-day and emergency service available", "Upfront pricing — no surprises on your invoice", "SMS & email confirmation on every booking", "HVAC and plumbing from one team"].map((item) => (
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
                { label: "DC Metro", sub: "Service Area" },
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
              {svc.name} — Washington DC Metro
            </h2>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Al's Twin Air provides {svc.name.toLowerCase()} services throughout {AREA} — and everywhere in between across DC, Maryland & Virginia.
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              {["Washington, DC", "Silver Spring", "Bethesda", "College Park", "Hyattsville", "Rockville", "Bowie", "Upper Marlboro", "Arlington", "Alexandria"].map((city) => (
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
            <p className="text-white/75 text-lg mb-8">Schedule online or call Al's Twin Air directly — same-day service across the DC Metro.</p>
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
            <p className="text-white/50 text-sm">Licensed. Insured. Open 24 Hours. Washington DC 20002.</p>
          </Reveal>
        </div>
      </section>

      <SiteFooter />
      <VoiceWidget />
    </div>
  );
}
