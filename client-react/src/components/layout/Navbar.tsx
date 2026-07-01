'use client';

import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { useLazyGetMeQuery } from '@/store/features/auth/authApi';
import { useGetMyDonorProfileQuery } from '@/store/features/donor/donorApi';
import { setUser } from '@/store/features/auth/authSlice';
import logo from "../../../public/images/logo.png";

const Navbar = () => {
  const location = useLocation();
  const pathname = location.pathname;
  const dispatch = useAppDispatch();
  const { accessToken, user, isHydrated } = useAppSelector((state) => state.auth);
  const [getMe] = useLazyGetMeQuery();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const hasSession = isHydrated && Boolean(accessToken);
  const { data: donorProfile } = useGetMyDonorProfileQuery(undefined, {
    skip: !hasSession || user?.role === 'admin',
  });

  useEffect(() => {
    let isMounted = true;

    const hydrateUser = async () => {
      if (!isHydrated) {
        return;
      }

      if (accessToken && !user) {
        try {
          const me = await getMe().unwrap();
          if (isMounted) {
            dispatch(setUser(me));
          }
        } catch {
          if (isMounted) {
            dispatch(setUser(null));
          }
        }
      }

      if (!accessToken && user) {
        dispatch(setUser(null));
      }
    };

    hydrateUser();

    return () => {
      isMounted = false;
    };
  }, [accessToken, user, getMe, dispatch, isHydrated]);

  // Detect scroll for glass effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 8);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Auto close mobile menu on route change
  const prevPathname = useRef(pathname);
  useEffect(() => {
    if (prevPathname.current !== pathname) {
      prevPathname.current = pathname;
      queueMicrotask(() => setIsMobileMenuOpen(false));
    }
  }, [pathname]);

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
    { href: '/campaigns', label: 'Campaigns' },
    { href: '/donor', label: 'Donor' },
    { href: '/faq', label: 'FAQ' },
    { href: '/contact', label: 'Contact' },
  ];

  const isActive = (href: string) =>
    href === '/' ? pathname === href : pathname?.startsWith(href);

  const profileHref = user?.role === 'admin' ? '/admin/overview' : '/donor-dashboard/profile';

  return (
    <nav
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/75 backdrop-blur-xl border-b border-slate-200/50 shadow-[0_8px_32px_rgba(0,0,0,0.08)]'
          : 'bg-white/70 backdrop-blur-md'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Logo with Animation */}
        <motion.div
          whileHover={{ scale: 1.04 }}
          transition={{ type: 'spring', stiffness: 160, damping: 18 }}
        >
          <Link
            to="/"
            className="flex items-center gap-2 transition-all duration-300 hover:opacity-80"
          >
            <img
              alt="Blood Logo"
              src={logo}
              style={{ width: '120px', height: '40px' }}
              className="h-10 w-auto object-contain"
            />
          </Link>
        </motion.div>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <motion.div key={link.href} whileHover={{ scale: 1.02 }} transition={{ type: "spring", stiffness: 140, damping: 18 }}>
              <Link
                to={link.href}
                className={`relative px-4 py-2 text-sm font-semibold tracking-tight rounded-lg group
                  ${
                    isActive(link.href)
                      ? 'text-red-600 bg-red-50'
                      : 'text-slate-700 hover:text-red-600 hover:bg-red-50/50'
                  } transition-all duration-500 ease-out`}
              >
                {link.label}
                {isActive(link.href) && (
                  <motion.div
                    layoutId="navIndicator"
                    className="absolute bottom-0 left-4 right-4 h-1 bg-gradient-to-r from-red-600 to-red-500 rounded-t-full"
                    transition={{ type: "spring", stiffness: 160, damping: 22, bounce: 0.12 }}
                  />
                )}
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Auth Buttons */}
        <div className="hidden lg:flex items-center gap-3">
          {hasSession ? (
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 160, damping: 20 }}
            >
              <Link
                to={profileHref}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 
                  rounded-xl font-semibold text-sm
                  text-white bg-gradient-to-r from-red-600 to-red-700
                  hover:from-red-700 hover:to-red-800
                  shadow-lg hover:shadow-2xl hover:-translate-y-1
                  transition-all duration-500 ease-out"
              >
                {donorProfile?.image ? (
                  <img
                    src={donorProfile.image}
                    alt={user?.name ?? 'User'}
                    style={{ width: '24px', height: '24px' }}
                    className="w-6 h-6 rounded-full object-cover border border-white/30"
                  />
                ) : (
                  <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-xs font-bold text-white">
                    {user?.name?.charAt(0).toUpperCase() ?? 'U'}
                  </div>
                )}
                <span className="text-sm hidden sm:inline">{user?.name ?? 'Profile'}</span>
              </Link>
            </motion.div>
          ) : (
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 160, damping: 20 }}
            >
              <Link
                to="/login"
                className="inline-flex items-center justify-center px-6 py-2.5 
                  rounded-xl font-semibold text-sm
                  text-red-600 
                  border-2 border-red-600/30
                  bg-white/50 backdrop-blur-sm
                  hover:bg-red-50/80
                  hover:border-red-600/60
                  hover:shadow-lg hover:-translate-y-1
                  transition-all duration-500 ease-out"
              >
                Login
              </Link>
            </motion.div>
          )}
        </div>

        {/* Mobile Toggle */}
        <motion.button
          whileTap={{ scale: 0.9 }}
          whileHover={{ scale: 1.08 }}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="lg:hidden p-2 rounded-lg bg-gradient-to-br from-red-50 to-orange-50 text-red-600 hover:from-red-100 hover:to-orange-100 shadow-md hover:shadow-lg transition-smooth"
          aria-label="Toggle Menu"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </motion.button>
      </div>

      {/* Mobile Menu */}
      <motion.div
        initial={false}
        animate={isMobileMenuOpen ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
        transition={{ type: "spring", stiffness: 140, damping: 18, ease: "easeInOut" }}
        className="lg:hidden overflow-hidden border-t border-slate-200/50"
      >
        <div className="px-4 sm:px-6 py-6 bg-gradient-to-b from-white via-slate-50 to-white space-y-2">
          
          {navLinks.map((link, index) => (
            <motion.div
              key={link.href}
              initial={{ opacity: 0, x: -20 }}
              animate={isMobileMenuOpen ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
              transition={{ delay: index * 0.05 }}
            >
              <Link
                to={link.href}
                className={`block px-4 py-3 rounded-lg font-semibold transition-all duration-300
                  ${
                    isActive(link.href)
                      ? 'text-white bg-gradient-to-r from-red-600 to-red-700 shadow-md'
                      : 'text-slate-700 hover:bg-red-50/80'
                  }`}
              >
                {link.label}
              </Link>
            </motion.div>
          ))}

          <div className="flex flex-col gap-3 pt-4 border-t border-slate-200 mt-4">
            {hasSession ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={isMobileMenuOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                transition={{ delay: 0.2 }}
              >
                <Link
                  to={profileHref}
                  className="w-full text-center py-3 rounded-xl
                    font-semibold text-white bg-gradient-to-r from-red-600 to-red-700
                    hover:from-red-700 hover:to-red-800
                    shadow-md hover:shadow-lg
                    transition-all duration-300
                    active:scale-95"
                >
                  Profile
                </Link>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={isMobileMenuOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                transition={{ delay: 0.2 }}
              >
                <Link
                  to="/login"
                  className="w-full text-center py-3 rounded-xl 
                    font-semibold text-red-600
                    border-2 border-red-600/40
                    bg-red-50/50 backdrop-blur-sm
                    hover:bg-red-100/60
                    hover:border-red-600/70
                    transition-all duration-300
                    active:scale-95"
                >
                  Login
                </Link>
              </motion.div>
            )}
          </div>
        </div>
      </motion.div>
    </nav>
  );
};

export default Navbar;