import React, { useState } from 'react'
import { Link, NavLink } from 'react-router'
import Search from './Search'
import Theme from './Theme'
import { IoReorderThreeOutline } from "react-icons/io5";
import { IoClose } from "react-icons/io5";


const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    }
    return (
        <>
            <nav className='bg-white shadow-md'>
                {/* Desktop */}
                <div className='container max-w-7xl mx-auto flex justify-between items-center py-4 px-2'>
                    {/* Logo */}
                    <div>
                        <Link to="/"><img src="/logo.png" alt="" /></Link>
                    </div>
                    {/* Menu */}
                    <div>
                        <ul className='hidden md:flex justify-between items-center gap-4'>
                            <li>
                                <NavLink
                                    to="/"
                                    className={({ isActive }) =>
                                        isActive ? "text-secondary" : "hover:text-secondary"
                                    }
                                >
                                    Home
                                </NavLink>
                            </li>
                            <li>
                                <NavLink
                                    to="/blogs"
                                    className={({ isActive }) =>
                                        isActive ? "text-secondary" : "hover:text-secondary"
                                    }
                                >
                                    Blogs
                                </NavLink>
                            </li>
                            <li>
                                <NavLink
                                    to="/about"
                                    className={({ isActive }) =>
                                        isActive ? "text-secondary" : "hover:text-secondary"
                                    }
                                >
                                    About
                                </NavLink>
                            </li>
                            <li>
                                <NavLink
                                    to="/contact"
                                    className={({ isActive }) =>
                                        isActive ? "text-secondary" : "hover:text-secondary"
                                    }
                                >
                                    Contact
                                </NavLink>
                            </li>
                        </ul>
                    </div>
                    {/* Search and Theme */}
                    <div className='hidden md:flex justify-between items-center gap-4'>
                        <Search />
                        <Theme />
                    </div>
                    {/* Menu for mobile */}
                    <div className='md:hidden'>
                        <button onClick={toggleMenu}>
                            {isMenuOpen ? <IoClose className='' /> : <IoReorderThreeOutline />}
                        </button>
                    </div>
                </div>
                {/* Mobile */}
                <div className='md:hidden'>
                    {isMenuOpen && (
                        <ul className='p-4 flex flex-col items-center gap-4'>
                            <li>
                                <NavLink
                                    to="/"
                                    className={({ isActive }) =>
                                        isActive ? "text-secondary" : "hover:text-secondary"
                                    }
                                >
                                    Home
                                </NavLink>
                            </li>
                            <li>
                                <NavLink
                                    to="/"
                                    className={({ isActive }) =>
                                        isActive ? "text-secondary" : "hover:text-secondary"
                                    }
                                >
                                    Blogs
                                </NavLink>
                            </li>
                            <li>
                                <NavLink
                                    to="/"
                                    className={({ isActive }) =>
                                        isActive ? "text-secondary" : "hover:text-secondary"
                                    }
                                >
                                    About
                                </NavLink>
                            </li>
                            <li>
                                <NavLink
                                    to="/"
                                    className={({ isActive }) =>
                                        isActive ? "text-secondary" : "hover:text-secondary"
                                    }
                                >
                                    Contact
                                </NavLink>
                            </li>
                            <Search />
                        </ul>
                    )}
                </div>
            </nav>
        </>
    )
}

export default Header