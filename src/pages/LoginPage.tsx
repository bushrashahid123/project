import { useState } from 'react';
import {
  ArrowRight,
  BookOpenCheck,
  GraduationCap,
  ShieldCheck,
} from 'lucide-react';
import type { UserRole } from '@/types';
import { useClassTrack } from '@/hooks/useClassTrack';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { LoginIllustration } from '@/features/auth/LoginIllustration';
import { RoleSelectionCard } from '@/features/auth/RoleSelectionCard';
import { RoleLoginForm } from '@/features/auth/RoleLoginForm';

interface RoleOption {
  role: UserRole;
  title: string;
  description: string;
  tone: 'powder' | 'lavender';
  icon: typeof GraduationCap;
}

const ROLE_OPTIONS: RoleOption[] = [
  {
    role: 'student',
    title: 'Student',
    description: 'Access enrolled courses, assignments, grades, and term progress.',
    tone: 'powder',
    icon: GraduationCap,
  },
  {
    role: 'teacher',
    title: 'Teacher',
    description: 'Manage classes, record attendance, publish coursework, and grade.',
    tone: 'lavender',
    icon: BookOpenCheck,
  },
  {
    role: 'admin',
    title: 'Principal / Admin',
    description: 'Oversee campus directory, curriculum health, and school analytics.',
    tone: 'powder',
    icon: ShieldCheck,
  },
];

export function LoginPage() {
  const { role: savedRole, login } = useClassTrack();
  const [selectedRole, setSelectedRole] = useState<UserRole>(savedRole);
  const [step, setStep] = useState<'role' | 'form'>('role');

  const handleSelectRoleCard = (nextRole: UserRole) => {
    setSelectedRole(nextRole);
    setStep('form');
  };

  const selectedOption =
    ROLE_OPTIONS.find((opt) => opt.role === selectedRole) ?? ROLE_OPTIONS[0];

  return (
    <div className="min-h-dvh w-full bg-gradient-to-br from-[#DCEEFF] via-[#F8FBFF] to-[#E9E0FF] relative overflow-x-clip flex flex-col">
      {/* Subtle Sunset Beach Accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 right-0 w-72 h-72 rounded-full bg-[#F6C7A7]/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed bottom-0 left-0 w-72 h-72 rounded-full bg-[#F4D58D]/25 blur-3xl"
      />

      <div className="relative z-10 flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 flex items-center justify-center">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          {/* Left Split Panel: Desktop Educational Visual */}
          <div className="lg:col-span-6 hidden lg:block">
            <LoginIllustration />
          </div>

          {/* Right Panel: Mobile Header + Clean White Login Card */}
          <div className="lg:col-span-6 w-full max-w-md mx-auto lg:max-w-lg space-y-5">
            {/* Compact Brand Header for Mobile & Tablet */}
            <div className="lg:hidden text-center space-y-2 px-2">
              <div className="inline-flex items-center justify-center gap-2.5">
                <div className="w-10 h-10 rounded-2xl bg-white border border-[#C5E0FC] shadow-[var(--ct-shadow-sm)] flex items-center justify-center">
                  <GraduationCap className="w-5 h-5 text-[#1E293B]" />
                </div>
                <span className="text-xl font-bold tracking-tight text-[#1E293B]">
                  ClassTrack
                </span>
              </div>
              <p className="text-xs sm:text-sm font-medium text-[#64748B]">
                Track Learning. Manage Teaching. Measure Progress.
              </p>
            </div>

            {/* Main White Login Card */}
            <div className="rounded-3xl bg-white border border-[#E2E8F0] shadow-[var(--ct-shadow-lg)] p-5 sm:p-8">
              {step === 'role' ? (
                <div key="role-step" className="ct-animate-enter space-y-5">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <Badge tone="sand" soft>
                        Portal Access
                      </Badge>
                      <span className="text-[11px] font-medium text-[#64748B]">
                        Step 1 of 2
                      </span>
                    </div>
                    <h2 className="text-xl sm:text-2xl font-bold text-[#1E293B] tracking-tight">
                      Choose your role
                    </h2>
                    <p className="text-xs sm:text-sm text-[#64748B]">
                      Select your workspace to continue to your ClassTrack sign-in form.
                    </p>
                  </div>

                  <div className="space-y-3" role="group" aria-label="Select user role">
                    {ROLE_OPTIONS.map((option) => {
                      const Icon = option.icon;
                      return (
                        <RoleSelectionCard
                          key={option.role}
                          role={option.role}
                          title={option.title}
                          description={option.description}
                          icon={<Icon className="w-5 h-5" />}
                          tone={option.tone}
                          selected={selectedRole === option.role}
                          onSelect={handleSelectRoleCard}
                        />
                      );
                    })}
                  </div>

                  <div className="pt-1 space-y-3">
                    <Button
                      variant="primary"
                      size="lg"
                      fullWidth
                      rightIcon={<ArrowRight className="w-4 h-4" />}
                      onClick={() => setStep('form')}
                    >
                      Continue as {selectedOption.title}
                    </Button>
                    <p className="text-[11px] text-center text-[#64748B]">
                      Protected institutional workspace • Mock sign-in enabled
                    </p>
                  </div>
                </div>
              ) : (
                <RoleLoginForm
                  role={selectedRole}
                  onBack={() => setStep('role')}
                  onSwitchRole={(nextRole) => setSelectedRole(nextRole)}
                  onAuthenticated={login}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
