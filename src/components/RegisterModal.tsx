"use client";

import React, { useState } from "react";
import { 
  X, 
  User, 
  Mail, 
  Phone, 
  GraduationCap, 
  Building, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight,
  Check,
  Calendar,
  MapPin
} from "lucide-react";
import Image from "next/image";

import TicketPass from "@/components/TicketPass";

interface RegisterModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function RegisterModal({ isOpen, onClose }: RegisterModalProps) {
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
    "Artificial Intelligence & ML",
    "Software Development & Web3",
    "Cloud Computing & DevOps",
    "Cyber Security & Hacking",
    "UI/UX & Product Design",
  ];

  if (!isOpen) return null;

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

  const resetAndClose = () => {
    setIsSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Light Overlay */}
      <div 
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-md transition-opacity animate-fade-in" 
        onClick={resetAndClose}
      />

      {/* Full Page Aesthetic Light Modal Card (2-Column Split Desktop) */}
      <div className="relative w-full max-w-4xl bg-white rounded-3xl shadow-[0_25px_90px_rgba(124,58,237,0.25)] border border-purple-100 overflow-hidden z-10 my-auto transform transition-all animate-zoom-in grid grid-cols-1 lg:grid-cols-12 max-h-[92vh] overflow-y-auto">
        
        {/* Close Button */}
        <button 
          onClick={resetAndClose}
          className="absolute top-4 right-4 z-30 w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 hover:text-black flex items-center justify-center transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Column: Light Purple Event Showcase Banner (5 Cols Desktop) */}
        <div className="lg:col-span-5 bg-gradient-to-br from-purple-50 via-white to-pink-50 p-8 text-gray-900 flex flex-col justify-between relative overflow-hidden border-b lg:border-b-0 lg:border-r border-purple-100">
          
          <div className="absolute -top-10 -left-10 w-44 h-44 opacity-30 pointer-events-none">
            <Image src="/images/star-gradient.png" alt="Star" width={180} height={180} className="object-contain" />
          </div>

          <div className="relative z-10 space-y-6">
            <div>
              <h2 className="font-cabinet text-3xl sm:text-4xl font-extrabold uppercase leading-tight text-gray-900">
                Reserve Your Seat
              </h2>
              <p className="text-gray-600 text-xs sm:text-sm font-sans mt-2 leading-relaxed">
                Technology Education Conclave by Technodot Academy of R&D&I.
              </p>
            </div>

            {/* Quick Badges */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3 text-xs text-gray-700">
                <Calendar className="w-4 h-4 text-[#7c3aed] shrink-0" />
                <span>October 1, 2026</span>
              </div>
              <div className="flex items-center gap-3 text-xs text-gray-700">
                <MapPin className="w-4 h-4 text-[#ff008a] shrink-0" />
                <span>Technodot Academy</span>
              </div>
              <div className="flex items-center gap-3 text-xs text-gray-700">
                <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Official Participation Certificate</span>
              </div>
            </div>
          </div>

          <div className="relative z-10 pt-8 border-t border-purple-100 mt-6 flex items-center justify-between text-xs text-gray-600 font-medium">
            <span>100+ Registered Attendees</span>
          </div>
        </div>

        {/* Right Column: Registration Form / Pixel Ticket (7 Cols Desktop) */}
        <div className="lg:col-span-7 p-6 sm:p-8 bg-white text-gray-900 flex flex-col justify-center">
          {isSubmitted ? (
            /* Success Ticket Screen */
            <div className="flex flex-col items-center text-center py-2 space-y-4">
              <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shadow-inner">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div>
                <h3 className="font-cabinet text-2xl font-bold text-gray-900">
                  Registration Confirmed!
                </h3>
                <p className="text-gray-600 text-xs sm:text-sm mt-1">
                  We look forward to seeing you at TecZ 2026. Download or share your pass below.
                </p>
              </div>

              {/* Pixel-Perfect Ticket Pass Component */}
              <TicketPass
                ticketId={ticketId}
                fullName={formData.fullName}
                email={formData.email}
                domain={formData.domain}
                qualification={formData.qualification}
              />

              <button
                onClick={resetAndClose}
                className="w-full py-3 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold text-xs transition-all cursor-pointer"
              >
                Close
              </button>
            </div>
          ) : (
            /* Registration Form */
            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Full Name */}
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                  Full Name <span className="text-pink-500">*</span>
                </label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    name="fullName"
                    required
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 focus:outline-none focus:border-[#7c3aed] focus:bg-white transition-all font-medium"
                  />
                </div>
              </div>

              {/* Email & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                    Email Address <span className="text-pink-500">*</span>
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="name@example.com"
                      className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 focus:outline-none focus:border-[#7c3aed] focus:bg-white transition-all font-medium"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                    Phone Number <span className="text-pink-500">*</span>
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 98765 43210"
                      className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 focus:outline-none focus:border-[#7c3aed] focus:bg-white transition-all font-medium"
                    />
                  </div>
                </div>
              </div>

              {/* Qualification & Institution */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                    Qualification <span className="text-pink-500">*</span>
                  </label>
                  <div className="relative">
                    <GraduationCap className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <select
                      name="qualification"
                      value={formData.qualification}
                      onChange={handleChange}
                      className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-xs sm:text-sm text-gray-900 focus:outline-none focus:border-[#7c3aed] focus:bg-white transition-all appearance-none cursor-pointer font-medium"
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
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                    College / Company Name
                  </label>
                  <div className="relative">
                    <Building className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      name="institution"
                      value={formData.institution}
                      onChange={handleChange}
                      placeholder="Enter college or company"
                      className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 focus:outline-none focus:border-[#7c3aed] focus:bg-white transition-all font-medium"
                    />
                  </div>
                </div>
              </div>

              {/* Domain Chips */}
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                  Domain of Interest
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {domainOptions.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setFormData((prev) => ({ ...prev, domain: opt }))}
                      className={`px-3 py-1.5 rounded-lg border text-xs font-semibold transition-all cursor-pointer ${
                        formData.domain === opt
                          ? "bg-purple-100 border-[#7c3aed] text-[#7c3aed]"
                          : "bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100"
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#8b5cf6] via-[#7c3aed] to-[#ff008a] hover:from-[#7c3aed] hover:to-[#d90077] text-white font-extrabold text-sm sm:text-base shadow-[0_10px_25px_-5px_rgba(124,58,237,0.4)] transition-all transform hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2 cursor-pointer mt-2"
              >
                {isSubmitting ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <span>Complete Registration</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          )}
        </div>

      </div>
    </div>
  );
}
