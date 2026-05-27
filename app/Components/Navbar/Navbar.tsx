import React from 'react';
import UserAvatar from '../../Utils/Avatar';
import NavLinks from '../../Utils/NavLinks';
import { useTheme } from '../../Utils/Theme/ThemeProvider';
import SwitchTheme from '../../Utils/SwitchTheme';

interface NavbarP {
  toggleBlur: () => void;
}

const Navbar: React.FC<NavbarP> = ({ toggleBlur }) => {
  const { theme } = useTheme();
  const isDark = theme.text === '#FFFFFF';
  const navBg = isDark ? '#202123' : theme.primary;

  return (
    <nav 
      // FIX: Used precise pixel breakpoints to perfectly match MenuBtn.tsx
      className="h-[60px] w-full border-b pr-3 max-[1024px]:pl-14 min-[1025px]:px-4 transition-all duration-300" 
      style={{ background: navBg, color: theme.text, borderColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)' }}
    >
      <div className='mx-auto flex h-full w-full max-w-[1480px] items-center justify-between gap-3'>
        <a className="shrink-0 text-[20px] font-semibold tracking-tight no-underline sm:text-[22px]" href="" style={{ color: isDark ? '#f3f4f6' : theme.text }}>
          TantraSYNC
        </a>
        <div className="flex min-w-0 flex-1 items-center justify-between gap-3">
          <NavLinks toggleBlur={toggleBlur} />
          <div className="flex items-center gap-2 sm:gap-3">
            <SwitchTheme />
            <UserAvatar imageUrl="/profile.png" />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;