import { useState, useEffect } from "react";
import { Menu, X, PhoneCall } from "lucide-react";

interface NavbarProps {
  onBudgetRequest: () => void;
}

export default function Navbar({ onBudgetRequest }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Início", href: "#inicio" },
    { label: "Sobre Nós", href: "#sobre-nos" },
    { label: "Serviços", href: "#servicos" },
    { label: "Processo", href: "#processo" },
    { label: "Portfólio", href: "#portfolio" },
    { label: "Contactos", href: "#contacto" },
  ];

  const handleLinkClick = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <header
        id="navbar"
        className={`fixed top-0 left-0 right-0 z-40 bg-white transition-all duration-300 ${
          isScrolled
            ? "shadow-[0_4px_20px_rgba(30,159,212,0.15)] py-3"
            : "shadow-[0_2px_20px_rgba(30,159,212,0.06)] py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a href="#inicio" className="flex items-center gap-3 group" id="nav-logo">
              <div className="relative w-10 h-10 flex items-center justify-center bg-azul-principal/5 rounded-lg p-1 transition-all duration-300 group-hover:bg-azul-principal/10">
                <svg
                  viewBox="0 0 100 100"
                  className="w-full h-full text-azul-principal fill-current"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <polygon points="50,15 15,85 85,85" />
                  <polygon points="50,38 30,78 70,78" fill="#FFFFFF" />
                  <polygon points="50,55 40,75 60,75" fill="#0D7EB5" />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold tracking-tight text-[#0A5C8A] font-heading group-hover:text-azul-principal transition-colors duration-200">
                  ARCON <span className="text-[#1E9FD4]">ENGENHARIA</span>
                </span>
                <span className="text-[10px] tracking-[0.3em] uppercase text-cinza-medio font-semibold font-subtitle-style -mt-0.5">
                  Moçambique
                </span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8" id="desktop-nav">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm font-subtitle-style font-semibold text-cinza-texto hover:text-azul-principal transition-all duration-200 relative py-1 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 hover:after:w-full after:bg-azul-principal after:transition-all after:duration-300"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* CTA Button */}
            <div className="hidden lg:flex items-center gap-4">
              <a
                href="tel:+258835337934"
                className="flex items-center gap-2 text-sm font-semibold text-azul-escuro hover:text-azul-principal transition-colors p-2"
              >
                <PhoneCall className="w-4 h-4 text-azul-principal" />
                <span>+258 83 533 7934</span>
              </a>
              <button
                id="cta-orçamento"
                onClick={onBudgetRequest}
                className="cursor-pointer bg-[#1E9FD4] hover:bg-[#0A5C8A] text-white font-subtitle-style font-semibold text-sm px-6 py-2.5 rounded-full shadow-sm hover:shadow-md transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0"
              >
                Solicitar Orçamento
              </button>
            </div>

            {/* Mobile Menu Toggle Button */}
            <div className="flex md:hidden items-center gap-3">
              <button
                onClick={onBudgetRequest}
                className="bg-azul-principal text-white p-2.5 rounded-lg text-xs font-semibold cursor-pointer block lg:hidden"
              >
                Orçamento
              </button>
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 text-azul-principal hover:text-azul-medio focus:outline-none cursor-pointer"
                aria-label="Alternar menu"
              >
                {isMobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
              </button>
            </div>
          </div>
        </div>

        {/* Decorative 3px bottom line requested in instructions */}
        <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r from-azul-claro via-azul-principal to-azul-escuro opacity-90" />
      </header>

      {/* Mobile Drawer (Menú Hambúrguer) */}
      <div
        className={`fixed inset-0 z-30 bg-black/50 transition-all duration-300 md:hidden ${
          isMobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setIsMobileMenuOpen(false)}
      >
        <div
          className={`absolute right-0 top-0 bottom-0 w-72 bg-white p-6 shadow-2xl flex flex-col transition-transform duration-300 ${
            isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-100">
            <span className="text-lg font-bold text-azul-escuro font-heading">Menu de Navegação</span>
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="p-1 text-gray-400 hover:text-gray-600 focus:outline-none cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="flex flex-col gap-5 flex-grow">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="text-base font-semibold text-cinza-texto hover:text-azul-principal p-2 rounded-lg hover:bg-azul-principal/5 transition-all"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="mt-auto pt-6 border-t border-gray-100 flex flex-col gap-4">
            <a
              href="tel:+258835337934"
              className="flex items-center gap-3 text-sm font-semibold text-cinza-texto hover:text-azul-principal p-2"
            >
              <PhoneCall className="w-5 h-5 text-azul-principal" />
              <span>+258 83 533 7934</span>
            </a>
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                onBudgetRequest();
              }}
              className="w-full bg-[#1E9FD4] hover:bg-[#0A5C8A] text-white font-semibold py-3 rounded-full text-center shadow-sm transition-all cursor-pointer"
            >
              Solicitar Orçamento
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
