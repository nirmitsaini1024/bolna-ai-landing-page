import AgentsSection from "@/components/AgentsSection";

export default function Home() {
  return (
    <main className="overflow-hidden bg-[#01040F]">
      {/* Hero Section */}
      <div className="pt-1 md:mb-10 lg:mb-10 relative">
        <div className="xl:max-w-[1600px] xl:mx-auto">
          <div className="relative h-auto">
            <div className="absolute right-20 -top-10 -translate-y-10 pointer-events-none select-none z-10">
              <img src="https://www.bolna.ai/images/blue-rays.svg" alt="Blue rays decoration" className="w-full h-full object-contain" />
            </div>
            <div className="relative z-10 mt-3 px-6 lg:px-8">
              <div className="mx-auto max-w-2xl lg:max-w-[1400px] xl:max-w-[1600px]">
                <div className="pb-0 pt-24 sm:pb-0 sm:pt-28 md:pb-0 md:pt-30 z-1">
                  <div className="grid grid-cols-1 lg:grid-cols-1 gap-1 items-center text-center">
                    <div className="mb-2 mt-2 flex justify-center">
                      <div className="inline-flex items-center gap-2 px-4 bg-gray/60 backdrop-blur-sm rounded-md border border-blue-500/20 text-white/70 font-mono">
                        <div className="w-2 h-2 bg-[#F0652F] rounded-full"></div>
                        Backed by
                        <div className="w-28 py-2">
                          <img src="https://www.bolna.ai/images/yc.svg" alt="Y Combinator" className="w-full h-auto" />
                        </div>
                      </div>
                    </div>
                    <h1 className="font-display text-balance text-xl text-white sm:text-5xl md:text-6xl lg:text-[64px] font-light leading-tight tracking-normal text-center">
                      Voice AI <br />
                      <span className="pt-4 pb-2 inline-block bg-gradient-primary bg-clip-text text-transparent">
                        Built for India
                      </span>
                    </h1>
                    <div className="max-w-7xl text-xs font-medium text-unfocused sm:text-xl/8 text-center mx-auto space-y-1">
                      <p>
                        Power thousands of inbound and outbound calls every minute <br />
                        with human-like, multilingual intelligence
                      </p>
                    </div>
                    <div className="w-full flex items-center justify-center gap-5">
                      <div className="mt-5 mb-1 flex flex-col gap-x-6 sm:flex-row justify-center items-center">
                        <a
                          href="https://platform.bolna.ai/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center px-6 py-3 text-base font-semibold text-white shadow-md transition-colors bg-primary/70 hover:bg-primary/60 focus:outline-none focus:ring-2 focus:ring-l-blue-400"
                        >
                          <span className="flex items-center text-white">
                            Experience Bolna
                            <svg width="25" height="24" viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="ml-2">
                              <path d="M12.5 6V18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                              <path d="M9.5 9V15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                              <path d="M18.5 11V13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                              <path d="M6.5 11V13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                              <path d="M15.5 7V17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                              <path d="M6.5 3H3.5V6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                              <path d="M18.5 3H21.5V6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                              <path d="M6.5 21H3.5V18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                              <path d="M18.5 21H21.5V18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          </span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.08)_1.25px,transparent_1.25px),linear-gradient(to_bottom,rgba(255,255,255,0.08)_1.25px,transparent_1.25px)] bg-[size:80px_80px] -z-1 pointer-events-none"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Logo Cloud Section */}
      <section className="xl:max-w-[1600px] xl:mx-auto relative">
        <div className="logo-cloud-introduction relative border-b border-gray-800">
          <div className="w-full pb-16 pt-8">
            <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
              <h2 className="mb-6 text-center text-sm font-medium leading-relaxed text-zinc-400 sm:text-base lg:text-lg">
                1000+ Companies rely on <span className="font-semibold text-white">Bolna</span> to power their Voice AI Stack across <br className="hidden sm:block" />
                <span className="font-semibold text-white">10+ vernacular</span> Indian languages including Hinglish, Hindi, Tamil, Telugu.
              </h2>
              <div className="relative w-full overflow-hidden">
                <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#01040F] to-transparent sm:w-24 lg:w-32"></div>
                <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#01040F] to-transparent sm:w-24 lg:w-32"></div>
                <div className="flex w-full border-y border-zinc-800/90 py-8">
                  <div className="flex shrink-0 animate-scroll items-center justify-around gap-12 px-6 sm:gap-16 lg:gap-20">
                    <div className="flex shrink-0 items-center justify-center">
                      <img src="https://www.bolna.ai/logo-cloud/futwork.svg" alt="Futwork logo" className="h-8 w-auto object-contain transition-all duration-300 sm:h-10 lg:h-12 opacity-40 grayscale hover:opacity-70 hover:grayscale-0" style={{maxWidth: '140px'}} loading="lazy" />
                    </div>
                    <div className="flex shrink-0 items-center justify-center">
                      <img src="https://www.bolna.ai/logo-cloud/physics-wallah.svg" alt="Physics Wallah logo" className="h-8 w-auto object-contain transition-all duration-300 sm:h-10 lg:h-12 opacity-40 grayscale hover:opacity-70 hover:grayscale-0" style={{maxWidth: '140px'}} loading="lazy" />
                    </div>
                    <div className="flex shrink-0 items-center justify-center">
                      <img src="https://www.bolna.ai/logo-cloud/knotdating.svg" alt="Knot Dating logo" className="h-8 w-auto object-contain transition-all duration-300 sm:h-10 lg:h-12 opacity-40 grayscale hover:opacity-70 hover:grayscale-0" style={{maxWidth: '140px'}} loading="lazy" />
                    </div>
                    <div className="flex shrink-0 items-center justify-center">
                      <img src="https://www.bolna.ai/logo-cloud/new/gokwik.png" alt="GoKwik logo" className="h-8 w-auto object-contain transition-all duration-300 sm:h-10 lg:h-12 opacity-40 grayscale hover:opacity-70 hover:grayscale-0" style={{maxWidth: '140px'}} loading="lazy" />
                    </div>
                    <div className="flex shrink-0 items-center justify-center">
                      <img src="https://www.bolna.ai/logo-cloud/new/shoplabs.png" alt="Shop Labs logo" className="h-8 w-auto object-contain transition-all duration-300 sm:h-10 lg:h-12 brightness-0 invert opacity-50 hover:opacity-80" style={{maxWidth: '140px', filter: 'brightness(0) invert(1)'}} loading="lazy" />
                    </div>
                    <div className="flex shrink-0 items-center justify-center">
                      <img src="https://www.bolna.ai/logo-cloud/new/spinny.svg" alt="Spinny logo" className="h-8 w-auto object-contain transition-all duration-300 sm:h-10 lg:h-12 opacity-40 grayscale hover:opacity-70 hover:grayscale-0" style={{maxWidth: '140px'}} loading="lazy" />
                    </div>
                    <a href="/customer-story/awign" className="flex shrink-0 items-center justify-center" aria-label="View Awign case study">
                      <img src="https://www.bolna.ai/logo-cloud/awign-white.svg" alt="Awign logo" className="h-8 w-auto object-contain transition-all duration-300 sm:h-10 lg:h-12 opacity-40 grayscale hover:opacity-70 hover:grayscale-0" style={{maxWidth: '140px'}} loading="lazy" />
                    </a>
                    <a href="/customer-story/hyreo" className="flex shrink-0 items-center justify-center" aria-label="View Hyreo case study">
                      <img src="https://www.bolna.ai/logo-cloud/new/hyreo.png" alt="Hyreo logo" className="h-8 w-auto object-contain transition-all duration-300 sm:h-10 lg:h-12 opacity-40 grayscale hover:opacity-70 hover:grayscale-0" style={{maxWidth: '140px'}} loading="lazy" />
                    </a>
                  </div>
                  <div className="flex shrink-0 animate-scroll items-center justify-around gap-12 px-6 sm:gap-16 lg:gap-20">
                    <div className="flex shrink-0 items-center justify-center">
                      <img src="https://www.bolna.ai/logo-cloud/futwork.svg" alt="Futwork logo" className="h-8 w-auto object-contain transition-all duration-300 sm:h-10 lg:h-12 opacity-40 grayscale hover:opacity-70 hover:grayscale-0" style={{maxWidth: '140px'}} loading="lazy" />
                    </div>
                    <div className="flex shrink-0 items-center justify-center">
                      <img src="https://www.bolna.ai/logo-cloud/physics-wallah.svg" alt="Physics Wallah logo" className="h-8 w-auto object-contain transition-all duration-300 sm:h-10 lg:h-12 opacity-40 grayscale hover:opacity-70 hover:grayscale-0" style={{maxWidth: '140px'}} loading="lazy" />
                    </div>
                    <div className="flex shrink-0 items-center justify-center">
                      <img src="https://www.bolna.ai/logo-cloud/knotdating.svg" alt="Knot Dating logo" className="h-8 w-auto object-contain transition-all duration-300 sm:h-10 lg:h-12 opacity-40 grayscale hover:opacity-70 hover:grayscale-0" style={{maxWidth: '140px'}} loading="lazy" />
                    </div>
                    <div className="flex shrink-0 items-center justify-center">
                      <img src="https://www.bolna.ai/logo-cloud/new/gokwik.png" alt="GoKwik logo" className="h-8 w-auto object-contain transition-all duration-300 sm:h-10 lg:h-12 opacity-40 grayscale hover:opacity-70 hover:grayscale-0" style={{maxWidth: '140px'}} loading="lazy" />
                    </div>
                    <div className="flex shrink-0 items-center justify-center">
                      <img src="https://www.bolna.ai/logo-cloud/new/shoplabs.png" alt="Shop Labs logo" className="h-8 w-auto object-contain transition-all duration-300 sm:h-10 lg:h-12 brightness-0 invert opacity-50 hover:opacity-80" style={{maxWidth: '140px', filter: 'brightness(0) invert(1)'}} loading="lazy" />
                    </div>
                    <div className="flex shrink-0 items-center justify-center">
                      <img src="https://www.bolna.ai/logo-cloud/new/spinny.svg" alt="Spinny logo" className="h-8 w-auto object-contain transition-all duration-300 sm:h-10 lg:h-12 opacity-40 grayscale hover:opacity-70 hover:grayscale-0" style={{maxWidth: '140px'}} loading="lazy" />
                    </div>
                    <a href="/customer-story/awign" className="flex shrink-0 items-center justify-center" aria-label="View Awign case study">
                      <img src="https://www.bolna.ai/logo-cloud/awign-white.svg" alt="Awign logo" className="h-8 w-auto object-contain transition-all duration-300 sm:h-10 lg:h-12 opacity-40 grayscale hover:opacity-70 hover:grayscale-0" style={{maxWidth: '140px'}} loading="lazy" />
                    </a>
                    <a href="/customer-story/hyreo" className="flex shrink-0 items-center justify-center" aria-label="View Hyreo case study">
                      <img src="https://www.bolna.ai/logo-cloud/new/hyreo.png" alt="Hyreo logo" className="h-8 w-auto object-contain transition-all duration-300 sm:h-10 lg:h-12 opacity-40 grayscale hover:opacity-70 hover:grayscale-0" style={{maxWidth: '140px'}} loading="lazy" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="relative overflow-hidden pb-24">
            <div className="relative z-20 px-6 lg:px-8">
              <div className="mx-auto max-w-2xl lg:max-w-[1400px] xl:max-w-[1600px]">
                <div className="text-center">
                  <div className="flex justify-center mb-6">
                    <div className="inline-flex items-center gap-2 px-2 py- bg-[#0A4847]/40 backdrop-blur-sm rounded-sm border border-[#0A4847] font-mono">
                      <span className="text-[#DEF0F1] text-sm font-medium">BOLNA FOR ENTERPRISES</span>
                    </div>
                  </div>
                  <div className="max-w-5xl mx-auto">
                    <p className="text-2xl text-white/80 leading-relaxed tracking-[-0.01em]">
                      Seamlessly Build, Test, Deploy, and Scale <span className="font-bold">Conversational Voice AI</span> Agents.
                      <br /> Go from idea to live calls in minutes, not weeks.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute left-1/2 -bottom-10 -translate-x-1/2 w-[822px] h-[600px] pointer-events-none select-none z-0">
            <img src="/images/gradient-bg-up.png" alt="Gradient background decoration" className="w-full h-full object-contain opacity-50" />
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="border-t border-gray-800 xl:max-w-[1600px] xl:mx-auto">
        <div className="w-full text-white py-16 sm:px-4 md:px-0">
          <div className="w-full text-center">
            <div className="inline-flex items-center gap-2 px-2 py- bg-[#0A4847]/40 backdrop-blur-sm rounded-sm border border-[#0A4847] font-mono">
              <span className="text-[#DEF0F1] text-sm font-medium">CONTACT US</span>
            </div>
            <h2 className="mt-4 text-3xl font-semibold text-white">Talk to Bolna</h2>
            <p className="mt-2 text-gray-400 text-lg">Have questions? Give our AI Agent a call and we'll help you get started.</p>
            <div className="mt-8">
              <a
                href="tel:+912269539260"
                className="inline-flex items-center gap-3 px-8 py-4 rounded-xl text-xl font-semibold text-primary border border-primary/40 backdrop-blur-sm transition-all duration-300 hover:border-primary hover:shadow-[0_0_18px_rgba(0,0,0,0.15)] hover:scale-[1.03]"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-phone w-6 h-6">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                </svg>
                +91 22 6953 9260
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Agents Section */}
      <AgentsSection />

      {/* Features Section */}
      <section id="features" className="border-t border-gray-800 xl:max-w-[1600px] xl:mx-auto">
        <div className="text-white pt-24 w-full px-6 lg:px-8">
          <div className="flex mb:flex-wrap justify-left mb-8">
            <div className="inline-flex items-center gap-2 px-2 py- bg-[#0A4847]/40 backdrop-blur-sm rounded-sm border border-[#0A4847] font-mono">
              <span className="text-[#DEF0F1] text-sm font-medium">FEATURES</span>
            </div>
          </div>
          <div className="w-full">
            <div className="flex justify-between items-start flex-wrap gap-4">
              <div className="text-left">
                <h2 className="text-3xl font-bold text-white mb-4">Features That Power Real Voice Agents</h2>
              </div>
              <div className="text-left max-w-2xl">
                <p className="text-lg text-unfocused leading-relaxed tracking-[-0.01em]">
                  With integrated speech, telephony, and APIs, Bolna provides everything you need to take your idea into secure, production-ready deployment.
                </p>
              </div>
            </div>
          </div>
          <div className="mx-auto max-w-12xl mt-16 pb-16">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-0">
              {[
                { title: "Bulk Calling at Scale", desc: "Run campaigns with thousands of AI calls simultaneously." },
                { title: "Custom API Triggers", desc: "Call external APIs in real-time during a live conversation." },
                { title: "Human-in-the-Loop", desc: "Transfer call to a human agent instantly when needed." },
                { title: "Workflow Integration", desc: "Easy to integrate with n8n, Make.com, Zapier, and other tools" },
                { title: "Multilingual", desc: "Converse fluently in 10+ Indian and foreign languages." },
                { title: "Natural Conversations", desc: "Agents understand interruptions, reply with <300ms latency." },
                { title: "Connect Any Model", desc: "Integrated with 20+ ASR, LLM, and TTS models." },
                { title: "Enterprise Plans", desc: "Best-in-class pricing and Forward Deployed service." },
                { title: "100% Data Privacy", desc: "India / USA specific data residency, on-prep deployment." },
                { title: "Model Switching", desc: "Run each call with models suited best for your use case." },
              ].map((feature, idx) => (
                <div key={idx} className="group relative backdrop-blur-sm border border-[#232323] rounded-sm p-6 hover:border-[#00F6FF]/30 transition-all duration-300 hover:bg-[#001A1B]/60">
                  <h3 className="text-lg font-semibold text-white mb-3 group-hover:text-[#00F6FF] transition-colors duration-300">{feature.title}</h3>
                  <p className="text-unfocused text-sm leading-relaxed">{feature.desc}</p>
                  <div className="absolute inset-0 rounded-sm bg-gradient-to-br from-[#00F6FF]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
