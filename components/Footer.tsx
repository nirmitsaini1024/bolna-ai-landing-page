export default function Footer() {
  return (
    <div className="px-10 pt-10 w-full max-w-[1600px] mx-auto bg-[#001014] relative">
      <footer>
        <div className="px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:max-w-[1400px] xl:max-w-[1600px]">
            <div className="grid grid-cols-2 gap-y-10 pb-6 lg:grid-cols-5 lg:gap-x-12 lg:gap-y-8">
              <div className="col-span-4 flex lg:col-span-2">
                <div className="flex flex-col gap-4">
                  <img src="https://www.bolna.ai/logos/logo-white.svg" alt="Bolna Voice AI logo" className="h-16 w-auto" />
                  <section id="links" className="flex items-center gap-3">
                    <a
                      target="_blank"
                      aria-label="Visit us on X"
                      className="text-white data-[hover]:text-white/75 transition-colors transition-delay-400 opacity-50 hover:opacity-100"
                      href="https://x.com/bolna_dev"
                    >
                      <svg viewBox="0 0 16 16" fill="currentColor" className="size-5">
                        <path d="M12.6 0h2.454l-5.36 6.778L16 16h-4.937l-3.867-5.594L2.771 16H.316l5.733-7.25L0 0h5.063l3.495 5.114L12.6 0zm-.86 14.376h1.36L4.323 1.539H2.865l8.875 12.837z"></path>
                      </svg>
                    </a>
                    <a
                      target="_blank"
                      aria-label="Visit us on LinkedIn"
                      className="text-white data-[hover]:text-white/75 transition-colors opacity-50 hover:opacity-100 transition-delay-400 transition-d"
                      href="https://www.linkedin.com/company/bolna-ai/"
                    >
                      <svg viewBox="0 0 16 16" fill="currentColor" className="size-5">
                        <path d="M14.82 0H1.18A1.169 1.169 0 000 1.154v13.694A1.168 1.168 0 001.18 16h13.64A1.17 1.17 0 0016 14.845V1.15A1.171 1.171 0 0014.82 0zM4.744 13.64H2.369V5.996h2.375v7.644zm-1.18-8.684a1.377 1.377 0 11.52-.106 1.377 1.377 0 01-.527.103l.007.003zm10.075 8.683h-2.375V9.921c0-.885-.015-2.025-1.234-2.025-1.218 0-1.425.966-1.425 1.968v3.775H6.233V5.997H8.51v1.05h.032c.317-.601 1.09-1.235 2.246-1.235 2.405-.005 2.851 1.578 2.851 3.63v4.197z"></path>
                      </svg>
                    </a>
                    <a
                      target="_blank"
                      aria-label="Visit us on YouTube"
                      className="text-white data-[hover]:text-white/75 transition-colors opacity-50 hover:opacity-100 transition-delay-400 transition-d"
                      href="https://www.youtube.com/@BolnaVoiceAI"
                    >
                      <svg viewBox="0 0 16 16" fill="currentColor" className="size-5">
                        <path d="M15.841 4.8s-.156-1.103-.637-1.587c-.609-.637-1.291-.641-1.603-.678-2.237-.162-5.597-.162-5.597-.162h-.007s-3.359 0-5.597.162c-.312.037-.994.041-1.603.678C.315 3.697.159 4.8.159 4.8S0 6.089 0 7.378v1.211c0 1.289.159 2.578.159 2.578s.156 1.103.637 1.587c.609.637 1.291.641 1.603.678 2.237.162 5.597.162 5.597.162s3.359 0 5.597-.162c.312-.037.994-.041 1.603-.678.481-.484.637-1.587.637-1.587S16 9.878 16 8.589V7.378c0-1.289-.159-2.578-.159-2.578zM6.347 10.119V5.347l4.322 2.386-4.322 2.386z"></path>
                      </svg>
                    </a>
                  </section>
                </div>
              </div>
              <div className="col-span-2 grid grid-cols-2 gap-x-6 gap-y-12 lg:col-span-3 lg:grid-cols-subgrid lg:pt-6">
                <div>
                  <h3 className="text-sm/6 font-medium text-unfocused">API Documentation</h3>
                  <ul className="mt-6 space-y-2 text-sm/6">
                    <li>
                      <a
                        target="_blank"
                        className="font-medium text-white data-[hover]:text-white/75 hover:underline decoration-dotted px-0"
                        href="https://www.bolna.ai/docs/api-reference/introduction"
                      >
                        API authentication
                      </a>
                    </li>
                    <li>
                      <a
                        target="_blank"
                        className="font-medium text-white data-[hover]:text-white/75 hover:underline decoration-dotted px-0"
                        href="https://www.bolna.ai/docs/api-reference/agent/v2/overview"
                      >
                        Using Agents APIs
                      </a>
                    </li>
                    <li>
                      <a
                        target="_blank"
                        className="font-medium text-white data-[hover]:text-white/75 hover:underline decoration-dotted px-0"
                        href="https://www.bolna.ai/docs/api-reference/calls/overview"
                      >
                        Making phone calls APIs
                      </a>
                    </li>
                    <li>
                      <a
                        target="_blank"
                        className="font-medium text-white data-[hover]:text-white/75 hover:underline decoration-dotted px-0"
                        href="https://www.bolna.ai/docs/api-reference/executions/overview"
                      >
                        Get call data APIs
                      </a>
                    </li>
                    <li>
                      <a
                        target="_blank"
                        className="font-medium text-white data-[hover]:text-white/75 hover:underline decoration-dotted px-0"
                        href="https://www.bolna.ai/docs/api-reference/phone-numbers/overview"
                      >
                        Phone numbers APIs
                      </a>
                    </li>
                    <li>
                      <a
                        target="_blank"
                        className="font-medium text-white data-[hover]:text-white/75 hover:underline decoration-dotted px-0"
                        href="https://www.bolna.ai/docs/api-reference/inbound/overview"
                      >
                        Inbound agents APIs
                      </a>
                    </li>
                    <li>
                      <a
                        target="_blank"
                        className="font-medium text-white data-[hover]:text-white/75 hover:underline decoration-dotted px-0"
                        href="https://www.bolna.ai/docs/api-reference/knowledgebase/overview"
                      >
                        Knowledgebases APIs
                      </a>
                    </li>
                    <li>
                      <a
                        target="_blank"
                        className="font-medium text-white data-[hover]:text-white/75 hover:underline decoration-dotted px-0"
                        href="https://www.bolna.ai/docs/api-reference/batches/overview"
                      >
                        Batch APIs
                      </a>
                    </li>
                    <li>
                      <a
                        target="_blank"
                        className="font-medium text-white data-[hover]:text-white/75 hover:underline decoration-dotted px-0"
                        href="https://www.bolna.ai/docs/api-reference/sub-accounts/overview"
                      >
                        Sub account APIs
                      </a>
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-sm/6 font-medium text-unfocused">Product</h3>
                  <ul className="mt-6 space-y-2 text-sm/6">
                    <li>
                      <a
                        target="_blank"
                        className="font-medium text-white data-[hover]:text-white/75 hover:underline decoration-dotted px-0"
                        href="https://platform.bolna.ai"
                      >
                        Dashboard
                      </a>
                    </li>
                    <li>
                      <a
                        target="_blank"
                        className="font-medium text-white data-[hover]:text-white/75 hover:underline decoration-dotted px-0"
                        href="https://www.bolna.ai/docs/tool-calling/introduction"
                      >
                        Function tool calling
                      </a>
                    </li>
                    <li>
                      <a
                        target="_blank"
                        className="font-medium text-white data-[hover]:text-white/75 hover:underline decoration-dotted px-0"
                        href="https://www.bolna.ai/docs/using-your-knowledgebases"
                      >
                        PDFs, RAGs &amp; Knowledge bases
                      </a>
                    </li>
                    <li>
                      <a
                        target="_blank"
                        className="font-medium text-white data-[hover]:text-white/75 hover:underline decoration-dotted px-0"
                        href="https://www.bolna.ai/docs/twilio"
                      >
                        Using Twilio with Bolna Voice agents
                      </a>
                    </li>
                    <li>
                      <a
                        target="_blank"
                        className="font-medium text-white data-[hover]:text-white/75 hover:underline decoration-dotted px-0"
                        href="https://www.bolna.ai/docs/plivo"
                      >
                        Using Plivo with Bolna Voice agents
                      </a>
                    </li>
                    <li>
                      <a
                        target="_blank"
                        className="font-medium text-white data-[hover]:text-white/75 hover:underline decoration-dotted px-0"
                        href="https://www.bolna.ai/docs/customizations/multilingual-languages-support"
                      >
                        Multilingual support
                      </a>
                    </li>
                    <li>
                      <a
                        target="_blank"
                        className="font-medium text-white data-[hover]:text-white/75 hover:underline decoration-dotted px-0"
                        href="https://www.bolna.ai/docs/batch-calling"
                      >
                        Making bulk calls &amp; campaigns
                      </a>
                    </li>
                    <li>
                      <a
                        target="_blank"
                        className="font-medium text-white data-[hover]:text-white/75 hover:underline decoration-dotted px-0"
                        href="https://www.bolna.ai/docs/agents-library"
                      >
                        Agent library &amp; templates
                      </a>
                    </li>
                    <li>
                      <a
                        target="_blank"
                        className="font-medium text-white data-[hover]:text-white/75 hover:underline decoration-dotted px-0"
                        href="https://www.bolna.ai/docs/integrations"
                      >
                        Bolna Voice agent integrations
                      </a>
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-sm/6 font-medium text-unfocused">Company</h3>
                  <ul className="mt-6 space-y-2 text-sm/6">
                    <li>
                      <a
                        target="_blank"
                        className="font-medium text-white data-[hover]:text-white/75 hover:underline decoration-dotted px-0"
                        href="https://www.ycombinator.com/launches/OVc-bolna-voice-ai-for-india"
                      >
                        YC Launch
                      </a>
                    </li>
                    <li>
                      <a
                        className="font-medium text-white data-[hover]:text-white/75 hover:underline decoration-dotted px-0"
                        target="_blank"
                        href="/contact-us"
                      >
                        Contact us
                      </a>
                    </li>
                    <li>
                      <a
                        target="_blank"
                        className="font-medium text-white data-[hover]:text-white/75 hover:underline decoration-dotted px-0"
                        href="https://www.bolna.ai/meet"
                      >
                        Schedule a Call
                      </a>
                    </li>
                    <li>
                      <a
                        target="_blank"
                        className="font-medium text-white data-[hover]:text-white/75 hover:underline decoration-dotted px-0"
                        href="https://www.bolna.ai/pricing"
                      >
                        Pricing &amp; Plans
                      </a>
                    </li>
                    <li>
                      <a
                        target="_blank"
                        className="font-medium text-white data-[hover]:text-white/75 hover:underline decoration-dotted px-0"
                        href="https://blog.bolna.ai"
                      >
                        Bolna Blogs
                      </a>
                    </li>
                    <li>
                      <a
                        className="font-medium text-white data-[hover]:text-white/75 hover:underline decoration-dotted px-0"
                        href="/newsroom"
                      >
                        News &amp; Updates
                      </a>
                    </li>
                    <li>
                      <a
                        target="_blank"
                        className="font-medium text-white data-[hover]:text-white/75 hover:underline decoration-dotted px-0"
                        href="https://www.bolna.ai/llms.txt"
                      >
                        LLMs.txt
                      </a>
                    </li>
                    <li>
                      <a
                        target="_blank"
                        className="font-medium text-white data-[hover]:text-white/75 hover:underline decoration-dotted px-0"
                        href="https://www.bolna.ai/docs/llms-full.txt"
                      >
                        Docs LLMs.txt
                      </a>
                    </li>
                    <li>
                      <a
                        target="_blank"
                        className="font-medium text-white data-[hover]:text-white/75 hover:underline decoration-dotted px-0"
                        href="https://www.bolna.ai/ai-voice-agent-companies-india"
                      >
                        Top Indian AI Voice Agents
                      </a>
                    </li>
                    <li>
                      <a
                        target="_blank"
                        rel="nofollow noopener noreferrer"
                        className="font-medium text-white data-[hover]:text-white/75 hover:underline decoration-dotted px-0"
                        href="https://status.bolna.ai"
                      >
                        <span className="inline-flex items-center py-0.5 rounded-full">
                          <span className="relative flex h-3 w-3 mr-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                          </span>
                          System status
                        </span>
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="w-100 mx-auto border-t border-gray-800 divider"></div>
            <div className="flex justify-between py-4">
              <div>
                <div className="text-sm/6 text-unfocused">© 2026 Whismurwave Inc. All Rights Reserved.</div>
              </div>
              <div>
                <div className="flex gap-4">
                  <a
                    aria-label="Terms &amp; Conditions"
                    className="font-medium text-unfocused data-[hover]:text-unfocused/75 hover:underline decoration-dotted"
                    href="/terms-of-service"
                  >
                    Terms of use
                  </a>
                  <a
                    aria-label="Privacy Policy"
                    className="font-medium text-unfocused data-[hover]:text-unfocused/75 hover:underline decoration-dotted"
                    href="/privacy-policy"
                  >
                    Privacy Policy
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
