import React from "react";
import { Monitor, Wifi, Printer, Volume2 } from "lucide-react";

const CategoryOverview = () => {
  const items = [
    {
      icon: <Monitor size={34} />,
      title: "Display & Graphics",
      text: "Learn how display drivers help your screen show clear visuals, proper resolution and smooth movement.",
    },
    {
      icon: <Wifi size={34} />,
      title: "WiFi & Network",
      text: "Understand how network drivers help your laptop connect with internet, routers.",
    },
    {
      icon: <Printer size={34} />,
      title: "Printer Connection",
      text: "Explore how printer drivers help your computer recognize printers and send print commands properly.",
    },
    {
      icon: <Volume2 size={34} />,
      title: "Audio & Sound",
      text: "Know how sound drivers support speakers, headphones, microphones.",
    },
  ];

  return (
    <section className="w-full bg-white font-['Poppins'] overflow-hidden py-24">
      <div className="w-full px-6 md:px-12 lg:px-24 grid grid-cols-1 lg:grid-cols-[45%_55%] gap-14 items-center">
        
        {/* LEFT IMAGE AREA */}
        <div className="relative min-h-[520px] flex items-center justify-center">
          <div className="absolute w-[430px] h-[430px] rounded-full bg-[#e7f5ff]" />
          <div className="absolute w-[330px] h-[330px] rounded-full border-[28px] border-[#1e3a8a]/15" />

          <img
            src="/graphics.avif"
            alt="Driver learning"
            width="720"
            height="520"
            className="relative z-10 w-full max-w-[720px] h-[520px] object-cover rounded-3xl shadow-xl"
          />
        </div>

        {/* RIGHT CONTENT AREA */}
        <div className="w-full max-w-[760px]">
          <span className="text-[#1e3a8a] text-sm font-semibold tracking-wide">
            Driver Learning
          </span>

          <h2 className="text-[38px] md:text-[48px] font-semibold text-[#111827] mt-3 mb-5 leading-tight">
            Learn the Main Driver Topics in One Simple Place
          </h2>

          <p className="text-[#525b64] text-[16px] leading-7 max-w-[680px] mb-10">
            Learn Basics Hub explains driver topics in a clear and human way, so you
            can understand how your computer works with screen, sound, internet,
            printer and other connected devices.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {items.map((item, index) => (
              <div key={index} className="flex gap-5">
                <div className="w-[70px] h-[70px] rounded-2xl bg-[#e7f5ff] text-[#1e3a8a] flex items-center justify-center shrink-0">
                  {item.icon}
                </div>

                <div>
                  <h3 className="text-[#111827] text-[20px] font-semibold mb-2">
                    {item.title}
                  </h3>
                  <p className="text-[#4b5563] text-[15px] leading-7">
                    {item.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default CategoryOverview;