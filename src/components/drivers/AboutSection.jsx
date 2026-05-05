import React from "react";
import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

const AboutSection = () => {
  const points = [
    "Simple driver learning for everyday users",
    "Clear information about WiFi, audio, printer, display and USB drivers",
    "Easy explanations without confusing technical words",
  ];

  return (
    <section className="w-full bg-white overflow-hidden font-['Poppins']">
      <div className="relative min-h-[720px] bg-[#1e3a8a] overflow-hidden">
        
        {/* Decorative Patterns */}
        <div className="absolute -left-24 -top-24 w-[420px] h-[420px] rounded-full border border-white/10" />
        <div className="absolute left-10 top-10 w-[260px] h-[260px] rounded-full border border-white/10" />
        <div className="absolute right-[-160px] top-1/2 -translate-y-1/2 w-[620px] h-[620px] rounded-full bg-[#0d4f8f]" />
        <div className="absolute right-[-100px] top-1/2 -translate-y-1/2 w-[470px] h-[470px] rounded-full bg-[#1e3a8a]" />
        <div className="absolute right-10 bottom-10 w-[220px] h-[220px] rounded-full border border-white/10" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 min-h-[720px]">
          
          {/* Left Content */}
          <div className="flex items-center px-6 md:px-12 lg:px-20 py-20">
            <div className="max-w-[650px] text-white">
              <span className="inline-flex items-center bg-white/10 border border-white/15 text-[#b9e6ff] px-5 py-2 rounded-full text-[13px] font-medium mb-7">
                About Learn Basics Hub
              </span>

              <h2 className="text-[38px] md:text-[52px] font-semibold leading-tight mb-6">
                Learn About Computer Drivers in a Simple Way
              </h2>

              <p className="text-white/80 text-[16px] md:text-[17px] leading-8 mb-8 max-w-[560px]">
                Learn Basics Hub is made for people who want to understand drivers
                without heavy technical language. We explain how drivers help
                your computer work with sound, display, WiFi, printers, USB
                devices, storage and other connected hardware.
              </p>

              <div className="space-y-4 mb-10">
                {points.map((item, index) => (
                  <div key={index} className="flex items-center gap-4">
                    <span className="w-8 h-8 rounded-full bg-[#1e3a8a] flex items-center justify-center shrink-0">
                      <ChevronRight size={18} />
                    </span>
                    <p className="text-white/90 text-[15px] md:text-[16px]">
                      {item}
                    </p>
                  </div>
                ))}
              </div>

             
            </div>
          </div>

          {/* Right Image */}
          <div className="relative min-h-[420px] lg:min-h-full flex items-end justify-center">
            <div className="absolute bottom-0 right-0 w-full h-[85%] bg-gradient-to-t from-[#1e3a8a] via-transparent to-transparent lg:hidden" />

            <img
              src="/network.avif"
              alt="Learning about computer drivers"
              width="1200"
              height="800"
              className="relative z-10 w-full h-full object-cover object-center lg:[clip-path:ellipse(72%_88%_at_70%_50%)]"
            />

            <div className="absolute inset-0 bg-gradient-to-r from-[#1e3a8a] via-[#1e3a8a]/25 to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;