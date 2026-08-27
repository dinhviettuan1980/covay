import { useState } from 'react';
import {
  GoogleAuthProvider,
  FacebookAuthProvider,
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  type AuthError,
} from 'firebase/auth';
import { auth } from '../firebase';
import { PrimaryButton } from './ui';
import { useToast } from '../context/ToastContext';

function mapError(err: unknown): string {
  const code = (err as AuthError)?.code;
  if (code === 'auth/invalid-email') return 'Email không hợp lệ';
  if (code === 'auth/weak-password') return 'Mật khẩu tối thiểu 6 ký tự';
  if (code === 'auth/wrong-password' || code === 'auth/invalid-credential') return 'Sai email hoặc mật khẩu';
  if (code === 'auth/email-already-in-use') return 'Email đã được dùng với mật khẩu khác';
  if (code === 'auth/unauthorized-domain') return 'Domain này chưa được cấp phép trong Firebase Console.';
  return (err as Error)?.message || 'Đăng nhập thất bại';
}

export default function AuthModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { notify } = useToast();
  const [mode, setMode] = useState<'login' | 'forgot'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  if (!open) return null;

  const reset = () => { setMode('login'); setEmail(''); setPassword(''); setError(''); setBusy(false); };
  const close = () => { reset(); onClose(); };

  const submitLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email || !password) { setError('Nhập email và mật khẩu'); return; }
    setBusy(true);
    try {
      try {
        await signInWithEmailAndPassword(auth, email, password);
      } catch (err) {
        const code = (err as AuthError)?.code;
        if (code === 'auth/user-not-found' || code === 'auth/invalid-credential') {
          await createUserWithEmailAndPassword(auth, email, password);
        } else {
          throw err;
        }
      }
      close();
    } catch (err) {
      setError(mapError(err));
    } finally {
      setBusy(false);
    }
  };

  const submitForgot = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email) { setError('Nhập email để nhận link đặt lại mật khẩu'); return; }
    setBusy(true);
    try {
      await sendPasswordResetEmail(auth, email);
      notify(`Đã gửi email đặt lại mật khẩu tới ${email}`);
      close();
    } catch (err) {
      setError(mapError(err));
    } finally {
      setBusy(false);
    }
  };

  const social = async (provider: GoogleAuthProvider | FacebookAuthProvider) => {
    setError('');
    try {
      await signInWithPopup(auth, provider);
      close();
    } catch (err) {
      const code = (err as AuthError)?.code;
      if (code === 'auth/popup-closed-by-user') return;
      setError(mapError(err));
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      style={{ background: 'rgba(31,29,26,.45)', backdropFilter: 'blur(4px)' }}
      onClick={(e) => { if (e.target === e.currentTarget) close(); }}
    >
      <div className="relative w-full max-w-[340px] bg-surface border border-line rounded-2xl p-6">
        <button onClick={close} className="absolute top-[14px] right-4 bg-transparent border-none text-lg text-ink-faint cursor-pointer">×</button>

        {mode === 'login' ? (
          <>
            <h2 className="font-serif text-lg mb-1">Đăng nhập</h2>
            <p className="text-xs text-ink-faint mb-[18px]">Dùng chung cho cả hệ sinh thái tuandv.id.vn.</p>

            <button type="button" onClick={() => social(new GoogleAuthProvider())} className="w-full mb-2 px-3 py-[9px] rounded-[10px] border border-line bg-parchment text-sm font-semibold cursor-pointer">
              Tiếp tục với Google
            </button>
            <button type="button" onClick={() => social(new FacebookAuthProvider())} className="w-full mb-2 px-3 py-[9px] rounded-[10px] border border-line bg-parchment text-sm font-semibold cursor-pointer">
              📘 Tiếp tục với Facebook
            </button>

            <div className="flex items-center gap-[10px] my-4 text-[11px] uppercase tracking-[.04em] text-ink-faint">
              <div className="flex-1 h-px bg-line" />hoặc<div className="flex-1 h-px bg-line" />
            </div>

            <form onSubmit={submitLogin}>
              <input type="email" placeholder="Email" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-3 py-[10px] mb-2 rounded-[10px] border border-line bg-parchment text-sm outline-none" />
              <input type="password" placeholder="Mật khẩu" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full px-3 py-[10px] mb-2 rounded-[10px] border border-line bg-parchment text-sm outline-none" />
              {error && <p className="text-[12px] mb-2" style={{ color: '#A9462F' }}>{error}</p>}
              <PrimaryButton type="submit" disabled={busy} className="w-full text-center">Đăng nhập / Đăng ký</PrimaryButton>
            </form>

            <button type="button" onClick={() => { setMode('forgot'); setError(''); }} className="mt-3 bg-transparent border-none text-jade text-xs cursor-pointer p-0">
              Quên mật khẩu?
            </button>
          </>
        ) : (
          <>
            <h2 className="font-serif text-lg mb-1">Quên mật khẩu</h2>
            <p className="text-xs text-ink-faint mb-[18px]">Nhập email đã đăng ký, chúng tôi sẽ gửi link đặt lại mật khẩu.</p>
            <form onSubmit={submitForgot}>
              <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-3 py-[10px] mb-2 rounded-[10px] border border-line bg-parchment text-sm outline-none" />
              {error && <p className="text-[12px] mb-2" style={{ color: '#A9462F' }}>{error}</p>}
              <PrimaryButton type="submit" disabled={busy} className="w-full text-center">Gửi email đặt lại mật khẩu</PrimaryButton>
            </form>
            <button type="button" onClick={() => { setMode('login'); setError(''); }} className="mt-3 bg-transparent border-none text-jade text-xs cursor-pointer p-0">
              ← Quay lại đăng nhập
            </button>
          </>
        )}
      </div>
    </div>
  );
}
