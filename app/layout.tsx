import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Bolna Voice AI",
  description: "Voice AI Platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <div className="w-full mx-auto">
          <div className="w-full">
            <div className="w-full text-center text-xs md:text-sm py-1.5 bg-black/90 text-white backdrop-blur-sm">
              <a 
                href="https://www.bolna.ai/newsroom/bolna-bags-63-million-seed-funding-led-by-general-catalyst-to-build-indias-voice-ai-platform" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="inline-flex items-center gap-1 hover:text-primary transition-colors"
              >
                <span className="hidden sm:inline"></span>
                <span className="font-semibold text-primary/80">Bolna raises $6.3 million in seed funding, led by General Catalyst.</span>
                <span className="inline-flex items-center ml-1">
                  <svg width="14" height="14" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M7.64282 12.3569L12.3568 7.64282M12.3568 7.64282H8.23208M12.3568 7.64282V11.7676" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                    <path d="M17.5 3V17C17.5 17.2762 17.2762 17.5 17 17.5H3C2.72386 17.5 2.5 17.2762 2.5 17V3C2.5 2.72386 2.72386 2.5 3 2.5H17C17.2762 2.5 17.5 2.72386 17.5 3Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
                  </svg>
                </span>
              </a>
            </div>
            <div 
              className="w-full h-px opacity-20" 
              style={{background: 'linear-gradient(to right, rgb(126, 214, 223) 0%, rgb(59, 130, 246) 50%, rgb(126, 214, 223) 100%)'}}
            ></div>
          </div>
        </div>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
