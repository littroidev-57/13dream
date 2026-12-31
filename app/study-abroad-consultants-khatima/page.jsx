import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  ExternalLink,
  FileCheck2,
  Globe,
  GraduationCap,
  Landmark,
  MapPin,
  MessageCircle,
  Phone,
  Plane,
  Star,
} from 'lucide-react';
import PageBanner from '@/components/UI/PageBanner';
import FaqAccordion from '@/components/SEO/FaqAccordion';
import JsonLd from '@/components/SEO/JsonLd';
import { siteConfig, getCanonicalUrl } from '@/lib/siteConfig';

const PAGE_PATH = '/study-abroad-consultants-khatima';
const CANONICAL_URL = getCanonicalUrl(PAGE_PATH);
const KHATIMA_RATING = '4.7';
const KHATIMA_REVIEW_COUNT = '105';
const KHATIMA_REVIEW_URL = 'https://g.page/r/Cag9QHikdkYlEAI/review';
const KHATIMA_MAPS_URL =
  'https://www.google.com/maps/place/13+Dreams+Consultants/data=!4m2!3m1!1s0x0:0x254676a478403da8';
const KHATIMA_PHONE = siteConfig.offices[1].telephone;

export const metadata = {
  title: 'Study Abroad Consultants in Khatima | Visa & IELTS',
  description:
    'Trusted study abroad consultants in Khatima, Uttarakhand (Near Toll Plaza, Banusi). Free profile evaluation, IELTS & PTE coaching, university admissions, loans, and student visa filing for Canada, UK, Australia, USA, Germany & Europe.',
  keywords: [
    'Study Abroad Consultants in Khatima',
    'Student Visa Consultant Khatima',
    'Best IELTS Coaching in Khatima',
    'PTE Coaching Khatima',
    'Overseas Education Consultant Khatima',
    'Canada Visa Consultant Khatima',
    'Australia Student Visa Khatima',
    'Study Abroad Consultant Nanakmatta',
    'Study Abroad Consultant Tanakpur',
    '13 Dreams Consultants Khatima',
  ],
  alternates: {
    canonical: CANONICAL_URL,
  },
  openGraph: {
    title: 'Study Abroad Consultants in Khatima | Visa & IELTS',
    description:
      'Visit 13 Dreams Consultants in Khatima, Uttarakhand for student visa filing, IELTS/PTE coaching, university admissions, scholarships & education loan guidance.',
    url: CANONICAL_URL,
    siteName: siteConfig.siteName,
    type: 'website',
    locale: 'en_IN',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Study Abroad Consultants in Khatima | 13 Dreams',
    description:
      'Trusted student visa filing, IELTS/PTE coaching & free university counseling in Khatima, Uttarakhand.',
  },
};

const SERVICES = [
  {
    icon: GraduationCap,
    title: 'University Admissions',
    desc: 'Profile-based shortlisting across 300+ partner universities in Canada, UK, Australia, USA, Germany, New Zealand, Malta, Singapore & Europe.',
  },
  {
    icon: FileCheck2,
    title: 'Student Visa Filing',
    desc: 'End-to-end documentation checks, financial file review, SOP & LOR guidance, portal lodgement, and mock embassy interviews.',
  },
  {
    icon: Award,
    title: 'IELTS, PTE & TOEFL Coaching',
    desc: 'Small classroom batches in Khatima with daily speaking practice, writing evaluations, mock exams, and computer-lab PTE drills.',
  },
  {
    icon: Landmark,
    title: 'Scholarships & Education Loans',
    desc: 'Guidance on merit scholarships and collateral/non-collateral education loans with leading Indian banks and NBFCs.',
  },
  {
    icon: Plane,
    title: 'Pre-Departure Briefing',
    desc: 'Accommodation checklists, travel & forex guidance, part-time work rules, and post-arrival tips so you land prepared.',
  },
  {
    icon: Globe,
    title: 'Country Comparison Guidance',
    desc: 'Honest comparison of tuition fees, living costs, post-study work permits, and long-term PR pathways before you choose.',
  },
];

const DESTINATIONS = [
  { name: 'Canada', slug: 'canada' },
  { name: 'Australia', slug: 'australia' },
  { name: 'United Kingdom', slug: 'uk' },
  { name: 'United States', slug: 'usa' },
  { name: 'Germany', slug: 'germany' },
  { name: 'New Zealand', slug: 'new-zealand' },
  { name: 'Ireland', slug: 'ireland' },
  { name: 'Malta', slug: 'malta' },
  { name: 'Singapore', slug: 'singapore' },
  { name: 'Netherlands', slug: 'netherlands' },
];

const NEARBY_AREAS = [
  'Khatima',
  'Nanakmatta',
  'Banusi',
  'Jhankat',
  'Tanakpur',
  'Sitarganj',
  'Pilibhit',
  'Majhola',
];

const FAQS = [
  {
    question: 'Where is the 13 Dreams Consultants office in Khatima?',
    answer:
      'Our Khatima branch is located at Near Toll Plaza, Nanakmatta–Khatima Road, Banusi, Khatima, Uttarakhand 262308. We are open Monday to Saturday from 9:30 AM to 5:30 PM (closed Sundays).',
  },
  {
    question: 'Is the initial study abroad counseling free at your Khatima branch?',
    answer:
      'Yes. Your first profile evaluation, course & country shortlisting, eligibility check, and scholarship discussion at our Khatima office are 100% free with no hidden obligations.',
  },
  {
    question: 'Which countries can I apply to from Khatima?',
    answer:
      'We handle admissions and student visa filing for Canada, Australia, the United Kingdom, the USA, Germany, New Zealand, Ireland, Malta, Singapore, the Netherlands, Switzerland, and other European destinations.',
  },
  {
    question: 'Do you also offer IELTS and PTE coaching in Khatima?',
    answer:
      'Yes. Our Khatima center offers classroom coaching for IELTS (Academic & General), Pearson PTE Academic, TOEFL, and Oxford ELLT, with regular mock tests and personal speaking sessions.',
  },
  {
    question: 'Can students from Nanakmatta, Tanakpur, Sitarganj, or Pilibhit visit?',
    answer:
      'Yes! Many of our students commute from Nanakmatta, Tanakpur, Sitarganj, Majhola, Banbasa, and Pilibhit. You can also start your assessment online via WhatsApp before visiting the office.',
  },
];

export default function StudyAbroadConsultantsKhatimaPage() {
  const khatimaOffice = siteConfig.offices[1];

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteConfig.siteUrl },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Study Abroad Consultants in Khatima',
        item: CANONICAL_URL,
      },
    ],
  };

  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': ['EducationalOrganization', 'LocalBusiness'],
    name: khatimaOffice.name,
    url: CANONICAL_URL,
    telephone: KHATIMA_PHONE,
    email: siteConfig.email,
    priceRange: '₹0 - Free Consultation',
    address: {
      '@type': 'PostalAddress',
      streetAddress: khatimaOffice.streetAddress,
      addressLocality: khatimaOffice.addressLocality,
      addressRegion: khatimaOffice.addressRegion,
      postalCode: khatimaOffice.postalCode,
      addressCountry: khatimaOffice.addressCountry,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: khatimaOffice.latitude,
      longitude: khatimaOffice.longitude,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '09:30',
        closes: '17:30',
      },
    ],
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: KHATIMA_RATING,
      reviewCount: KHATIMA_REVIEW_COUNT,
      bestRating: '5',
      worstRating: '1',
    },
    areaServed: NEARBY_AREAS.map((area) => ({ '@type': 'AdministrativeArea', name: area })),
  };

  return (
    <>
      <JsonLd data={[breadcrumbSchema, localBusinessSchema]} />

      <PageBanner
        title="Study Abroad Consultants in Khatima"
        as="p"
        breadcrumbs={[
          { label: 'Study Abroad', href: '/study-abroad' },
          { label: 'Khatima Branch', href: null },
        ]}
      />

      {/* Hero Section */}
      <section className="py-14 md:py-20 bg-white border-b border-gray-100">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-50 text-red-700 border border-red-200 text-xs font-bold uppercase tracking-wider">
                <MapPin className="w-3.5 h-3.5" />
                <span>Near Toll Plaza, Banusi • Khatima, Uttarakhand</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-gray-900 tracking-tight leading-tight">
                Trusted <span className="text-red-600">Study Abroad Consultants</span> in Khatima
              </h1>

              <p className="text-sm sm:text-base text-gray-600 leading-relaxed max-w-2xl">
                Serving students across Khatima, Nanakmatta, Tanakpur, Sitarganj, and Pilibhit with honest overseas education counseling, <strong>IELTS &amp; PTE coaching</strong>, university admissions, scholarship &amp; loan support, and complete student visa filing for Canada, Australia, UK, USA, Germany, and Europe.
              </p>

              <div className="flex flex-wrap gap-2">
                {NEARBY_AREAS.map((area) => (
                  <span
                    key={area}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-50 border border-gray-200 text-xs font-medium text-gray-700"
                  >
                    <CheckCircle2 className="w-3 h-3 text-emerald-700" />
                    {area}
                  </span>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <a
                  href="https://wa.me/919759053463?text=Hi%2013%20Dreams%20Khatima%2C%20I%20would%20like%20a%20free%20study%20abroad%20consultation"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#15803d] hover:bg-[#166534] text-white font-bold text-sm shadow-md transition-colors"
                  style={{ color: '#ffffff' }}
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Chat with Khatima Team</span>
                </a>
                <Link
                  href="/apply"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-sm shadow-md transition-colors"
                  style={{ color: '#ffffff' }}
                >
                  <span>Book Free Profile Check</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Khatima Office Card */}
            <div className="lg:col-span-5">
              <div className="bg-slate-900 text-white rounded-3xl p-7 shadow-xl border border-slate-800 space-y-5">
                <div className="flex items-center justify-between gap-3 border-b border-slate-800 pb-4">
                  <div>
                    <p className="text-xs uppercase tracking-wider text-red-400 font-bold">Khatima Branch</p>
                    <h2 className="text-xl font-bold text-white mt-0.5">13 Dreams Consultants</h2>
                  </div>
                  <a
                    href={KHATIMA_MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-amber-300 text-xs font-bold shrink-0"
                    style={{ color: '#fcd34d' }}
                  >
                    <Star className="w-3.5 h-3.5 fill-amber-300" />
                    <span>{KHATIMA_RATING} ({KHATIMA_REVIEW_COUNT})</span>
                  </a>
                </div>

                <div className="space-y-3.5 text-sm text-gray-200">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-red-400 shrink-0 mt-1" />
                    <span>{khatimaOffice.streetAddress}, {khatimaOffice.addressLocality}, {khatimaOffice.addressRegion} {khatimaOffice.postalCode}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="w-4 h-4 text-red-400 shrink-0" />
                    <span>Monday – Saturday: 9:30 AM – 5:30 PM (Sun Closed)</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-red-400 shrink-0" />
                    <a
                      href={`tel:${KHATIMA_PHONE.replace(/\s+/g, '')}`}
                      className="font-semibold text-white hover:underline"
                      style={{ color: '#ffffff' }}
                    >
                      {KHATIMA_PHONE}
                    </a>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2">
                  <a
                    href={KHATIMA_MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold text-white transition-colors"
                    style={{ color: '#ffffff' }}
                  >
                    <span>Directions</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                  <a
                    href={KHATIMA_REVIEW_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-red-600 hover:bg-red-700 text-xs font-semibold text-white transition-colors"
                    style={{ color: '#ffffff' }}
                  >
                    <span>Google Reviews</span>
                    <Star className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-14 md:py-20 bg-slate-50 border-b border-gray-100">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
              Services at Our <span className="text-red-600">Khatima Center</span>
            </h2>
            <p className="mt-2 text-sm sm:text-base text-gray-600">
              Complete guidance from your first IELTS class to boarding your flight abroad.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((svc) => {
              const Icon = svc.icon;
              return (
                <div
                  key={svc.title}
                  className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="w-11 h-11 rounded-xl bg-red-50 text-red-700 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-gray-900 mb-2">{svc.title}</h3>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">{svc.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Top Destinations */}
      <section className="py-14 md:py-16 bg-white border-b border-gray-100">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
              Explore Top <span className="text-red-600">Study Destinations</span>
            </h2>
            <p className="mt-2 text-sm text-gray-600">
              Check intakes, tuition costs, IELTS requirements, and post-study work options.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            {DESTINATIONS.map((dest) => (
              <Link
                key={dest.slug}
                href={`/study/${dest.slug}`}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-50 hover:bg-red-50 border border-gray-200 hover:border-red-300 text-sm font-semibold text-gray-800 hover:text-red-700 transition-colors"
              >
                <span>Study in {dest.name}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-10">
            <Link
              href="/compare-countries"
              className="bg-slate-50 rounded-2xl p-6 border border-gray-200 hover:border-red-300 hover:shadow-sm transition-all group"
            >
              <h3 className="text-base font-bold text-gray-900 group-hover:text-red-700 flex items-center justify-between">
                <span>Compare Countries Side-by-Side</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </h3>
              <p className="text-xs text-gray-600 mt-1.5">Compare tuition fees, living expenses, work visas &amp; PR options.</p>
            </Link>
            <Link
              href="/ielts-coaching-bareilly"
              className="bg-slate-50 rounded-2xl p-6 border border-gray-200 hover:border-red-300 hover:shadow-sm transition-all group"
            >
              <h3 className="text-base font-bold text-gray-900 group-hover:text-red-700 flex items-center justify-between">
                <span>Looking for Our Bareilly Head Office?</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </h3>
              <p className="text-xs text-gray-600 mt-1.5">IELTS coaching &amp; student visa filing at Luthra Tower, Ekta Nagar, Bareilly.</p>
            </Link>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-12 md:py-16 bg-slate-50">
        <div className="container mx-auto px-4 max-w-5xl">
          <FaqAccordion
            faqs={FAQS}
            title="Study Abroad Consultants in Khatima — FAQs"
            subtitle="Quick answers for students and parents visiting our Uttarakhand branch."
          />
        </div>
      </section>
    </>
  );
}
