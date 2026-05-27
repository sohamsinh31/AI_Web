import { useState } from "react";
import { useTheme } from "../Theme/ThemeProvider";
import { FaSun, FaMoon } from "react-icons/fa";
import "./styles.css"

export const SwitchTheme: React.FC = () => {
    const { theme, toggleTheme } = useTheme();
    const [isChecked, setIsChecked] = useState(false);

    const handleToggle = () => {
        setIsChecked(!isChecked);
        toggleTheme(); // Call your theme toggle function here
    };

    return (
        <div
            className={`theme-switch ${isChecked ? 'light' : 'dark'}`}
            onClick={handleToggle}
        >
            <input className='nav-item' type="checkbox" checked={isChecked} readOnly />
            <div className="icon-container">
                <FaMoon className="moon-icon" />
                <FaSun color="yellow" className="sun-icon" />
            </div>
        </div>
    )
}