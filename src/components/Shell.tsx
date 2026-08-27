import { useState, type ReactNode } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { signOut } from 'firebase/auth';
import { auth } from '../firebase';
import { useAuth } from '../context/AuthContext';
import { useProgress } from '../hooks/useProgress';
import AuthModal from './AuthModal';
import ProfileModal from './ProfileModal';

const navItems: { label: string; match: string; to: string }[] = [
  { label: 'Học cờ', match: '/hoc', to: '/hoc' },
  { label: 'Bài tập', match: '/bai', to: '' },
  { label: 'Chơi cờ', match: '/choi', to: '/choi' },
  { label: 'Tiến độ', match: '/tien-do', to: '/tien-do' },
];

const bottomLabels: Record<string, string> = { 'Học cờ': 'Học', 'Bài tập': 'Bài tập', 'Chơi cờ': 'Chơi', 'Tiến độ': 'Tôi' };

export default function Shell({ children }: { children: ReactNode }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { nextLessonKey } = useProgress();
  const { user, loading } = useAuth();
  const [authOpen, setAuthOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const isActive = (match: string) => location.pathname === match || (match !== '/hoc' && match !== '/choi' && match !== '/tien-do' && location.pathname.startsWith(match));

  const go = (item: (typeof navItems)[number]) => {
    if (item.match === '/bai') navigate(`/bai/${nextLessonKey()}`);
    else navigate(item.to);
  };

  return (
    <div className="min-h-screen bg-parchment flex flex-col items-center">
      <div className="w-full max-w-[1240px] flex flex-col min-h-screen">
        <header className="flex items-center gap-7 px-[18px] md:px-[28px] py-4 border-b border-line bg-surface sticky top-0 z-20">
          <Link to="/" className="flex items-center gap-[10px] cursor-pointer">
            <div className="flex">
              <div className="w-4 h-4 rounded-full" style={{ background: 'radial-gradient(circle at 33% 28%, #5A554E, #16130F 62%)' }} />
              <div className="w-4 h-4 rounded-full -ml-[5px]" style={{ background: 'radial-gradient(circle at 33% 28%, #FFFFFF, #DED7C7 70%)', boxShadow: '0 0 0 1px rgba(0,0,0,.08)' }} />
            </div>
            <span className="font-serif text-[17px] tracking-[.04em] text-ink">Cờ Vây</span>
          </Link>

          <nav className="hidden sm:flex gap-1 ml-2">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => go(item)}
                className={`px-[14px] py-2 rounded-lg text-sm border-none cursor-pointer ${isActive(item.match) ? 'bg-jade-tint text-jade' : 'bg-transparent text-[#5B5449]'}`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="ml-auto relative">
            {!loading && (user ? (
              <>
                <button
                  onClick={() => setMenuOpen((v) => !v)}
                  className="flex items-center gap-2 pl-1 pr-3 py-[6px] rounded-full border border-line bg-parchment text-sm cursor-pointer"
                >
                  {user.photoURL ? (
                    <img src={user.photoURL} alt="" className="w-[26px] h-[26px] rounded-full object-cover" />
                  ) : (
                    <span className="w-[26px] h-[26px] rounded-full bg-jade text-surface flex items-center justify-center text-xs font-bold">
                      {(user.displayName || user.email || '?').trim().charAt(0).toUpperCase()}
                    </span>
                  )}
                  <span className="hidden sm:inline">{user.displayName || user.email}</span>
                </button>
                {menuOpen && (
                  <div className="absolute top-[44px] right-0 flex flex-col min-w-[160px] p-[6px] rounded-xl border border-line bg-surface z-30" style={{ boxShadow: '0 8px 24px rgba(70,45,15,.16)' }}>
                    <button onClick={() => { setProfileOpen(true); setMenuOpen(false); }} className="text-left px-[10px] py-2 rounded-lg text-sm bg-transparent border-none cursor-pointer hover:bg-jade-tint">Hồ sơ</button>
                    <button onClick={() => { signOut(auth); setMenuOpen(false); }} className="text-left px-[10px] py-2 rounded-lg text-sm bg-transparent border-none cursor-pointer hover:bg-jade-tint">Đăng xuất</button>
                  </div>
                )}
              </>
            ) : (
              <button onClick={() => setAuthOpen(true)} className="px-[14px] py-2 rounded-full border border-line bg-parchment text-sm cursor-pointer">
                Đăng nhập
              </button>
            ))}
          </div>
        </header>

        <AuthModal open={authOpen} onClose={() => setAuthOpen(false)} />
        <ProfileModal open={profileOpen} onClose={() => setProfileOpen(false)} />

        <main className="flex-1 px-[18px] pt-[22px] pb-[34px] md:px-10 md:pt-[46px] md:pb-[70px]">{children}</main>

        <div className="sm:hidden flex border-t border-line bg-surface sticky bottom-0 z-20">
          {navItems.map((item) => (
            <button
              key={item.label}
              onClick={() => go(item)}
              className="flex-1 flex flex-col items-center gap-[5px] py-[11px] pb-[13px] bg-transparent border-none cursor-pointer min-h-[56px]"
              style={{ color: isActive(item.match) ? '#2E6B54' : '#8A8172' }}
            >
              <span className="w-[9px] h-[9px] rounded-full" style={{ background: isActive(item.match) ? '#2E6B54' : '#D6CFC0' }} />
              <span className="text-[11px]">{bottomLabels[item.label]}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
