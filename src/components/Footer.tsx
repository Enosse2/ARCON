import { Instagram, MapPin, Phone, Mail, Clock } from "lucide-react";

export default function Footer() {
  const currentYear = 2025; // Handled exactly as requested

  const siteLinks = [
    { label: "Início", href: "#inicio" },
    { label: "Sobre Nós", href: "#sobre-nos" },
    { label: "Serviços", href: "#servicos" },
    { label: "Processo", href: "#processo" },
    { label: "Portfólio", href: "#portfolio" },
    { label: "Contacto", href: "#contacto" },
  ];

  const serviceLinks = [
    { label: "Engenharia Civil", href: "#servicos" },
    { label: "Construção de Edifícios", href: "#servicos" },
    { label: "Projectos Estruturais", href: "#servicos" },
    { label: "Fiscalização de Obras", href: "#servicos" },
    { label: "Habitação & Urbanismo", href: "#servicos" },
  ];

  return (
    <footer className="bg-azul-escuro text-white pt-16 pb-10 relative overflow-hidden" id="footer">
      {/* Decorative white line on top */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-white/10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 mb-14">
          
          {/* Logo Column */}
          <div className="lg:col-span-4 flex flex-col justify-start">
            <a href="#inicio" className="flex items-center gap-3 mb-6 group">
              <div className="w-10 h-10 flex items-center justify-center bg-white/10 rounded-lg p-1">
                <svg
                  viewBox="0 0 100 100"
                  className="w-full h-full text-white fill-current"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <polygon points="50,15 15,85 85,85" />
                  <polygon points="50,38 30,78 70,78" fill="#0A5C8A" />
                  <polygon points="50,55 40,75 60,75" fill="#6DD5F5" />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold tracking-wider text-white font-heading">
                  ARCON
                </span>
                <span className="text-[10px] tracking-[0.3em] uppercase text-azul-claro font-semibold font-subtitle-style -mt-1">
                  Engenharia
                </span>
              </div>
            </a>
            
            <p className="text-sm text-white/70 leading-relaxed mb-6 max-w-sm">
              Selo de excelência técnica e rigor construtivo em Moçambique.
              Projetamos fundações sólidas e edificamos empreendimentos de alto padrão que superam a passagem do tempo.
            </p>

            <div className="flex items-center gap-3">
              <a
                href="https://instagram.com/prismaengenharia0"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/5 hover:bg-azul-claro hover:text-azul-escuro rounded-lg flex items-center justify-center transition-colors shadow-inner"
                aria-label="Instagram da ARCON"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div className="lg:col-span-2">
            <h4 className="text-sm font-black uppercase tracking-wider text-azul-claro font-heading mb-6">
              Navegação
            </h4>
            <ul className="space-y-3.5">
              {siteLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-white/80 hover:text-azul-claro transition-colors font-subtitle-style"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Quicklinks */}
          <div className="lg:col-span-3">
            <h4 className="text-sm font-black uppercase tracking-wider text-azul-claro font-heading mb-6">
              Especialidades
            </h4>
            <ul className="space-y-3.5">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <span
                    className="text-sm text-white/80 font-subtitle-style cursor-default"
                  >
                    {link.label}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details Column */}
          <div className="lg:col-span-3">
            <h4 className="text-sm font-black uppercase tracking-wider text-azul-claro font-heading mb-6">
              Escritório
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm text-white/80">
                <MapPin className="w-5 h-5 text-azul-claro flex-shrink-0 mt-0.5" />
                <span>Av. Cel. Gen. Sebastião Mabote, Maputo</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-white/80">
                <Phone className="w-5 h-5 text-azul-claro flex-shrink-0" />
                <a href="tel:+258835337934" className="hover:underline">
                  +258 83 533 7934
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-white/80">
                <Clock className="w-5 h-5 text-azul-claro flex-shrink-0 mt-0.5" />
                <div className="flex flex-col">
                  <span>Seg - Sex: 08:00 – 17:00</span>
                  <span className="text-xs text-white/60">Sábado: 08:00 – 12:00</span>
                </div>
              </li>
            </ul>
          </div>

        </div>

        {/* Separator Line - Requested as rgba(255,255,255,0.2) */}
        <div className="h-[1px] bg-white/20 w-full mb-8" />

        {/* Copyright section - exact requested string with Artistic Flair styling */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/75 uppercase tracking-[0.12em] font-medium">
          <p>
            &copy; {currentYear} ARCON ENGENHARIA. MAPUTO, MOÇAMBIQUE.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 text-white/60">
            <span>INSTAGRAM: @prismaengenharia0</span>
            <span className="text-[#6DD5F5] font-bold">ALVARÁ Nº 4532/2024</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
