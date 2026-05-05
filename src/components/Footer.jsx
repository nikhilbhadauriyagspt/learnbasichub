import { Mail, BookOpen, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Ask Us", path: "/ask" },
  ];

  const driverTopics = [
    { name: "Display & Graphics Basics", path: "/drivers/graphics" },
    { name: "Sound & Audio Drivers", path: "/drivers/audio" },
    { name: "WiFi & Network Drivers", path: "/drivers/network" },
    { name: "Printer Driver Information", path: "/drivers/printer" },
    { name: "Advanced Display Support", path: "/drivers/advanced" },
  ];

  const policies = [
    { name: "Privacy Policy", path: "/privacy-policy" },
    { name: "Terms of Service", path: "/terms-of-service" },
    { name: "Disclaimer", path: "/disclaimer" },
    { name: "Cookie Policy", path: "/cookie-policy" },
  ];

  const LinkList = ({ title, links }) => (
    <div>
      <h3 className="text-[18px] font-semibold text-[#1e3a8a] mb-5">
        {title}
      </h3>

      <div className="space-y-3">
        {links.map((link, index) => (
          <Link
            key={index}
            to={link.path}
            className="group flex items-center gap-2 text-[#52606d] hover:text-[#1e3a8a] text-[14px] transition"
          >
            <ArrowRight
              size={14}
              className="opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all"
            />
            {link.name}
          </Link>
        ))}
      </div>
    </div>
  );

  return (
    <footer className="w-full bg-white font-['Poppins'] border-t border-[#e5edf3]">
      
      {/* Full Width Top Area */}
      <div className="w-full bg-[#f8fbff] border-b border-[#e5edf3]">
        <div className="w-full px-6 md:px-12 lg:px-24 py-14">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div className="max-w-[760px]">
              <Link to="/" className="inline-block mb-5">
                <img src="/logo-rok.avif" alt="Learn Basics Hub" width="194" height="48" className="h-12 w-auto object-contain" />
              </Link>

              <p className="text-[#52606d] text-[15px] leading-8 max-w-[700px]">
                Learn Basics Hub is an educational website that explains driver
                basics, device connections, and everyday computer hardware
                topics in simple and easy-to-read language.
              </p>
            </div>

            <Link
              to="/ask"
              className="inline-flex items-center justify-center gap-2 bg-[#1e3a8a] text-white px-9 py-4 rounded-full text-[14px] font-semibold hover:bg-[#1e40af] transition shadow-sm w-fit"
            >
              Learn More
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </div>

      {/* Full Width Links Area */}
      <div className="w-full px-6 md:px-12 lg:px-24 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          
          <div>
            <div className="w-12 h-12 rounded-2xl bg-[#eef8ff] text-[#1e3a8a] flex items-center justify-center mb-5">
              <BookOpen size={24} />
            </div>

            <h3 className="text-[18px] font-semibold text-[#1e3a8a] mb-4">
              Educational Purpose
            </h3>

            <p className="text-[#52606d] text-[14px] leading-7 max-w-[360px]">
              Our content is created for learning and general awareness. We keep
              driver topics simple, clear, and beginner friendly.
            </p>
          </div>

          <LinkList title="Useful Links" links={quickLinks} />
          <LinkList title="Driver Topics" links={driverTopics} />

          <div>
            <LinkList title="Policies" links={policies} />

            <div className="mt-8 flex items-start gap-3 text-[#52606d] text-[14px] leading-7">
              <Mail size={18} className="text-[#1e3a8a] mt-1 shrink-0" />
              <a
                href="mailto:info@learnbasicshub.co"
                className="hover:text-[#1e3a8a] transition"
              >
                info@learnbasicshub.co
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Full Width Bottom Bar */}
      <div className="w-full bg-white border-t border-[#e5edf3] px-6 md:px-12 lg:px-24 py-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <p className="text-[#52606d] text-[13px]">
            © {currentYear} Learn Basics Hub. All rights reserved.
          </p>

          <p className="text-[#52606d] text-[12px]">
            Educational information only. No software downloads or installation services.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;