import React from 'react';
import Link from 'next/link'; // Imported Next.js Link for faster, app-like routing
import { useTheme } from '../Theme/ThemeProvider';

const NavLinks: React.FC<{ toggleBlur: () => void }> = ({ toggleBlur }) => {
  const { theme } = useTheme();
  const isDark = theme.text === '#FFFFFF';
  const linkColor = isDark ? '#f3f4f6' : theme.text;

  return (
    <ul className="mb-0 hidden list-none items-center gap-1 md:flex lg:gap-2">
      <li>
        <Link 
          href="/admin/panel" 
          className="rounded-md px-3 py-1.5 text-sm font-medium no-underline transition-colors hover:bg-black/5 dark:hover:bg-white/10 lg:text-[15px]" 
          style={{ color: linkColor }}
        >
          Dashboard
        </Link>
      </li>
      <li>
        <Link 
          href="/chat" 
          className="rounded-md px-3 py-1.5 text-sm font-medium no-underline transition-colors hover:bg-black/5 dark:hover:bg-white/10 lg:text-[15px]" 
          style={{ color: linkColor }}
        >
          Chat
        </Link>
      </li>
      <li>
        <Link 
          href="#" 
          className="rounded-md px-3 py-1.5 text-sm font-medium no-underline transition-colors hover:bg-black/5 dark:hover:bg-white/10 lg:text-[15px]" 
          style={{ color: linkColor }}
        >
          About
        </Link>
      </li>
    </ul>
  );
};

export default NavLinks;