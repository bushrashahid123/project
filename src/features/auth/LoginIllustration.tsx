import { BookOpen, CalendarCheck, GraduationCap, Sparkles, TrendingUp } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';

export function LoginIllustration() {
  return (
    <div className="hidden lg:flex flex-col justify-between h-full p-8 xl:p-11 relative overflow-hidden">
      {/* Soft ambient pastel beach glow */}
      <div
        aria-hidden="true"
        className="absolute -top-24 -left-24 w-80 h-80 rounded-full bg-[#DCEEFF] opacity-80 blur-3xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute top-1/3 -right-20 w-72 h-72 rounded-full bg-[#E9E0FF] opacity-75 blur-3xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-20 left-1/4 w-72 h-72 rounded-full bg-[#F6C7A7]/45 blur-3xl pointer-events-none"
      />

      {/* Top Brand Identity */}
      <div className="relative z-10 space-y-5">
        <div className="inline-flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-white border border-[#C5E0FC] shadow-[var(--ct-shadow-sm)] flex items-center justify-center">
            <GraduationCap className="w-6 h-6 text-[#1E293B]" />
          </div>
          <div>
            <span className="text-xl font-bold tracking-tight text-[#1E293B] block leading-none">
              ClassTrack
            </span>
            <span className="text-xs font-medium text-[#64748B] block mt-1">
              Academic Progress & Teaching Record System
            </span>
          </div>
        </div>

        <div className="space-y-3 max-w-md pt-2">
          <Badge tone="sand">
            <Sparkles className="w-3 h-3" />
            Fall Term 2026 Workspace
          </Badge>
          <h1 className="text-3xl xl:text-[34px] font-bold text-[#1E293B] tracking-tight leading-[1.18]">
            Track Learning. Manage Teaching. Measure Progress.
          </h1>
          <p className="text-sm text-[#64748B] leading-relaxed">
            One calm, unified academic platform connecting students, faculty, and school
            leadership with real-time attendance, coursework, and progress insights.
          </p>
        </div>
      </div>

      {/* Decorative Editorial Educational Visual */}
      <div className="relative z-10 my-6">
        <div className="rounded-3xl bg-white/90 backdrop-blur-md border border-[#E2E8F0] shadow-[var(--ct-shadow-md)] p-5 space-y-4 max-w-md">
          <div className="flex items-center justify-between gap-3 pb-3 border-b border-[#E2E8F0]">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-[#DCEEFF] border border-[#C5E0FC] flex items-center justify-center">
                <TrendingUp className="w-4 h-4 text-[#1E293B]" />
              </div>
              <div>
                <p className="text-xs font-semibold text-[#1E293B]">
                  Cohort Academic Pulse
                </p>
                <p className="text-[11px] text-[#64748B]">Term Progress • Week 12</p>
              </div>
            </div>
            <Badge tone="lavender" soft>
              95.4% Active
            </Badge>
          </div>

          {/* Mini SVG Pastel Progress Bars */}
          <div className="grid grid-cols-3 gap-2.5">
            <div className="rounded-2xl p-3 bg-[#EEF6FF] border border-[#C5E0FC]">
              <BookOpen className="w-4 h-4 text-[#1E293B] mb-2" />
              <p className="text-lg font-bold text-[#1E293B] leading-none">24</p>
              <p className="text-[11px] text-[#64748B] mt-1">Active Courses</p>
            </div>
            <div className="rounded-2xl p-3 bg-[#F5F0FF] border border-[#D7C6FF]">
              <CalendarCheck className="w-4 h-4 text-[#1E293B] mb-2" />
              <p className="text-lg font-bold text-[#1E293B] leading-none">94%</p>
              <p className="text-[11px] text-[#64748B] mt-1">Attendance</p>
            </div>
            <div className="rounded-2xl p-3 bg-[#FDF0E6] border border-[#EEC0A0]">
              <GraduationCap className="w-4 h-4 text-[#1E293B] mb-2" />
              <p className="text-lg font-bold text-[#1E293B] leading-none">3.82</p>
              <p className="text-[11px] text-[#64748B] mt-1">Mean GPA</p>
            </div>
          </div>

          {/* Stylized Pastel Sparkline */}
          <div className="rounded-2xl bg-[#F8FBFF] border border-[#E2E8F0] p-3">
            <div className="flex items-center justify-between text-[11px] text-[#64748B] mb-2">
              <span>Weekly Milestone Completion</span>
              <span className="font-semibold text-[#1E293B]">+12% vs last term</span>
            </div>
            <svg viewBox="0 0 320 52" className="w-full h-11 overflow-visible" aria-hidden="true">
              <defs>
                <linearGradient id="loginSpark" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#9AC9F9" />
                  <stop offset="55%" stopColor="#C5AEFC" />
                  <stop offset="100%" stopColor="#F6C7A7" />
                </linearGradient>
              </defs>
              <path
                d="M 4 40 C 42 36, 62 24, 96 26 C 132 28, 152 16, 190 18 C 228 20, 256 8, 316 6"
                fill="none"
                stroke="url(#loginSpark)"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <circle cx="96" cy="26" r="4" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2" />
              <circle cx="190" cy="18" r="4" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2" />
              <circle cx="316" cy="6" r="4.5" fill="#F4D58D" stroke="#1E293B" strokeWidth="2" />
            </svg>
          </div>
        </div>
      </div>

      {/* Bottom Trust Footer */}
      <div className="relative z-10 flex items-center gap-3 text-xs text-[#64748B]">
        <span className="w-2 h-2 rounded-full bg-[#F4D58D] border border-[#1E293B]/20 shrink-0" />
        <span>Unified portals for Students, Faculty, and Academic Administration</span>
      </div>
    </div>
  );
}
