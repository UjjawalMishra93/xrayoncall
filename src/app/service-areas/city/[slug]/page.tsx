import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getAllParentSlugs, getParentBySlug } from "@/data/parentLocations";
import LocalBookingSection from "../../[slug]/LocalBookingSection";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllParentSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const parent = getParentBySlug(slug);
  if (!parent) return { title: "Service Area" };
  return {
    title: `X-Ray & ECG at Home in ${parent.name} | All Areas | XrayOnCall`,
    description: `Portable digital X-ray and 12-lead ECG across ${parent.name}. ${parent.children.length} localities, arrival in ${parent.eta}, MD-signed reports in 15 minutes.`,
    keywords: `home x-ray ${parent.name}, ecg at home ${parent.name}, portable x-ray ${parent.name}, bedside diagnostics ${parent.name}`,
  };
}

function MapPinIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}
function ClockIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );
}
function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8 19.79 19.79 0 010 1.18 2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
    </svg>
  );
}
function ShieldCheckIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}
function CheckIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}
function ArrowRightIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}
function HeartPulseIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
      <path d="M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27" />
    </svg>
  );
}
function XrayIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <circle cx="8.5" cy="8.5" r="1.5" />
      <polyline points="21 15 16 10 5 21" />
    </svg>
  );
}
function FileIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
    </svg>
  );
}

export default async function ParentLocationPage({ params }: PageProps) {
  const { slug } = await params;
  const parent = getParentBySlug(slug);
  if (!parent) notFound();

  const xrayScans = [
    { title: "Chest X-Ray", desc: "Lungs, heart & pleura", img: "/services/chest-xray.jpg" },
    { title: "Spine X-Ray", desc: "Cervical, lumbar & disc", img: "/services/spine-xray.jpg" },
    { title: "Limb & Joint", desc: "Fractures & arthritis", img: "/services/hand-xray.jpg" },
    { title: "Pelvis & Hip", desc: "Fall trauma & fractures", img: "/services/other-xray.jpg" },
  ];

  const ecgVariants = [
    { title: "12-Lead ECG", desc: "Arrhythmia & ischemia detection", icon: "⚡" },
    { title: "24H Holter", desc: "Full-day ambulatory cardiac tracing", icon: "📈" },
    { title: "48H Holter", desc: "Extended episode & rhythm capture", icon: "🔁" },
    { title: "Pre-Op ECG", desc: "Surgical cardiac fitness clearance", icon: "🏥" },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white text-gray-900 font-sans">
      <Navbar />
      <main className="flex-1">
        <section className="relative overflow-hidden bg-gradient-to-br from-[#06153a] via-[#0a1f6e] to-[#1a3fdb] text-white">
          <div className="absolute inset-0 opacity-[0.07] pointer-events-none" style={{ backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)", backgroundSize: "28px 28px" }} />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-0">
            <div className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-blue-300 mb-6">
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <span className="text-blue-500">/</span>
              <Link href="/service-areas" className="hover:text-white transition-colors">Service Areas</Link>
              <span className="text-blue-500">/</span>
              <span className="text-white font-bold">{parent.name}</span>
            </div>

            <div className="grid lg:grid-cols-2 gap-10 items-end">
              <div className="pb-16 lg:pb-20 pt-2">
                <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-cyan-200 text-xs font-bold px-4 py-1.5 rounded-full mb-5">
                  Parent area · {parent.children.length} sublocations
                </div>
                <h1 className="text-3xl sm:text-4xl lg:text-[3rem] font-black leading-[1.08] tracking-tight mb-5">
                  Portable X-Ray &amp;{" "}
                  <span className="text-cyan-300">ECG at Home</span>
                  <br />
                  <span className="text-blue-200">across {parent.name}</span>
                </h1>
                <p className="text-blue-100 text-sm sm:text-base leading-relaxed max-w-lg mb-7">
                  {parent.description}
                </p>
                <div className="grid grid-cols-3 gap-3 mb-7 max-w-sm">
                  <div className="bg-white/10 border border-white/15 rounded-2xl p-3 text-center">
                    <div className="text-xl font-black text-cyan-300">{parent.eta}</div>
                    <div className="text-[10px] text-blue-200 font-medium mt-0.5">Arrival</div>
                  </div>
                  <div className="bg-white/10 border border-white/15 rounded-2xl p-3 text-center">
                    <div className="text-xl font-black text-cyan-300">2</div>
                    <div className="text-[10px] text-blue-200 font-medium mt-0.5">Services</div>
                  </div>
                  <div className="bg-white/10 border border-white/15 rounded-2xl p-3 text-center">
                    <div className="text-xl font-black text-cyan-300">{parent.children.length}</div>
                    <div className="text-[10px] text-blue-200 font-medium mt-0.5">Areas</div>
                  </div>
                </div>
                <div className="flex flex-wrap gap-3">
                  <a href="tel:+919205761556" className="inline-flex items-center gap-2 bg-white text-blue-700 px-6 py-3.5 rounded-2xl font-black text-sm hover:bg-blue-50 transition-all shadow-xl">
                    <PhoneIcon className="w-4 h-4" /> 9205761556
                  </a>
                  <a
                    href={`https://wa.me/919205761556?text=Hi%2C%20I%20need%20a%20home%20X-ray%20or%20ECG%20in%20${encodeURIComponent(parent.name)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#25d366] hover:bg-[#1ebe5d] text-white px-6 py-3.5 rounded-2xl font-black text-sm transition-all shadow-lg"
                  >
                    WhatsApp
                  </a>
                </div>
                <div className="mt-6 flex items-center gap-2 text-xs text-blue-200">
                  <MapPinIcon className="w-3.5 h-3.5 text-cyan-300 shrink-0" />
                  <span>Dispatching from <strong className="text-white">{parent.dispatchHub}</strong></span>
                </div>
              </div>
              <div className="relative h-72 sm:h-96 lg:h-auto lg:min-h-[500px] flex items-end justify-center lg:justify-end">
                <div className="absolute right-0 bottom-0 w-72 sm:w-80 lg:w-96 h-56 sm:h-64 lg:h-72 rounded-t-3xl overflow-hidden shadow-2xl border border-white/10">
                  <Image src="/services/xray-portable.png" alt={`Portable X-Ray in ${parent.name}`} fill className="object-cover" sizes="400px" />
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-900/80 via-blue-900/20 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="text-[11px] font-bold text-cyan-300 uppercase tracking-widest mb-0.5">Service 01 · {parent.name}</div>
                    <div className="text-white font-black text-lg">Portable X-Ray</div>
                  </div>
                </div>
                <div className="absolute right-32 sm:right-44 lg:right-52 bottom-20 sm:bottom-28 w-56 sm:w-64 lg:w-72 h-44 sm:h-52 lg:h-60 rounded-3xl overflow-hidden shadow-2xl border border-white/20 ring-2 ring-cyan-300/30">
                  <Image src="/services/ecg-patient.png" alt={`ECG at home in ${parent.name}`} fill className="object-cover" sizes="300px" />
                  <div className="absolute inset-0 bg-gradient-to-t from-rose-900/80 via-rose-900/20 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="text-[11px] font-bold text-rose-300 uppercase tracking-widest mb-0.5">Service 02 · {parent.name}</div>
                    <div className="text-white font-black text-lg">12-Lead ECG</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="relative h-10 overflow-hidden">
            <svg viewBox="0 0 1440 40" className="absolute bottom-0 w-full" preserveAspectRatio="none" fill="white">
              <path d="M0,40 C360,0 1080,0 1440,40 L1440,40 L0,40 Z" />
            </svg>
          </div>
        </section>

        <section className="bg-white py-6 border-b border-gray-100 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { icon: <MapPinIcon className="w-4 h-4" />, label: "Primary Hub", value: parent.dispatchHub, color: "text-blue-600" },
              { icon: <ClockIcon className="w-4 h-4" />, label: "Doorstep Arrival", value: parent.eta, color: "text-emerald-600" },
              { icon: <FileIcon className="w-4 h-4" />, label: "Report Speed", value: "15–20 Min · WhatsApp", color: "text-purple-600" },
              { icon: <ShieldCheckIcon className="w-4 h-4" />, label: "Radiation Safety", value: "100% AERB Certified", color: "text-amber-600" },
            ].map((badge) => (
              <div key={badge.label} className="bg-gray-50 rounded-2xl border border-gray-100 p-4">
                <div className={`flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider mb-1 ${badge.color}`}>
                  {badge.icon} {badge.label}
                </div>
                <div className="text-sm font-black text-gray-900">{badge.value}</div>
              </div>
            ))}
          </div>
        </section>

        <section id="sublocations" className="py-16 sm:py-20 bg-[#f7f9fc] border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-3 mb-8">
              <div>
                <span className="text-xs font-black uppercase tracking-widest text-blue-600">Child areas</span>
                <h2 className="text-2xl sm:text-3xl font-black text-gray-950 mt-1">
                  Sublocations in {parent.name}
                </h2>
                <p className="text-sm text-gray-600 mt-2 max-w-2xl">
                  Each area below is a child page of {parent.name}, with the same two services booked for that neighbourhood.
                </p>
              </div>
              <Link href="/service-areas" className="text-xs font-bold text-blue-600 hover:underline">
                All cities →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {parent.children.map((child) => (
                <Link
                  key={child.slug}
                  href={`/service-areas/${child.slug}`}
                  className="group bg-white rounded-2xl border border-gray-200 p-4 shadow-xs hover:border-blue-300 hover:shadow-md transition-all"
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[10px] font-black uppercase tracking-wider text-blue-600 bg-blue-50 border border-blue-100 px-2 py-0.5 rounded-full">
                      In {parent.name}
                    </span>
                    <span className="text-[11px] font-bold text-emerald-700">{child.eta}</span>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-black text-gray-900 group-hover:text-blue-700">{child.name}</h3>
                    <ArrowRightIcon className="w-4 h-4 text-blue-500 shrink-0" />
                  </div>
                  <p className="text-xs text-gray-500 mt-2 line-clamp-2">{child.description}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 sm:py-24 bg-gradient-to-b from-[#f0f7ff] to-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-200">
                <XrayIcon className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="text-xs font-black uppercase tracking-widest text-blue-600 block">Service 01</span>
                <span className="text-[11px] text-gray-500">Available across {parent.name}</span>
              </div>
            </div>
            <div className="grid lg:grid-cols-2 gap-14 items-center">
              <div>
                <h2 className="text-3xl sm:text-4xl font-black text-gray-950 tracking-tight leading-tight mb-4">
                  Portable Digital<br />
                  <span className="text-blue-600">X-Ray in {parent.name}</span>
                </h2>
                <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-8 max-w-lg">
                  Hospital-standard digital radiography at the bedside anywhere in {parent.name}. AERB-certified equipment, no hospital queue, and an MD Radiologist report on WhatsApp in 15–20 minutes.
                </p>
                <div className="grid grid-cols-2 gap-3 mb-8">
                  {xrayScans.map((scan) => (
                    <div key={scan.title} className="relative h-28 rounded-2xl overflow-hidden">
                      <Image src={scan.img} alt={scan.title} fill className="object-cover" sizes="200px" />
                      <div className="absolute inset-0 bg-gradient-to-t from-blue-900/85 via-blue-900/20 to-transparent" />
                      <div className="absolute bottom-2.5 left-3">
                        <div className="text-white font-bold text-xs sm:text-sm">{scan.title}</div>
                        <div className="text-blue-200 text-[10px]">{scan.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="space-y-2.5 mb-8">
                  {[
                    "Done on the patient’s own bed — no transfer",
                    "High-resolution digital flat-panel detector",
                    "Lead shielding provided at the home",
                    "MD-signed report in about 15 minutes",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2.5 text-sm text-gray-700">
                      <CheckIcon className="w-4 h-4 text-emerald-500 shrink-0" /> {item}
                    </div>
                  ))}
                </div>
                <a href="tel:+919205761556" className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-7 py-3.5 rounded-2xl font-bold text-sm shadow-lg shadow-blue-200">
                  Book X-Ray in {parent.name} <ArrowRightIcon className="w-4 h-4" />
                </a>
              </div>
              <div className="relative h-80 sm:h-[460px] rounded-3xl overflow-hidden shadow-2xl">
                <Image src="/services/xray-tech.png" alt={`Digital X-ray service in ${parent.name}`} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 sm:py-24 bg-gradient-to-b from-[#fff5f5] to-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 bg-rose-600 rounded-xl flex items-center justify-center shadow-lg shadow-rose-200">
                <HeartPulseIcon className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="text-xs font-black uppercase tracking-widest text-rose-600 block">Service 02</span>
                <span className="text-[11px] text-gray-500">Available across {parent.name}</span>
              </div>
            </div>
            <div className="grid lg:grid-cols-2 gap-14 items-center">
              <div className="relative h-80 sm:h-[460px] rounded-3xl overflow-hidden shadow-2xl order-2 lg:order-1">
                <Image src="/services/ecg-leads.png" alt={`ECG at home in ${parent.name}`} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
              </div>
              <div className="order-1 lg:order-2">
                <h2 className="text-3xl sm:text-4xl font-black text-gray-950 tracking-tight leading-tight mb-4">
                  12-Lead ECG &amp;<br />
                  <span className="text-rose-600">Holter in {parent.name}</span>
                </h2>
                <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-8 max-w-lg">
                  Cardiac technicians record a clinical-grade ECG at home in {parent.name}. Useful for chest pain, palpitations, and pre-operative clearance, with a cardiologist-reviewed PDF shortly after the visit.
                </p>
                <div className="grid grid-cols-2 gap-3 mb-8">
                  {ecgVariants.map((variant) => (
                    <div key={variant.title} className="bg-gradient-to-br from-rose-50 to-pink-50 border border-rose-100 rounded-2xl p-4">
                      <div className="text-2xl mb-2">{variant.icon}</div>
                      <div className="font-black text-gray-900 text-sm mb-0.5">{variant.title}</div>
                      <div className="text-gray-500 text-[11px] leading-snug">{variant.desc}</div>
                    </div>
                  ))}
                </div>
                <div className="space-y-2.5 mb-8">
                  {[
                    "12-channel rhythm strip with computer analysis",
                    "Single-use sterile electrode patches",
                    "Senior cardiologist review of the tracing",
                    "PDF report sent on WhatsApp",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2.5 text-sm text-gray-700">
                      <CheckIcon className="w-4 h-4 text-emerald-500 shrink-0" /> {item}
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap gap-3">
                  <a href="tel:+919205761556" className="inline-flex items-center gap-2 bg-rose-600 hover:bg-rose-700 text-white px-7 py-3.5 rounded-2xl font-bold text-sm shadow-lg shadow-rose-200">
                    Book ECG in {parent.name} <ArrowRightIcon className="w-4 h-4" />
                  </a>
                  <Link href="/ecg" className="inline-flex items-center gap-2 border border-rose-200 text-rose-700 px-6 py-3.5 rounded-2xl font-bold text-sm hover:bg-rose-50">
                    ECG Details <ArrowRightIcon className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-gradient-to-b from-[#f7f9fc] to-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-6">
              <div>
                <span className="text-xs font-black uppercase tracking-widest text-blue-600">Coverage</span>
                <h2 className="text-2xl sm:text-3xl font-black text-gray-900 mt-1 mb-3">
                  Both services, every listed area in {parent.name}
                </h2>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed">{parent.description}</p>
              </div>
              <div className="p-6 rounded-3xl bg-white border border-gray-100 shadow-sm">
                <h3 className="text-xs font-bold text-gray-700 uppercase tracking-wider mb-3">Hubs we cover</h3>
                <div className="flex flex-wrap gap-2">
                  {parent.landmarks.map((landmark) => (
                    <span key={landmark} className="text-xs bg-blue-50 text-blue-800 font-semibold px-3 py-1.5 rounded-xl border border-blue-100">
                      {landmark}
                    </span>
                  ))}
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                {parent.commonRequests.map((request) => (
                  <div key={request} className="flex items-start gap-2.5 p-3.5 rounded-2xl border border-gray-100 bg-white">
                    <CheckIcon className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span className="text-sm font-semibold text-gray-800">{request}</span>
                  </div>
                ))}
              </div>
              <div className="p-6 rounded-3xl bg-emerald-50/70 border border-emerald-100">
                <h3 className="text-xs font-bold text-emerald-800 uppercase tracking-wider mb-3">Reports accepted at</h3>
                <div className="flex flex-wrap gap-2">
                  {parent.nearbyHospitals.map((hospital) => (
                    <span key={hospital} className="text-xs font-semibold bg-white text-emerald-900 px-3 py-1.5 rounded-xl border border-emerald-200">
                      {hospital}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <LocalBookingSection locationName={parent.name} region={parent.name} eta={parent.eta} />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
