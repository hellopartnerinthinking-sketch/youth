import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { href: '#home', label: 'Home' },
  { href: '#why-now', label: 'Why Now' },
  { href: '#program', label: 'Program' },
  { href: '#about', label: 'Credentials' },
  { href: '#explore', label: 'Explore' },
  { href: '#faq', label: 'FAQ' },
  { href: '#contact', label: 'Contact' },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#DDD0C3] bg-[#F5EFEA]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#home"
          className="text-base font-bold tracking-[0.06em] text-[#2C241E] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C6F56] rounded-sm sm:text-[17px]"
        >
          PARTNER IN THINKING
        </a>

        {/* Zone 2: Single-line Navigation Links */}
        <nav
          aria-label="주요 메뉴"
          className="hidden lg:flex items-center gap-5 text-[13px] font-medium text-[#5E4F44]"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 py-1 transition-colors duration-150 hover:text-[#2C241E] hover:underline hover:underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C6F56] rounded-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className="inline-flex min-h-[40px] items-center justify-center rounded-lg bg-[#2C241E] px-4 py-2 text-sm font-medium text-[#FAF6F2] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#43372E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C6F56] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5EFEA]"
          >
            문의하기
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? '메뉴 닫기' : '메뉴 열기'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#D4C5B6] bg-[#FAF6F2] text-[#2C241E] lg:hidden hover:bg-[#EAE0D5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C6F56]"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-[#DDD0C3] bg-[#FAF6F2] px-5 py-4 lg:hidden">
          <nav aria-label="모바일 메뉴" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium text-[#4A3D34] hover:bg-[#EAE0D5]/60 hover:text-[#2C241E]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
