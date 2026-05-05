import React from "react";
import { HelpCircle, ChevronDown, BookOpen } from "lucide-react";

const FAQItem = ({ q, a, index }) => {
  const [isOpen, setIsOpen] = React.useState(index === 0);

  return (
    <div
      className={`rounded-2xl border transition-all duration-300 ${
        isOpen
          ? "bg-white border-[#1e3a8a]/30 shadow-[0_18px_45px_rgba(30,58,138,0.08)]"
          : "bg-white border-[#e5edf3] hover:border-[#1e3a8a]/40"
      }`}
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between gap-5 px-6 md:px-8 py-6 text-left"
      >
        <div className="flex items-center gap-4">
          <span
            className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold shrink-0 ${
              isOpen
                ? "bg-[#1e3a8a] text-white"
                : "bg-[#eef8ff] text-[#1e3a8a]"
            }`}
          >
            {index + 1}
          </span>

          <h3 className="text-[16px] md:text-[18px] text-[#1e3a8a] font-semibold leading-snug">
            {q}
          </h3>
        </div>

        <ChevronDown
          size={22}
          className={`text-[#1e3a8a] shrink-0 transition-transform duration-300 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      <div className={`${isOpen ? "block" : "hidden"} px-6 md:px-8 pb-7 md:pl-[86px]`}>
        <p className="text-[#52606d] text-[15px] leading-7 max-w-3xl">
          {a}
        </p>
      </div>
    </div>
  );
};

const FAQSection = () => {
  const faqs = [
    {
      q: "What is a driver in simple words?",
      a: "A driver is a small software part that helps your computer communicate with hardware like sound, display, WiFi, printers, USB devices, and storage.",
    },
    {
      q: "Why does a computer need drivers?",
      a: "Drivers help hardware and software understand each other. Without the right driver, a device may not respond properly or may work with limited features.",
    },
    {
      q: "What are the common types of drivers?",
      a: "Common driver types include display drivers, audio drivers, network drivers, printer drivers, Bluetooth drivers, USB drivers, and storage drivers.",
    },
    {
      q: "Can drivers affect everyday computer use?",
      a: "Yes. Drivers can affect screen quality, sound output, internet connection, printer response, device detection, and overall system stability.",
    },
    {
      q: "Is this driver information beginner friendly?",
      a: "Yes. Learn Basics Hub explains driver topics in simple language, so users can understand the basics without confusing technical terms.",
    },
    {
      q: "Is this section only for learning?",
      a: "Yes. This content is created for educational reading and helps users understand how drivers support computer hardware and connected devices.",
    },
  ];

  return (
    <section className="w-full bg-white py-24 font-['Poppins'] overflow-hidden">
      <div className="max-w-[1300px] mx-auto px-6 md:px-12">
        
        {/* Heading */}
        <div className="text-center max-w-[780px] mx-auto mb-16">
          <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#eef8ff] text-[#1e3a8a] text-[12px] font-semibold uppercase tracking-wider mb-5">
            <HelpCircle size={16} />
            Driver FAQ
          </span>

          <h2 className="text-[38px] md:text-[48px] font-semibold text-[#1e3a8a] leading-tight mb-5">
            Common Questions About Drivers
          </h2>

          <p className="text-[#5b6673] text-[16px] leading-8 max-w-[680px] mx-auto">
            Simple answers for users who want to understand how drivers help a
            computer work with sound, display, internet, printers, USB devices,
            and other connected hardware.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Card */}
          <div className="lg:col-span-4">
            <div className="rounded-3xl bg-[#f8fbff] border border-[#e3edf7] p-8 sticky top-8">
              <div className="w-14 h-14 rounded-2xl bg-[#1e3a8a] text-white flex items-center justify-center mb-6">
                <BookOpen size={26} />
              </div>

              <h3 className="text-[25px] font-semibold text-[#1e3a8a] mb-4">
                Learn Drivers Easily
              </h3>

              <p className="text-[#52606d] text-[15px] leading-7 mb-7">
                This section explains driver topics in a clean and simple way,
                so beginners can understand computer hardware communication
                without heavy technical language.
              </p>

              <div className="space-y-4">
                {["Beginner friendly", "Simple wording", "Educational content"].map(
                  (item, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#1e3a8a]" />
                      <span className="text-[#1e3a8a] text-[15px] font-medium">
                        {item}
                      </span>
                    </div>
                  )
                )}
              </div>
            </div>
          </div>

          {/* FAQ List */}
          <div className="lg:col-span-8 space-y-5">
            {faqs.map((faq, i) => (
              <FAQItem key={i} index={i} q={faq.q} a={faq.a} />
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default FAQSection;