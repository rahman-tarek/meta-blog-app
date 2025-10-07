import React, { useState } from 'react';
import { useContext } from 'react';
import { CiDark } from "react-icons/ci";
import { MdDarkMode } from "react-icons/md";
import { ThemeContext } from '../context/ThemeContext';

const Theme = () => {
    const [isDarkMode, setIsDarkMode] = useState(false);
    const { isDark, setIsDark } = useContext(ThemeContext)

    const toggleTheme = () => {
        setIsDarkMode(!isDarkMode);
    }

    // Theme change
    const handleTheme = () => {
        setIsDark(isDarkMode)
    }
    return (
        <>
            <div>
                <div className='px-2 py-1 rounded-full bg-gray-200 cursor-pointer' onClick={toggleTheme}>
                    <button onClick={handleTheme}>{isDark ? <CiDark /> : <MdDarkMode />}</button>
                </div>
            </div>
        </>
    )
}

export default Theme