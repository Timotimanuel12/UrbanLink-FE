import React, { useState, useEffect, useRef } from 'react';
// Import useLocation to detect the current page
import { Link, useLocation } from 'react-router-dom';

// --- SVG Icon Components ---
// 'isSolid' prop will determine the color
const Logo = ({ isSolid }) => (
  <div className="flex items-center space-x-2 cursor-pointer">
    <a 
      href='/' 
      className={`text-2xl font-bold transition-colors duration-300 ${isSolid ? 'text-gray-800' : 'text-white'}`}
    >
      Urbanlink.
    </a>
  </div>
);

const MenuIcon = ({ className }) => (
    <svg className={`w-6 h-6 ${className}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16"></path></svg>
);

const CloseIcon = ({ className }) => (
    <svg className={`w-6 h-6 ${className}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"></path></svg>
);

const ChevronDownIcon = ({ isOpen, isSolid }) => (
    <svg 
      className={`w-4 h-4 ml-1 transition-transform duration-300 ${isOpen ? 'transform rotate-180' : ''} ${isSolid ? 'text-gray-700' : 'text-white'} group-hover:text-blue-600`} 
      fill="none" 
      stroke="currentColor" 
      viewBox="0 0 24 24" 
      xmlns="http://www.w3.org/2000/svg"
    >
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7"></path>
    </svg>
);

// --- Reusable DropdownLink Component ---
const DropdownLink = ({ children, items, isSolid }) => {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [dropdownRef]);

    return (
        <div className="relative group" ref={dropdownRef}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className={`text-sm font-medium flex items-center focus:outline-none transition-colors duration-300 ${isSolid ? 'text-gray-700' : 'text-white'} hover:text-blue-600`}
            >
                {children}
                <ChevronDownIcon isOpen={isOpen} isSolid={isSolid} />
            </button>
            <div className={`absolute top-full left-1/2 -translate-x-1/2 mt-2 w-48 bg-white rounded-lg shadow-xl transition-all duration-300 ease-in-out ${isOpen ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform -translate-y-2 pointer-events-none'}`}>
                <div className="py-2">
                    {items.map(item => (
                        <a href={item.href} key={item.name} className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-blue-600">
                            {item.name}
                        </a>
                    ))}
                </div>
            </div>
        </div>
    );
};


// --- The Main Navbar Component ---
const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    
    const location = useLocation();
    // Check if the current path is exactly '/' (homepage)
    const isHomePage = location.pathname === '/';

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        
        // Only add scroll listener on the homepage
        if (isHomePage) {
            window.addEventListener('scroll', handleScroll);
            handleScroll(); // Check initial state
        }

        // Cleanup listener
        return () => {
            if (isHomePage) {
                window.removeEventListener('scroll', handleScroll);
            }
        };
    }, [isHomePage]); 

    // Navbar is solid if scrolled (on homepage) OR if NOT on homepage
    const isSolid = isScrolled || !isHomePage;

    // Use 'fixed' for homepage (transparent overlay)
    // Use 'sticky' for all other pages (takes up space, doesn't hide content)
    const positionClass = isHomePage ? 'fixed' : 'sticky';
    
    const tipeItems = [
        { name: 'Rumah', href: '#' },
        { name: 'Apartemen', href: '#' },
        { name: 'Tanah', href: '#' },
        { name: 'Ruko', href: '#' },
    ];
    const lokasiItems = [
        { name: 'Jakarta Selatan', href: '#' },
        { name: 'Jakarta Timur', href: '#' },
        { name: 'Jakarta Utara', href: '#' },
        { name: 'Jakarta Barat', href: '#' },
        { name: 'Jakarta Pusat', href: '#' },
        { name: 'Kota Tangerang', href: '#' },
        { name: 'Kabupaten Tangerang', href: '#' },
        { name: 'Tangerang Selatan', href: '#' },
        { name: 'Bekasi', href: '#' },
        { name: 'Cibubur', href: '#' },
        { name: 'Bogor', href: '#' },
        { name: 'Depok', href: '#' },
    ];

    return (
        <header 
            // Apply 'fixed' or 'sticky' based on the page
            className={`${positionClass} top-0 left-0 w-full z-50 transition-all duration-300 ease-in-out ${isSolid ? 'bg-white shadow-md py-4' : 'bg-transparent py-6'}`}
        >
            <div className="container mx-auto px-6 flex justify-between items-center">
                <Logo isSolid={isSolid} />

                {/* Desktop Navigation */}
                <nav className="hidden md:flex items-center space-x-8">
                    <a href="/property" className={`group text-sm font-medium transition-colors duration-300 ${isSolid ? 'text-gray-700' : 'text-white'} hover:text-blue-600`}>
                        Property
                        <span className="block max-w-0 group-hover:max-w-full transition-all duration-500 h-0.5 bg-blue-600"></span>
                    </a>
                    <DropdownLink items={tipeItems} isSolid={isSolid}>Tipe</DropdownLink>
                    <DropdownLink items={lokasiItems} isSolid={isSolid}>Lokasi</DropdownLink>
                    <a href="/KPR" className={`group text-sm font-medium transition-colors duration-300 ${isSolid ? 'text-gray-700' : 'text-white'} hover:text-blue-600`}>
                        KPR
                        <span className="block max-w-0 group-hover:max-w-full transition-all duration-500 h-0.5 bg-blue-600"></span>
                    </a>
                    <a href="/jualrumah" className={`group text-sm font-medium transition-colors duration-300 ${isSolid ? 'text-gray-700' : 'text-white'} hover:text-blue-600`}>
                        Jual Propertimu 
                        <span className="block max-w-0 group-hover:max-w-full transition-all duration-500 h-0.5 bg-blue-600"></span>
                    </a>
                     <a href="#" className={`group text-sm font-medium transition-colors duration-300 ${isSolid ? 'text-gray-700' : 'text-white'} hover:text-blue-600`}>
                        Kontak Kami
                        <span className="block max-w-0 group-hover:max-w-full transition-all duration-500 h-0.5 bg-blue-600"></span>
                    </a>
                </nav>

                {/* Mobile Menu Button */}
                <div className="md:hidden">
                    <button onClick={() => setIsMenuOpen(!isMenuOpen)} className={`focus:outline-none transition-colors duration-300 ${isSolid ? 'text-gray-800' : 'text-white'}`}>
                        {isMenuOpen ? <CloseIcon /> : <MenuIcon />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <div className={`absolute top-full left-0 w-full bg-white shadow-lg md:hidden transition-all duration-300 ease-in-out overflow-hidden ${isMenuOpen ? 'max-h-96' : 'max-h-0'}`}>
                <div className="container mx-auto px-6 py-4 flex flex-col space-y-4">
                    <Link to="/property" className="text-sm font-medium text-gray-700 hover:text-blue-600">Property</Link>
                    <Link to="#" className="text-sm font-medium text-gray-700 hover:text-blue-600">Tipe</Link>
                    <Link to="#" className="text-sm font-medium text-gray-700 hover:text-blue-600">Lokasi</Link>
                    <Link to="/KPR" className="text-sm font-medium text-gray-700 hover:text-blue-600">KPR</Link>
                    <Link to="/jualrumah" className="text-sm font-medium text-gray-700 hover:text-blue-600">Jual Propertimu</Link>
                    <Link to="#" className="text-sm font-medium text-gray-700 hover:text-blue-600">Form Join Agen</Link>
                    <Link to="#" className="text-sm font-medium text-gray-700 hover:text-blue-600">Kontak Kami</Link>
                </div>
            </div>
        </header>
    );
};

export default Navbar;