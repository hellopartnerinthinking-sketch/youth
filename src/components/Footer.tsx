interface FooterProps {
  onOpenAdmin: () => void;
}

export function Footer({ onOpenAdmin }: FooterProps) {
  return (
    <footer className="border-t border-[#DDD0C3] bg-[#EAE0D5]/60 py-12">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="text-base font-bold tracking-[0.06em] text-[#2C241E]">
              PARTNER IN THINKING
            </p>
            <p className="mt-1.5 text-sm text-[#5E4F44]">
              Partner In Thinking 청소년 코칭·멘토링 — 스스로 길을 만들어가는 Thinking Partner
            </p>
          </div>

          <nav aria-label="하단 메뉴" className="flex flex-wrap items-center gap-5 text-xs font-medium text-[#5E4F44] sm:text-sm">
            <a href="#home" className="hover:text-[#2C241E] whitespace-nowrap">
              Home
            </a>
            <a href="#why-now" className="hover:text-[#2C241E] whitespace-nowrap">
              Why Now
            </a>
            <a href="#program" className="hover:text-[#2C241E] whitespace-nowrap">
              Program
            </a>
            <a href="#about" className="hover:text-[#2C241E] whitespace-nowrap">
              Credentials
            </a>
            <a href="#explore" className="hover:text-[#2C241E] whitespace-nowrap">
              Explore
            </a>
            <a href="#faq" className="hover:text-[#2C241E] whitespace-nowrap">
              FAQ
            </a>
            <a href="#contact" className="hover:text-[#2C241E] whitespace-nowrap">
              Contact
            </a>
          </nav>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-3 border-t border-[#D8C9BA] pt-6 text-xs text-[#6E5C4E] sm:flex-row sm:items-center">
          <p>hello.partnerinthinking@gmail.com</p>
          <div className="flex items-center gap-4">
            <p className="tabular-nums">© 2026 PARTNER IN THINKING. All rights reserved.</p>
            <button
              type="button"
              onClick={onOpenAdmin}
              className="border-l border-[#CBBBA8] pl-4 text-xs font-medium text-[#7A5E48] transition-colors hover:text-[#2C241E] hover:underline whitespace-nowrap"
            >
              Admin
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
