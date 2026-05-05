import React, { useMemo, useState } from 'react';
import CategoryOverview from '../components/drivers/CategoryOverview';
import Troubleshooting from '../components/drivers/Troubleshooting';
import FAQSection from '../components/drivers/FAQSection';
import { blogPosts } from '../blogData';
import {
  ArrowRight,
  Cpu,
  Monitor,
  HardDrive,
  Printer,
  ShieldCheck,
  Wifi,
  Volume2,
  Keyboard,
  ScanLine,
  Webcam,
  Usb,
  Zap,
  Settings,
  Bluetooth,
  MemoryStick,
  Calendar,
  Clock,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import AboutSection from '../components/drivers/AboutSection';

const AllAboutDrivers = () => {
  const [activeType, setActiveType] = useState('essential');
  const latestBlogs = blogPosts.slice(0, 3);

  const essentialItems = [
    {
      title: 'Chipset Driver',
      content: 'Helps the main parts of your computer communicate with each other, including the processor, memory, ports, and motherboard.',
      color: 'blue',
    },
    {
      title: 'Graphics Driver',
      content: 'Helps your screen display clear visuals, correct resolution, smooth video, and better graphics performance.',
      color: 'blue',
    },
    {
      title: 'Audio Driver',
      content: 'Helps your speakers, headphones, microphone, and sound settings work properly with your system.',
      color: 'blue',
    },
    {
      title: 'Network Driver',
      content: 'Helps your computer connect to WiFi, Ethernet, and other network features for stable internet access.',
      color: 'blue',
    },
  ];

  const hardwareItems = [
    {
      title: 'Storage Controller',
      content: 'Helps your system recognize and communicate with SSD or HDD storage so files and startup processes work smoothly.',
      color: 'orange',
    },
    {
      title: 'USB Driver',
      content: 'Helps USB devices connect, respond, transfer data, and work correctly when plugged into your computer.',
      color: 'orange',
    },
    {
      title: 'Bluetooth Driver',
      content: 'Helps wireless devices like headphones, keyboards, speakers, and accessories pair and stay connected.',
      color: 'orange',
    },
    {
      title: 'Keyboard / Touchpad Driver',
      content: 'Helps laptop keyboards, touchpads, gestures, clicks, and input controls respond the way they should.',
      color: 'orange',
    },
  ];

  const peripheralItems = [
    {
      title: 'Printer Driver',
      content: 'Helps your computer send the right print instructions so documents, images, and layouts print correctly.',
      color: 'emerald',
    },
    {
      title: 'Scanner Driver',
      content: 'Helps scanners connect with your system and capture documents or images in the right format.',
      color: 'emerald',
    },
    {
      title: 'Webcam Driver',
      content: 'Helps your camera work with video calls, apps, and recording tools with better stability.',
      color: 'emerald',
    },
    {
      title: 'Monitor Driver',
      content: 'Helps your display use the right resolution, refresh rate, and screen settings for clearer viewing.',
      color: 'emerald',
    },
  ];

  const advancedItems = [
    {
      title: 'BIOS / UEFI',
      content: 'Helps your computer start correctly and prepares the core hardware before the operating system loads.',
      color: 'purple',
    },
    {
      title: 'Security Driver',
      content: 'Helps support secure features such as trusted hardware communication, encryption, and safe system access.',
      color: 'purple',
    },
    {
      title: 'Power Management Driver',
      content: 'Helps control battery use, sleep mode, heat balance, and power behavior for smoother daily use.',
      color: 'purple',
    },
    {
      title: 'Advanced Display Support',
      content: 'Helps improve display stability, screen output, color behavior, and graphics coordination.',
      color: 'purple',
    },
  ];

  const driverTypes = useMemo(
    () => [
      {
        id: 'essential',
        label: 'Essential',
        icon: Cpu,
        items: essentialItems,
        color: 'blue',
      },
      {
        id: 'hardware',
        label: 'Hardware',
        icon: HardDrive,
        items: hardwareItems,
        color: 'orange',
      },
      {
        id: 'peripheral',
        label: 'Peripherals',
        icon: Printer,
        items: peripheralItems,
        color: 'emerald',
      },
      {
        id: 'advanced',
        label: 'Advanced',
        icon: ShieldCheck,
        items: advancedItems,
        color: 'purple',
      },
    ],
    []
  );

  const activeGroup = driverTypes.find((item) => item.id === activeType);

  const imageMap = {
    'Chipset Driver': '/chipset.avif',
    'Graphics Driver': '/graphics.avif',
    'Audio Driver': '/audio.avif',
    'Network Driver': '/network.avif',
    'Storage Controller': '/storage.avif',
    'USB Driver': '/usb.avif',
    'Bluetooth Driver': '/bluetooth.avif',
    'Keyboard / Touchpad Driver': '/keyboard.avif',
    'Printer Driver': '/printer.avif',
    'Scanner Driver': '/scanner.avif',
    'Webcam Driver': '/webcam.avif',
    'Monitor Driver': '/monitor.avif',
    'BIOS / UEFI': '/bios.avif',
    'Security Driver': '/security.avif',
    'Power Management Driver': '/power.avif',
    'Advanced Display Support': '/display.avif',
  };

  const getLinkPath = (title) => {
    const lowerTitle = title.toLowerCase();

    if (lowerTitle.includes('bios')) return '/drivers/bios';
    if (lowerTitle.includes('power management')) return '/drivers/power-management';
    if (lowerTitle.includes('keyboard') || lowerTitle.includes('touchpad')) return '/drivers/input';
    if (lowerTitle.includes('storage')) return '/drivers/storage';

    return `/drivers/${lowerTitle.split(' ')[0]}`;
  };

  return (
    <div className="bg-white font-['Poppins']">
      <CategoryOverview onAction={() => { }} />
      <AboutSection />
      {/* Why Drivers Matter */}
      <section className="w-full bg-white overflow-hidden font-['Poppins'] py-24 px-6">
        <div className="max-w-[1450px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* LEFT IMAGE STYLE */}
          <div className="relative min-h-[520px]">
            <div className="absolute left-0 top-0 w-[16px] h-[335px] bg-[#1e3a8a]" />

            <img
              src="/chipset.avif"
              alt="Drivers and system hardware"
              className="absolute left-[55px] top-0 w-[78%] h-[360px] object-cover shadow-sm"
            />

            <img
              src="/bios.avif"
              alt="Learning about drivers"
              className="absolute left-0 bottom-0 w-[58%] h-[245px] object-cover border-[10px] border-white shadow-md"
            />
          </div>

          {/* RIGHT CONTENT */}
          <div className="max-w-[620px]">
            <h2 className="text-[36px] md:text-[42px] font-semibold text-[#1e3a8a] leading-tight mb-6">
              Why Drivers Matter for Your Computer
            </h2>

            <p className="text-[#52606d] text-[15px] md:text-[16px] leading-7 mb-9">
              Drivers help your computer understand the hardware connected to it.
              They work quietly in the background, so your screen, sound, internet,
              printer, USB devices and other parts can respond properly.
            </p>

            <div className="space-y-8">
              {[
                { title: "System Communication", value: "55%" },
                { title: "Performance Support", value: "75%" },
                { title: "Compatibility", value: "95%" },
              ].map((item, index) => (
                <div key={index}>
                  <h3 className="text-[#1e3a8a] text-[16px] font-medium mb-3">
                    {item.title}
                  </h3>

                  <div className="w-full h-[10px] bg-[#e5e7eb] overflow-hidden">
                    <div
                      className="h-full bg-[#1e3a8a]"
                      style={{ width: item.value }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>

            
          </div>
        </div>
      </section>

      {/* Driver Categories */}
      <section
        id="category"
        className="relative py-24 bg-[#1e3a8a] overflow-hidden font-['Poppins']"
      >
        {/* Background Design */}
        <div className="absolute top-[-180px] left-[-160px] w-[420px] h-[420px] rounded-full bg-[#1e3a8a]/25 blur-[20px]" />
        <div className="absolute bottom-[-220px] right-[-180px] w-[520px] h-[520px] rounded-full bg-[#1e3a8a]/20 blur-[10px]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(18,149,234,0.22),transparent_35%)]" />

        <div className="relative z-10 max-w-[1500px] mx-auto px-6">

          {/* Heading */}
          <div className="max-w-[760px] mx-auto text-center mb-12">
            <span className="inline-flex mb-4 px-5 py-2 rounded-full bg-white/10 border border-white/15 text-[#b9e6ff] text-sm font-medium">
              Explore Driver Topics
            </span>

            <h2 className="text-[38px] md:text-[48px] font-semibold text-white leading-tight mb-5">
              Driver Categories Made Easy to Understand
            </h2>

            <p className="text-white/75 text-[15px] md:text-[16px] leading-7 max-w-[620px] mx-auto">
              Browse simple driver topics and learn how each driver helps your
              computer connect with display, sound, internet, printers and other
              everyday devices.
            </p>
          </div>

          {/* Tabs */}
          <div className="flex justify-center mb-14">
            <div className="inline-flex bg-white/10 backdrop-blur-md rounded-full p-2 border border-white/15 overflow-x-auto max-w-full">
              {driverTypes.map((tab) => {
                const isActive = activeType === tab.id;

                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveType(tab.id)}
                    className={`px-7 py-3 rounded-full text-sm font-medium whitespace-nowrap transition ${isActive
                      ? "bg-[#1e3a8a] text-white shadow-lg"
                      : "text-white/75 hover:text-white hover:bg-white/10"
                      }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
            {activeGroup?.items?.map((item, index) => (
              <Link
                key={index}
                to={getLinkPath(item.title)}
                className="group bg-white rounded-[22px] overflow-hidden shadow-[0_20px_45px_rgba(0,0,0,0.25)] transition duration-300 hover:-translate-y-2 hover:shadow-[0_28px_60px_rgba(0,0,0,0.35)]"
              >
                <div className="relative h-[210px] overflow-hidden">
                  <img
                    src={imageMap[item.title]}
                    alt={item.title}
                    className="w-full h-full object-cover transition duration-500 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#1e3a8a]/75 via-transparent to-transparent" />


                </div>

                <div className="p-7 text-left">
                  <h3 className="text-[#1e3a8a] text-[22px] font-semibold leading-snug mb-4 group-hover:text-[#1e3a8a] transition">
                    {item.title}
                  </h3>

                  <p className="text-[#5b6673] text-[14px] leading-7">
                    {item.content}
                  </p>

                  <div className="mt-6 text-[#1e3a8a] text-sm font-semibold">
                    Read More →
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Troubleshooting onAction={() => { }} />
      <FAQSection />

      {/* CTA Section */}
      <section className="relative w-full bg-[#1e3a8a] py-24 md:py-28 font-['Poppins'] text-center overflow-hidden">
        {/* Background Design */}
        <div className="absolute top-[-160px] left-[-140px] w-[420px] h-[420px] rounded-full bg-[#1e3a8a]/30 blur-[30px]" />
        <div className="absolute bottom-[-180px] right-[-150px] w-[460px] h-[460px] rounded-full bg-[#1e3a8a]/25 blur-[35px]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(18,149,234,0.16),transparent_45%)]" />

        <div className="relative z-10 max-w-[1100px] mx-auto px-6">
          <span className="inline-flex mb-5 px-5 py-2 rounded-full bg-white/10 border border-white/15 text-[#b9e6ff] text-sm font-medium">
            Driver Learning Guide
          </span>

          <h2 className="text-white text-[38px] md:text-[52px] font-semibold leading-tight mb-6">
            Learn about Drivers in very simple way
          </h2>

          <p className="text-white/78 text-[15px] md:text-[17px] leading-8 max-w-[760px] mx-auto mb-10">
            Explore simple driver information that helps you understand how your
            computer works with sound, display, internet, printers, USB devices and
            other connected hardware.
          </p>

          <Link
            to="/ask"
            className="inline-flex items-center justify-center bg-[#1e3a8a] text-white px-12 py-4 rounded-full font-semibold shadow-[0_18px_40px_rgba(0,0,0,0.25)] hover:bg-[#1e40af] transition"
          >
            Learn More
          </Link>
        </div>
      </section>
    </div>
  );
};

export default AllAboutDrivers;