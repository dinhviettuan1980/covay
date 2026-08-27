import { useState } from 'react';
import {
  updateProfile,
  deleteUser,
  reauthenticateWithPopup,
  reauthenticateWithCredential,
  EmailAuthProvider,
  GoogleAuthProvider,
  FacebookAuthProvider,
  type AuthError,
} from 'firebase/auth';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { PrimaryButton, GhostButton } from './ui';

export default function ProfileModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { user } = useAuth();
  const { notify } = useToast();
  const [name, setName] = useState(user?.displayName || '');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [reauthPassword, setReauthPassword] = useState('');
  const [needsReauth, setNeedsReauth] = useState(false);

  if (!open || !user) return null;

  const close = () => { setError(''); setConfirmDelete(false); setNeedsReauth(false); setReauthPassword(''); onClose(); };

  const saveName = async () => {
    setError('');
    setBusy(true);
    try {
      await updateProfile(user, { displayName: name.trim() || null });
      notify('Đã cập nhật tên hiển thị.');
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  };

  const providerId = user.providerData[0]?.providerId;

  const reauth = async () => {
    if (providerId === 'google.com') return reauthenticateWithPopup(user, new GoogleAuthProvider());
    if (providerId === 'facebook.com') return reauthenticateWithPopup(user, new FacebookAuthProvider());
    if (!reauthPassword) throw new Error('Nhập mật khẩu để xác nhận');
    const cred = EmailAuthProvider.credential(user.email || '', reauthPassword);
    return reauthenticateWithCredential(user, cred);
  };

  const doDelete = async () => {
    setError('');
    setBusy(true);
    try {
      await deleteUser(user);
      notify('Đã xoá tài khoản.');
      close();
    } catch (err) {
      const code = (err as AuthError)?.code;
      if (code === 'auth/requires-recent-login') {
        setNeedsReauth(true);
        setError('Cần xác thực lại trước khi xoá tài khoản.');
      } else {
        setError((err as Error).message);
      }
    } finally {
      setBusy(false);
    }
  };

  const confirmReauthAndDelete = async () => {
    setError('');
    setBusy(true);
    try {
      await reauth();
      await deleteUser(user);
      notify('Đã xoá tài khoản.');
      close();
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      style={{ background: 'rgba(31,29,26,.45)', backdropFilter: 'blur(4px)' }}
      onClick={(e) => { if (e.target === e.currentTarget) close(); }}
    >
      <div className="relative w-full max-w-[360px] bg-surface border border-line rounded-2xl p-6">
        <button onClick={close} className="absolute top-[14px] right-4 bg-transparent border-none text-lg text-ink-faint cursor-pointer">×</button>
        <h2 className="font-serif text-lg mb-1">Hồ sơ</h2>
        <p className="text-xs text-ink-faint mb-[18px]">{user.email}</p>

        <label className="text-[11px] tracking-[.08em] text-ink-faint uppercase">Tên hiển thị</label>
        <input value={name} onChange={(e) => setName(e.target.value)} className="w-full mt-1 mb-3 px-3 py-[10px] rounded-[10px] border border-line bg-parchment text-sm outline-none" />
        <PrimaryButton onClick={saveName} disabled={busy} className="w-full text-center mb-6">Lưu thay đổi</PrimaryButton>

        {!confirmDelete ? (
          <button type="button" onClick={() => setConfirmDelete(true)} className="bg-transparent border-none text-xs cursor-pointer p-0" style={{ color: '#A9462F' }}>
            Xoá tài khoản
          </button>
        ) : (
          <div className="border border-err-border bg-err-bg rounded-xl p-3">
            <div className="text-[13px] text-err-text mb-2">Thao tác này không thể hoàn tác. Bạn chắc chắn?</div>
            {needsReauth && providerId === 'password' && (
              <input
                type="password"
                placeholder="Nhập lại mật khẩu"
                value={reauthPassword}
                onChange={(e) => setReauthPassword(e.target.value)}
                className="w-full mb-2 px-3 py-2 rounded-[8px] border border-line bg-parchment text-sm outline-none"
              />
            )}
            <div className="flex gap-2">
              <GhostButton onClick={() => setConfirmDelete(false)}>Huỷ</GhostButton>
              <PrimaryButton onClick={needsReauth ? confirmReauthAndDelete : doDelete} disabled={busy} className="!bg-[#A9462F]">
                Xoá vĩnh viễn
              </PrimaryButton>
            </div>
          </div>
        )}

        {error && <p className="text-[12px] mt-3" style={{ color: '#A9462F' }}>{error}</p>}
      </div>
    </div>
  );
}
