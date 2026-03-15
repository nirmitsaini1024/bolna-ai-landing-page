"use client";

import { useState } from "react";

interface Agent {
  title: string;
  category: string;
  language: string;
  description: string;
  audioSrc: string;
  cloneUrl: string;
  phoneNumber: string;
}

interface AgentCategory {
  [key: string]: Agent[];
}

const agentData: AgentCategory = {
  Ecommerce: [
    {
      title: "Customer Support Agent",
      category: "Customer Support",
      language: "English",
      description: "Provides 24/7 inbound call answering for FAQs and customer triage",
      audioSrc: "https://www.bolna.ai/media/customer-support.mp3",
      cloneUrl: "https://www.bolna.ai/a/4f0d937f-3d07-479b-9352-9f3271285d8a",
      phoneNumber: "+918035317400"
    },
    {
      title: "Cart Abandonment Agent",
      category: "Cart Abandonment",
      language: "English + Hindi",
      description: "Calls customers with abandoned items in carts, recovering sales",
      audioSrc: "https://www.bolna.ai/media/cart-abandonment.mp3",
      cloneUrl: "https://www.bolna.ai/a/57ad261e-2bbc-4fb4-aefd-74b92ed1bed5",
      phoneNumber: "+918035317449"
    },
    {
      title: "COD Confirmation Agent",
      category: "COD Confirmation",
      language: "English + Hindi",
      description: "Handles a variety of last mile logistics tasks, saving human effort",
      audioSrc: "https://www.bolna.ai/media/cod-confirmation.mp3",
      cloneUrl: "https://www.bolna.ai/a/42a04bee-a4e9-442c-bf85-c6e6064ad976",
      phoneNumber: "+918035317450"
    },
    {
      title: "Recruitment Agent",
      category: "Recruitment",
      language: "English",
      description: "AI agents that screen, interview, and onboard candidates at scale",
      audioSrc: "https://www.bolna.ai/media/recruitment.mp3",
      cloneUrl: "https://www.bolna.ai/a/9a2faf53-00b8-4213-8f8c-cad6011d9f9b",
      phoneNumber: "+918035317441"
    }
  ],
  EdTech: [
    {
      title: "Recruitment Agent",
      category: "Recruitment",
      language: "English",
      description: "AI agents that screen, interview, and onboard candidates at scale",
      audioSrc: "https://www.bolna.ai/media/recruitment.mp3",
      cloneUrl: "https://www.bolna.ai/a/9a2faf53-00b8-4213-8f8c-cad6011d9f9b",
      phoneNumber: "+918035317441"
    },
    {
      title: "Lead Qualification Agent",
      category: "Lead Qualification",
      language: "Hindi",
      description: "Calls every lead to ask qualifying questions, answer FAQs, and warmly introduce the business",
      audioSrc: "https://www.bolna.ai/media/lead-qualification.mp3",
      cloneUrl: "https://www.bolna.ai/a/lead-qualification",
      phoneNumber: "+918035317443"
    },
    {
      title: "Onboarding Agent",
      category: "Onboarding",
      language: "English",
      description: "Conducts personalized guidance calls to warmly onboard users",
      audioSrc: "https://www.bolna.ai/media/onboarding.mp3",
      cloneUrl: "https://www.bolna.ai/a/onboarding",
      phoneNumber: "+918035317448"
    },
    {
      title: "Announcements Agent",
      category: "Announcements",
      language: "English + Hindi",
      description: "Keeps users engaged with all feature upgrades and product launches",
      audioSrc: "https://www.bolna.ai/media/announcements.mp3",
      cloneUrl: "https://www.bolna.ai/a/announcements",
      phoneNumber: "+918035317403"
    }
  ],
  HealthTech: [
    {
      title: "Onboarding Agent",
      category: "Onboarding",
      language: "English",
      description: "Conducts personalized guidance calls to warmly onboard users",
      audioSrc: "https://www.bolna.ai/media/onboarding.mp3",
      cloneUrl: "https://www.bolna.ai/a/onboarding",
      phoneNumber: "+918035317448"
    },
    {
      title: "Customer Support Agent",
      category: "Customer Support",
      language: "English",
      description: "Provides 24/7 inbound call answering for FAQs and customer triage",
      audioSrc: "https://www.bolna.ai/media/customer-support.mp3",
      cloneUrl: "https://www.bolna.ai/a/4f0d937f-3d07-479b-9352-9f3271285d8a",
      phoneNumber: "+918035317400"
    },
    {
      title: "Reminders Agent",
      category: "Reminders",
      language: "English + Hindi",
      description: "Automates all reminders, from EMIs and collections to form filling deadlines",
      audioSrc: "https://www.bolna.ai/media/reminders.mp3",
      cloneUrl: "https://www.bolna.ai/a/reminders",
      phoneNumber: "+918035317402"
    },
    {
      title: "Front Desk Agent",
      category: "Front Desk",
      language: "English",
      description: "Answers every call to handle clinic, hotel, and office scheduling",
      audioSrc: "https://www.bolna.ai/media/front-desk.mp3",
      cloneUrl: "https://www.bolna.ai/a/front-desk",
      phoneNumber: "+918035317405"
    }
  ],
  BFSI: [
    {
      title: "Reminders Agent",
      category: "Reminders",
      language: "English + Hindi",
      description: "Automates all reminders, from EMIs and collections to form filling deadlines",
      audioSrc: "https://www.bolna.ai/media/reminders.mp3",
      cloneUrl: "https://www.bolna.ai/a/reminders",
      phoneNumber: "+918035317402"
    },
    {
      title: "Customer Support Agent",
      category: "Customer Support",
      language: "English",
      description: "Provides 24/7 inbound call answering for FAQs and customer triage",
      audioSrc: "https://www.bolna.ai/media/customer-support.mp3",
      cloneUrl: "https://www.bolna.ai/a/4f0d937f-3d07-479b-9352-9f3271285d8a",
      phoneNumber: "+918035317400"
    },
    {
      title: "Lead Qualification Agent",
      category: "Lead Qualification",
      language: "Hindi",
      description: "Calls every lead to ask qualifying questions, answer FAQs, and warmly introduces the business",
      audioSrc: "https://www.bolna.ai/media/lead-qualification.mp3",
      cloneUrl: "https://www.bolna.ai/a/lead-qualification",
      phoneNumber: "+918035317443"
    },
    {
      title: "Announcements Agent",
      category: "Announcements",
      language: "English + Hindi",
      description: "Keeps users engaged with all feature upgrades and product launches",
      audioSrc: "https://www.bolna.ai/media/announcements.mp3",
      cloneUrl: "https://www.bolna.ai/a/announcements",
      phoneNumber: "+918035317403"
    }
  ],
  Hospitality: [
    {
      title: "Front Desk Agent",
      category: "Front Desk",
      language: "English",
      description: "Answers every call to handle clinic, hotel, and office scheduling",
      audioSrc: "https://www.bolna.ai/media/front-desk.mp3",
      cloneUrl: "https://www.bolna.ai/a/front-desk",
      phoneNumber: "+918035317405"
    },
    {
      title: "Surveys Agent",
      category: "Surveys",
      language: "English",
      description: "Automated NPS, feedback & product surveys with detailed personalised questioning",
      audioSrc: "https://www.bolna.ai/media/survey.mp3",
      cloneUrl: "https://www.bolna.ai/a/surveys",
      phoneNumber: "+918035317408"
    },
    {
      title: "Onboarding Agent",
      category: "Onboarding",
      language: "English",
      description: "Conducts personalized guidance calls to warmly onboard users",
      audioSrc: "https://www.bolna.ai/media/onboarding.mp3",
      cloneUrl: "https://www.bolna.ai/a/onboarding",
      phoneNumber: "+918035317448"
    },
    {
      title: "Announcements Agent",
      category: "Announcements",
      language: "English + Hindi",
      description: "Keeps users engaged with all feature upgrades and product launches",
      audioSrc: "https://www.bolna.ai/media/announcements.mp3",
      cloneUrl: "https://www.bolna.ai/a/announcements",
      phoneNumber: "+918035317403"
    }
  ]
};

export default function AgentsSection() {
  const [activeTab, setActiveTab] = useState("Ecommerce");
  const [playingAudio, setPlayingAudio] = useState<string | null>(null);

  const handlePlayAudio = (audioSrc: string) => {
    const audio = document.querySelector(`audio[src="${audioSrc}"]`) as HTMLAudioElement;
    if (audio) {
      if (playingAudio === audioSrc) {
        audio.pause();
        audio.currentTime = 0;
        setPlayingAudio(null);
      } else {
        if (playingAudio) {
          const prevAudio = document.querySelector(`audio[src="${playingAudio}"]`) as HTMLAudioElement;
          if (prevAudio) {
            prevAudio.pause();
            prevAudio.currentTime = 0;
          }
        }
        audio.play();
        setPlayingAudio(audioSrc);
      }
    }
  };

  return (
    <div id="agents" className="border-t border-gray-800 overflow-hidden relative z-10 xl:max-w-[1600px] xl:mx-auto">
      <section className="w-full text-white py-16">
        <div className="px-6 lg:px-8">
          <div className="w-full text-center">
            <div className="inline-flex items-center gap-2 px-2 py- bg-[#0A4847]/40 backdrop-blur-sm rounded-sm border border-[#0A4847] font-mono">
              <span className="text-[#DEF0F1] text-sm font-medium">OUR AGENTS</span>
            </div>
            <h2 className="mt-4 text-3xl font-semibold text-white">Agents That Do More Than Just Talk</h2>
            <p className="mt-2 text-gray-400 text-lg">
              Create Voice AI agents for India that sound natural, understand context
              <br /> and take action that business oriented results without increasing your team size.
            </p>
            <div className="mt-8 w-full z-2 relative">
              <div className="flex justify-center mb-10 px-4 sm:px-0">
                <div className="flex w-full sm:w-auto overflow-x-auto scrollbar-hide px-2 py-2 bg-gray-800/50 rounded-lg p-1 border border-gray-700 transition-all duration-300 hover:bg-gray-800/60 hover:border-gray-600">
                  {Object.keys(agentData).map((category, idx) => (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setActiveTab(category)}
                      className={`flex-shrink-0 px-3 sm:px-6 py-2 sm:py-3 text-xs sm:text-sm font-medium transition-all duration-300 ease-in-out whitespace-nowrap ${
                        idx === 0 ? 'rounded-l-lg' : idx === Object.keys(agentData).length - 1 ? 'rounded-r-lg' : ''
                      } ${
                        activeTab === category
                          ? 'bg-tertiary text-primary shadow-lg scale-105'
                          : 'text-gray-400 hover:text-gray-200 hover:bg-gray-700/30 hover:scale-102'
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>
              <div className="w-full mx-auto max-w-2xl lg:max-w-[1400px] xl:max-w-[1600px]">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {agentData[activeTab].map((agent, idx) => (
                  <div key={idx} className="h-full">
                    <div className="border border-gray-800 rounded-sm p-6 text-left h-full flex flex-col relative">
                      <div className="flex items-start justify-between gap-4 flex-1">
                        <div className="flex items-start gap-4 flex-1">
                          <div className="flex-1 min-w-0 flex flex-col h-full">
                            <h3 className="text-lg font-semibold text-white">{agent.title}</h3>
                            <div className="flex gap-2 mt-1">
                              <span className="bg-gray-700/50 text-xs px-2 py-1 rounded text-gray-300">{agent.category}</span>
                              <span className="bg-gray-700/50 text-xs px-2 py-1 rounded text-gray-300">{agent.language}</span>
                            </div>
                            <p className="mt-3 text-gray-400 text-sm leading-relaxed flex-1">{agent.description}</p>
                          </div>
                        </div>
                        <div className="flex flex-col items-end gap-2 self-start">
                          <div className="relative group">
                            <button
                              onClick={() => handlePlayAudio(agent.audioSrc)}
                              className="bg-primary hover:bg-primary/90 text-black font-semibold px-5 py-3.5 rounded-lg flex items-center justify-center flex-shrink-0 transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl w-20"
                            >
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="w-5 h-5"
                              >
                                {playingAudio === agent.audioSrc ? (
                                  <>
                                    <rect x="6" y="4" width="4" height="16"></rect>
                                    <rect x="14" y="4" width="4" height="16"></rect>
                                  </>
                                ) : (
                                  <polygon points="6 3 20 12 6 21 6 3"></polygon>
                                )}
                              </svg>
                            </button>
                            <div className="absolute bottom-full right-0 mb-2 px-3 py-1.5 bg-gray-900 text-white text-sm rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap pointer-events-none shadow-lg">
                              Play Demo
                              <div className="absolute top-full right-4 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900"></div>
                            </div>
                            <audio src={agent.audioSrc} preload="none"></audio>
                          </div>
                          <div className="relative group">
                            <a
                              href={agent.cloneUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="bg-gray-700/90 hover:bg-gray-600 text-white px-5 py-3.5 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl w-20 border border-gray-600 hover:border-gray-500"
                            >
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="w-5 h-5"
                              >
                                <path d="M7 7h10v10"></path>
                                <path d="M7 17 17 7"></path>
                              </svg>
                            </a>
                            <div className="absolute bottom-full right-0 mb-2 px-3 py-1.5 bg-gray-900 text-white text-sm rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap pointer-events-none shadow-lg">
                              Clone Agent
                              <div className="absolute top-full right-4 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900"></div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="mt-6 pt-4 border-t border-gray-700/50">
                        <a
                          href={`tel:${agent.phoneNumber}`}
                          className="group flex items-center justify-center gap-3 border-2 border-primary/40 hover:border-primary px-6 py-4 rounded-lg transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-primary/30 cursor-pointer"
                        >
                          <div className="relative flex items-center justify-center">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="24"
                              height="24"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              className="w-7 h-7 text-primary group-hover:scale-110 transition-transform duration-300 relative z-10"
                            >
                              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                            </svg>
                            <div className="absolute inset-0 rounded-full bg-primary/30 animate-pulse opacity-75"></div>
                          </div>
                          <div className="flex flex-col items-start">
                            <span className="text-primary text-2xl font-bold tracking-wide leading-tight">{agent.phoneNumber}</span>
                          </div>
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      </section>
    </div>
  );
}
