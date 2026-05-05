import React from 'react';
import { CheckCircle2, AlertTriangle, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const DriverPageLayout = ({ 
  title, 
  description, 
  icon: MainIcon, 
  benefits, 
  whyItMatters, 
  commonSigns, 
  whatItHelpsWith 
}) => {
  return (
    <div className="pt-20 bg-white font-['Poppins']">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white border-b border-zinc-100">
        <div className="max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-2 min-h-[600px]">
          <div className="flex items-center px-6 md:px-14 lg:px-20 py-16 md:py-24">
            <div className="max-w-[650px]">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-[#1e3a8a] text-[12px] font-bold uppercase tracking-wider mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#1e3a8a]"></span>
                </span>
                Driver Category
              </div>
              
              <h1 className="text-[42px] md:text-[68px] font-bold text-[#111827] leading-[1.1] mb-6">
                {title}
              </h1>

              <div className="h-1.5 w-24 bg-[#1e3a8a] rounded-full mb-8"></div>

              <p className="text-[#4b5563] text-[17px] md:text-[19px] leading-relaxed mb-10 max-w-[580px]">
                {description}
              </p>

              <div className="flex flex-wrap gap-4">
                <Link
                  to="/ask"
                  className="inline-flex items-center gap-2 bg-[#1e3a8a] text-white px-8 py-4 rounded-full font-bold shadow-lg hover:bg-[#1e40af] hover:shadow-xl transition-all active:scale-95"
                >
                  Learn More
                  <ChevronRight size={18} />
                </Link>
              </div>
            </div>
          </div>

          <div className="relative bg-[#f8fafc] flex items-center justify-center min-h-[400px] lg:min-h-full">
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#1e3a8a 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
            <div className="relative">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] md:w-[450px] md:h-[450px] bg-blue-100/50 rounded-full blur-3xl animate-pulse"></div>
              <div className="relative z-10 p-12 bg-white rounded-[40px] shadow-2xl border border-blue-50/50">
                <MainIcon size={180} strokeWidth={1} className="text-[#1e3a8a]" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24 px-6 md:px-14 lg:px-20 bg-[#f8fafc]">
        <div className="max-w-[1400px] mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-[32px] md:text-[42px] font-bold text-[#111827] mb-4">Key Benefits</h2>
            <div className="h-1 w-16 bg-[#1e3a8a] mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {benefits.map((item, index) => {
              const BenefitIcon = item.icon || MainIcon;
              return (
                <div key={index} className="group bg-white p-10 rounded-[32px] border border-zinc-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                  <div className="w-16 h-16 rounded-2xl bg-blue-50 text-[#1e3a8a] flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                    <BenefitIcon size={32} />
                  </div>

                  <h3 className="text-[22px] font-bold text-[#111827] mb-4 group-hover:text-[#1e3a8a] transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-[#64748b] text-[15px] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Detailed Info Section */}
      <section className="py-24 px-6 md:px-14 lg:px-20 bg-white">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            <div className="lg:col-span-5">
              <div className="sticky top-32">
                <h2 className="text-[36px] md:text-[48px] font-bold text-[#111827] leading-tight mb-6">
                  {whyItMatters.title || `Why ${title} Matter`}
                </h2>
                <div className="h-1.5 w-20 bg-[#1e3a8a] rounded-full mb-8"></div>
                <p className="text-[#4b5563] text-[18px] leading-relaxed italic border-l-4 border-blue-100 pl-6 py-2">
                  {whyItMatters.text}
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white p-8 md:p-10 rounded-[32px] border border-zinc-100 shadow-sm">
                <div className="w-14 h-14 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center mb-6">
                  <AlertTriangle size={28} />
                </div>
                <h3 className="text-[24px] font-bold text-[#111827] mb-6">Common Signs</h3>
                <ul className="space-y-4">
                  {commonSigns.map((sign, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-[#64748b] text-[15px]">
                      <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0"></div>
                      <span>{sign}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white p-8 md:p-10 rounded-[32px] border border-zinc-100 shadow-sm">
                <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-6">
                  <CheckCircle2 size={28} />
                </div>
                <h3 className="text-[24px] font-bold text-[#111827] mb-6">What It Helps With</h3>
                <p className="text-[#64748b] text-[15px] leading-relaxed">
                  {whatItHelpsWith}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

     
    </div>
  );
};

export default DriverPageLayout;