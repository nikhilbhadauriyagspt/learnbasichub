import { useState, useEffect, useRef } from 'react';
import {
  Menu, X, ChevronDown, Search,
  Cpu, Settings, Usb, ShieldCheck,
  Monitor, Volume2, Wifi, HardDrive,
  Keyboard, Printer, ScanLine, Webcam,
  Tv, Mail, Phone, HelpCircle
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const services = [
  {
    category: 'The System Foundation',
    subtitle: 'Essential Drivers',
    icon: Cpu,
    description: 'Basic driver topics for everyday system understanding.',
    items: [
      { name: 'Chipset Driver', desc: 'Core system link', icon: Cpu, path: '/drivers/chipset' },
      { name: 'Graphics Driver', desc: 'Display visuals', icon: Monitor, path: '/drivers/graphics' },
      { name: 'Audio Driver', desc: 'Sound output', icon: Volume2, path: '/drivers/audio' },
      { name: 'Network Driver', desc: 'WiFi & internet', icon: Wifi, path: '/drivers/network' },
    ],
  },
  {
    category: 'Internal Control',
    subtitle: 'Hardware Drivers',
    icon: Settings,
    description: 'Simple learning topics for internal device connections.',
    items: [
      { name: 'Storage Controller', desc: 'SSD & HDD', icon: HardDrive, path: '/drivers/storage' },
      { name: 'USB Support', desc: 'Port behavior', icon: Usb, path: '/drivers/usb' },
      { name: 'Bluetooth Driver', desc: 'Wireless devices', icon: 'Bluetooth', path: '/drivers/bluetooth' },
      { name: 'Input Drivers', desc: 'Keyboard & touchpad', icon: Keyboard, path: '/drivers/input' },
    ],
  },
  {
    category: 'External Access',
    subtitle: 'Peripheral Drivers',
    icon: Usb,
    description: 'Educational topics for connected external devices.',
    items: [
      { name: 'Printer Driver', desc: 'Print behavior', icon: Printer, path: '/drivers/printer' },
      { name: 'Scanner Support', desc: 'Scan basics', icon: ScanLine, path: '/drivers/scanner' },
      { name: 'Webcam Driver', desc: 'Camera access', icon: Webcam, path: '/drivers/webcam' },
    ],
  },
  {
    category: 'System Layer',
    subtitle: 'Advanced Topics',
    icon: ShieldCheck,
    description: 'Simple explanations of deeper system driver topics.',
    items: [
      { name: 'BIOS/UEFI', desc: 'Startup basics', icon: Settings, path: '/drivers/bios' },
      { name: 'Security Drivers', desc: 'Safe system access', icon: ShieldCheck, path: '/drivers/security' },
      { name: 'Monitor Driver', desc: 'Screen settings', icon: Tv, path: '/drivers/monitor' },
      { name: 'Advanced Display', desc: 'Visual stability', icon: Monitor, path: '/drivers/advanced' },
    ],
  },
];

const BluetoothIcon = ({ size = 14, ...props }) => (
  <svg
    {...props}
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="m7 7 10 10-5 5V2l5 5L7 17" />
  </svg>
);

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  const dropdownRef = useRef(null);
  const searchRef = useRef(null);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
  ];

  const allDriverItems = services.flatMap((service) =>
    service.items.map((item) => ({
      ...item,
      category: service.subtitle,
    }))
  );

  useEffect(() => {
    if (searchQuery.trim().length > 0) {
      const filtered = allDriverItems
        .filter(
          (item) =>
            item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.category.toLowerCase().includes(searchQuery.toLowerCase())
        )
        .slice(0, 6);

      setSuggestions(filtered);
    } else {
      setSuggestions([]);
    }
  }, [searchQuery]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsServicesOpen(false);
      }

      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setIsSearchFocused(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    setIsServicesOpen(false);
    setIsMenuOpen(false);
    setIsSearchFocused(false);
    setSearchQuery('');
  }, [location]);

  return (
    <header className="fixed top-0 left-0 w-full z-50 font-['Poppins']">
      {/* Top Bar */}
      <div className="bg-[#1e3a8a] text-white py-2 px-6 md:px-14 flex justify-between items-center text-[12px] font-light">
        <div className="flex items-center gap-6">
          <a href="mailto:info@learnbasicshub.co" className="flex items-center gap-2 hover:text-blue-200 transition">
            <Mail size={14} />
            <span>info@learnbasicshub.co</span>
          </a>
        </div>
        <div className="hidden md:flex items-center gap-6">
          <Link to="/about" className="flex items-center gap-1 hover:text-blue-200 transition">
            <HelpCircle size={14} />
            <span>Get Info?</span>
          </Link>
        </div>
      </div>

      {/* Main Header */}
      <div className="bg-white border-b border-zinc-200 shadow-sm py-4 px-6 md:px-14">
        <div className="max-w-[1600px] mx-auto flex items-center justify-between gap-8">
          
          {/* Logo */}
          <Link to="/" className="flex items-center shrink-0">
            <img
              src="/logo-rok.avif"
              alt="Learn Basics Hub"
              width="161"
              height="40"
              className="h-9 md:h-9 w-auto object-contain"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-8 text-[14px] font-medium uppercase tracking-wide">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`transition ${
                  location.pathname === link.path
                    ? 'text-[#1e3a8a]'
                    : 'text-zinc-600 hover:text-[#1e3a8a]'
                }`}
              >
                {link.name}
              </Link>
            ))}

            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setIsServicesOpen(!isServicesOpen)}
                className={`flex items-center gap-1 transition uppercase ${
                  isServicesOpen ? 'text-[#1e3a8a]' : 'text-zinc-600 hover:text-[#1e3a8a]'
                }`}
              >
                Drivers
                <ChevronDown
                  size={14}
                  className={`transition-transform ${isServicesOpen ? 'rotate-180' : ''}`}
                />
              </button>

              <div
                className={`absolute top-full left-1/2 -translate-x-1/2 mt-5 w-[850px] bg-white border border-zinc-100 rounded-[12px] shadow-[0_20px_60px_rgba(0,0,0,0.1)] transition-all duration-300 overflow-hidden ${
                  isServicesOpen
                    ? 'opacity-100 visible translate-y-0'
                    : 'opacity-0 invisible translate-y-3'
                }`}
              >
                <div className="grid grid-cols-4 gap-8 p-8">
                  {services.map((service, idx) => (
                    <div key={idx}>
                      <div className="mb-6">
                        <h4 className="text-[12px] font-bold text-[#1e3a8a] mb-1 uppercase tracking-wider">
                          {service.subtitle}
                        </h4>
                        <div className="h-0.5 w-8 bg-[#1e3a8a] rounded-full"></div>
                      </div>

                      <ul className="space-y-3.5">
                        {service.items.map((item, itemIdx) => {
                          const ItemIcon = item.name === 'Bluetooth Driver' ? BluetoothIcon : item.icon;

                          return (
                            <li key={itemIdx}>
                              <Link
                                to={item.path}
                                className="group flex items-center gap-2.5 text-[13px] text-zinc-500 hover:text-[#1e3a8a] transition"
                              >
                                <ItemIcon size={14} className="text-zinc-300 group-hover:text-[#1e3a8a]" />
                                <span>{item.name}</span>
                              </Link>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </nav>

          {/* Search Bar */}
          <div className="hidden md:flex flex-1 max-w-[320px] relative" ref={searchRef}>
            <div className="relative w-full">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setIsSearchFocused(true)}
                placeholder="Search topics..."
                className="w-full bg-zinc-50 border border-zinc-200 rounded-full py-2 pl-10 pr-10 text-[13px] outline-none focus:border-[#1e3a8a] focus:bg-white transition"
              />
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400" size={15} />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-700"
                >
                  <X size={14} />
                </button>
              )}
            </div>

            {/* Search Suggestions */}
            <div
              className={`absolute top-full left-0 w-full mt-3 bg-white border border-zinc-200 rounded-[12px] shadow-xl overflow-hidden transition-all duration-300 ${
                isSearchFocused && suggestions.length > 0
                  ? 'opacity-100 visible translate-y-0'
                  : 'opacity-0 invisible translate-y-2'
              }`}
            >
              <div className="p-2">
                {suggestions.map((item, idx) => {
                  const ItemIcon = item.icon === 'Bluetooth' ? BluetoothIcon : item.icon;
                  return (
                    <Link
                      key={idx}
                      to={item.path}
                      className="flex items-center gap-3 p-3 rounded-[8px] hover:bg-zinc-50 transition"
                    >
                      <div className="w-8 h-8 rounded-full bg-blue-50 text-[#1e3a8a] flex items-center justify-center">
                        <ItemIcon size={14} />
                      </div>
                      <div>
                        <p className="text-[13px] text-zinc-800 font-medium">{item.name}</p>
                        <p className="text-[11px] text-zinc-500">{item.category}</p>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Action Button */}
          <div className="flex items-center gap-4">
            <Link
              to="/ask"
              className="hidden sm:inline-flex bg-[#1e3a8a] text-white px-5 py-2 rounded-full text-[13px] font-semibold hover:bg-[#1e40af] transition shadow-md hover:shadow-lg"
            >
            Learn More
            </Link>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="xl:hidden w-10 h-10 rounded-full bg-zinc-50 flex items-center justify-center text-zinc-600 hover:bg-zinc-100 transition"
            >
              {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`xl:hidden fixed inset-0 bg-white z-[60] transition-all duration-500 ease-in-out ${
          isMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="p-6 h-full flex flex-col">
          <div className="flex items-center justify-between mb-10">
            <img src="/logo-rok.avif" alt="Logo" width="129" height="32" className="h-8 w-auto" />
            <button
              onClick={() => setIsMenuOpen(false)}
              className="w-10 h-10 rounded-full bg-zinc-50 flex items-center justify-center"
            >
              <X size={24} />
            </button>
          </div>

          <div className="space-y-6 overflow-y-auto flex-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsMenuOpen(false)}
                className="block text-2xl font-bold text-zinc-900 hover:text-[#1e3a8a]"
              >
                {link.name}
              </Link>
            ))}

            <div className="pt-8 border-t border-zinc-100">
              <p className="text-[11px] uppercase tracking-widest text-[#1e3a8a] font-bold mb-6">
                Explore Drivers
              </p>
              <div className="grid grid-cols-1 gap-4">
                {services.map((service, idx) => (
                  <div key={idx} className="bg-zinc-50 rounded-xl p-4">
                    <h4 className="text-sm font-bold text-zinc-900 mb-3">{service.subtitle}</h4>
                    <div className="grid grid-cols-2 gap-2">
                      {service.items.map((item, itemIdx) => (
                        <Link
                          key={itemIdx}
                          to={item.path}
                          onClick={() => setIsMenuOpen(false)}
                          className="text-[12px] text-zinc-500 hover:text-[#1e3a8a]"
                        >
                          {item.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-6 mt-auto border-t border-zinc-100">
            <Link
              to="/ask"
              onClick={() => setIsMenuOpen(false)}
              className="w-full bg-[#1e3a8a] text-white py-4 rounded-xl flex items-center justify-center font-bold text-lg"
            >
              Get Driver Information
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;