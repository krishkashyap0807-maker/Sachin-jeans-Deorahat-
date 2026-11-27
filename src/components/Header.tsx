import { useState, useRef, useEffect } from 'react';
import { ChevronDown, Menu, X, MessageCircle } from 'lucide-react';
import { CATEGORIES } from '../data/catalogue';
import { BRAND_LOGO_URL } from '../data/media';
import type { PageRoute } from '../utils/catalogueLogic';
import type { BusinessConfig } from '../config/businessConfig';
import { buildWhatsAppGeneralUrl } from '../utils/whatsapp';
import { toAppHref } from '../utils/navigation';

interface HeaderProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  config: BusinessConfig;
}

export function Header({ currentRoute, onNavigate, config }: HeaderProps) {
  const [collectionsOpen, setCollectionsOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const isCategoryRoute = CATEGORIES.some((c) => c.route === currentRoute);

  // Close menus on route change
  useEffect(() => {
    setCollectionsOpen(false);
    setMobileMenuOpen(false);
  }, [currentRoute]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (dropdownRef.current && !dropdownRef.current.contains(target)) {
        setCollectionsOpen(false);
      }
      if (headerRef.current && !headerRef.current.contains(target)) {
        setMobileMenuOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setCollectionsOpen(false);
        setMobileMenuOpen(false);
      }
    };
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    window.addEventListener('resize', handleResize);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const handleLinkClick = (route: PageRoute) => {
    setCollectionsOpen(false);
    setMobileMenuOpen(false);
    onNavigate(route);
  };

  const whatsappUrl = buildWhatsAppGeneralUrl(config.whatsappNumber, config.businessName);

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#DFD6C7]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Lockup */}
        <a
          href={toAppHref('/')}
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('/');
          }}
          className="flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A68142] rounded-sm"
        >
          <img
            src={BRAND_LOGO_URL}
            alt={`${config.businessName} Emblem`}
            referrerPolicy="no-referrer"
            className="w-9 h-9 md:w-10 md:h-10 rounded-full object-cover border border-[#C49B54]/60 shrink-0"
          />
          <span className="font-display text-lg md:text-xl font-semibold tracking-tight text-[#1B1917] whitespace-nowrap">
            {config.businessName}
          </span>
        </a>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#5A544E]"
        >
          <a
            href={toAppHref('/')}
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/');
            }}
            className={`whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#1B1917] ${
              currentRoute === '/'
                ? 'text-[#1B1917] border-b border-[#A68142]'
                : ''
            }`}
          >
            Home
          </a>

          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              aria-expanded={collectionsOpen}
              aria-haspopup="true"
              onClick={() => setCollectionsOpen((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#1B1917] cursor-pointer ${
                isCategoryRoute
                  ? 'text-[#1B1917] border-b border-[#A68142]'
                  : ''
              }`}
            >
              <span>Collections</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-150 ${
                  collectionsOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {collectionsOpen && (
              <div
                role="menu"
                aria-label="Showroom collections"
                className="absolute left-0 top-full mt-3 w-64 bg-white border border-[#DFD6C7] rounded-lg shadow-lg py-2 z-50"
              >
                {CATEGORIES.map((category) => (
                  <a
                    key={category.id}
                    href={toAppHref(category.route)}
                    role="menuitem"
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(category.route);
                    }}
                    className={`block px-4 py-2.5 text-sm transition-colors ${
                      currentRoute === category.route
                        ? 'bg-[#F2EDE4] text-[#1B1917] font-semibold'
                        : 'text-[#5A544E] hover:bg-[#FAF8F5] hover:text-[#1B1917]'
                    }`}
                  >
                    {category.title}
                  </a>
                ))}
              </div>
            )}
          </div>

          <a
            href={toAppHref('/about')}
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/about');
            }}
            className={`whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#1B1917] ${
              currentRoute === '/about'
                ? 'text-[#1B1917] border-b border-[#A68142]'
                : ''
            }`}
          >
            About Us
          </a>

          <a
            href={toAppHref('/contact')}
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/contact');
            }}
            className={`whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#1B1917] ${
              currentRoute === '/contact'
                ? 'text-[#1B1917] border-b border-[#A68142]'
                : ''
            }`}
          >
            Contact Us
          </a>
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Drawer Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold tracking-wide bg-[#1B1917] text-[#FAF8F5] rounded-md hover:bg-[#322E2A] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A68142]"
          >
            <MessageCircle className="w-3.5 h-3.5 text-[#D4AF6A]" aria-hidden="true" />
            <span>WhatsApp Enquiry</span>
          </a>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-[#DFD6C7] text-[#1B1917] hover:bg-[#F2EDE4] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-[#DFD6C7] bg-[#FAF8F5] px-4 py-5 max-h-[80vh] overflow-y-auto shadow-lg"
        >
          <div className="space-y-1">
            <a
              href={toAppHref('/')}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('/');
              }}
              className={`block px-3 py-2.5 rounded-md text-sm font-medium ${
                currentRoute === '/'
                  ? 'bg-[#F2EDE4] text-[#1B1917]'
                  : 'text-[#5A544E] hover:bg-[#F2EDE4]/60 hover:text-[#1B1917]'
              }`}
            >
              Home
            </a>
            <a
              href={toAppHref('/about')}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('/about');
              }}
              className={`block px-3 py-2.5 rounded-md text-sm font-medium ${
                currentRoute === '/about'
                  ? 'bg-[#F2EDE4] text-[#1B1917]'
                  : 'text-[#5A544E] hover:bg-[#F2EDE4]/60 hover:text-[#1B1917]'
              }`}
            >
              About Us
            </a>
            <a
              href={toAppHref('/contact')}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('/contact');
              }}
              className={`block px-3 py-2.5 rounded-md text-sm font-medium ${
                currentRoute === '/contact'
                  ? 'bg-[#F2EDE4] text-[#1B1917]'
                  : 'text-[#5A544E] hover:bg-[#F2EDE4]/60 hover:text-[#1B1917]'
              }`}
            >
              Contact Us
            </a>
          </div>

          <div className="mt-4 pt-4 border-t border-[#DFD6C7]">
            <p className="px-3 mb-2 text-xs font-semibold uppercase tracking-wider text-[#7D5D26]">
              Showroom Collections
            </p>
            <div className="grid grid-cols-1 gap-1">
              {CATEGORIES.map((category) => (
                <a
                  key={category.id}
                  href={toAppHref(category.route)}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(category.route);
                  }}
                  className={`block px-3 py-2.5 rounded-md text-sm ${
                    currentRoute === category.route
                      ? 'bg-[#F2EDE4] text-[#1B1917] font-semibold'
                      : 'text-[#5A544E] hover:bg-[#F2EDE4]/60 hover:text-[#1B1917]'
                  }`}
                >
                  {category.title}
                </a>
              ))}
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-[#DFD6C7] space-y-2.5">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full px-4 py-3 text-sm font-semibold bg-[#1B1917] text-[#FAF8F5] rounded-md"
            >
              <MessageCircle className="w-4 h-4 text-[#D4AF6A]" aria-hidden="true" />
              <span>Enquire on WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full px-4 py-2.5 text-xs font-medium border border-[#DFD6C7] text-[#5A544E] rounded-md hover:bg-[#F2EDE4] hover:text-[#1B1917] cursor-pointer"
            >
              Close Menu
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
