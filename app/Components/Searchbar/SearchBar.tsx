import React from 'react';
import { useTheme } from '../../Utils/Theme/ThemeProvider';

const SearchBar: React.FC = () => {
  const { theme } = useTheme();

  return (
    <input
      type="text"
      placeholder="Search courses..."
      style={{
        padding: '11px',
        margin: '0 10px',
        border: 'none',
        borderRadius: '5px',
        background: theme.background,
        color: theme.text,
      }}
    />
  );
};

export default SearchBar;
