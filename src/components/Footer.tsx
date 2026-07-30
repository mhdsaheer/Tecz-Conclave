import { ChevronUp, ChevronDown } from "lucide-react";
import Link from "next/link";

const FacebookIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>);
const TwitterIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4l11.733 16h4.267L8.267 4zm0 16l6.768-6.768m2.46-2.46L20 4"/></svg>);
const YoutubeIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/></svg>);
const LinkedinIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>);
const InstagramIcon = () => (<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>);

export default function Footer() {
  return (
    <footer className="bg-[#0a0a0a] text-white pt-16 pb-6 font-sans">
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          
          {/* Column 1: Brand & Socials */}
          <div className="flex flex-col items-start">
            <h2 className="text-2xl font-extrabold tracking-wider mb-6 font-cabinet uppercase">
              #TECZ2026
            </h2>
            <button className="bg-[#fc7a1b] hover:bg-[#e86a12] text-white font-bold text-sm px-6 py-3 rounded-full mb-8 transition-colors tracking-wide uppercase">
              Sign up for newsletter
            </button>
            <div className="flex items-center gap-5">
              <Link href="#" className="hover:text-[#fc7a1b] transition-colors"><FacebookIcon /></Link>
              <Link href="#" className="hover:text-[#fc7a1b] transition-colors"><TwitterIcon /></Link>
              <Link href="#" className="hover:text-[#fc7a1b] transition-colors"><YoutubeIcon /></Link>
              <Link href="#" className="hover:text-[#fc7a1b] transition-colors"><LinkedinIcon /></Link>
              <Link href="#" className="hover:text-[#fc7a1b] transition-colors"><InstagramIcon /></Link>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="flex flex-col">
            {/* Get Involved */}
            <div className="mb-6">
              <div className="flex items-center justify-between border-b border-white/20 pb-2 mb-4">
                <h3 className="text-lg font-semibold tracking-wide">Get Involved</h3>
           
              </div>
              <ul className="flex flex-col gap-3 text-gray-300 text-sm font-light">
                <li><Link href="#" className="hover:text-white transition-colors">Become a Mentor</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Become a Partner</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Become a Speaker</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Get Tickets</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Register as Student</Link></li>
              </ul>
            </div>

            
          </div>

          {/* Column 3: Contact Info */}
          <div className="flex flex-col">
            <div className="border-b border-white/20 pb-2 mb-6">
              <h3 className="text-lg font-semibold tracking-wide">Let&apos;s Talk</h3>
            </div>
            
            <div className="flex flex-col gap-6 text-sm">
              <div>
                <h4 className="font-bold text-white mb-1">General Inquiry</h4>
                <a href="mailto:hello@technodot.com" className="text-gray-400 hover:text-white transition-colors font-light">hello@technodot.com</a>
              </div>
              <div>
                <h4 className="font-bold text-white mb-1">Mentorship Inquiry</h4>
                <a href="mailto:mentors@technodot.com" className="text-gray-400 hover:text-white transition-colors font-light">mentors@technodot.com</a>
              </div>
              <div>
                <h4 className="font-bold text-white mb-1">Partnership Inquiry</h4>
                <a href="mailto:partners@technodot.com" className="text-gray-400 hover:text-white transition-colors font-light">partners@technodot.com</a>
              </div>
            </div>
          </div>

          {/* Column 4: Large Buttons */}
          <div className="flex flex-col gap-4">
            <Link href="#" className="w-full border-2 border-white/80 hover:border-white hover:bg-white/10 text-center py-3 rounded-full text-sm font-bold tracking-widest uppercase transition-all">
              Mentor Enquiry
            </Link>
            <Link href="#" className="w-full border-2 border-white/80 hover:border-white hover:bg-white/10 text-center py-3 rounded-full text-sm font-bold tracking-widest uppercase transition-all">
              Student Registration
            </Link>
            <Link href="#" className="w-full border-2 border-white/80 hover:border-white hover:bg-white/10 text-center py-3 rounded-full text-sm font-bold tracking-widest uppercase transition-all">
              Parent Hub
            </Link>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-400 font-light">
          <div className="flex items-center gap-2">
            <span>Event Website By:</span>
            <strong className="text-white font-medium uppercase tracking-wider text-sm flex items-center gap-2">
              <span className="text-[#00cdae]">Techno Dot</span> Academy
            </strong>
          </div>
          
          <div className="flex flex-wrap justify-center gap-4 md:gap-6">
            <Link href="#" className="hover:text-white transition-colors">Cookies Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms & Conditions</Link>
            <span>&copy; Copyright 2026</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
