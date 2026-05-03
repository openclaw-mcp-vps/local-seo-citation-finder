export default function Home() {
  const faqs = [
    {
      q: "How many citation sources do you scan?",
      a: "We scan 200+ directories including Google Business Profile, Yelp, Bing Places, Apple Maps, and hundreds of niche and local directories."
    },
    {
      q: "What do I get after the scan?",
      a: "A full report of missing, inconsistent, and claimed listings plus ready-to-use submission templates for each directory so you can fix gaps fast."
    },
    {
      q: "Is there a free trial?",
      a: "Yes — run one free scan on signup. Upgrade to the $17/mo plan for unlimited scans, automated monitoring, and the full tracking dashboard."
    }
  ];

  return (
    <main className="max-w-3xl mx-auto px-4 py-16">
      {/* Hero */}
      <section className="text-center mb-20">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Local SEO Tool
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight mb-5">
          Find Every Missing<br />
          <span className="text-[#58a6ff]">Business Citation</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Automatically scan 200+ directories to discover where your local business is missing or inconsistent, then fix it with one-click submission templates.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold text-base px-8 py-3 rounded-lg transition-colors"
        >
          Start Free Scan
        </a>
        <p className="mt-3 text-sm text-[#8b949e]">No credit card required for first scan</p>
      </section>

      {/* Features strip */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-20">
        {[
          { icon: "🔍", title: "200+ Directories", desc: "Google, Yelp, Bing, Apple Maps & more" },
          { icon: "📋", title: "Submission Templates", desc: "Pre-filled forms for every missing listing" },
          { icon: "📊", title: "Tracking Dashboard", desc: "Monitor citation health over time" }
        ].map((f) => (
          <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5 text-center">
            <div className="text-3xl mb-2">{f.icon}</div>
            <div className="font-semibold text-white mb-1">{f.title}</div>
            <div className="text-sm text-[#8b949e]">{f.desc}</div>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="max-w-sm mx-auto bg-[#161b22] border-2 border-[#58a6ff] rounded-2xl p-8 text-center">
          <div className="text-sm font-semibold text-[#58a6ff] uppercase tracking-widest mb-2">Pro Plan</div>
          <div className="text-5xl font-extrabold text-white mb-1">$17</div>
          <div className="text-[#8b949e] mb-6">/month</div>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Unlimited citation scans",
              "200+ directories checked",
              "Submission templates included",
              "Citation tracking dashboard",
              "Weekly automated re-scans",
              "Email alerts for new gaps"
            ].map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm text-[#c9d1d9]">
                <span className="text-[#58a6ff] font-bold">✓</span> {item}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors"
          >
            Get Started — $17/mo
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section>
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map((faq) => (
            <div key={faq.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <div className="font-semibold text-white mb-2">{faq.q}</div>
              <div className="text-sm text-[#8b949e]">{faq.a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="mt-20 text-center text-xs text-[#484f58]">
        © {new Date().getFullYear()} Local SEO Citation Finder. All rights reserved.
      </footer>
    </main>
  );
}
