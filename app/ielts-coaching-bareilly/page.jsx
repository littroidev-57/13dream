import React from 'react';
import Link from 'next/link';
import {
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  Headphones,
  MapPin,
  MessageCircle,
  Mic,
  PenTool,
  Phone,
  Star,
  Users,
  ArrowRight,
  ExternalLink,
} from 'lucide-react';
import PageBanner from '@/components/UI/PageBanner';
import FaqAccordion from '@/components/SEO/FaqAccordion';
import JsonLd from '@/components/SEO/JsonLd';
import { siteConfig, getCanonicalUrl } from '@/lib/siteConfig';

const PAGE_PATH = '/ielts-coaching-bareilly';
const CANONICAL_URL = getCanonicalUrl(PAGE_PATH);
const BAREILLY_REVIEW_URL = 'https://g.page/r/CYKjqPoHtSvCEAI/review';
const BAREILLY_MAPS_URL =
  'https://www.google.com/maps/place/13+Dreams+Consultants/data=!4m2!3m1!1s0x0:0xc22bb507faa8a382';

export const metadata = {
  title: 'Best IELTS Coaching in Bareilly | Target 7.5+ Band',
  description:
    'Join top-rated IELTS coaching in Bareilly at Luthra Tower, Ekta Nagar. Small batches (max 15 students), daily 1-on-1 speaking mocks, weekly full-length tests, and integrated Canada, UK, Australia & Europe visa filing.',
  keywords: [
    'IELTS Coaching in Bareilly',
    'Best IELTS Coaching in Bareilly',
    'IELTS Classes Ekta Nagar Bareilly',
    'IELTS Institute Bareilly',
    'IELTS Academic Coaching Bareilly',
    'IELTS General Training Bareilly',
    'IELTS Band 7.5 Bareilly',
    'PTE Coaching in Bareilly',
    '13 Dreams Consultants Bareilly',
  ],
  alternates: {
    canonical: CANONICAL_URL,
  },
  openGraph: {
    title: 'Best IELTS Coaching in Bareilly | Target 7.5+ Band',
    description:
      'Small batches, daily 1-on-1 speaking practice, writing band evaluation, and free study abroad counseling at 13 Dreams Consultants, Ekta Nagar, Bareilly.',
    url: CANONICAL_URL,
    siteName: siteConfig.siteName,
    type: 'website',
    locale: 'en_IN',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Best IELTS Coaching in Bareilly | 13 Dreams Consultants',
    description:
      'Achieve your target 7.5+ IELTS band score in Bareilly with small batches, daily speaking mocks, and weekly test simulations.',
  },
};

const MODULES = [
  {
    icon: Headphones,
    title: 'Listening (40 Questions)',
    desc: 'Practice British, Australian, Canadian, and American accents with note-taking techniques, map labeling strategies, and rapid distractor spotting.',
  },
  {
    icon: BookOpen,
    title: 'Reading (3 Passages)',
    desc: 'Master skimming, scanning, True/False/Not Given logic, and time management across Academic & General Training passages.',
  },
  {
    icon: PenTool,
    title: 'Writing (Task 1 & Task 2)',
    desc: 'Daily task feedback scored on official band descriptors — task response, coherence, lexical resource, and grammar accuracy.',
  },
  {
    icon: Mic,
    title: 'Speaking (1-on-1 Mock)',
    desc: 'Daily face-to-face speaking interviews covering cue cards, fluency building, pronunciation clarity, and follow-up discussion confidence.',
  },
];

const BATCHES = [
  {
    name: 'Regular Batch',
    duration: '8 Weeks',
    ideal: 'First-time test takers aiming for Band 6.5–8.0',
    features: [
      'Complete 4-module foundation & exam strategy',
      'Daily 1-on-1 speaking practice sessions',
      'Weekly full-length mock test with scorecard',
      'Official practice material & vocabulary bank',
    ],
  },
  {
    name: 'Fast-Track Crash Batch',
    duration: '4 Weeks',
    ideal: 'Students with exam dates booked or retaking IELTS',
    features: [
      'Intensive score-boosting drills for weak modules',
      'Targeted Writing Task 1 & 2 error correction',
      'Two mock exams per week under real timing',
      'Free exam slot booking & strategy guidance',
    ],
    featured: true,
  },
  {
    name: 'PTE & Spoken English Add-On',
    duration: 'Flexible',
    ideal: 'Students comparing IELTS vs PTE or building fluency',
    features: [
      'Computer-lab practice with AI-scored mock tests',
      'Grammar, pronunciation & confidence sessions',
      'Side-by-side guidance for Canada, UK & Australia',
      'Free study abroad profile evaluation included',
    ],
  },
];

const FAQS = [
  {
    question: 'Where are 13 Dreams IELTS coaching classes located in Bareilly?',
    answer:
      'Our Bareilly head office and coaching center is located at 2nd Floor, Luthra Tower, C-56, Opp. LIC Building, below Diago Cafe, Ekta Nagar, Bareilly, Uttar Pradesh 243122. We are open Monday to Saturday from 9:30 AM to 6:00 PM.',
  },
  {
    question: 'What batch sizes and timings are available for IELTS coaching in Bareilly?',
    answer:
      'We keep batch sizes small (maximum 15 students) so every student receives daily individual feedback. Morning, afternoon, and evening batches are available across our 8-week Regular and 4-week Fast-Track crash programs.',
  },
  {
    question: 'Do you teach both IELTS Academic and IELTS General Training?',
    answer:
      'Yes. We coach students preparing for IELTS Academic (for undergraduate and postgraduate university admissions) as well as IELTS General Training (for work and immigration pathways), plus Pearson PTE Academic, TOEFL, and Oxford ELLT.',
  },
  {
    question: 'What minimum IELTS band score do I need for Canada, UK, Australia, or Germany?',
    answer:
      'Requirements vary by university and program. Generally, Canada and the UK ask for 6.0–6.5 overall (no band less than 5.5–6.0), Australia asks for 6.0–6.5 overall, and English-taught programs in Germany usually ask for 6.5 overall. Some UK and European universities also offer English waivers based on strong Class 12 CBSE/ICSE scores.',
  },
  {
    question: 'Can I book a free demo class before enrolling?',
    answer:
      'Yes. You can book a free demo IELTS class and baseline diagnostic assessment by messaging us on WhatsApp, calling our Bareilly desk, or submitting the online application form. You also receive a free study abroad profile evaluation.',
  },
  {
    question: 'Do you also help with university admission and student visa filing after IELTS?',
    answer:
      'Yes. 13 Dreams Consultants provides complete end-to-end support in the same Bareilly office — course & university shortlisting (300+ partner universities), SOP/LOR guidance, scholarships, education loans, and student visa filing for Canada, UK, Australia, USA, Germany, Malta, Singapore, and Europe.',
  },
];

export default function IeltsCoachingBareillyPage() {
  const bareillyOffice = siteConfig.offices[0];

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteConfig.siteUrl },
      { '@type': 'ListItem', position: 2, name: 'IELTS Coaching in Bareilly', item: CANONICAL_URL },
    ],
  };

  const courseSchema = {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: 'IELTS Academic & General Training Coaching in Bareilly',
    description: metadata.description,
    url: CANONICAL_URL,
    provider: {
      '@type': ['EducationalOrganization', 'LocalBusiness'],
      name: siteConfig.siteName,
      url: siteConfig.siteUrl,
      telephone: bareillyOffice.telephone,
      address: {
        '@type': 'PostalAddress',
        streetAddress: bareillyOffice.streetAddress,
        addressLocality: bareillyOffice.addressLocality,
        addressRegion: bareillyOffice.addressRegion,
        postalCode: bareillyOffice.postalCode,
        addressCountry: bareillyOffice.addressCountry,
      },
      openingHours: bareillyOffice.openingHours,
    },
    hasCourseInstance: [
      {
        '@type': 'CourseInstance',
        name: 'Regular 8-Week IELTS Batch',
        courseMode: 'onsite',
        location: {
          '@type': 'Place',
          name: bareillyOffice.name,
          address: bareillyOffice.streetAddress,
        },
      },
      {
        '@type': 'CourseInstance',
        name: 'Fast-Track 4-Week IELTS Batch',
        courseMode: 'onsite',
        location: {
          '@type': 'Place',
          name: bareillyOffice.name,
          address: bareillyOffice.streetAddress,
        },
      },
    ],
  };

  return (
    <>
      <JsonLd data={[breadcrumbSchema, courseSchema]} />

      <PageBanner
        title="IELTS Coaching in Bareilly"
        as="p"
        breadcrumbs={[
          { label: 'Courses', href: '/courses' },
          { label: 'IELTS Coaching Bareilly', href: null },
        ]}
      />

      {/* Hero Section */}
      <section className="py-14 md:py-20 bg-white border-b border-gray-100">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-50 text-red-700 border border-red-200 text-xs font-bold uppercase tracking-wider">
                <Award className="w-3.5 h-3.5" />
                <span>Ekta Nagar, Bareilly • Academic &amp; General Training</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-gray-900 tracking-tight leading-tight">
                Best <span className="text-red-600">IELTS Coaching in Bareilly</span> to Reach Band 7.5+
              </h1>

              <p className="text-sm sm:text-base text-gray-600 leading-relaxed max-w-2xl">
                Prepare with small batches (maximum 15 students), daily 1-on-1 speaking interviews, detailed Writing Task 1 &amp; 2 evaluations, and weekly exam-room mock tests at <strong>13 Dreams Consultants, Luthra Tower, Ekta Nagar, Bareilly</strong>. Plus, get free university shortlisting and student visa counseling under one roof.
              </p>

              <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm font-semibold text-gray-800">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-50 border border-gray-200">
                  <Users className="w-4 h-4 text-red-600" /> Max 15 Students / Batch
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-50 border border-gray-200">
                  <Mic className="w-4 h-4 text-red-600" /> Daily Speaking Mocks
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-50 border border-gray-200">
                  <Calendar className="w-4 h-4 text-red-600" /> Weekly Full Mock Test
                </span>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <a
                  href="https://wa.me/919759053463?text=Hi%2013%20Dreams%20Bareilly%2C%20I%20want%20to%20book%20a%20free%20IELTS%20demo%20class"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#15803d] hover:bg-[#166534] text-white font-bold text-sm shadow-md transition-colors"
                  style={{ color: '#ffffff' }}
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Book Free Demo on WhatsApp</span>
                </a>
                <Link
                  href="/apply"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-sm shadow-md transition-colors"
                  style={{ color: '#ffffff' }}
                >
                  <span>Apply / Free Assessment</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Bareilly Office Card */}
            <div className="lg:col-span-5">
              <div className="bg-slate-900 text-white rounded-3xl p-7 shadow-xl border border-slate-800 space-y-5">
                <div className="flex items-center justify-between gap-3 border-b border-slate-800 pb-4">
                  <div>
                    <p className="text-xs uppercase tracking-wider text-red-400 font-bold">Bareilly Head Office</p>
                    <h2 className="text-xl font-bold text-white mt-0.5">13 Dreams Consultants</h2>
                  </div>
                  <a
                    href={BAREILLY_MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-amber-300 text-xs font-bold shrink-0"
                    style={{ color: '#fcd34d' }}
                  >
                    <Star className="w-3.5 h-3.5 fill-amber-300" />
                    <span>{siteConfig.googleRating} ({siteConfig.googleReviewCount})</span>
                  </a>
                </div>

                <div className="space-y-3.5 text-sm text-gray-200">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-red-400 shrink-0 mt-1" />
                    <span>{bareillyOffice.streetAddress}, {bareillyOffice.addressLocality}, {bareillyOffice.addressRegion} {bareillyOffice.postalCode}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="w-4 h-4 text-red-400 shrink-0" />
                    <span>Monday – Saturday: 9:30 AM – 6:00 PM (Sun Closed)</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-red-400 shrink-0" />
                    <a
                      href={`tel:${siteConfig.phone.replace(/\s+/g, '')}`}
                      className="font-semibold text-white hover:underline"
                      style={{ color: '#ffffff' }}
                    >
                      {siteConfig.phone}
                    </a>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2">
                  <a
                    href={BAREILLY_MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold text-white transition-colors"
                    style={{ color: '#ffffff' }}
                  >
                    <span>Directions</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                  <a
                    href={BAREILLY_REVIEW_URL}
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

      {/* 4-Module Curriculum */}
      <section className="py-14 md:py-20 bg-slate-50 border-b border-gray-100">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
              Complete <span className="text-red-600">4-Module</span> IELTS Training
            </h2>
            <p className="mt-2 text-sm sm:text-base text-gray-600">
              Structured classroom drills and personalized feedback tailored to official IELTS band descriptors.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {MODULES.map((mod) => {
              const Icon = mod.icon;
              return (
                <div
                  key={mod.title}
                  className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="w-11 h-11 rounded-xl bg-red-50 text-red-700 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-gray-900 mb-2">{mod.title}</h3>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">{mod.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Batch Options */}
      <section className="py-14 md:py-20 bg-white border-b border-gray-100">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
              Flexible <span className="text-red-600">Batch Options</span> in Bareilly
            </h2>
            <p className="mt-2 text-sm sm:text-base text-gray-600">
              Morning, afternoon, and evening timings available Monday through Saturday.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {BATCHES.map((batch) => (
              <div
                key={batch.name}
                className={`rounded-3xl p-7 flex flex-col justify-between border ${
                  batch.featured
                    ? 'bg-red-50/50 border-red-300 shadow-md'
                    : 'bg-slate-50/60 border-gray-200'
                }`}
              >
                <div>
                  <span className="inline-block text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-white border border-gray-200 text-red-700 mb-4">
                    {batch.duration}
                  </span>
                  <h3 className="text-xl font-bold text-gray-900">{batch.name}</h3>
                  <p className="text-xs text-gray-600 mt-1 mb-5">{batch.ideal}</p>
                  <ul className="space-y-2.5 text-sm text-gray-700">
                    {batch.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-4 border-t border-gray-200/70">
                  <a
                    href={`https://wa.me/919759053463?text=${encodeURIComponent(`Hi 13 Dreams Bareilly, please share timings and fee details for the ${batch.name}.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-gray-900 hover:bg-red-600 text-white text-xs sm:text-sm font-bold transition-colors"
                    style={{ color: '#ffffff' }}
                  >
                    <span>Get Timings &amp; Fee Details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Internal Links to Proof & Next Steps */}
      <section className="py-12 bg-slate-50 border-b border-gray-100">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <Link
              href="/story/ielts"
              className="bg-white rounded-2xl p-6 border border-gray-200 hover:border-red-300 hover:shadow-md transition-all group"
            >
              <h3 className="text-base font-bold text-gray-900 group-hover:text-red-700 flex items-center justify-between">
                <span>View Real IELTS Band Scorecards</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </h3>
              <p className="text-xs text-gray-600 mt-1.5">See verified student results and 7.5+ band achievements from our center.</p>
            </Link>
            <Link
              href="/student-visa"
              className="bg-white rounded-2xl p-6 border border-gray-200 hover:border-red-300 hover:shadow-md transition-all group"
            >
              <h3 className="text-base font-bold text-gray-900 group-hover:text-red-700 flex items-center justify-between">
                <span>Student Visa Filing in Bareilly</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </h3>
              <p className="text-xs text-gray-600 mt-1.5">Complete documentation, SOP drafting &amp; visa filing for 50+ countries.</p>
            </Link>
            <Link
              href="/study-abroad-consultants-khatima"
              className="bg-white rounded-2xl p-6 border border-gray-200 hover:border-red-300 hover:shadow-md transition-all group"
            >
              <h3 className="text-base font-bold text-gray-900 group-hover:text-red-700 flex items-center justify-between">
                <span>Looking for Our Khatima Branch?</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </h3>
              <p className="text-xs text-gray-600 mt-1.5">Visit our verified Uttarakhand center near Toll Plaza, Banusi, Khatima.</p>
            </Link>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container mx-auto px-4 max-w-5xl">
          <FaqAccordion
            faqs={FAQS}
            title="IELTS Coaching in Bareilly — FAQs"
            subtitle="Answers to common questions about batches, timings, mock tests, and visa support at our Ekta Nagar center."
          />
        </div>
      </section>
    </>
  );
}
