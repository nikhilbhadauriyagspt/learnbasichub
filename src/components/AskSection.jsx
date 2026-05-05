import { Mail, ArrowRight, CheckCircle2, MessageSquare } from "lucide-react";
import { useState } from "react";
import { CONTACT_API_URL } from "../config";

const AskSection = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);

    const payload = {
      first_name: data.firstName,
      last_name: data.lastName,
      email: data.email,
      category: data.category,
      message: data.message,
      site_origin: 'learnbasicshub.co',
    };

    try {
      const response = await fetch(CONTACT_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();

      if (result.status === "success" || result.success) {
        setIsSubmitting(false);
        setIsSuccess(true);
        e.target.reset();
        setTimeout(() => setIsSuccess(false), 5000);
      } else {
        setIsSubmitting(false);
        alert("Submission failed: " + (result.message || "Unknown error"));
      }
    } catch (error) {
      console.error("Submission Error:", error);
      setIsSubmitting(false);
      alert("Something went wrong. Please check your connection or try again later.");
    }
  };

  return (
    <section id="ask" className="bg-white font-['Poppins'] overflow-hidden">
      {/* Toast */}
      <div
        className={`fixed bottom-8 right-8 z-[100] transition-all duration-500 ${
          isSuccess
            ? "translate-y-0 opacity-100"
            : "translate-y-12 opacity-0 pointer-events-none"
        }`}
      >
        <div className="bg-white border border-[#e5edf3] text-[#071b3a] px-6 py-5 rounded-[18px] shadow-2xl flex items-center gap-4">
          <div className="w-11 h-11 rounded-full bg-[#1e3a8a] flex items-center justify-center text-white">
            <CheckCircle2 size={20} />
          </div>
          <div>
            <p className="text-sm font-semibold">Message Received</p>
            <p className="text-xs text-[#52606d]">
              Thank you for sharing your question.
            </p>
          </div>
        </div>
      </div>

      {/* Hero */}
      <section className="relative bg-white border-b border-[#e5edf3] py-24 px-6">
        <div className="absolute top-[-140px] right-[-140px] w-[420px] h-[420px] bg-[#eef8ff] rounded-full blur-[80px]" />

        <div className="relative z-10 max-w-[1100px] mx-auto text-center">
          <span className="inline-flex items-center gap-2 bg-[#eef8ff] text-[#1e3a8a] px-5 py-2 rounded-full text-[13px] font-semibold mb-5">
            <MessageSquare size={16} />
            Driver Learning Questions
          </span>

          <h1 className="text-[42px] md:text-[60px] font-semibold text-[#071b3a] leading-tight mb-6">
            Ask About Driver Topics
          </h1>

          <p className="text-[#52606d] text-[16px] md:text-[18px] leading-8 max-w-[760px] mx-auto mb-9">
            Share a question related to driver basics, device connection, or
            general computer hardware behavior. Learn Basics Hub keeps the learning
            experience simple, clear, and easy to read.
          </p>

          <a
            href="mailto:info@learnbasicshub.co"
            className="inline-flex items-center gap-3 bg-[#1e3a8a] text-white px-8 py-4 rounded-full font-semibold hover:bg-[#0a6ea3] transition"
          >
            <Mail size={18} />
            info@learnbasicshub.co
          </a>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-24 px-6 md:px-12 lg:px-24 bg-white">
        <div className="max-w-[1180px] mx-auto grid grid-cols-1 lg:grid-cols-[38%_62%] gap-10 items-start">
          
          {/* Left Info */}
          <div className="bg-[#f8fbff] border border-[#e5edf3] rounded-[30px] p-8 md:p-10">
            <div className="w-14 h-14 rounded-2xl bg-[#1e3a8a] text-white flex items-center justify-center mb-6">
              <MessageSquare size={26} />
            </div>

            <h2 className="text-[32px] md:text-[40px] font-semibold text-[#071b3a] leading-tight mb-5">
              Share Your Driver Learning Question
            </h2>

            <p className="text-[#52606d] text-[15px] leading-8 mb-7">
              This form is for educational questions about drivers and how
              computer devices work together. You can ask about display, sound,
              WiFi, printer, storage, USB, or other driver-related topics.
            </p>

            <div className="space-y-4">
              {[
                "Driver basics and meaning",
                "Device connection topics",
                "Display, sound, WiFi, printer and USB drivers",
                "General learning questions",
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#1e3a8a]" />
                  <span className="text-[#071b3a] text-[14px] font-medium">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="bg-white rounded-[30px] border border-[#e5edf3] shadow-[0_20px_55px_rgba(7,27,58,0.07)] p-6 md:p-10 lg:p-12">
            <div className="mb-10">
              <h2 className="text-[34px] md:text-[42px] font-semibold text-[#071b3a] mb-4">
                Send a Question
              </h2>
              <p className="text-[#52606d] text-[15px] md:text-[16px] leading-7 max-w-[650px]">
                Fill out the form below with your topic. Keep your message
                simple and focused on what you want to learn.
              </p>
            </div>

            <form className="space-y-7" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
                <div>
                  <label className="block text-[12px] uppercase tracking-[0.18em] text-[#52606d] mb-3">
                    First Name
                  </label>
                  <input
                    required
                    name="firstName"
                    type="text"
                    placeholder="Your first name"
                    className="w-full bg-[#f8fbff] border border-[#dce8f5] px-5 py-4 rounded-[14px] outline-none focus:border-[#1e3a8a] transition"
                  />
                </div>

                <div>
                  <label className="block text-[12px] uppercase tracking-[0.18em] text-[#52606d] mb-3">
                    Last Name
                  </label>
                  <input
                    required
                    name="lastName"
                    type="text"
                    placeholder="Your last name"
                    className="w-full bg-[#f8fbff] border border-[#dce8f5] px-5 py-4 rounded-[14px] outline-none focus:border-[#1e3a8a] transition"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
                <div>
                  <label className="block text-[12px] uppercase tracking-[0.18em] text-[#52606d] mb-3">
                    Email Address
                  </label>
                  <input
                    required
                    name="email"
                    type="email"
                    placeholder="name@example.com"
                    className="w-full bg-[#f8fbff] border border-[#dce8f5] px-5 py-4 rounded-[14px] outline-none focus:border-[#1e3a8a] transition"
                  />
                </div>

                <div>
                  <label className="block text-[12px] uppercase tracking-[0.18em] text-[#52606d] mb-3">
                    Learning Topic
                  </label>
                  <select
                    required
                    name="category"
                    defaultValue=""
                    className="w-full bg-[#f8fbff] border border-[#dce8f5] px-5 py-4 rounded-[14px] outline-none focus:border-[#1e3a8a] transition"
                  >
                    <option value="" disabled>
                      Select a topic
                    </option>
                    <option value="Driver Basics">Driver Basics</option>
                    <option value="Display Drivers">Display Drivers</option>
                    <option value="Audio Drivers">Audio Drivers</option>
                    <option value="Network Drivers">Network Drivers</option>
                    <option value="Printer Drivers">Printer Drivers</option>
                    <option value="USB Drivers">USB Drivers</option>
                    <option value="Storage Drivers">Storage Drivers</option>
                    <option value="Other Driver Topic">Other Driver Topic</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[12px] uppercase tracking-[0.18em] text-[#52606d] mb-3">
                  Your Question
                </label>
                <textarea
                  required
                  name="message"
                  rows="5"
                  placeholder="Write the driver topic you want to learn about..."
                  className="w-full bg-[#f8fbff] border border-[#dce8f5] px-5 py-4 rounded-[14px] outline-none focus:border-[#1e3a8a] transition resize-none"
                />
              </div>

              <button
                disabled={isSubmitting}
                aria-label="send driver learning question"
                className="w-full md:w-auto inline-flex items-center justify-center gap-3 bg-[#1e3a8a] text-white px-12 py-4 rounded-full font-semibold hover:bg-[#0a6ea3] transition disabled:opacity-60"
              >
                {isSubmitting ? (
                  <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    Send Question
                    <ArrowRight size={18} />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </section>
    </section>
  );
};

export default AskSection;