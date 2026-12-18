import React, { useEffect, useRef, useState } from 'react';
import { Eye, EyeOff, Fingerprint, Volume2, VolumeX } from 'lucide-react';
import { playSound } from '../utils/soundEffects';

interface LoginScreenProps {
  isVisible: boolean;
  onAuthenticated: (email: string) => void;
  onToast: (message: string, isError?: boolean) => void;
  soundOn?: boolean;
  onToggleSound?: () => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({
  isVisible,
  onAuthenticated,
  onToast,
  soundOn = true,
  onToggleSound
}) => {
  const mascotRef = useRef<HTMLDivElement | null>(null);
  const registeredCredRef = useRef<Uint8Array | null>(null);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isPasswordFocused, setIsPasswordFocused] = useState(false);
  const [isPasswordHovered, setIsPasswordHovered] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [isScanningBio, setIsScanningBio] = useState(false);
  const [pupilOffset, setPupilOffset] = useState({ x: 0, y: 0 });
  const [isSignUpMode, setIsSignUpMode] = useState(false);

  const isCoveringEyes =
    !showPassword &&
    (isPasswordHovered || isPasswordFocused || password.length > 0);

  useEffect(() => {
    if (!isVisible) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (!mascotRef.current) return;
      const rect = mascotRef.current.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = Math.max(-6, Math.min(6, (e.clientX - cx) / 45));
      const dy = Math.max(-5, Math.min(5, (e.clientY - cy) / 55));
      setPupilOffset({ x: dx, y: dy });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [isVisible]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setEmailError('');
    setPasswordError('');

    const trimmedEmail = email.trim();
    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);

    let hasError = false;
    if (!isValidEmail) {
      setEmailError('Please enter a valid email address.');
      hasError = true;
    }
    if (!password) {
      setPasswordError('Password is required.');
      hasError = true;
    }
    if (hasError) {
      playSound('locked');
      return;
    }

    onToast(
      isSignUpMode
        ? 'Account created & signed in to Taste Reading'
        : 'Signed in to Taste Reading'
    );
    onAuthenticated(trimmedEmail);
  };

  const handleFingerprintAuth = async () => {
    if (!window.PublicKeyCredential) {
      playSound('locked');
      onToast(
        'Fingerprint not recognized. Only the registered finger is allowed.',
        true
      );
      return;
    }

    setIsScanningBio(true);
    const challenge = new Uint8Array(32);
    crypto.getRandomValues(challenge);

    try {
      if (!registeredCredRef.current) {
        const cred = (await navigator.credentials.create({
          publicKey: {
            challenge,
            rp: { name: 'Taste Reading' },
            user: {
              id: new Uint8Array([1, 2, 3, 4]),
              name: 'reader@tastereading.com',
              displayName: 'Taste Reading Member'
            },
            pubKeyCredParams: [{ alg: -7, type: 'public-key' }],
            authenticatorSelection: {
              authenticatorAttachment: 'platform',
              userVerification: 'required'
            },
            timeout: 45000
          }
        })) as PublicKeyCredential | null;

        if (!cred) throw new Error('Registration failed');
        registeredCredRef.current = new Uint8Array(cred.rawId);
        onToast('Fingerprint registered & verified');
        onAuthenticated('reader@tastereading.com');
      } else {
        const assertion = (await navigator.credentials.get({
          publicKey: {
            challenge,
            allowCredentials: [
              {
                id: registeredCredRef.current as unknown as BufferSource,
                type: 'public-key'
              }
            ],
            userVerification: 'required',
            timeout: 45000
          }
        })) as PublicKeyCredential | null;

        if (!assertion) throw new Error('Assertion failed');
        const assertionId = new Uint8Array(assertion.rawId);
        const saved = registeredCredRef.current;
        const matches =
          assertionId.length === saved.length &&
          assertionId.every((val, idx) => val === saved[idx]);

        if (!matches) throw new Error('Mismatch');

        onToast('Fingerprint verified');
        onAuthenticated('reader@tastereading.com');
      }
    } catch {
      playSound('locked');
      onToast(
        'Fingerprint not recognized. Only the registered finger is allowed.',
        true
      );
    } finally {
      setIsScanningBio(false);
    }
  };

  const handleSocialLogin = (provider: string) => {
    onToast(`Signed in with ${provider}`);
    onAuthenticated(`${provider.toLowerCase()}@tastereading.com`);
  };

  return (
    <section
      aria-label="Sign in"
      aria-hidden={!isVisible}
      className={`fixed inset-0 z-50 flex items-center justify-center px-4 py-9 overflow-y-auto transition-all duration-400 ${
        isVisible
          ? 'opacity-100 scale-100 visible pointer-events-auto'
          : 'opacity-0 scale-[0.98] invisible pointer-events-none'
      }`}
      style={{
        background:
          'radial-gradient(circle at 18% 18%, rgba(0, 56, 168, 0.14), transparent 48%), radial-gradient(circle at 84% 80%, rgba(59, 130, 246, 0.14), transparent 50%), linear-gradient(155deg, #FFFFFF 0%, #F0F5FF 52%, #E1ECFF 100%)'
      }}
    >
      {/* Clearly Visible Repeating Taste Reading Logo Background Pattern */}
      <div
        aria-hidden="true"
        className="fixed -inset-24 pointer-events-none -rotate-12"
        style={{
          backgroundImage:
            'url("/assets/aistudio/WhatsApp_Image_2026-12-18_at_11.55.28_AM_81d21588.jpeg")',
          backgroundRepeat: 'repeat',
          backgroundSize: '260px auto',
          mixBlendMode: 'multiply',
          opacity: 0.42
        }}
      />

      {onToggleSound && (
        <button
          type="button"
          data-sound="none"
          onClick={onToggleSound}
          aria-label={soundOn ? 'Mute sound effects' : 'Enable sound effects'}
          className="fixed top-4 right-4 z-50 px-3 py-2 rounded-full bg-white/95 border border-blue-200 text-[#0038A8] shadow-md text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-white cursor-pointer transition-transform hover:scale-105"
        >
          {soundOn ? <Volume2 size={15} /> : <VolumeX size={15} />}
          <span>{soundOn ? 'Sound On' : 'Muted'}</span>
        </button>
      )}

      {/* Subtle Floating Brand Crescent & Geometric Star Accents */}
      <svg
        aria-hidden="true"
        viewBox="0 0 64 64"
        className="fixed right-[10%] top-[12%] w-14 h-14 pointer-events-none opacity-40 animate-float-slow"
        style={{ animationDelay: '-2s' }}
      >
        <path
          d="M38 12 A20 20 0 1 0 50 44 A15 15 0 1 1 38 12 Z"
          fill="#0038A8"
        />
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 64 64"
        className="fixed left-[7%] top-[38%] w-12 h-12 pointer-events-none opacity-35 animate-float-slow"
        style={{ animationDelay: '-4s' }}
      >
        <rect
          x="16"
          y="16"
          width="32"
          height="32"
          fill="none"
          stroke="#0038A8"
          strokeWidth="1.5"
        />
        <rect
          x="16"
          y="16"
          width="32"
          height="32"
          transform="rotate(45 32 32)"
          fill="none"
          stroke="#3B82F6"
          strokeWidth="1.5"
        />
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 64 64"
        className="fixed right-[14%] bottom-[14%] w-10 h-10 pointer-events-none opacity-35 animate-float-slow"
        style={{ animationDelay: '-6s' }}
      >
        <rect
          x="18"
          y="18"
          width="28"
          height="28"
          fill="none"
          stroke="#3B82F6"
          strokeWidth="1.5"
        />
        <rect
          x="18"
          y="18"
          width="28"
          height="28"
          transform="rotate(45 32 32)"
          fill="none"
          stroke="#0038A8"
          strokeWidth="1.5"
        />
      </svg>

      {/* Login Wrapper with Peeking Robot Mascot */}
      <div className="relative w-full max-w-[380px] pt-[84px] z-10 my-auto">
        {/* Joking Speech Bubble when pointer goes over / focuses Password */}
        <div
          aria-hidden="true"
          className={`absolute -top-6 left-1/2 -translate-x-1/2 z-30 pointer-events-none transition-all duration-300 ${
            isCoveringEyes
              ? 'opacity-100 translate-y-0 scale-100'
              : 'opacity-0 translate-y-2 scale-90'
          }`}
          style={{ transitionTimingFunction: 'cubic-bezier(0.34, 1.56, 0.64, 1)' }}
        >
          <div className="relative whitespace-nowrap px-3.5 py-1.5 rounded-2xl bg-white text-[#0038A8] border-2 border-[#60A5FA] shadow-lg shadow-[#0038A8]/20 text-[12px] font-bold tracking-tight flex items-center gap-1.5">
            <span>🙈</span>
            <span>Don&apos;t want to see your password!</span>
            <span
              className="absolute -bottom-[7px] left-1/2 -translate-x-1/2 w-3 h-3 bg-white border-r-2 border-b-2 border-[#60A5FA] rotate-45"
            />
          </div>
        </div>

        {/* Interactive Robot Mascot */}
        <div
          ref={mascotRef}
          aria-hidden="true"
          className="absolute top-[22px] left-1/2 -translate-x-1/2 w-[112px] h-[82px] z-20 pointer-events-none"
          style={{ filter: 'drop-shadow(0 8px 20px rgba(53, 208, 255, 0.3))' }}
        >
          {/* Antenna */}
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-1 h-3.5 bg-[#9BD5FF] rounded">
            <div
              className="absolute -top-1.5 -left-[3px] w-2.5 h-2.5 rounded-full bg-[#35D0FF]"
              style={{ boxShadow: '0 0 10px #35D0FF' }}
            />
          </div>

          {/* Head */}
          <div
            className="relative w-[112px] h-[76px] rounded-t-[34px] rounded-b-[20px] border-2 border-white/65 flex items-center justify-center gap-3.5 overflow-hidden"
            style={{
              background: 'linear-gradient(180deg, #B8E4FF 0%, #69B8FF 100%)'
            }}
          >
            {/* Left Eye */}
            <div
              className="w-[26px] h-[30px] bg-white rounded-full relative flex items-center justify-center"
              style={{ boxShadow: 'inset 0 2px 4px rgba(6, 19, 33, 0.25)' }}
            >
              <div
                className="w-[11px] h-[13px] bg-[#061321] rounded-full relative transition-transform duration-75 ease-out"
                style={{
                  transform: `translate(${pupilOffset.x}px, ${pupilOffset.y}px)`
                }}
              >
                <span className="absolute top-0.5 right-0.5 w-[3.5px] h-[3.5px] rounded-full bg-white" />
              </div>
            </div>

            {/* Right Eye */}
            <div
              className="w-[26px] h-[30px] bg-white rounded-full relative flex items-center justify-center"
              style={{ boxShadow: 'inset 0 2px 4px rgba(6, 19, 33, 0.25)' }}
            >
              <div
                className="w-[11px] h-[13px] bg-[#061321] rounded-full relative transition-transform duration-75 ease-out"
                style={{
                  transform: `translate(${pupilOffset.x}px, ${pupilOffset.y}px)`
                }}
              >
                <span className="absolute top-0.5 right-0.5 w-[3.5px] h-[3.5px] rounded-full bg-white" />
              </div>
            </div>

            {/* Hands with Fingers covering eyes when hovering/typing hidden password */}
            <div className="absolute inset-0 flex justify-between px-1.5 pointer-events-none">
              <div
                className="relative w-10 h-11 rounded-t-2xl rounded-b-xl border-2 border-white/80 transition-transform duration-300 shadow-md flex justify-evenly items-start pt-1 px-1"
                style={{
                  background: 'linear-gradient(180deg, #EBF7FF 0%, #4C63FF 100%)',
                  transitionTimingFunction: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
                  transform: isCoveringEyes
                    ? 'translateY(19px) rotate(6deg)'
                    : 'translateY(90px) rotate(0deg)'
                }}
              >
                <span className="w-[2px] h-3.5 rounded-full bg-[#0038A8]/30" />
                <span className="w-[2px] h-4 rounded-full bg-[#0038A8]/30" />
                <span className="w-[2px] h-3.5 rounded-full bg-[#0038A8]/30" />
              </div>
              <div
                className="relative w-10 h-11 rounded-t-2xl rounded-b-xl border-2 border-white/80 transition-transform duration-300 shadow-md flex justify-evenly items-start pt-1 px-1"
                style={{
                  background: 'linear-gradient(180deg, #EBF7FF 0%, #4C63FF 100%)',
                  transitionTimingFunction: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
                  transform: isCoveringEyes
                    ? 'translateY(19px) rotate(-6deg)'
                    : 'translateY(90px) rotate(0deg)'
                }}
              >
                <span className="w-[2px] h-3.5 rounded-full bg-[#0038A8]/30" />
                <span className="w-[2px] h-4 rounded-full bg-[#0038A8]/30" />
                <span className="w-[2px] h-3.5 rounded-full bg-[#0038A8]/30" />
              </div>
            </div>
          </div>
        </div>

        {/* Auth Card with White Brand Cap & Royal Blue Welcome Section */}
        <div
          className="rounded-3xl border border-[#0038A8]/50 overflow-hidden text-white"
          style={{
            background:
              'linear-gradient(160deg, #0044C8 0%, #0038A8 55%, #00236E 100%)',
            boxShadow: '0 24px 60px rgba(0, 56, 168, 0.28)'
          }}
        >
          {/* Full-Width White Brand Header Cap */}
          <div className="bg-white px-6 py-4 flex items-center justify-center border-b border-blue-100">
            <img
              src="/assets/aistudio/WhatsApp_Image_2026-12-18_at_11.55.28_AM_81d21588.jpeg"
              alt="Taste Reading — Open a Book. Discover a New World."
              referrerPolicy="no-referrer"
              className="h-11 w-auto max-w-full object-contain"
            />
          </div>

          <div className="px-6 pt-5 pb-6">
            <h1 className="font-display text-[26px] font-semibold text-white tracking-tight leading-tight">
              {isSignUpMode ? 'Create your account' : 'Welcome back'}
            </h1>
            <p className="text-[13px] text-blue-100 mt-1 mb-4">
              {isSignUpMode
                ? 'Register to begin exploring the digital library'
                : 'Sign in to pick up where you left off'}
            </p>

          <form onSubmit={handleSubmit} noValidate>
            <div className="mb-3">
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (emailError) setEmailError('');
                }}
                placeholder="Email"
                autoComplete="email"
                aria-label="Email address"
                className="w-full h-11 px-3.5 rounded-xl bg-white border border-white/80 text-sm text-[#0B1020] placeholder-slate-400 outline-none transition focus:border-[#60A5FA] focus:ring-2 focus:ring-[#60A5FA]/35"
              />
              {emailError && (
                <p className="text-xs font-medium text-white bg-red-600/90 px-2.5 py-1 rounded-lg mt-1.5">
                  {emailError}
                </p>
              )}
            </div>

            <div className="mb-2">
              <div
                className="relative"
                onMouseEnter={() => {
                  setIsPasswordHovered(true);
                  if (!showPassword) playSound('bubble');
                }}
                onMouseLeave={() => setIsPasswordHovered(false)}
              >
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onFocus={() => setIsPasswordFocused(true)}
                  onBlur={() => setIsPasswordFocused(false)}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (passwordError) setPasswordError('');
                  }}
                  placeholder="Password"
                  autoComplete={
                    isSignUpMode ? 'new-password' : 'current-password'
                  }
                  aria-label="Password"
                  className="w-full h-11 pl-3.5 pr-11 rounded-xl bg-white border border-white/80 text-sm text-[#0B1020] placeholder-slate-400 outline-none transition focus:border-[#60A5FA] focus:ring-2 focus:ring-[#60A5FA]/35"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-slate-500 hover:text-[#0038A8] transition-colors cursor-pointer"
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
              {passwordError && (
                <p className="text-xs font-medium text-white bg-red-600/90 px-2.5 py-1 rounded-lg mt-1.5">
                  {passwordError}
                </p>
              )}
            </div>

            <div className="flex items-center justify-between text-xs text-blue-100 mt-2.5 mb-4">
              <label className="inline-flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-3.5 h-3.5 accent-[#F47B00] rounded"
                />
                <span>Remember me</span>
              </label>
              <button
                type="button"
                onClick={() => onToast('Password reset link dispatched.')}
                className="text-white font-semibold hover:underline cursor-pointer"
              >
                Forgot password?
              </button>
            </div>

            <button
              type="submit"
              data-sound="none"
              className="w-full h-11 rounded-xl font-semibold text-sm text-white bg-[#F47B00] hover:bg-[#DC6A00] cursor-pointer transition-all hover:-translate-y-0.5 shadow-lg shadow-black/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              {isSignUpMode ? 'Create account' : 'Sign in'}
            </button>
          </form>

          {/* Biometric Fingerprint Button */}
          <button
            type="button"
            onClick={handleFingerprintAuth}
            disabled={isScanningBio}
            className={`w-full h-[42px] mt-2.5 rounded-xl border text-[13px] font-semibold flex items-center justify-center gap-2 cursor-pointer transition-colors ${
              isScanningBio
                ? 'border-emerald-200 text-white bg-emerald-600/80 animate-bio-pulse'
                : 'border-white/45 bg-white/15 text-white hover:bg-white/25 hover:border-white'
            }`}
          >
            <Fingerprint size={17} />
            <span>
              {isScanningBio
                ? 'Scanning fingerprint...'
                : 'Sign in with Fingerprint'}
            </span>
          </button>

          {/* Divider */}
          <div className="flex items-center gap-2.5 text-blue-100 text-[11px] my-4">
            <span className="flex-1 h-px bg-white/30" />
            <span>or continue with</span>
            <span className="flex-1 h-px bg-white/30" />
          </div>

          {/* Social Buttons */}
          <div className="flex justify-center gap-3.5">
            <button
              type="button"
              onClick={() => handleSocialLogin('GitHub')}
              aria-label="Continue with GitHub"
              className="w-[42px] h-[42px] rounded-full bg-white/15 border border-white/40 text-white inline-flex items-center justify-center cursor-pointer transition-all hover:-translate-y-0.5 hover:bg-white hover:text-[#0038A8]"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 .5A12 12 0 0 0 8.2 23.9c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.6-4-1.6-.5-1.4-1.3-1.8-1.3-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.7-2.8 5.7-5.5 6 .4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5Z" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => handleSocialLogin('Google')}
              aria-label="Continue with Google"
              className="w-[42px] h-[42px] rounded-full bg-white/15 border border-white/40 text-white inline-flex items-center justify-center cursor-pointer transition-all hover:-translate-y-0.5 hover:bg-white hover:text-[#0038A8]"
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                <path d="M21.35 11.1h-9.17v2.73h6.51c-.33 3.81-3.5 5.44-6.5 5.44C8.36 19.27 5 16.25 5 12c0-4.1 3.2-7.27 7.2-7.27 3.09 0 4.9 1.97 4.9 1.97L19 4.72S16.56 2 12.1 2C6.42 2 2.03 6.8 2.03 12c0 5.05 4.13 10 10.22 10 5.35 0 9.25-3.67 9.25-9.09 0-1.15-.15-1.81-.15-1.81Z" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => handleSocialLogin('Apple')}
              aria-label="Continue with Apple"
              className="w-[42px] h-[42px] rounded-full bg-white/15 border border-white/40 text-white inline-flex items-center justify-center cursor-pointer transition-all hover:-translate-y-0.5 hover:bg-white hover:text-[#0038A8]"
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z" />
              </svg>
            </button>
          </div>

          <div className="text-center mt-4 text-[12.5px] text-blue-100">
            {isSignUpMode ? 'Already have an account? ' : "Don't have an account? "}
            <button
              type="button"
              onClick={() => setIsSignUpMode((prev) => !prev)}
              className="text-white font-semibold hover:underline cursor-pointer"
            >
              {isSignUpMode ? 'Sign in' : 'Create one'}
            </button>
          </div>
          </div>
        </div>
      </div>
    </section>
  );
};
