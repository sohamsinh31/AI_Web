"use client"

import React, { useEffect, useRef, useState } from 'react';
import { useTheme } from '../Theme/ThemeProvider';
import { clearAuthSession } from '@/app/Utils/auth';
import './nav.css';


const UserAvatar: React.FC<{ imageUrl: string }> = ({ imageUrl }) => {
  const { theme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  const handleLogout = () => {
    clearAuthSession();
    window.location.href = "/login";
  };

  return (
    <div className="dropdownn" ref={menuRef}>
      <button
        className="avatar-toggle"
        type="button"
        onClick={toggleDropdown}
      >
        <img
          width={38}
          height={38}
          src={imageUrl}
          alt="User Avatar"
          style={{ borderRadius: '50%', margin: '0 4px', border: `2px solid ${theme.accent}` }}
        />
      </button>
      <div className={`dropdownn-menu ${isOpen ? 'show' : ''}`} style={{ background: theme.background, color: theme.text }}>
        <button className="dropdownn-item" type="button">Settings</button>
        <button className="dropdownn-item" type="button">Edit Profile</button>
        <button className="dropdownn-item" type="button" onClick={handleLogout}>Log Out</button>
      </div>
    </div>
  );
};

export default UserAvatar;
