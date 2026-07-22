import { createFileRoute, notFound } from "@tanstack/react-router";
import { Phone, MapPin, CheckCircle2, ArrowRight, Calendar, ShieldCheck, Clock, Star, ChevronDown } from "lucide-react";
import { useState } from "react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";

const PHONE = "301-555-1234";
const EMAIL = "dave@calldaveair.com";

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
  | "lanham"
  | "bowie"
  | "upper-marlboro"
  | "college-park"
  | "hyattsville"
  | "greenbelt"
  | "landover"
  | "riverdale-park"
  | "beltsville"
  | "laurel"
  | "washington-dc"
  | "silver-spring"
  | "bethesda"
  | "rockville"
  | "arlington"
  | "alexandria";

const LOCATIONS_DATA: Record<LocationSlug, LocationData> = {
  "lanham": {
    name: "Lanham",
    state: "MD",
    county: "Prince George's County",
    zip: "20706",
    title: "Emergency HVAC in Lanham, MD | Call Dave! Emergency HVAC Services",
    description: "Licensed emergency HVAC service in Lanham, MD. AC repair, heating & boilers, 24/7 emergency dispatch. Call 301-555-1234.",
    badge: "Lanham, MD · Home Base · 24/7",
    heroLine1: "Lanham's Own",
    heroLine2: "Emergency HVAC Team.",
    heroSub: "Call Dave! is based right here in Lanham — fast AC and heating repair, honest pricing, and 24/7 emergency dispatch for homes and businesses across Prince George's County.",
    intro: "Call Dave! is based in Lanham, MD — so when your AC dies on a July afternoon or your heat goes out overnight, we're not driving in from across the Beltway. We know Lanham's mix of single-family homes, townhomes, and garden apartments along Annapolis Road and Lanham-Severn Road, and we carry parts for the systems most common in this part of Prince George's County.",
    nearbyAreas: ["Glenn Dale", "Seabrook", "New Carrollton", "Landover", "Greenbelt", "Bowie"],
    faq: [
      { q: "Do you offer emergency HVAC service in Lanham?", a: "Yes — Call Dave! is based in Lanham, MD 20706. We're a local team, so response times in Lanham and the immediate surrounding area are typically our fastest." },
      { q: "How fast can you get to me in Lanham?", a: "Since we're based in Lanham, we usually have the shortest response times right here. Call 301-555-1234 and we'll give you an honest ETA." },
      { q: "Do you service townhomes and garden apartments in Lanham?", a: "Yes. We work on split systems, central air, and multi-unit HVAC common in Lanham's townhome and garden apartment communities." },
      { q: "Do you offer 24/7 emergency HVAC in Lanham?", a: "Yes — 24 hours a day, 7 days a week. Call 301-555-1234 any time for emergency dispatch in Lanham." },
      { q: "Do you work with property managers in Lanham?", a: "Yes. We maintain HVAC portfolios for property managers in Lanham — maintenance contracts, priority response, and detailed service documentation." },
    ],
  },
  "bowie": {
    name: "Bowie",
    state: "MD",
    county: "Prince George's County",
    zip: "20715",
    title: "Emergency HVAC in Bowie, MD | Call Dave! Emergency HVAC Services",
    description: "Licensed emergency HVAC service in Bowie, MD. AC repair, heating, 24/7 emergency dispatch. Call 301-555-1234.",
    badge: "Bowie, MD · Prince George's County",
    heroLine1: "Bowie HVAC —",
    heroLine2: "Fast & Reliable.",
    heroSub: "Call Dave! serves Bowie homeowners and businesses with licensed emergency HVAC — same-day service, 24/7 emergency availability, upfront pricing.",
    intro: "Bowie is Prince George's County's largest city, with a wide range of residential and commercial properties. Call Dave! brings fast, reliable HVAC service to Bowie — from split system AC repair and heating tune-ups to full system replacement — with quick response and consistent professional quality.",
    nearbyAreas: ["Upper Marlboro", "Crofton", "Mitchellville", "Laurel", "Lanham"],
    faq: [
      { q: "Do you serve Bowie, MD for emergency HVAC?", a: "Yes. Call Dave! serves all of Bowie, MD. Call 301-555-1234 for same-day and emergency service." },
      { q: "Can you fix AC in Bowie same day?", a: "Yes. We offer same-day AC repair throughout Bowie. Call us early for the best availability." },
      { q: "Do you offer 24/7 emergency HVAC in Bowie?", a: "Yes. Call 301-555-1234 any time for emergency HVAC dispatch in Bowie and surrounding areas." },
      { q: "Do you handle heating installs for new construction in Bowie?", a: "Yes. We handle heating and cooling installation for new and recently built homes throughout Bowie." },
      { q: "Do you service commercial HVAC in Bowie?", a: "Yes. We service commercial HVAC systems and rooftop units for businesses in Bowie." },
    ],
  },
  "upper-marlboro": {
    name: "Upper Marlboro",
    state: "MD",
    county: "Prince George's County",
    zip: "20772",
    title: "Emergency HVAC in Upper Marlboro, MD | Call Dave! Emergency HVAC Services",
    description: "Licensed emergency HVAC service in Upper Marlboro, MD. AC repair, heating, 24/7 emergency dispatch. Call 301-555-1234.",
    badge: "Upper Marlboro, MD · Prince George's County",
    heroLine1: "Upper Marlboro",
    heroLine2: "Emergency HVAC.",
    heroSub: "Call Dave! serves Upper Marlboro and Prince George's County with licensed HVAC — 24/7 emergency dispatch, same-day service, professional results.",
    intro: "Upper Marlboro is the Prince George's County seat, with a mix of established neighborhoods, newer developments, and government facilities. Call Dave! brings full-service emergency HVAC to Upper Marlboro — reliable, licensed, and available around the clock.",
    nearbyAreas: ["Bowie", "Largo", "Capitol Heights", "Kettering", "Brandywine"],
    faq: [
      { q: "Do you serve Upper Marlboro, MD for emergency HVAC?", a: "Yes. Call Dave! serves Upper Marlboro and surrounding Prince George's County communities." },
      { q: "How quickly can you respond to an HVAC emergency in Upper Marlboro?", a: "We dispatch fast from our Lanham base across Prince George's County. Call 301-555-1234 for current availability." },
      { q: "Do you service government facilities in Upper Marlboro?", a: "Yes. We service government and municipal facilities with vetted technicians." },
      { q: "Can you replace a heating system in Upper Marlboro?", a: "Yes. We install and replace gas boilers, furnaces, and heat pumps throughout Upper Marlboro." },
      { q: "Do you offer HVAC maintenance plans in Upper Marlboro?", a: "Yes. We offer seasonal tune-up plans and priority scheduling for homeowners and businesses throughout Upper Marlboro." },
    ],
  },
  "college-park": {
    name: "College Park",
    state: "MD",
    county: "Prince George's County",
    zip: "20740",
    title: "Emergency HVAC in College Park, MD | Call Dave! Emergency HVAC Services",
    description: "Licensed emergency HVAC service in College Park, MD. AC repair, heating, 24/7 emergency dispatch. Call 301-555-1234.",
    badge: "College Park, MD · Prince George's County",
    heroLine1: "College Park",
    heroLine2: "HVAC Experts.",
    heroSub: "Call Dave! serves College Park and Prince George's County with licensed emergency HVAC — fast response, transparent pricing, 24/7 availability.",
    intro: "College Park's mix of student housing, single-family homes, and commercial properties creates a wide range of HVAC needs. Call Dave! serves College Park with the same professional standard we bring across Prince George's County — quick response, licensed technicians, and honest pricing.",
    nearbyAreas: ["Hyattsville", "Greenbelt", "Beltsville", "Lanham", "Riverdale Park"],
    faq: [
      { q: "Do you serve College Park, MD for emergency HVAC?", a: "Yes. Call Dave! serves College Park and the surrounding Prince George's County area. Call 301-555-1234 for same-day and emergency service." },
      { q: "Do you service rental properties in College Park?", a: "Yes. We service rental properties and work with property managers throughout College Park — HVAC repair and maintenance contracts available." },
      { q: "Can you fix a broken AC in College Park fast?", a: "Yes. We offer same-day AC repair throughout College Park. Call early for the best availability." },
      { q: "Do you offer 24/7 emergency HVAC in College Park?", a: "Yes — 24/7 emergency dispatch to College Park and surrounding areas. Call 301-555-1234 any time." },
      { q: "Do you service commercial properties in College Park?", a: "Yes. We handle HVAC for commercial properties, restaurants, and office buildings in College Park." },
    ],
  },
  "hyattsville": {
    name: "Hyattsville",
    state: "MD",
    county: "Prince George's County",
    zip: "20781",
    title: "Emergency HVAC in Hyattsville, MD | Call Dave! Emergency HVAC Services",
    description: "Licensed emergency HVAC service in Hyattsville, MD. AC repair, heating, 24/7 emergency dispatch. Call 301-555-1234.",
    badge: "Hyattsville, MD · Prince George's County",
    heroLine1: "Hyattsville HVAC",
    heroLine2: "— Done Right.",
    heroSub: "Call Dave! serves Hyattsville with licensed emergency HVAC — fast, professional, and available around the clock.",
    intro: "Hyattsville sits right at the DC border, making it one of the closest and most accessible communities we serve from our Lanham base. Call Dave! brings fast HVAC service to Hyattsville — from routine maintenance to emergency callouts — with the speed residents expect.",
    nearbyAreas: ["Bladensburg", "Langley Park", "College Park", "Mount Rainier", "Riverdale Park"],
    faq: [
      { q: "Do you serve Hyattsville, MD for emergency HVAC?", a: "Yes. Call Dave! serves Hyattsville and surrounding Prince George's County communities. Call 301-555-1234 for same-day and emergency service." },
      { q: "How fast can you respond to an emergency in Hyattsville?", a: "Hyattsville is close to our Lanham base, so we typically have fast response times. Call 301-555-1234 for current availability." },
      { q: "Do you service apartments and multi-family buildings in Hyattsville?", a: "Yes. We handle HVAC for multi-family and mixed-use buildings throughout Hyattsville." },
      { q: "Can you replace a heating or cooling system in Hyattsville same day?", a: "In most cases, yes — call early and we can often complete a replacement by the evening." },
      { q: "Do you handle boiler service in Hyattsville?", a: "Yes. Many older Hyattsville homes use boiler systems. Our technicians service, repair, and replace all boiler types." },
    ],
  },
  "greenbelt": {
    name: "Greenbelt",
    state: "MD",
    county: "Prince George's County",
    zip: "20770",
    title: "Emergency HVAC in Greenbelt, MD | Call Dave! Emergency HVAC Services",
    description: "Licensed emergency HVAC service in Greenbelt, MD. AC repair, heating, 24/7 emergency dispatch. Call 301-555-1234.",
    badge: "Greenbelt, MD · Prince George's County",
    heroLine1: "Greenbelt HVAC",
    heroLine2: "You Can Count On.",
    heroSub: "Call Dave! serves Greenbelt's co-op homes, garden apartments, and newer developments with licensed emergency HVAC — 24/7 availability.",
    intro: "Greenbelt's historic GHI co-op homes sit alongside newer townhome and apartment developments near NASA Goddard and the Beltway. Call Dave! services both the original 1930s-era housing and modern systems throughout Greenbelt, with fast dispatch from our Lanham base just down the road.",
    nearbyAreas: ["College Park", "Lanham", "Beltsville", "Riverdale Park", "Landover"],
    faq: [
      { q: "Do you serve Greenbelt, MD for emergency HVAC?", a: "Yes. Call Dave! serves Greenbelt and the surrounding Prince George's County area. Call 301-555-1234 for same-day and emergency service." },
      { q: "Do you work on HVAC in the older Greenbelt co-op (GHI) homes?", a: "Yes. We're experienced with the heating and cooling retrofits common in Greenbelt's historic GHI homes, alongside standard central systems in newer construction." },
      { q: "Do you service apartments near Greenbelt Metro?", a: "Yes. We handle HVAC for apartment and condo buildings throughout the Greenbelt Metro area." },
      { q: "Do you offer 24/7 emergency HVAC in Greenbelt?", a: "Yes — call 301-555-1234 any time for emergency dispatch in Greenbelt." },
      { q: "How fast can you respond to a call in Greenbelt?", a: "Greenbelt is a short drive from our Lanham base, so response times are typically fast. Call for a current ETA." },
    ],
  },
  "landover": {
    name: "Landover",
    state: "MD",
    county: "Prince George's County",
    zip: "20785",
    title: "Emergency HVAC in Landover, MD | Call Dave! Emergency HVAC Services",
    description: "Licensed emergency HVAC service in Landover, MD. AC repair, heating, commercial HVAC, 24/7 emergency dispatch. Call 301-555-1234.",
    badge: "Landover, MD · Prince George's County",
    heroLine1: "Landover's Trusted",
    heroLine2: "HVAC Team.",
    heroSub: "Call Dave! serves Landover's homes, warehouses, and commercial properties with licensed emergency HVAC — same-day and 24/7 service.",
    intro: "Landover's mix of residential neighborhoods, warehouse space, and commercial corridors near FedEx Field means a wide range of HVAC needs. Call Dave! handles both residential comfort systems and commercial HVAC for Landover businesses, with fast dispatch from nearby Lanham.",
    nearbyAreas: ["Lanham", "Cheverly", "New Carrollton", "Capitol Heights", "Bowie"],
    faq: [
      { q: "Do you serve Landover, MD for emergency HVAC?", a: "Yes. Call Dave! serves Landover and the surrounding Prince George's County area. Call 301-555-1234 for same-day and emergency service." },
      { q: "Do you service commercial and warehouse HVAC in Landover?", a: "Yes. We service rooftop units, commercial systems, and warehouse HVAC throughout Landover's commercial corridors." },
      { q: "How fast can you respond to a call in Landover?", a: "Landover is close to our Lanham base — call 301-555-1234 and we'll give you a current ETA." },
      { q: "Do you offer 24/7 emergency HVAC in Landover?", a: "Yes — 24 hours a day, 7 days a week. Call any time for emergency dispatch." },
      { q: "Do you handle HVAC for events or venues near FedEx Field?", a: "Yes. We service commercial HVAC for venues, retail, and event-adjacent properties throughout the Landover area." },
    ],
  },
  "riverdale-park": {
    name: "Riverdale Park",
    state: "MD",
    county: "Prince George's County",
    zip: "20737",
    title: "Emergency HVAC in Riverdale Park, MD | Call Dave! Emergency HVAC Services",
    description: "Licensed emergency HVAC service in Riverdale Park, MD. AC repair, heating, 24/7 emergency dispatch. Call 301-555-1234.",
    badge: "Riverdale Park, MD · Prince George's County",
    heroLine1: "Riverdale Park",
    heroLine2: "HVAC — Fast.",
    heroSub: "Call Dave! serves Riverdale Park's historic homes and newer transit-oriented developments with licensed emergency HVAC, 24/7.",
    intro: "Riverdale Park's revitalized downtown near the MARC station has brought a mix of historic homes and new construction along Route 1. Call Dave! services both — from older forced-air systems to new-build central air — with fast response from our Lanham base.",
    nearbyAreas: ["Hyattsville", "College Park", "Bladensburg", "Greenbelt", "Beltsville"],
    faq: [
      { q: "Do you serve Riverdale Park, MD for emergency HVAC?", a: "Yes. Call Dave! serves Riverdale Park and the surrounding Prince George's County area. Call 301-555-1234 for same-day and emergency service." },
      { q: "Do you service the newer developments near the Riverdale Park MARC station?", a: "Yes. We install and service HVAC in the newer townhome and mixed-use developments throughout Riverdale Park." },
      { q: "Do you work on older homes in Riverdale Park?", a: "Yes. We service legacy forced-air and boiler systems common in Riverdale Park's older housing stock." },
      { q: "Do you offer 24/7 emergency HVAC in Riverdale Park?", a: "Yes — call 301-555-1234 any time for emergency dispatch." },
      { q: "How fast can you respond to a call in Riverdale Park?", a: "Riverdale Park is close to our Lanham base, so response times are typically fast." },
    ],
  },
  "beltsville": {
    name: "Beltsville",
    state: "MD",
    county: "Prince George's County",
    zip: "20705",
    title: "Emergency HVAC in Beltsville, MD | Call Dave! Emergency HVAC Services",
    description: "Licensed emergency HVAC service in Beltsville, MD. AC repair, heating, 24/7 emergency dispatch. Call 301-555-1234.",
    badge: "Beltsville, MD · Prince George's County",
    heroLine1: "Beltsville HVAC",
    heroLine2: "Done Right.",
    heroSub: "Call Dave! serves Beltsville homeowners and businesses along the Route 1 corridor with licensed emergency HVAC, 24/7.",
    intro: "Beltsville's mix of single-family homes, research campuses, and Route 1 commercial properties calls for HVAC technicians who can handle both residential and light commercial work. Call Dave! covers all of it, with quick dispatch from our nearby Lanham base.",
    nearbyAreas: ["College Park", "Laurel", "Greenbelt", "Lanham", "Riverdale Park"],
    faq: [
      { q: "Do you serve Beltsville, MD for emergency HVAC?", a: "Yes. Call Dave! serves Beltsville and the surrounding Prince George's County area. Call 301-555-1234 for same-day and emergency service." },
      { q: "Do you service homes near the USDA research campus in Beltsville?", a: "Yes. We service residential HVAC throughout the neighborhoods surrounding the Beltsville Agricultural Research Center." },
      { q: "Do you handle commercial HVAC along Route 1 in Beltsville?", a: "Yes. We service light commercial and office HVAC systems throughout the Route 1 corridor in Beltsville." },
      { q: "Do you offer 24/7 emergency HVAC in Beltsville?", a: "Yes — call 301-555-1234 any time for emergency dispatch." },
      { q: "How fast can you respond to a call in Beltsville?", a: "Beltsville is close to our Lanham base — call for a current ETA." },
    ],
  },
  "laurel": {
    name: "Laurel",
    state: "MD",
    county: "Prince George's County",
    zip: "20707",
    title: "Emergency HVAC in Laurel, MD | Call Dave! Emergency HVAC Services",
    description: "Licensed emergency HVAC service in Laurel, MD. AC repair, heating, 24/7 emergency dispatch. Call 301-555-1234.",
    badge: "Laurel, MD · Prince George's County",
    heroLine1: "Laurel's Emergency",
    heroLine2: "HVAC Team.",
    heroSub: "Call Dave! serves Laurel — from the historic Main Street district to newer developments near Fort Meade — with licensed emergency HVAC, 24/7.",
    intro: "Laurel's blend of historic mill-town homes, mid-century neighborhoods, and newer construction near Fort Meade means a wide range of heating and cooling systems. Call Dave! services all of it, with fast dispatch from our Lanham base along Route 1 and Route 198.",
    nearbyAreas: ["Beltsville", "Bowie", "Savage", "Fort Meade", "College Park"],
    faq: [
      { q: "Do you serve Laurel, MD for emergency HVAC?", a: "Yes. Call Dave! serves Laurel and the surrounding Prince George's County area. Call 301-555-1234 for same-day and emergency service." },
      { q: "Do you work on older homes in historic Laurel?", a: "Yes. We service legacy heating systems and boilers common in Laurel's older mill-town neighborhoods." },
      { q: "Do you service newer construction near Fort Meade?", a: "Yes. We install and service central air and modern heat pump systems throughout Laurel's newer developments." },
      { q: "Do you offer 24/7 emergency HVAC in Laurel?", a: "Yes — call 301-555-1234 any time for emergency dispatch." },
      { q: "Do you offer HVAC maintenance plans in Laurel?", a: "Yes. We offer seasonal tune-up plans and priority scheduling for Laurel homeowners and businesses." },
    ],
  },
  "washington-dc": {
    name: "Washington",
    state: "DC",
    county: "Washington DC",
    zip: "20002",
    title: "Emergency HVAC in Washington, DC | Call Dave! Emergency HVAC Services",
    description: "Licensed emergency HVAC service extending into Washington, DC from Lanham, MD. AC repair, heating, boilers, 24/7 emergency. Call 301-555-1234.",
    badge: "Washington, DC · DC-Adjacent Service",
    heroLine1: "Washington DC",
    heroLine2: "Emergency HVAC.",
    heroSub: "Call Dave! extends emergency HVAC service from Lanham, MD into Washington, DC — boilers, AC repair, and 24/7 dispatch for homes and businesses across the District.",
    intro: "Call Dave! is based in nearby Lanham, MD and extends HVAC service into Washington, DC — including the city's mix of historic row houses, modern condos, and commercial properties. Whether it's a failing boiler in a Capitol Hill row house or a broken AC in a Navy Yard apartment, we're just across the county line.",
    nearbyAreas: ["Hyattsville", "Riverdale Park", "Landover", "Silver Spring", "Bethesda"],
    faq: [
      { q: "Do you offer emergency HVAC service in Washington, DC?", a: "Yes — Call Dave! is based in Lanham, MD and extends service into Washington, DC for residential and commercial customers." },
      { q: "Can you handle DC row house boilers?", a: "Yes. DC row houses frequently use hot water boilers and radiator systems. Our technicians service all boiler types including gas, oil, and combination systems." },
      { q: "Do you service commercial properties in DC?", a: "Yes. Call Dave! has experience with multi-unit residential and commercial properties throughout DC." },
      { q: "Do you offer 24/7 emergency HVAC in DC?", a: "Yes — 24 hours a day, 7 days a week. Call 301-555-1234 any time for emergency dispatch." },
      { q: "Do you provide property management HVAC service in DC?", a: "Yes. We maintain HVAC portfolios for property managers in DC — maintenance contracts, priority response, and detailed service documentation." },
    ],
  },
  "silver-spring": {
    name: "Silver Spring",
    state: "MD",
    county: "Montgomery County",
    zip: "20901",
    title: "Emergency HVAC in Silver Spring, MD | Call Dave! Emergency HVAC Services",
    description: "Licensed emergency HVAC service in Silver Spring, MD. AC repair, heating, 24/7 emergency service. Call 301-555-1234.",
    badge: "Silver Spring, MD · Montgomery County",
    heroLine1: "Silver Spring",
    heroLine2: "HVAC Done Right.",
    heroSub: "Call Dave! serves Silver Spring with licensed HVAC technicians — same-day service, 24/7 emergency dispatch, upfront pricing.",
    intro: "Silver Spring is one of the most dynamic communities in the DC Metro area, with a mix of garden apartments, single-family homes, and commercial properties. Call Dave! brings HVAC expertise to Silver Spring — from seasonal AC tune-ups to boiler repairs and emergency dispatch.",
    nearbyAreas: ["Washington DC", "Takoma Park", "Wheaton", "Hyattsville", "Bethesda"],
    faq: [
      { q: "Do you serve Silver Spring, MD for emergency HVAC?", a: "Yes. Call Dave! serves all of Silver Spring, MD including residential neighborhoods and commercial properties. Call 301-555-1234 for same-day and emergency service." },
      { q: "Can you repair AC units in Silver Spring apartments?", a: "Yes. We service split systems and central air systems in apartments and condos throughout Silver Spring." },
      { q: "Do you offer emergency HVAC in Silver Spring?", a: "Yes — 24/7. Call 301-555-1234 any time." },
      { q: "Do you handle boiler service in Silver Spring?", a: "Yes. Many Silver Spring homes use boiler and radiator systems. Our technicians service, repair, and replace all boiler types." },
      { q: "Can you service HVAC for a multi-unit building in Silver Spring?", a: "Yes. We handle HVAC for apartment buildings and commercial properties, including maintenance contracts and emergency response." },
    ],
  },
  "bethesda": {
    name: "Bethesda",
    state: "MD",
    county: "Montgomery County",
    zip: "20814",
    title: "Emergency HVAC in Bethesda, MD | Call Dave! Emergency HVAC Services",
    description: "Licensed emergency HVAC service in Bethesda, MD. AC repair, heating & boilers, emergency service. Call 301-555-1234.",
    badge: "Bethesda, MD · Montgomery County",
    heroLine1: "Bethesda's Trusted",
    heroLine2: "HVAC Team.",
    heroSub: "Call Dave! serves Bethesda homeowners and property managers with licensed HVAC — same-day availability and 24/7 emergency response.",
    intro: "Bethesda's mix of luxury homes, mid-century ranches, and high-rise condos demands HVAC expertise that covers a wide range of systems. Call Dave! provides the full spectrum — from chiller systems in commercial properties to boiler repair in older Bethesda homes.",
    nearbyAreas: ["Chevy Chase", "Rockville", "Silver Spring", "Washington DC", "Potomac"],
    faq: [
      { q: "Do you provide emergency HVAC in Bethesda, MD?", a: "Yes. Call Dave! serves Bethesda and Montgomery County with residential and commercial HVAC. Call 301-555-1234." },
      { q: "Do you service high-rise and condo HVAC in Bethesda?", a: "Yes. We service fan coil units, water source heat pumps, and central systems common in Bethesda high-rises and condominiums." },
      { q: "Can you handle an HVAC emergency in Bethesda?", a: "Yes — 24/7 emergency dispatch to Bethesda for AC failures and heating emergencies." },
      { q: "Do you offer HVAC maintenance contracts in Bethesda?", a: "Yes. Our maintenance contracts cover seasonal tune-ups, priority scheduling, and discounted repair rates." },
      { q: "Do you work on older Bethesda homes with original HVAC?", a: "Yes. We regularly service homes with older boiler systems and legacy HVAC equipment throughout Bethesda." },
    ],
  },
  "rockville": {
    name: "Rockville",
    state: "MD",
    county: "Montgomery County",
    zip: "20850",
    title: "Emergency HVAC in Rockville, MD | Call Dave! Emergency HVAC Services",
    description: "Licensed emergency HVAC service in Rockville, MD. AC repair, heating & boilers, emergency service. Call 301-555-1234.",
    badge: "Rockville, MD · Montgomery County",
    heroLine1: "Rockville's HVAC",
    heroLine2: "Pros.",
    heroSub: "Call Dave! serves Rockville and Montgomery County with licensed HVAC — same-day service, maintenance contracts, 24/7 emergency response.",
    intro: "Rockville is one of Montgomery County's largest cities, with a diverse range of residential homes and major commercial properties. Call Dave! serves Rockville with the full scope of HVAC services — from split system installations to boiler replacements and leak detection — backed by 24/7 availability.",
    nearbyAreas: ["Gaithersburg", "Germantown", "Bethesda", "Silver Spring", "North Bethesda"],
    faq: [
      { q: "Do you provide emergency HVAC service in Rockville, MD?", a: "Yes. Call Dave! serves Rockville and all of Montgomery County. Call 301-555-1234 for residential and commercial service." },
      { q: "Do you offer HVAC maintenance contracts in Rockville?", a: "Yes. Our maintenance plans cover spring AC tune-ups, fall heating check-ups, filter programs, and priority response." },
      { q: "Can you service commercial HVAC in Rockville?", a: "Yes. We service commercial HVAC systems including rooftop units, chiller systems, and water source heat pumps." },
      { q: "Do you offer emergency HVAC in Rockville?", a: "Yes — 24/7 emergency service throughout Rockville and Montgomery County." },
      { q: "Do you handle property management HVAC in Rockville?", a: "Yes. We maintain HVAC portfolios for property managers in Rockville — covering service documentation across all properties." },
    ],
  },
  "arlington": {
    name: "Arlington",
    state: "VA",
    county: "Arlington County",
    zip: "22201",
    title: "Emergency HVAC in Arlington, VA | Call Dave! Emergency HVAC Services",
    description: "Licensed emergency HVAC service in Arlington, VA. AC repair, heating & boilers, emergency service. Call 301-555-1234.",
    badge: "Arlington, VA · Arlington County",
    heroLine1: "Arlington HVAC",
    heroLine2: "Experts.",
    heroSub: "Call Dave! crosses the river to serve Arlington, VA with licensed HVAC — same-day service, emergency response, and maintenance contracts.",
    intro: "Arlington's dense mix of condos, row houses, apartments, and commercial properties creates demanding HVAC needs. Call Dave! serves Arlington with the full range of services — from water source heat pump maintenance in high-rises to emergency AC repair — with fast response and professional quality.",
    nearbyAreas: ["Washington DC", "Alexandria", "Falls Church", "Crystal City", "Rosslyn"],
    faq: [
      { q: "Do you provide emergency HVAC service in Arlington, VA?", a: "Yes. Call Dave! serves Arlington, VA for residential and commercial HVAC. Call 301-555-1234." },
      { q: "Do you service water source heat pumps in Arlington high-rises?", a: "Yes. We're experienced with WSHP systems common in Arlington condos and apartment buildings." },
      { q: "Can you handle emergency HVAC in Arlington?", a: "Yes — 24/7 emergency HVAC service in Arlington. Call 301-555-1234 any time." },
      { q: "Are you licensed to work in Virginia?", a: "Yes. Call Dave! holds the licenses required for HVAC work in Virginia and carries full liability insurance on all jobs." },
      { q: "Do you offer maintenance contracts for Arlington property managers?", a: "Yes. We maintain HVAC portfolios for property managers throughout Arlington — with priority response and service documentation." },
    ],
  },
  "alexandria": {
    name: "Alexandria",
    state: "VA",
    county: "Alexandria City",
    zip: "22301",
    title: "Emergency HVAC in Alexandria, VA | Call Dave! Emergency HVAC Services",
    description: "Licensed emergency HVAC service in Alexandria, VA. AC repair, heating & boilers, emergency service. Call 301-555-1234.",
    badge: "Alexandria, VA · Historic & Modern Properties",
    heroLine1: "Alexandria HVAC",
    heroLine2: "Done Right.",
    heroSub: "Call Dave! serves Alexandria, VA — from Old Town's historic townhomes to modern condos — with licensed HVAC, same-day service, and 24/7 emergency response.",
    intro: "Alexandria's unique mix of historic Old Town townhomes and modern developments demands HVAC expertise that spans generations of systems. Call Dave! serves Alexandria with the skill to handle both — from a boiler system in a 19th-century row house to a modern split system installation in a new condo.",
    nearbyAreas: ["Arlington", "Washington DC", "Fairfax", "Mount Vernon", "Crystal City"],
    faq: [
      { q: "Do you serve Alexandria, VA for emergency HVAC?", a: "Yes. Call Dave! serves Alexandria, VA including Old Town, Del Ray, and surrounding neighborhoods. Call 301-555-1234." },
      { q: "Can you service HVAC in Old Town Alexandria historic homes?", a: "Yes. We work with older HVAC systems — boilers, radiators, and legacy forced-air — common in Old Town Alexandria's historic properties." },
      { q: "Do you offer emergency HVAC in Alexandria?", a: "Yes — 24/7. Call 301-555-1234 any time for emergency service in Alexandria." },
      { q: "Are you licensed to work in Alexandria, VA?", a: "Yes. We hold the required Virginia licenses and carry full liability insurance for all work in Alexandria." },
      { q: "Can you maintain HVAC systems for Alexandria property managers?", a: "Yes. We offer maintenance contracts for property managers in Alexandria covering residential and commercial portfolios." },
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
    name: "Call Dave! Emergency HVAC Services",
    description: `Licensed emergency HVAC service serving ${loc.name}, ${loc.state} and ${loc.county}.`,
    telephone: "+13015551234",
    email: EMAIL,
    url: `https://calldaveair.com/locations/${slug}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Lanham",
      addressRegion: "MD",
      postalCode: "20706",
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
              [CheckCircle2, "Emergency HVAC"],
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
              <p className="text-turquoise text-xs font-semibold tracking-[0.2em] uppercase mb-3">Your Local Emergency HVAC Team</p>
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
                "Water Source Heat Pump Service",
              ].map((s) => (
                <div key={s} className="flex items-center gap-2.5 text-sm text-charcoal/85">
                  <CheckCircle2 className="size-4 text-turquoise shrink-0" />
                  <span>{s}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Call Dave! */}
        <section className="py-20 bg-charcoal text-white">
          <div className="max-w-5xl mx-auto px-5 lg:px-8">
            <p className="text-turquoise text-xs font-semibold tracking-[0.2em] uppercase mb-3 text-center">Why {loc.name} Chooses Call Dave!</p>
            <h2 className="font-display text-4xl font-semibold text-center mb-12">The Call Dave! Difference</h2>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
              {[
                { icon: Clock, title: "24/7 Availability", body: "We don't stop taking calls at 5pm. Emergencies happen at midnight — we're ready." },
                { icon: ShieldCheck, title: "Licensed & Insured", body: "Every tech is licensed and fully insured. No unlicensed subs, ever." },
                { icon: CheckCircle2, title: "Upfront Pricing", body: "You get the price before we touch anything. No surprises, no invoice shock." },
                { icon: Star, title: "5★ Reputation", body: "Our reviews reflect real work done for real customers across Prince George's County." },
                { icon: MapPin, title: "Local Coverage", body: `We know ${loc.name} and ${loc.county} — our response times prove it.` },
                { icon: ArrowRight, title: "Emergency Ready", body: "24/7 dispatch means we're ready to respond the moment you call — no waiting until morning." },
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
              Emergency HVAC in {loc.name}, {loc.state}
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
              Need Emergency HVAC in {loc.name}?
            </h2>
            <p className="text-white/70 mb-8 text-lg">Call or book online — Call Dave! is ready for your home, business, or property portfolio.</p>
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
