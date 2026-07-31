"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { 
  User, 
  Mail, 
  Phone, 
  GraduationCap, 
  Building, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight, 
  ArrowLeft,
  Calendar,
  MapPin,
  Users,
  Check
} from "lucide-react";

import TicketPass from "@/components/TicketPass";

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    qualification: "Undergraduate Student",
    institution: "",
    domain: "Artificial Intelligence & ML",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [ticketId, setTicketId] = useState("");

  const domainOptions = [
    { id: "ai", label: "Artificial Intelligence & ML" },
    { id: "dev", label: "Software Development & Web3" },
    { id: "cloud", label: "Cloud Computing & DevOps" },
    { id: "security", label: "Cyber Security & Hacking" },
    { id: "design", label: "UI/UX & Product Design" },
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setTicketId(`TCZ-${Math.floor(100000 + Math.random() * 900000)}`);
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 flex flex-col justify-between relative overflow-x-hidden font-sans">
      
      {/* Light Background Tech Grid Texture */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:36px_36px] pointer-events-none" />

      {/* Decorative Gradient Orbs */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-100/60 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-pink-100/60 rounded-full blur-[120px] pointer-events-none" />

      {/* Header Bar */}
      <header className="relative z-20 max-w-7xl w-full mx-auto px-6 py-6 flex items-center justify-between">
        <Link 
          href="/" 
          className="inline-flex items-center gap-2 text-gray-700 hover:text-[#7c3aed] transition-colors text-sm font-semibold px-4 py-2 rounded-full bg-purple-50 border border-purple-100 shadow-xs hover:bg-purple-100"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Event Overview</span>
        </Link>

        <div className="flex items-center gap-3">
          <span className="hidden sm:inline-block px-3.5 py-1 rounded-full bg-purple-50 text-[#7c3aed] text-xs font-extrabold border border-purple-100">
            October 1, 2026
          </span>
          <div className="w-2.5 h-2.5 rounded-full bg-[#ff008a] animate-pulse" />
          <span className="text-xs text-[#7c3aed] font-extrabold uppercase tracking-wider">Registration Live</span>
        </div>
      </header>

      {/* Main Full Page Split Layout */}
      <main className="relative z-10 max-w-7xl w-full mx-auto px-6 py-4 md:py-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center flex-1">
        
        {/* Left Column: Event Showcase & Value Proposition (5 Cols) */}
        <div className="lg:col-span-5 flex flex-col justify-center space-y-8">
          
          <div>
            <h1 className="font-cabinet text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight uppercase leading-[1.05] text-gray-900">
              Claim Your <br />
              <span className="bg-gradient-to-r from-[#7c3aed] via-[#8b5cf6] to-[#ff008a] bg-clip-text text-transparent">
                TecZ Pass
              </span>
            </h1>

            <p className="text-gray-600 text-base sm:text-lg leading-relaxed mt-4 font-normal">
              Step into the future of tech. Discover high-demand career roadmaps, network with top mentors, and experience hands-on innovation.
            </p>
          </div>

          {/* Quick Info Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-purple-50/60 border border-purple-100">
              <Calendar className="w-5 h-5 text-[#7c3aed] mb-2" />
              <h3 className="text-xs uppercase text-gray-500 font-bold tracking-wider">Date</h3>
              <p className="text-sm font-semibold text-gray-900 mt-0.5">October 1, 2026</p>
            </div>

            <div className="p-4 rounded-2xl bg-purple-50/60 border border-purple-100">
              <MapPin className="w-5 h-5 text-[#ff008a] mb-2" />
              <h3 className="text-xs uppercase text-gray-500 font-bold tracking-wider">Venue</h3>
              <p className="text-sm font-semibold text-gray-900 mt-0.5">Technodot Academy</p>
            </div>
          </div>

          {/* Event Perks Bullet List */}
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-sm text-gray-700">
              <div className="w-5 h-5 rounded-full bg-purple-100 text-[#7c3aed] flex items-center justify-center shrink-0">
                <Check className="w-3.5 h-3.5" />
              </div>
              <span>Official <strong>Certificate of Participation</strong></span>
            </div>

            <div className="flex items-center gap-3 text-sm text-gray-700">
              <div className="w-5 h-5 rounded-full bg-purple-100 text-[#7c3aed] flex items-center justify-center shrink-0">
                <Check className="w-3.5 h-3.5" />
              </div>
              <span>1-on-1 <strong>Mentorship with Industry Veterans</strong></span>
            </div>

            <div className="flex items-center gap-3 text-sm text-gray-700">
              <div className="w-5 h-5 rounded-full bg-purple-100 text-[#7c3aed] flex items-center justify-center shrink-0">
                <Check className="w-3.5 h-3.5" />
              </div>
              <span>Access to <strong>100+ Registered Peer Network</strong></span>
            </div>
          </div>

          {/* Social Proof Avatars */}
          <div className="pt-2 flex items-center gap-4">
            <div className="flex -space-x-3 overflow-hidden">
              <div className="inline-block h-9 w-9 rounded-full ring-2 ring-white bg-gradient-to-r from-purple-500 to-indigo-500 text-xs font-bold text-white flex items-center justify-center">A</div>
              <div className="inline-block h-9 w-9 rounded-full ring-2 ring-white bg-gradient-to-r from-pink-500 to-rose-500 text-xs font-bold text-white flex items-center justify-center">S</div>
              <div className="inline-block h-9 w-9 rounded-full ring-2 ring-white bg-gradient-to-r from-blue-500 to-cyan-500 text-xs font-bold text-white flex items-center justify-center">M</div>
              <div className="inline-block h-9 w-9 rounded-full ring-2 ring-white bg-purple-900 text-[10px] font-bold text-white flex items-center justify-center">+99</div>
            </div>
            <span className="text-xs text-gray-600 font-medium">Join 100+ students already registered</span>
          </div>

        </div>

        {/* Right Column: Full Page Registration Form Card / Ticket Pass (7 Cols) */}
        <div className="lg:col-span-7">
          <div className="bg-white text-gray-900 rounded-3xl p-6 sm:p-10 shadow-[0_20px_60px_-15px_rgba(124,58,237,0.15)] border border-purple-100 relative overflow-hidden">
            
            {/* Header Form Title */}
            <div className="border-b border-gray-100 pb-6 mb-6 flex items-center justify-between">
              <div>
                <h2 className="font-cabinet text-2xl sm:text-3xl font-extrabold text-gray-900 uppercase leading-tight">
                  {isSubmitted ? "Your Event Ticket" : "Registration Details"}
                </h2>
              </div>
              <div className="hidden sm:flex w-12 h-12 rounded-2xl bg-purple-50 text-[#7c3aed] items-center justify-center">
                <Users className="w-6 h-6" />
              </div>
            </div>

            {isSubmitted ? (
              /* Success Pixel Perfect Ticket Pass Screen */
              <div className="flex flex-col items-center text-center py-2 space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shadow-inner">
                  <CheckCircle2 className="w-10 h-10" />
                </div>

                <div>
                  <h3 className="font-cabinet text-3xl font-bold text-gray-900">
                    Registration Confirmed!
                  </h3>
                  <p className="text-gray-600 text-sm sm:text-base mt-1">
                    Your seat for TecZ 2026 is confirmed. Download or share your pass below.
                  </p>
                </div>

                {/* Pixel-Perfect Pixel Stub Ticket Component */}
                <TicketPass
                  ticketId={ticketId}
                  fullName={formData.fullName}
                  email={formData.email}
                  domain={formData.domain}
                  qualification={formData.qualification}
                />

                <div className="w-full pt-2">
                  <Link
                    href="/"
                    className="w-full py-3.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold text-sm transition-all text-center block"
                  >
                    Return to Homepage
                  </Link>
                </div>
              </div>
            ) : (
              /* Full Page Registration Form */
              <form onSubmit={handleSubmit} className="space-y-5">
                
                {/* Full Name */}
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                    Full Name <span className="text-pink-500">*</span>
                  </label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      name="fullName"
                      required
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="e.g. Rahul Sharma"
                      className="w-full pl-11 pr-4 py-3.5 bg-gray-50/80 border border-gray-200 rounded-xl text-sm text-gray-900 focus:outline-none focus:border-[#7c3aed] focus:bg-white transition-all font-medium"
                    />
                  </div>
                </div>

                {/* Email & Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                      Email Address <span className="text-pink-500">*</span>
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="rahul@example.com"
                        className="w-full pl-11 pr-4 py-3.5 bg-gray-50/80 border border-gray-200 rounded-xl text-sm text-gray-900 focus:outline-none focus:border-[#7c3aed] focus:bg-white transition-all font-medium"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                      Phone Number <span className="text-pink-500">*</span>
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+91 98765 43210"
                        className="w-full pl-11 pr-4 py-3.5 bg-gray-50/80 border border-gray-200 rounded-xl text-sm text-gray-900 focus:outline-none focus:border-[#7c3aed] focus:bg-white transition-all font-medium"
                      />
                    </div>
                  </div>
                </div>

                {/* Qualification & Institution */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                      Qualification <span className="text-pink-500">*</span>
                    </label>
                    <div className="relative">
                      <GraduationCap className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <select
                        name="qualification"
                        value={formData.qualification}
                        onChange={handleChange}
                        className="w-full pl-11 pr-4 py-3.5 bg-gray-50/80 border border-gray-200 rounded-xl text-sm text-gray-900 focus:outline-none focus:border-[#7c3aed] focus:bg-white transition-all appearance-none cursor-pointer font-medium"
                      >
                        <option value="Plus Two / Higher Secondary">Plus Two / Higher Secondary</option>
                        <option value="Undergraduate Student">Undergraduate (BCA/BSc/BTech/BCom)</option>
                        <option value="Postgraduate Student">Postgraduate (MCA/MSc/MTech)</option>
                        <option value="Fresh Graduate">Fresh Graduate</option>
                        <option value="Working Professional">Working Professional</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                      College / Company Name
                    </label>
                    <div className="relative">
                      <Building className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input
                        type="text"
                        name="institution"
                        value={formData.institution}
                        onChange={handleChange}
                        placeholder="Enter college or company"
                        className="w-full pl-11 pr-4 py-3.5 bg-gray-50/80 border border-gray-200 rounded-xl text-sm text-gray-900 focus:outline-none focus:border-[#7c3aed] focus:bg-white transition-all font-medium"
                      />
                    </div>
                  </div>
                </div>

                {/* Interactive Domain Selection Chips */}
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                    Select Your Preferred Domain
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {domainOptions.map((option) => (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => setFormData((prev) => ({ ...prev, domain: option.label }))}
                        className={`p-3 rounded-xl border text-left text-xs font-bold transition-all flex items-center justify-between cursor-pointer ${
                          formData.domain === option.label
                            ? "bg-purple-50 border-[#7c3aed] text-[#7c3aed] shadow-xs"
                            : "bg-gray-50/80 border-gray-200 text-gray-700 hover:bg-purple-50/50"
                        }`}
                      >
                        <span className="truncate">{option.label}</span>
                        {formData.domain === option.label && (
                          <div className="w-4 h-4 rounded-full bg-[#7c3aed] text-white flex items-center justify-center shrink-0">
                            <Check className="w-3 h-3" />
                          </div>
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-[#8b5cf6] via-[#7c3aed] to-[#ff008a] hover:from-[#7c3aed] hover:to-[#d90077] text-white font-extrabold text-base shadow-[0_10px_30px_-5px_rgba(124,58,237,0.4)] transition-all transform hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2 cursor-pointer mt-4"
                >
                  {isSubmitting ? (
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <span>Complete Registration</span>
                      <ArrowRight className="w-5 h-5" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>

      </main>

      {/* Footer minimal */}
      <footer className="relative z-20 text-center py-6 text-xs text-gray-500">
        © 2026 TecZ. Techno Dot Academy of R&D&I. All rights reserved.
      </footer>
    </div>
  );
}
