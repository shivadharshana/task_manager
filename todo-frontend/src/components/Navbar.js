import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiSun, FiMoon, FiUser, FiLogOut, FiMenu } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';

function Navbar({ theme, toggleTheme }) {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const dropdownRef = useRef(null);

    const handleAuthClick = () => {
        if (user) {
            logout();
            setDropdownOpen(false);
            navigate('/login');
        } else {
            navigate('/login');
        }
    };

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setDropdownOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <nav className="navbar">
            <div className="navbar-container">
                {/* Logo/Brand */}
                <div className="nav-brand" onClick={() => navigate('/')}>

                    <span className="brand-text">Task Manager </span>
                </div>

                {/* Right side actions */}
                <div className="nav-actions">
                    {/* Theme Toggle */}
                    {/* <button
                        onClick={toggleTheme}
                        className="nav-btn theme-toggle"
                        title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
                    >
                        {theme === 'dark' ? (
                            <FiSun size={20} className="icon-sun" />
                        ) : (
                            <FiMoon size={20} className="icon-moon" />
                        )}
                    </button> */}

                    {/* User Menu Icon & Dropdown */}
                    {user ? (
                        <div className="user-dropdown-container" ref={dropdownRef}>
                            <button
                                onClick={() => setDropdownOpen(!dropdownOpen)}
                                className={`nav-btn menu-btn ${dropdownOpen ? 'active' : ''}`}
                                title="Menu"
                            >
                                <FiMenu size={24} />
                            </button>

                            {dropdownOpen && (
                                <div className="user-dropdown-menu glass-panel">
                                    <div className="dropdown-user-info">
                                        <div className="user-avatar">
                                            <FiUser size={20} />
                                        </div>
                                        <div className="user-details">
                                            <span className="user-name">{user.name}</span>
                                            <span className="user-status text-emerald-400">Online</span>
                                        </div>
                                    </div>
                                    <div className="dropdown-divider"></div>
                                    <button onClick={handleAuthClick} className="dropdown-item logout-btn-item">
                                        <FiLogOut size={18} />
                                        <span>Logout</span>
                                    </button>
                                </div>
                            )}
                        </div>
                    ) : (
                        <button onClick={handleAuthClick} className="nav-btn login-btn" title="Login">
                            <FiUser size={20} />
                            <span className="btn-text">Login</span>
                        </button>
                    )}
                </div>
            </div>
        </nav>
    );
}

export default Navbar;
