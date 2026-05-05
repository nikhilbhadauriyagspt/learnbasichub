import {
  ArrowRight,
  Cpu,
  BookOpen,
  Layers,
  Monitor,
  Printer,
  Wifi,
  Target,
  Eye,
  CheckCircle2,
  FileText,
  RefreshCw,
  Volume2,
} from "lucide-react";
import { Link } from "react-router-dom";

const About = () => {
  const values = [
    {
      title: "Simple Driver Knowledge",
      icon: BookOpen,
      text: "We explain driver topics in easy language so readers can understand how computers and devices connect with each other.",
    },
    {
      title: "Clear Reading Experience",
      icon: FileText,
      text: "Every page is written for learning, with clean wording and beginner-friendly explanations about driver concepts.",
    },
    {
      title: "Everyday Device Topics",
      icon: Layers,
      text: "We cover display, sound, printer, network, USB, updates, compatibility, and other common driver-related subjects.",
    },
  ];

  const topics = [
    { title: "Driver Basics", icon: Cpu },
    { title: "Driver Updates", icon: RefreshCw },
    { title: "Compatibility", icon: Layers },
    { title: "Display Drivers", icon: Monitor },
    { title: "Audio Drivers", icon: Volume2 },
    { title: "Printer Drivers", icon: Printer },
    { title: "Network Drivers", icon: Wifi },
  ];

  return (
    <div className="bg-white pt-20 font-['Poppins'] text-[#111827] overflow-hidden">
      {/* Hero */}
      <section className="relative bg-white py-24 md:py-28 px-6 border-b border-[#e5edf3]">
        <div className="absolute top-[-160px] right-[-160px] w-[440px] h-[440px] bg-[#eef8ff] rounded-full blur-[80px]" />
        <div className="relative z-10 max-w-[1100px] mx-auto text-center">
          <span className="inline-flex mb-5 px-5 py-2 rounded-full bg-[#eef8ff] text-[#1e3a8a] text-[13px] font-semibold">
            About Learn Basics Hub
          </span>

          <h1 className="text-[42px] md:text-[58px] font-semibold text-[#071b3a] leading-tight mb-6">
            A Simple Place to Learn About Drivers
          </h1>

          <p className="text-[#52606d] text-[16px] md:text-[18px] leading-8 max-w-[760px] mx-auto">
            Learn Basics Hub is an educational website created to make driver topics
            easier to understand. We share clear information about how drivers
            help computers work with display, sound, WiFi, printers, and other
            connected devices.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-24 px-6 md:px-12 lg:px-24 bg-white">
        <div className="max-w-[1350px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          <div>
            <span className="text-[#1e3a8a] text-sm font-semibold uppercase tracking-wide">
              Our Purpose
            </span>

            <h2 className="text-[36px] md:text-[46px] font-semibold text-[#071b3a] mt-3 mb-6 leading-tight">
              Driver Information Written for Everyday Readers
            </h2>

            <p className="text-[#52606d] text-[16px] leading-8 mb-5">
              Many people use computers daily, but driver topics can feel hard
              to understand when they are explained with complex words. Lappy
              Tutor was created to make these topics simple, readable, and useful.
            </p>

            <p className="text-[#52606d] text-[16px] leading-8">
              Our content focuses on driver basics, updates, compatibility, and
              device behavior. The goal is to help readers understand what
              drivers do and why they matter in everyday computer use.
            </p>
          </div>

          <div className="bg-[#f8fbff] border border-[#e3edf7] rounded-[30px] p-8 md:p-10">
            <div className="grid grid-cols-2 gap-5">
              {topics.slice(0, 6).map((item, index) => {
                const Icon = item.icon;
                return (
                  <div
                    key={index}
                    className="bg-white border border-[#e5edf3] rounded-[22px] p-6 text-center"
                  >
                    <div className="w-14 h-14 mx-auto rounded-2xl bg-[#eef8ff] text-[#1e3a8a] flex items-center justify-center mb-4">
                      <Icon size={26} />
                    </div>
                    <p className="text-[#071b3a] text-[14px] font-semibold">
                      {item.title}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-[#f8fbff] py-24 px-6 md:px-12 lg:px-24">
        <div className="max-w-[1250px] mx-auto text-center mb-14">
          <h2 className="text-[36px] md:text-[46px] font-semibold text-[#071b3a] mb-5">
            What We Focus On
          </h2>

          <p className="text-[#52606d] text-[16px] leading-8 max-w-[700px] mx-auto">
            Our website is built around simple driver education, clear topic
            organization, and easy-to-read explanations.
          </p>
        </div>

        <div className="max-w-[1250px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {values.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="bg-white border border-[#e5edf3] rounded-[28px] p-9 text-center shadow-[0_18px_45px_rgba(7,27,58,0.06)]"
              >
                <div className="w-[82px] h-[82px] rounded-[24px] bg-[#eef8ff] text-[#1e3a8a] flex items-center justify-center mx-auto mb-7">
                  <Icon size={34} strokeWidth={1.7} />
                </div>

                <h3 className="text-[22px] font-semibold text-[#071b3a] mb-4">
                  {item.title}
                </h3>

                <p className="text-[#52606d] text-[15px] leading-7">
                  {item.text}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Mission Vision */}
      <section className="py-24 px-6 md:px-12 lg:px-24 bg-white">
        <div className="max-w-[1250px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="border border-[#e5edf3] rounded-[28px] p-9 md:p-10 bg-white">
            <Target className="text-[#1e3a8a] mb-6" size={38} />
            <h3 className="text-[30px] font-semibold text-[#071b3a] mb-4">
              Our Mission
            </h3>
            <p className="text-[#52606d] text-[16px] leading-8">
              To make driver-related learning simple for users who want to
              understand how computers connect with hardware and everyday
              devices.
            </p>
          </div>

          <div className="border border-[#e5edf3] rounded-[28px] p-9 md:p-10 bg-white">
            <Eye className="text-[#1e3a8a] mb-6" size={38} />
            <h3 className="text-[30px] font-semibold text-[#071b3a] mb-4">
              Our Vision
            </h3>
            <p className="text-[#52606d] text-[16px] leading-8">
              To create a clean educational space where driver basics, updates,
              compatibility, and device topics are explained without confusing
              language.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#071b3a] py-20 px-6 text-center">
        <div className="max-w-[900px] mx-auto">
          <CheckCircle2 className="mx-auto text-[#b9e6ff] mb-5" size={42} />

          <h2 className="text-white text-[34px] md:text-[46px] font-semibold mb-5">
            Built for Driver Education
          </h2>

          <p className="text-white/75 text-[16px] leading-8 max-w-[720px] mx-auto mb-9">
            Learn Basics Hub shares informational content about drivers, device
            connections, and computer hardware behavior in a simple learning
            format.
          </p>

          <Link
            to="/ask"
            className="inline-flex items-center gap-3 bg-white text-[#1e3a8a] px-10 py-4 rounded-full font-medium hover:bg-[#f3f8ff] transition"
          >
            Learn More <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default About;