import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  BadgeCheck,
  BookOpenCheck,
  CheckCircle2,
  Eye,
  EyeOff,
  GraduationCap,
  Hash,
  KeyRound,
  Lock,
  Mail,
  ShieldCheck,
} from 'lucide-react';
import type { UserRole } from '@/types';
import { cn } from '@/utils/cn';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';

interface RoleLoginFormProps {
  role: UserRole;
  onBack: () => void;
  onSwitchRole: (role: UserRole) => void;
  onAuthenticated: (role: UserRole, identifier: string, rememberMe: boolean) => void;
}

interface RoleFormConfig {
  label: string;
  portalTitle: string;
  identifierLabel: string;
  identifierPlaceholder: string;
  sampleIdentifier: string;
  badgeTone: 'powder' | 'lavender' | 'sand';
  icon: typeof GraduationCap;
  identifierIcon: typeof Hash;
}

const ROLE_FORM_CONFIG: Record<UserRole, RoleFormConfig> = {
  student: {
    label: 'Student',
    portalTitle: 'Student Sign In',
    identifierLabel: 'Roll Number',
    identifierPlaceholder: 'e.g., STU-2026-0412',
    sampleIdentifier: 'STU-2026-0412',
    badgeTone: 'powder',
    icon: GraduationCap,
    identifierIcon: Hash,
  },
  teacher: {
    label: 'Teacher',
    portalTitle: 'Teacher Sign In',
    identifierLabel: 'Employee ID',
    identifierPlaceholder: 'e.g., FAC-1084',
    sampleIdentifier: 'FAC-1084',
    badgeTone: 'lavender',
    icon: BookOpenCheck,
    identifierIcon: BadgeCheck,
  },
  admin: {
    label: 'Principal / Admin',
    portalTitle: 'Principal & Admin Sign In',
    identifierLabel: 'Email or Admin ID',
    identifierPlaceholder: 'admin@classtrack.edu or ADM-001',
    sampleIdentifier: 'c.bennett@classtrack.edu',
    badgeTone: 'sand',
    icon: ShieldCheck,
    identifierIcon: Mail,
  },
};

export function RoleLoginForm({
  role,
  onBack,
  onSwitchRole,
  onAuthenticated,
}: RoleLoginFormProps) {
  const config = ROLE_FORM_CONFIG[role];
  const RoleIcon = config.icon;
  const IdentifierIcon = config.identifierIcon;

  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  const [identifierError, setIdentifierError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [formError, setFormError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [forgotOpen, setForgotOpen] = useState(false);
  const [resetSent, setResetSent] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Reset form validation and messages smoothly when switching roles
  useEffect(() => {
    setIdentifier('');
    setPassword('');
    setIdentifierError('');
    setPasswordError('');
    setFormError('');
    setSuccessMessage('');
    setForgotOpen(false);
    setResetSent(false);
    setShowPassword(false);
  }, [role]);

  const handleFillDemo = () => {
    setIdentifier(config.sampleIdentifier);
    setPassword('classtrack2026');
    setIdentifierError('');
    setPasswordError('');
    setFormError('');
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    setFormError('');
    setSuccessMessage('');

    const trimmedId = identifier.trim();
    const trimmedPass = password.trim();

    let hasError = false;
    if (!trimmedId) {
      setIdentifierError(`Please enter your ${config.identifierLabel.toLowerCase()}.`);
      hasError = true;
    } else {
      setIdentifierError('');
    }

    if (!trimmedPass) {
      setPasswordError('Please enter your password.');
      hasError = true;
    } else if (trimmedPass.length < 4) {
      setPasswordError('Password must be at least 4 characters.');
      hasError = true;
    } else {
      setPasswordError('');
    }

    if (hasError) {
      setFormError('Please complete the required sign-in fields below.');
      return;
    }

    setIsLoading(true);
    window.setTimeout(() => {
      setIsLoading(false);
      setSuccessMessage(
        `Verified ${config.label} credentials. Opening your workspace...`
      );
      window.setTimeout(() => {
        onAuthenticated(role, trimmedId, rememberMe);
      }, 450);
    }, 600);
  };

  return (
    <div key={role} className="ct-animate-enter space-y-5">
      {/* Top Bar: Back to Role Selection + Quick Role Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#64748B] hover:text-[#1E293B] py-1.5 px-2 -ml-2 rounded-lg hover:bg-[#EEF6FF] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to role selection</span>
        </button>

        <div className="inline-flex items-center gap-1 p-0.5 rounded-lg bg-[#F8FBFF] border border-[#E2E8F0]">
          {(['student', 'teacher', 'admin'] as UserRole[]).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => onSwitchRole(r)}
              className={cn(
                'px-2 py-1 rounded-md text-[11px] font-medium transition-colors cursor-pointer',
                r === role
                  ? 'bg-[#DCEEFF] text-[#1E293B]'
                  : 'text-[#64748B] hover:text-[#1E293B]'
              )}
            >
              {r === 'admin' ? 'Admin' : ROLE_FORM_CONFIG[r].label}
            </button>
          ))}
        </div>
      </div>

      {/* Role Header */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <Badge tone={config.badgeTone} className="mb-2">
            <RoleIcon className="w-3.5 h-3.5" />
            {config.label}
          </Badge>
          <h2 className="text-xl font-bold text-[#1E293B] tracking-tight">
            {config.portalTitle}
          </h2>
          <p className="text-xs sm:text-sm text-[#64748B] mt-0.5">
            Enter your institutional credentials to access your ClassTrack portal.
          </p>
        </div>
      </div>

      {/* Friendly Feedback Banners */}
      {formError && (
        <div
          role="alert"
          className="rounded-xl p-3 bg-[#FDF0E6] border border-[#EEC0A0] flex items-start gap-2.5 text-xs text-[#1E293B]"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#9A3412]" />
          <span className="font-medium">{formError}</span>
        </div>
      )}

      {successMessage && (
        <div
          role="status"
          className="rounded-xl p-3 bg-[#EEF6FF] border border-[#9AC9F9] flex items-start gap-2.5 text-xs text-[#1E293B]"
        >
          <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-[#1E293B]" />
          <span className="font-medium">{successMessage}</span>
        </div>
      )}

      {/* Credentials Form */}
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <Input
          label={config.identifierLabel}
          type={role === 'admin' ? 'text' : 'text'}
          autoComplete="username"
          value={identifier}
          onChange={(e) => {
            setIdentifier(e.target.value);
            if (identifierError) setIdentifierError('');
            if (formError) setFormError('');
          }}
          placeholder={config.identifierPlaceholder}
          leftIcon={<IdentifierIcon className="w-4 h-4" />}
          error={identifierError}
        />

        <Input
          label="Password"
          type={showPassword ? 'text' : 'password'}
          autoComplete="current-password"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            if (passwordError) setPasswordError('');
            if (formError) setFormError('');
          }}
          placeholder="Enter your password"
          leftIcon={<Lock className="w-4 h-4" />}
          rightElement={
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              className="p-1.5 rounded-lg text-[#64748B] hover:text-[#1E293B] hover:bg-[#EEF6FF] transition-colors cursor-pointer"
            >
              {showPassword ? (
                <EyeOff className="w-4 h-4" />
              ) : (
                <Eye className="w-4 h-4" />
              )}
            </button>
          }
          error={passwordError}
        />

        {/* Remember me & Forgot Password */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
          <label className="inline-flex items-center gap-2 cursor-pointer select-none min-h-[32px]">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="w-4 h-4 rounded border-[#CBD5E1] accent-[#1E293B] cursor-pointer"
            />
            <span className="text-xs font-medium text-[#1E293B]">Remember me</span>
          </label>

          <button
            type="button"
            onClick={() => {
              setForgotOpen((prev) => !prev);
              setResetSent(false);
            }}
            className="text-xs font-semibold text-[#64748B] hover:text-[#1E293B] underline-offset-4 hover:underline cursor-pointer"
          >
            Forgot password?
          </button>
        </div>

        {/* Inline Forgot Password Helper */}
        {forgotOpen && (
          <div className="rounded-xl p-3.5 bg-[#F5F0FF] border border-[#D7C6FF] space-y-2.5 text-xs">
            <div className="flex items-start gap-2">
              <KeyRound className="w-4 h-4 text-[#1E293B] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-[#1E293B]">
                  Password Recovery Assistance
                </p>
                <p className="text-[#64748B] mt-0.5 leading-relaxed">
                  {resetSent
                    ? 'A temporary recovery link has been queued for your school directory record.'
                    : `Need help signing in as ${config.label}? Send a mock reset request or use sample credentials below.`}
                </p>
              </div>
            </div>
            {!resetSent && (
              <div className="flex flex-wrap items-center gap-2">
                <Button
                  size="sm"
                  variant="lavender"
                  onClick={() => setResetSent(true)}
                >
                  Request Reset Link
                </Button>
                <Button size="sm" variant="ghost" onClick={handleFillDemo}>
                  Fill Sample Credentials
                </Button>
              </div>
            )}
          </div>
        )}

        <Button
          type="submit"
          variant="primary"
          size="lg"
          fullWidth
          isLoading={isLoading}
        >
          {isLoading ? 'Signing in...' : `Sign In to ${config.label} Portal`}
        </Button>

        <div className="pt-1 flex items-center justify-between gap-2 text-xs text-[#64748B]">
          <span>Previewing mock auth</span>
          <button
            type="button"
            onClick={handleFillDemo}
            className="font-semibold text-[#1E293B] hover:underline underline-offset-4 cursor-pointer"
          >
            Use sample credentials
          </button>
        </div>
      </form>
    </div>
  );
}
