import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: Home,
});

const PHONE = "(907) 522-8126";
const ADDRESS = "6651 Wes Way, Anchorage, AK 99518";
const PHONE_LINK = "tel:+19075228126";

const services = [
  {
    title: "Plumbing Repairs",
    desc: "Fast, reliable plumbing repairs for leaks, clogs, burst pipes, and more. We diagnose the issue accurately and fix it right the first time.",
    icon: "🔧",
  },
  {
    title: "Water Heater Installation & Replacement",
    desc: "Expert installation and replacement of traditional tank water heaters. We help you choose the right size and energy-efficient model for your home.",
    icon: "🔥",
  },
  {
    title: "Tankless Water Heaters",
    desc: "Upgrade to an energy-efficient tankless water heater. Endless hot water, lower utility bills, and a compact design — installed by certified professionals.",
    icon: "⚡",
  },
  {
    title: "Boiler Service & Replacement",
    desc: "Keep your home warm with professional boiler maintenance, repair, and replacement services. We work with all major boiler brands and systems.",
    icon: "🏠",
  },
  {
    title: "Heating System Repairs",
    desc: "When your heating system fails, we respond fast. From furnaces to radiant heat, our technicians restore comfort to your home quickly.",
    icon: "🌡️",
  },
  {
    title: "Water Filtration Systems",
    desc: "Enjoy clean, great-tasting water throughout your home. We install and service whole-house water filtration and softener systems.",
    icon: "💧",
  },
  {
    title: "Residential Plumbing",
    desc: "Complete plumbing solutions for your home — from fixture installation to sewer line repairs. Trustworthy service you can count on.",
    icon: "🏡",
  },
  {
    title: "Commercial Plumbing",
    desc: "Reliable commercial plumbing for businesses in Anchorage. Minimize downtime with our prompt, professional commercial service.",
    icon: "🏢",
  },
];

const reviews = [
  {
    name: "Michael T.",
    text: "Cassidy's has been my go-to plumber for years. They installed a new tankless water heater for us and the work was flawless. Professional, on time, and fairly priced.",
    rating: 5,
  },
  {
    name: "Sarah L.",
    text: "Our boiler went out in the middle of winter and Cassidy's responded same day. They had us back up and running in hours. Can't recommend them enough!",
    rating: 5,
  },
  {
    name: "David R.",
    text: "Honest and caring technicians. They could have sold us on expensive repairs we didn't need, but instead gave us a straightforward fix at a fair price. That's rare.",
    rating: 5,
  },
  {
    name: "Jennifer K.",
    text: "We've used Cassidy's for multiple projects — plumbing repairs, water heater, and a full bathroom repipe. Every time, they were clean, fast, and on budget.",
    rating: 5,
  },
];

const features = [
  { title: "Experienced Local Professionals", desc: "Deep knowledge of Anchorage's unique plumbing and heating systems." },
  { title: "Fast Response Times", desc: "We prioritize urgent calls and get to you quickly when you need us most." },
  { title: "Transparent Pricing", desc: "Upfront, honest estimates with no hidden fees or surprise charges." },
  { title: "Quality Materials", desc: "We use premium-grade materials and equipment for lasting results." },
  { title: "Clean & Respectful Service", desc: "We treat your home with care — boots off, tarps down, cleanup complete." },
  { title: "Long-Term Relationships", desc: "We earn your trust with every job, building relationships that last for years." },
];

const steps = [
  { step: "01", title: "Contact Our Team", desc: "Call us or fill out our online form. We'll listen to your needs and schedule a convenient time to visit." },
  { step: "02", title: "Receive a Clear Estimate", desc: "We inspect the issue, explain your options, and provide a straightforward, no-obligation estimate." },
  { step: "03", title: "Professional Installation or Repair", desc: "Our skilled technicians complete the work efficiently, with quality craftsmanship and minimal disruption." },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} className={`w-5 h-5 ${i < rating ? "text-yellow-400" : "text-gray-300"}`} fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

function Header() {
  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-navy-900 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
              </svg>
            </div>
            <div>
              <h1 className="text-lg sm:text-xl font-bold text-navy-900 leading-tight">Cassidy's Plumbing & Heating</h1>
              <p className="text-xs text-gray-500">Anchorage, AK</p>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-6">
            <a href="#services" className="text-sm font-medium text-gray-700 hover:text-navy-900 transition">Services</a>
            <a href="#reviews" className="text-sm font-medium text-gray-700 hover:text-navy-900 transition">Reviews</a>
            <a href="#contact" className="text-sm font-medium text-gray-700 hover:text-navy-900 transition">Contact</a>
            <a href={PHONE_LINK} className="text-sm font-bold text-navy-900 hover:text-navy-700 transition">{PHONE}</a>
          </div>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative bg-navy-900 overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }} />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-28 relative">
        <div className="max-w-3xl">
          <div className="flex items-center gap-2 mb-6">
            <StarRating rating={5} />
            <span className="text-white/80 text-sm font-medium">4.5 Stars — 33 Reviews</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-6">
            Reliable Plumbing & Heating Services in Anchorage, AK
          </h2>
          <p className="text-lg sm:text-xl text-white/80 mb-8 leading-relaxed max-w-2xl">
            From water heater installations to boiler service and plumbing repairs, Cassidy's Plumbing & Heating delivers dependable workmanship, honest pricing, and responsive service.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href={PHONE_LINK}
              className="inline-flex items-center justify-center px-8 py-4 bg-red-600 hover:bg-red-700 text-white font-bold text-lg rounded-xl shadow-lg shadow-red-600/25 hover:shadow-red-600/40 transition-all duration-200"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              Call Now
            </a>
            <a
              href="#estimate"
              className="inline-flex items-center justify-center px-8 py-4 bg-white hover:bg-gray-100 text-navy-900 font-bold text-lg rounded-xl border-2 border-white transition-all duration-200"
            >
              Request Free Estimate
            </a>
          </div>
          <div className="mt-8 pt-6 border-t border-white/20">
            <a href={PHONE_LINK} className="text-white font-bold text-xl sm:text-2xl hover:text-white/90 transition inline-flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              {PHONE}
            </a>
            <p className="text-white/60 text-sm mt-1">Call now for fast, dependable service</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function TrustBadges() {
  const badges = [
    { icon: "⭐", label: "4.5-Star Rating", sub: "33 Verified Reviews" },
    { icon: "🛠️", label: "Licensed & Insured", sub: "Professional Technicians" },
    { icon: "📍", label: "Serving Anchorage", sub: "Since 2014" },
    { icon: "🤝", label: "Honest Service", sub: "No Upselling, No Pressure" },
  ];
  return (
    <section className="py-8 sm:py-10 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {badges.map((badge) => (
            <div key={badge.label} className="flex items-center gap-3">
              <span className="text-2xl sm:text-3xl">{badge.icon}</span>
              <div>
                <p className="font-bold text-navy-900 text-sm sm:text-base">{badge.label}</p>
                <p className="text-xs text-gray-500">{badge.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="py-16 sm:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-900 mb-4">Our Services</h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Comprehensive plumbing and heating solutions for Anchorage homes and businesses. Every job backed by quality workmanship and fair pricing.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {services.map((service) => (
            <div key={service.title} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md hover:border-navy-200 transition-all duration-200 group">
              <span className="text-3xl mb-4 block">{service.icon}</span>
              <h3 className="text-lg font-bold text-navy-900 mb-2 group-hover:text-red-600 transition">{service.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">{service.desc}</p>
              <a href={PHONE_LINK} className="text-sm font-semibold text-red-600 hover:text-red-700 inline-flex items-center gap-1">
                Call for Service →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyChooseUs() {
  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-900 mb-6">Why Choose Cassidy's?</h2>
            <p className="text-gray-600 text-lg mb-8">
              We're not just another plumbing and heating company. We're your neighbors — Anchorage locals who take pride in delivering honest, high-quality service every single time.
            </p>
            <div className="space-y-5">
              {features.map((feature) => (
                <div key={feature.title} className="flex gap-4">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-green-100 flex items-center justify-center mt-0.5">
                    <svg className="w-3.5 h-3.5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-navy-900">{feature.title}</h3>
                    <p className="text-gray-600 text-sm">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-navy-900 rounded-2xl p-8 sm:p-10 text-white">
            <div className="flex items-center gap-2 mb-4">
              <StarRating rating={5} />
              <span className="text-white/80 text-sm">4.5 Stars</span>
            </div>
            <p className="text-2xl sm:text-3xl font-bold mb-4">"Honest, reliable, and skilled."</p>
            <p className="text-white/70 mb-6">
              That's what our customers say about us. We've built our reputation one job at a time — through quality work, fair prices, and genuine care for every customer.
            </p>
            <a
              href={PHONE_LINK}
              className="inline-flex items-center gap-2 bg-white text-navy-900 font-bold px-6 py-3 rounded-xl hover:bg-gray-100 transition"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              Call {PHONE}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Reviews() {
  return (
    <section id="reviews" className="py-16 sm:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-900 mb-4">What Our Customers Say</h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Don't take our word for it — hear from your neighbors in Anchorage who trust Cassidy's for their plumbing and heating needs.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.map((review) => (
            <div key={review.name} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <StarRating rating={review.rating} />
              <p className="text-gray-700 mt-3 mb-4 text-sm leading-relaxed">"{review.text}"</p>
              <p className="font-bold text-navy-900 text-sm">— {review.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-900 mb-4">How It Works</h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Getting your plumbing or heating project done is simple. Three easy steps from start to finish.
          </p>
        </div>
        <div className="grid sm:grid-cols-3 gap-8">
          {steps.map((s) => (
            <div key={s.step} className="text-center relative">
              <div className="w-16 h-16 bg-navy-900 rounded-2xl flex items-center justify-center mx-auto mb-5">
                <span className="text-white font-bold text-xl">{s.step}</span>
              </div>
              <h3 className="text-xl font-bold text-navy-900 mb-3">{s.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function LeadForm() {
  return (
    <section id="estimate" className="py-16 sm:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-900 mb-4">Get Your Free Estimate</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Describe your project and we'll provide a straightforward, no-obligation estimate. No hidden fees, no surprises — just honest pricing.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Left Column - Info */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
              <h3 className="text-xl font-bold text-navy-900 mb-5">What to Expect</h3>
              <div className="space-y-5">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-navy-900">We'll Schedule a Visit</h4>
                    <p className="text-gray-600 text-sm">Tell us what you need, and we'll find a time that works for you — no rush, no pressure.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-navy-900">Thorough Inspection</h4>
                    <p className="text-gray-600 text-sm">We'll assess the issue, explain your options, and recommend the best solution for your home and budget.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-amber-50 rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-navy-900">Clear, Upfront Pricing</h4>
                    <p className="text-gray-600 text-sm">You'll receive a detailed written estimate before any work begins. What we quote is what you pay.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - CTA + Services */}
            <div className="bg-navy-900 rounded-2xl p-8 text-white flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold mb-4">Ready to Get Started?</h3>
                <p className="text-white/80 text-sm leading-relaxed mb-6">
                  Call us now to speak with a real professional. We'll listen to your project, answer your questions, and get you scheduled — often within 24 hours.
                </p>
                <a
                  href={PHONE_LINK}
                  className="inline-flex items-center gap-3 bg-red-600 hover:bg-red-700 text-white font-bold text-xl px-8 py-4 rounded-xl shadow-lg shadow-red-600/25 hover:shadow-red-600/40 transition-all duration-200 w-full sm:w-auto justify-center"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  Call {PHONE}
                </a>
              </div>
              <div className="mt-8 pt-6 border-t border-white/20">
                <p className="text-white/60 text-xs font-medium uppercase tracking-wider mb-3">Common Projects We Estimate</p>
                <div className="grid grid-cols-2 gap-x-4 gap-y-2">
                  {["Water Heater Install", "Boiler Replacement", "Plumbing Repairs", "Tankless Upgrade", "Heating System Fix", "Water Filtration"].map((item) => (
                    <div key={item} className="flex items-center gap-2 text-white/80 text-sm">
                      <svg className="w-3.5 h-3.5 text-green-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <p className="text-center text-gray-500 text-sm mt-6">Mon–Fri: 8 AM – 5 PM • Emergency service available • Serving Anchorage & surrounding areas</p>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-900 mb-4">Contact Us</h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Ready to get started? Give us a call, stop by, or fill out our form. We're here to help.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-4xl mx-auto">
          <div className="text-center">
            <div className="w-14 h-14 bg-navy-900 rounded-xl flex items-center justify-center mx-auto mb-4">
              <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            </div>
            <h3 className="font-bold text-navy-900 mb-1">Phone</h3>
            <a href={PHONE_LINK} className="text-red-600 hover:text-red-700 font-semibold">{PHONE}</a>
          </div>
          <div className="text-center">
            <div className="w-14 h-14 bg-navy-900 rounded-xl flex items-center justify-center mx-auto mb-4">
              <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <h3 className="font-bold text-navy-900 mb-1">Address</h3>
            <p className="text-gray-600 text-sm">{ADDRESS}</p>
          </div>
          <div className="text-center">
            <div className="w-14 h-14 bg-navy-900 rounded-xl flex items-center justify-center mx-auto mb-4">
              <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
            </div>
            <h3 className="font-bold text-navy-900 mb-1">Service Area</h3>
            <p className="text-gray-600 text-sm">Anchorage & Surrounding Communities</p>
          </div>
          <div className="text-center">
            <div className="w-14 h-14 bg-navy-900 rounded-xl flex items-center justify-center mx-auto mb-4">
              <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="font-bold text-navy-900 mb-1">Business Hours</h3>
            <p className="text-gray-600 text-sm">Mon–Fri: 8 AM – 5 PM</p>
            <p className="text-gray-500 text-xs mt-0.5">Emergency service available</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-navy-900 text-white py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-center md:text-left">
            <p className="font-bold text-lg">Cassidy's Plumbing & Heating LLC</p>
            <p className="text-white/60 text-sm">{ADDRESS}</p>
          </div>
          <div className="text-center md:text-right">
            <a href={PHONE_LINK} className="text-xl font-bold text-white hover:text-white/80 transition">{PHONE}</a>
            <p className="text-white/60 text-sm mt-0.5">License & Insurance Information Available Upon Request</p>
          </div>
        </div>
        <div className="mt-6 pt-6 border-t border-white/10 text-center text-white/50 text-xs">
          <p>&copy; {new Date().getFullYear()} Cassidy's Plumbing & Heating LLC. All rights reserved. Serving Anchorage, AK and surrounding communities.</p>
        </div>
      </div>
    </footer>
  );
}

function StickyMobileCall() {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 p-3 shadow-lg">
      <div className="flex gap-3">
        <a href={PHONE_LINK} className="flex-1 flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-4 rounded-xl text-sm transition">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
          </svg>
          Call Now
        </a>
        <a href="#estimate" className="flex-1 flex items-center justify-center gap-2 bg-navy-900 hover:bg-navy-800 text-white font-bold py-3 px-4 rounded-xl text-sm transition">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          Free Estimate
        </a>
      </div>
    </div>
  );
}

function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <TrustBadges />
      <Services />
      <WhyChooseUs />
      <Reviews />
      <Process />
      <LeadForm />
      <Contact />
      <Footer />
      <StickyMobileCall />
    </div>
  );
}
