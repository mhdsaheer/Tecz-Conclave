"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { Download, Share2, Check, Sparkles } from "lucide-react";

interface TicketPassProps {
  ticketId: string;
  fullName: string;
  email: string;
  domain: string;
  qualification: string;
}

export default function TicketPass({
  ticketId,
  fullName,
  email,
  domain,
  qualification,
}: TicketPassProps) {
  const ticketRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  // Generate SVG QR Code URL dynamically from ticketId
  const qrSvgUrl = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=TECZ-2026-PASS-${ticketId}-${encodeURIComponent(fullName)}&color=0d0a1a&bgcolor=ffffff`;

  // Native HTML5 Canvas Renderer to export high-DPI PNG ticket
  const handleDownload = async () => {
    if (isDownloading) return;
    setIsDownloading(true);

    try {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      // High DPI scaling (2x scale for sharp output)
      const scale = 2;
      const width = 380 * scale;
      const height = 640 * scale;

      canvas.width = width;
      canvas.height = height;

      // Draw Dark Gradient Background
      const grad = ctx.createLinearGradient(0, 0, 0, height);
      grad.addColorStop(0, "#161026");
      grad.addColorStop(0.5, "#100b1d");
      grad.addColorStop(1, "#0a0713");
      ctx.fillStyle = grad;

      // Rounded rect clipping for full ticket card
      const radius = 28 * scale;
      ctx.beginPath();
      ctx.moveTo(radius, 0);
      ctx.lineTo(width - radius, 0);
      ctx.quadraticCurveTo(width, 0, width, radius);
      ctx.lineTo(width, height - radius);
      ctx.quadraticCurveTo(width, height, width - radius, height);
      ctx.lineTo(radius, height);
      ctx.quadraticCurveTo(0, height, 0, height - radius);
      ctx.lineTo(0, radius);
      ctx.quadraticCurveTo(0, 0, radius, 0);
      ctx.closePath();
      ctx.fill();

      // Top Decorative Glow
      const glowGrad = ctx.createRadialGradient(width / 2, 0, 10, width / 2, 0, width / 1.2);
      glowGrad.addColorStop(0, "rgba(139, 92, 246, 0.35)");
      glowGrad.addColorStop(1, "rgba(139, 92, 246, 0)");
      ctx.fillStyle = glowGrad;
      ctx.fillRect(0, 0, width, height / 3);

      // Header Text: TECZ 2026
      ctx.fillStyle = "#ffffff";
      ctx.font = `900 ${22 * scale}px "Inter", sans-serif`;
      ctx.textAlign = "center";
      ctx.fillText("TECZ 2026", width / 2, 45 * scale);

      ctx.fillStyle = "#a78bfa";
      ctx.font = `600 ${10 * scale}px "Inter", sans-serif`;
      ctx.fillText("TECHNOLOGY EDUCATION CONCLAVE", width / 2, 60 * scale);

      // Separator Line
      ctx.strokeStyle = "rgba(255, 255, 255, 0.12)";
      ctx.lineWidth = 1 * scale;
      ctx.beginPath();
      ctx.moveTo(25 * scale, 75 * scale);
      ctx.lineTo(width - 25 * scale, 75 * scale);
      ctx.stroke();

      // Event Info & Attendee Header
      ctx.textAlign = "center";
      ctx.fillStyle = "#ffffff";
      ctx.font = `800 ${16 * scale}px "Inter", sans-serif`;
      ctx.fillText(fullName || "Attendee Pass", width / 2, 100 * scale);

      ctx.fillStyle = "#ff008a";
      ctx.font = `700 ${11 * scale}px "Inter", sans-serif`;
      ctx.fillText(domain || "Tech Enthusiast", width / 2, 118 * scale);

      ctx.fillStyle = "#9ca3af";
      ctx.font = `500 ${10 * scale}px "Inter", sans-serif`;
      ctx.fillText("Thursday, 1 Oct 2026  |  10:00 AM", width / 2, 136 * scale);

      // QR Code Background Box
      const qrBoxSize = 180 * scale;
      const qrBoxX = (width - qrBoxSize) / 2;
      const qrBoxY = 160 * scale;
      const qrRadius = 18 * scale;

      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.moveTo(qrBoxX + qrRadius, qrBoxY);
      ctx.lineTo(qrBoxX + qrBoxSize - qrRadius, qrBoxY);
      ctx.quadraticCurveTo(qrBoxX + qrBoxSize, qrBoxY, qrBoxX + qrBoxSize, qrBoxY + qrRadius);
      ctx.lineTo(qrBoxX + qrBoxSize, qrBoxY + qrBoxSize - qrRadius);
      ctx.quadraticCurveTo(qrBoxX + qrBoxSize, qrBoxY + qrBoxSize, qrBoxX + qrBoxSize - qrRadius, qrBoxY + qrBoxSize);
      ctx.lineTo(qrBoxX + qrRadius, qrBoxY + qrBoxSize);
      ctx.quadraticCurveTo(qrBoxX, qrBoxY + qrBoxSize, qrBoxX, qrBoxY + qrBoxSize - qrRadius);
      ctx.lineTo(qrBoxX, qrBoxY + qrRadius);
      ctx.quadraticCurveTo(qrBoxX, qrBoxY, qrBoxX + qrRadius, qrBoxY);
      ctx.closePath();
      ctx.fill();

      // Load QR Image onto Canvas
      const img = new window.Image();
      img.crossOrigin = "anonymous";
      img.src = qrSvgUrl;
      await new Promise((resolve) => {
        img.onload = resolve;
        img.onerror = resolve;
      });

      if (img.complete && img.naturalWidth !== 0) {
        ctx.drawImage(img, qrBoxX + 15 * scale, qrBoxY + 15 * scale, qrBoxSize - 30 * scale, qrBoxSize - 30 * scale);
      }

      // Seat / Pass Label
      ctx.textAlign = "center";
      ctx.fillStyle = "#c084fc";
      ctx.font = `800 ${11 * scale}px "Inter", sans-serif`;
      ctx.fillText("DELEGATE PASS", width / 2, 365 * scale);

      ctx.fillStyle = "#ffffff";
      ctx.font = `700 ${13 * scale}px "Inter", sans-serif`;
      ctx.fillText("CONFIRMED SEAT — ROW A, NO. 42", width / 2, 385 * scale);

      // Perforated Dashed Line & Side Cutouts
      const notchY = 415 * scale;
      const notchRadius = 12 * scale;

      // Cutout Left
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(0, notchY, notchRadius, -Math.PI / 2, Math.PI / 2, false);
      ctx.fill();

      // Cutout Right
      ctx.beginPath();
      ctx.arc(width, notchY, notchRadius, Math.PI / 2, (Math.PI * 3) / 2, false);
      ctx.fill();

      // Dashed Line
      ctx.strokeStyle = "rgba(255, 255, 255, 0.25)";
      ctx.lineWidth = 1.5 * scale;
      ctx.setLineDash([6 * scale, 6 * scale]);
      ctx.beginPath();
      ctx.moveTo(notchRadius + 5 * scale, notchY);
      ctx.lineTo(width - (notchRadius + 5 * scale), notchY);
      ctx.stroke();
      ctx.setLineDash([]); // Reset line dash

      // Bottom Stub Information
      ctx.fillStyle = "#ffffff";
      ctx.font = `600 ${11 * scale}px "Inter", sans-serif`;
      ctx.fillText("Technodot Academy of R&D&I, Kerala", width / 2, 450 * scale);

      ctx.fillStyle = "#6b7280";
      ctx.font = `600 ${10 * scale}px "Inter", sans-serif`;
      ctx.fillText(`Booking ID: ${ticketId}`, width / 2, 470 * scale);

      // Convert Canvas to PNG Download
      const dataUrl = canvas.toDataURL("image/png");
      const link = document.createElement("a");
      link.download = `TecZ-Ticket-${ticketId}.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error("Failed to generate ticket image:", err);
    } finally {
      setIsDownloading(false);
    }
  };

  // Web Share or Clipboard Copy
  const handleShare = async () => {
    const shareData = {
      title: "TecZ 2026 Delegate Pass",
      text: `I'm attending TecZ Conclave 2026! Check out my pass (${ticketId}). Join me at Technodot Academy!`,
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch {
        // User cancelled share
      }
    } else {
      await navigator.clipboard.writeText(
        `TecZ 2026 Delegate Pass\nName: ${fullName}\nTicket ID: ${ticketId}\nVenue: Technodot Academy`
      );
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center w-full max-w-sm mx-auto my-4">
      
      {/* Visual Ticket Pass Container */}
      <div
        ref={ticketRef}
        className="relative w-full bg-gradient-to-b from-[#181028] via-[#120b20] to-[#0a0614] text-white rounded-[32px] p-6 sm:p-7 shadow-[0_25px_60px_-10px_rgba(124,58,237,0.4)] border border-purple-500/30 overflow-hidden"
      >
        {/* Top Glow Ambient Background */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-32 bg-purple-500/20 rounded-full blur-2xl pointer-events-none" />

        {/* Top Header Branding */}
        <div className="relative z-10 flex flex-col items-center text-center pb-4 border-b border-white/10">
          <div className="flex items-center gap-2 mb-1">
            <Sparkles className="w-4 h-4 text-[#ff008a]" />
            <span className="font-cabinet text-xl font-extrabold tracking-tight text-white uppercase">
              TecZ 2026
            </span>
          </div>
          <span className="text-[10px] font-bold text-purple-300 uppercase tracking-widest">
            Technology Education Conclave
          </span>
        </div>

        {/* Event & Attendee Info Header */}
        <div className="relative z-10 mt-5 text-center">
          <h4 className="font-bold text-white text-lg truncate leading-snug">
            {fullName || "Attendee Pass"}
          </h4>
          <p className="text-xs text-[#ff008a] font-semibold truncate mt-0.5">
            {domain || "Tech Enthusiast"}
          </p>
          <p className="text-[11px] text-gray-400 font-medium mt-1">
            Thursday, 1 Oct 2026  |  10:00 AM
          </p>
        </div>

        {/* Central Scannable QR Code */}
        <div className="relative z-10 my-6 flex flex-col items-center justify-center">
          <div className="bg-white p-4 rounded-2xl shadow-xl border border-white/40 flex items-center justify-center">
            {/* eslint-disable-next-html-element-suppression */}
            <img
              src={qrSvgUrl}
              alt={`QR Code for Ticket ${ticketId}`}
              width={180}
              height={180}
              className="w-40 h-40 object-contain rounded-lg"
            />
          </div>

          <span className="text-[11px] font-extrabold uppercase text-purple-300 tracking-widest mt-4">
            Delegate Pass
          </span>
          <span className="text-xs font-bold text-white mt-0.5">
            CONFIRMED SEAT — ROW A, NO. 42
          </span>
        </div>

        {/* Perforated Stub Tear Line & Notch Cutouts */}
        <div className="relative my-6">
          {/* Left Semicircular Notch */}
          <div className="absolute -left-9 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-white border-r border-gray-200 shadow-inner z-20" />

          {/* Right Semicircular Notch */}
          <div className="absolute -right-9 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-white border-l border-gray-200 shadow-inner z-20" />

          {/* Dashed Line */}
          <div className="w-full border-t-2 border-dashed border-white/20" />
        </div>

        {/* Bottom Stub Information */}
        <div className="relative z-10 text-center space-y-1 pt-1">
          <p className="text-xs font-semibold text-gray-300">
            Technodot Academy of R&D&I, Kerala
          </p>
          <p className="text-[11px] font-mono text-gray-500 font-semibold">
            Booking ID: <span className="text-gray-300 font-bold">{ticketId}</span>
          </p>
        </div>
      </div>

      {/* Action Buttons: Download & Share */}
      <div className="w-full flex items-center gap-3 mt-5">
        
        {/* Download PNG Button */}
        <button
          onClick={handleDownload}
          disabled={isDownloading}
          className="flex-1 py-3.5 px-4 rounded-xl bg-gradient-to-r from-[#7c3aed] via-[#8b5cf6] to-[#ff008a] hover:from-[#6d28d9] hover:to-[#d90077] text-white font-extrabold text-xs sm:text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer transform hover:-translate-y-0.5 active:translate-y-0"
        >
          {isDownloading ? (
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
          ) : (
            <>
              <Download className="w-4 h-4" />
              <span>Download Ticket</span>
            </>
          )}
        </button>

        {/* Share Ticket Button */}
        <button
          onClick={handleShare}
          className="py-3.5 px-4 rounded-xl bg-purple-50 hover:bg-purple-100 border border-purple-200 text-[#7c3aed] font-extrabold text-xs sm:text-sm transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xs"
          title="Share Pass"
        >
          {copied ? (
            <>
              <Check className="w-4 h-4 text-emerald-600" />
              <span className="text-emerald-600">Copied</span>
            </>
          ) : (
            <>
              <Share2 className="w-4 h-4" />
              <span>Share</span>
            </>
          )}
        </button>

      </div>
    </div>
  );
}
