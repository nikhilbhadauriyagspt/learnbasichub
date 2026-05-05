import React from "react";
import { Settings, ShieldCheck, Zap } from "lucide-react";

const Troubleshooting = () => {
  const items = [
    {
      title: "Understand Driver Basics",
      icon: Settings,
      desc: "Learn what drivers do and why they are important for your computer’s screen, sound, printer, WiFi, and connected devices.",
    },
    {
      title: "Learn When Updates Matter",
      icon: Zap,
      desc: "Understand why driver updates may be needed after system changes, device setup, or when hardware does not respond as expected.",
    },
    {
      title: "Know Device Compatibility",
      icon: ShieldCheck,
      desc: "Explore how drivers help different hardware parts work properly with your operating system and installed software.",
    },
  ];

  return (
    <section className="w-full bg-white py-24 font-['Poppins'] overflow-hidden">
      <div className="max-w-[1450px] mx-auto px-6">
        <div className="text-center max-w-[720px] mx-auto mb-16">
          <span className="text-[#1e3a8a] text-sm font-semibold  tracking-wide">
            Helpful Driver Learning
          </span>

          <h2 className="text-[38px] md:text-[46px] font-semibold text-[#1e3a8a] mt-3 mb-5 leading-tight">
            Learn Drivers Without Confusing Technical Terms
          </h2>

          <p className="text-[#5b6673] text-[16px] leading-7">
            Learn Basics Hub shares easy driver information so users can understand
            how computers connect with hardware in everyday use.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {items.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="group relative bg-white border border-[#e5edf3] rounded-3xl p-10 text-center shadow-[0_18px_45px_rgba(30,58,138,0.08)] hover:-translate-y-2 transition duration-300"
              >
                <div className="w-[92px] h-[92px] rounded-3xl bg-[#eef8ff] text-[#1e3a8a] flex items-center justify-center mx-auto mb-8 group-hover:bg-[#1e3a8a] group-hover:text-white transition">
                  <Icon size={46} strokeWidth={1.7} />
                </div>

                <h3 className="text-[23px] font-semibold text-[#1e3a8a] mb-4">
                  {item.title}
                </h3>

                <p className="text-[#52606d] text-[15px] leading-7 max-w-[360px] mx-auto">
                  {item.desc}
                </p>

                <div className="w-[55px] h-[3px] bg-[#1e3a8a] rounded-full mx-auto mt-7 opacity-70" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Troubleshooting;