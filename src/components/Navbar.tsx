import React, { useState } from 'react';
import { BookOpen, Sparkles, Scale, Bookmark, Compass, User as UserIcon, Menu, X, LogIn, ChevronDown, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLibrary } from '../context/LibraryContext';
import { LexoraLogo } from './LexoraLogo';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenAuth: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab, onOpenAuth }) => {
  const { user, logout } = useAuth();
  const { items, compareList } = useLibrary();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home', icon: Sparkles },
    { id: 'find-books', label: 'Find Books', icon: Compass },
    { id: 'compare', label: 'Compare', icon: Scale, badge: compareList.length > 0 ? compareList.length : null },
    { id: 'library', label: 'My Library', icon: Bookmark, badge: items.length > 0 ? items.length : null },
    { id: 'reading-path', label: 'Reading Path', icon: BookOpen },
    { id: 'about', label: 'About', icon: CheckCircle2 }
  ];

  const handleNavClick = (tabId: string) => {
    setActiveTab(tabId);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 w-full px-4 sm:px-8 py-3.5 transition-all">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-6 py-2.5 rounded-2xl glass-panel border border-purple-500/20 shadow-2xl backdrop-blur-xl bg-[#0a0f1d]/85">
        {/* Brand Logo */}
        <button
          onClick={() => handleNavClick('home')}
          className="group focus:outline-none flex-shrink-0 transition-transform active:scale-95"
          id="btn-nav-logo"
          aria-label="LEXORA Home"
        >
          <div className="hidden sm:block">
            <LexoraLogo size="md" className="group-hover:scale-105" />
          </div>
          <div className="block sm:hidden">
            <LexoraLogo size="sm" className="group-hover:scale-105" />
          </div>
        </button>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 bg-[#12182b]/60 p-1 rounded-xl border border-slate-800/80">
          {navItems.map(item => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`relative px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all flex items-center gap-1.5 ${
                  isActive
                    ? 'text-white bg-purple-600/30 border border-purple-500/40 shadow-sm'
                    : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
                id={`nav-link-${item.id}`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-purple-300' : 'text-slate-400'}`} />
                <span>{item.label}</span>
                {item.badge !== null && item.badge !== undefined && (
                  <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono font-bold ${
                    isActive ? 'bg-purple-500 text-white' : 'bg-purple-900/60 text-purple-300 border border-purple-500/30'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Side Actions: Profile or Login */}
        <div className="flex items-center gap-3">
          {user ? (
            <div className="relative">
              <button
                onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
                className="flex items-center gap-2.5 px-3 py-1.5 rounded-xl bg-purple-950/40 hover:bg-purple-900/50 border border-purple-500/30 text-white transition-all text-sm group"
                id="btn-user-profile-menu"
              >
                <img
                  src={user.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'}
                  alt={user.name}
                  className="w-7 h-7 rounded-lg object-cover ring-1 ring-purple-400"
                />
                <span className="font-medium hidden sm:inline max-w-[110px] truncate">{user.name}</span>
                <ChevronDown className="w-3.5 h-3.5 text-purple-300 group-hover:translate-y-0.5 transition-transform" />
              </button>

              {/* Profile Dropdown */}
              {isProfileMenuOpen && (
                <div className="absolute right-0 mt-2 w-56 rounded-xl glass-panel border border-purple-500/30 shadow-2xl p-2 z-50 text-sm bg-[#0e1428]/95 backdrop-blur-xl">
                  <div className="px-3 py-2 border-b border-slate-800">
                    <p className="font-semibold text-white">{user.name}</p>
                    <p className="text-xs text-purple-300 truncate">{user.email}</p>
                    <span className="inline-block mt-1 text-[10px] px-2 py-0.5 rounded bg-purple-900/50 text-purple-200 border border-purple-700/50">
                      {user.preferredLevel} • {user.preferredPurpose}
                    </span>
                  </div>
                  <div className="py-1">
                    <button
                      onClick={() => {
                        setActiveTab('profile');
                        setIsProfileMenuOpen(false);
                      }}
                      className="w-full text-left px-3 py-2 rounded-lg text-slate-200 hover:bg-purple-600/20 hover:text-white flex items-center gap-2 transition"
                      id="dropdown-user-profile"
                    >
                      <UserIcon className="w-4 h-4 text-purple-400" />
                      Academic Profile
                    </button>
                    <button
                      onClick={() => {
                        setActiveTab('library');
                        setIsProfileMenuOpen(false);
                      }}
                      className="w-full text-left px-3 py-2 rounded-lg text-slate-200 hover:bg-purple-600/20 hover:text-white flex items-center gap-2 transition"
                      id="dropdown-user-library"
                    >
                      <Bookmark className="w-4 h-4 text-cyan-400" />
                      My Saved Books ({items.length})
                    </button>
                  </div>
                  <div className="pt-1 border-t border-slate-800">
                    <button
                      onClick={() => {
                        logout();
                        setIsProfileMenuOpen(false);
                      }}
                      className="w-full text-left px-3 py-2 rounded-lg text-red-400 hover:bg-red-950/40 flex items-center gap-2 transition"
                      id="dropdown-user-logout"
                    >
                      <LogIn className="w-4 h-4 rotate-180" />
                      Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <button
              onClick={onOpenAuth}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-medium text-sm shadow-lg shadow-purple-600/30 flex items-center gap-2 transition-all hover:scale-[1.02] active:scale-[0.98]"
              id="btn-open-login"
            >
              <LogIn className="w-4 h-4" />
              <span>Sign In / Demo</span>
            </button>
          )}

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 rounded-xl text-slate-300 hover:text-white bg-slate-800/60 border border-slate-700 focus:outline-none"
            id="btn-mobile-menu-toggle"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="md:hidden mt-2 p-4 rounded-2xl glass-panel border border-purple-500/30 shadow-2xl bg-[#090e1e]/95 backdrop-blur-2xl space-y-1 animate-in fade-in slide-in-from-top-2">
          {navItems.map(item => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-medium ${
                  isActive ? 'bg-purple-600/30 text-white border border-purple-500/40' : 'text-slate-300 hover:bg-white/5'
                }`}
                id={`mobile-nav-${item.id}`}
              >
                <div className="flex items-center gap-2.5">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-purple-300' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </div>
                {item.badge !== null && item.badge !== undefined && (
                  <span className="text-xs px-2 py-0.5 rounded-full bg-purple-500 text-white font-mono font-bold">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
          {!user && (
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenAuth();
              }}
              className="w-full mt-2 py-2.5 rounded-xl bg-purple-600 text-white text-sm font-medium flex items-center justify-center gap-2 shadow-lg shadow-purple-600/30"
              id="btn-mobile-login"
            >
              <LogIn className="w-4 h-4" />
              Sign In / Explore Demo
            </button>
          )}
        </div>
      )}
    </header>
  );
};
