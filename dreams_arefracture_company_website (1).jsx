const services = [
  {
    id: 'seo',
    title: 'SEO Consulting',
    text: 'Search engine optimization strategies designed for architecture and planning firms.',
  },
  {
    id: 'web',
    title: 'Website Development',
    text: 'Professional websites with responsive modern layouts and portfolio showcases.',
  },
  {
    id: 'content',
    title: 'Content Marketing',
    text: 'Blog posts, newsletters, case studies, and social media campaigns.',
  },
  {
    id: 'planning',
    title: 'Urban Planning Solutions',
    text: 'Consultation and support for planning and development projects.',
  },
];

const contactInfo = {
  email: 'danielchukwudi240@gmail.com',
  phone: '+2348162814479',
  location: 'Abuja, Nigeria',
};

function HeroSection() {
  return (
    <section className="bg-gradient-to-br from-blue-950 via-blue-800 to-slate-900 text-white py-24 px-6">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <p className="uppercase tracking-[0.3em] text-blue-200 text-sm mb-4">
            Urban Planning • Architecture • SEO
          </p>

          <h1 className="text-5xl lg:text-7xl font-bold leading-tight mb-6">
            Dreams Arefacture
          </h1>

          <p className="text-2xl text-blue-100 font-medium mb-6">
            Optimizing Urban Spaces, One Click at a Time.
          </p>

          <p className="text-lg text-slate-200 leading-relaxed mb-8 max-w-2xl">
            We help architectural firms, urban planners, contractors, and real estate developers build a stronger digital presence through SEO, website development, and strategic content marketing.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#contact"
              className="bg-white text-blue-900 px-6 py-3 rounded-2xl font-semibold shadow-lg hover:scale-105 transition-transform"
            >
              Get Started
            </a>

            <a
              href="#services"
              className="border border-white/40 px-6 py-3 rounded-2xl font-semibold hover:bg-white/10 transition-colors"
            >
              View Services
            </a>
          </div>
        </div>

        <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20 shadow-2xl">
          <div className="grid grid-cols-2 gap-6">
            {['SEO', 'Web Design', 'Content', 'Planning'].map((item) => (
              <div key={item} className="bg-white/10 rounded-2xl p-6">
                <h3 className="text-3xl font-bold">{item}</h3>
                <p className="text-blue-100 mt-2">
                  Professional solutions tailored for modern urban development.
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-4xl font-bold mb-6 text-blue-950">
            About Dreams Arefacture
          </h2>

          <p className="text-lg leading-relaxed text-slate-700 mb-6">
            Dreams Arefacture Urban Planning Solutions is a forward-thinking company focused on combining urban planning expertise with digital innovation.
          </p>

          <p className="text-lg leading-relaxed text-slate-700">
            From website design to SEO optimization and digital branding, we help professionals in architecture and urban development establish a stronger online identity.
          </p>
        </div>

        <div className="grid gap-6">
          <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100">
            <h3 className="text-2xl font-semibold mb-3 text-blue-900">Vision</h3>
            <p className="text-slate-600">
              To become a leading digital and urban planning solutions provider in Africa and beyond.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100">
            <h3 className="text-2xl font-semibold mb-3 text-blue-900">Mission</h3>
            <p className="text-slate-600">
              Deliver innovative SEO, digital branding, and planning solutions that empower built-environment professionals.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function ServicesSection() {
  return (
    <section id="services" className="bg-slate-100 py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-5xl font-bold text-blue-950 mb-4">
            Our Services
          </h2>

          <p className="text-slate-600 text-lg max-w-3xl mx-auto">
            Specialized digital and planning services tailored for architects, developers, and urban planning professionals.
          </p>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8">
          {services.map((service) => (
            <div
              key={service.id}
              className="bg-white p-8 rounded-3xl shadow-lg hover:-translate-y-2 transition-transform"
            >
              <h3 className="text-2xl font-bold text-blue-900 mb-4">
                {service.title}
              </h3>

              <p className="text-slate-600 leading-relaxed">
                {service.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyChooseUsSection() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-5xl font-bold text-blue-950 mb-10">
          Why Choose Us?
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: 'Industry Expertise',
              text: 'Built by professionals with urban planning and architectural knowledge.',
            },
            {
              title: 'Modern Digital Solutions',
              text: 'Advanced SEO and digital branding tailored for the built environment industry.',
            },
            {
              title: 'Professional Branding',
              text: 'Clean, premium, and client-focused branding designed to build trust.',
            },
          ].map((item) => (
            <div
              key={item.title}
              className="bg-white rounded-3xl shadow-xl p-8 border border-slate-100"
            >
              <h3 className="text-2xl font-bold mb-4 text-blue-900">
                {item.title}
              </h3>

              <p className="text-slate-600">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section id="contact" className="bg-blue-950 text-white py-20 px-6">
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-5xl font-bold mb-6">Launch Your Vision With Us</h2>

        <p className="text-blue-100 text-lg mb-10 max-w-3xl mx-auto">
          Whether you're an architect, contractor, developer, or planning company — Dreams Arefacture is ready to help you grow your digital presence.
        </p>

        <div className="grid md:grid-cols-3 gap-6 text-left">
          <div className="bg-white/10 rounded-3xl p-6 border border-white/10">
            <h3 className="text-xl font-semibold mb-2">Email</h3>
            <p className="text-blue-100">{contactInfo.email}</p>
          </div>

          <div className="bg-white/10 rounded-3xl p-6 border border-white/10">
            <h3 className="text-xl font-semibold mb-2">Phone</h3>
            <p className="text-blue-100">{contactInfo.phone}</p>
          </div>

          <div className="bg-white/10 rounded-3xl p-6 border border-white/10">
            <h3 className="text-xl font-semibold mb-2">Location</h3>
            <p className="text-blue-100">{contactInfo.location}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 py-8 px-6 text-center">
      <p>
        © {new Date().getFullYear()} Dreams Arefacture Urban Planning Solutions. All rights reserved.
      </p>
    </footer>
  );
}

export default function DreamsArefactureWebsite() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <WhyChooseUsSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
