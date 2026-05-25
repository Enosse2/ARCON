import React, { useState, useEffect, useRef } from "react";
import { MapPin, Phone, Instagram, Clock, Send, CheckCircle, Flame, ArrowRight } from "lucide-react";

interface ContactFormProps {
  preselectBudget: boolean;
  onFormSubmitted?: () => void;
}

export default function ContactForm({ preselectBudget, onFormSubmitted }: ContactFormProps) {
  const [formData, setFormData] = useState({
    nome: "",
    email: "",
    telefone: "",
    tipoServico: "construcao",
    mensagem: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const formRef = useRef<HTMLDivElement | null>(null);

  // Auto-focus or preset state when navbar requests budget of interest
  useEffect(() => {
    if (preselectBudget) {
      setFormData((prev) => ({
        ...prev,
        tipoServico: "orcamento",
        mensagem: "Olá ARCON Engenharia, gostaria de solicitar um orçamento inicial para o meu projeto estrutural. Seguem os detalhes abaixo:",
      }));

      // Smooth scroll directly to contact form
      const element = document.getElementById("contacto");
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, [preselectBudget]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate simple server post submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({
        nome: "",
        email: "",
        telefone: "",
        tipoServico: "construcao",
        mensagem: "",
      });

      if (onFormSubmitted) {
        onFormSubmitted();
      }

      // Hide success banner after 4s
      setTimeout(() => setSubmitSuccess(false), 5000);
    }, 1500);
  };

  return (
    <section id="contacto" className="py-24 bg-[#F5F8FB] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Layout Grid columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          
          {/* Left panel: Info cards */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-[4px] h-8 bg-azul-principal self-stretch rounded-full" />
                <span className="text-sm font-black tracking-widest text-azul-principal uppercase font-subtitle-style">
                  Fale Connosco
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-azul-escuro font-heading tracking-tight mb-6 leading-tight">
                Estamos Prontos para Iniciar o Seu Próximo Projecto
              </h2>
              
              <p className="text-sm text-cinza-medio leading-relaxed mb-10">
                Tem dúvidas sobre cálculos estruturais, quer fiscalizar uma empreitada ou solicitar 
                um planeamento orçamental minucioso? Deixe-nos as suas referências e entraremos em 
                contacto nas próximas horas úteis.
              </p>
            </div>

            {/* List of elements */}
            <div className="space-y-6 flex-grow flex flex-col justify-center">
              
              {/* Location Card */}
              <div className="flex items-start gap-4 p-4 bg-white rounded-xl border border-gray-100 shadow-[0_2px_10px_rgba(30,159,212,0.02)] transition-all hover:translate-x-1.5">
                <div className="w-10 h-10 bg-azul-principal/5 rounded-lg flex items-center justify-center text-azul-principal flex-shrink-0 mt-0.5">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-black uppercase tracking-wider text-azul-escuro font-heading">Sede Central</h4>
                  <p className="text-xs sm:text-sm text-cinza-texto mt-1">
                    Av. Cel. Gen. Sebastião Mabote, Maputo, Moçambique
                  </p>
                </div>
              </div>

              {/* Call Card */}
              <div className="flex items-start gap-4 p-4 bg-white rounded-xl border border-gray-100 shadow-[0_2px_10px_rgba(30,159,212,0.02)] transition-all hover:translate-x-1.5">
                <div className="w-10 h-10 bg-azul-principal/5 rounded-lg flex items-center justify-center text-azul-principal flex-shrink-0 mt-0.5">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-black uppercase tracking-wider text-azul-escuro font-heading">Telemóveis de Suporte</h4>
                  <div className="text-xs sm:text-sm text-cinza-texto mt-1 flex flex-col gap-1">
                    <a href="tel:+258835337934" className="hover:text-azul-principal font-semibold">+258 83 533 7934</a>
                    <a href="tel:+258835337934" className="hover:text-azul-principal font-semibold text-gray-400 text-xs">Apoio Técnico Geral (24h/7)</a>
                  </div>
                </div>
              </div>

              {/* Social Card */}
              <div className="flex items-start gap-4 p-4 bg-white rounded-xl border border-gray-100 shadow-[0_2px_10px_rgba(30,159,212,0.02)] transition-all hover:translate-x-1.5">
                <div className="w-10 h-10 bg-azul-principal/5 rounded-lg flex items-center justify-center text-azul-principal flex-shrink-0 mt-0.5">
                  <Instagram className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-black uppercase tracking-wider text-azul-escuro font-heading">Siga-nos no Instagram</h4>
                  <a
                    href="https://instagram.com/prismaengenharia0"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs sm:text-sm text-azul-medio hover:text-azul-principal mt-1 font-semibold block underline decoration-gray-200"
                  >
                    @prismaengenharia0
                  </a>
                </div>
              </div>

              {/* Opening Hours Card */}
              <div className="flex items-start gap-4 p-4 bg-white rounded-xl border border-gray-100 shadow-[0_2px_10px_rgba(30,159,212,0.02)] transition-all hover:translate-x-1.5">
                <div className="w-10 h-10 bg-azul-principal/5 rounded-lg flex items-center justify-center text-azul-principal flex-shrink-0 mt-0.5">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="text-xs font-black uppercase tracking-wider text-azul-escuro font-heading">Horário de Atendimento</h4>
                    <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-full inline-block animate-pulse">
                      Aberto Agora
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-cinza-texto mt-1">
                    Segunda a Sexta: 08:00h – 17:00h | Sábado: 08:00h – 12:00h
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Right panel: Modern Glow Form */}
          <div className="lg:col-span-7" ref={formRef}>
            <div className="bg-white p-6 sm:p-10 rounded-2xl shadow-[0_8px_30px_rgba(30,159,212,0.06)] border border-gray-100/50 relative overflow-hidden">
              
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-azul-claro via-azul-principal to-azul-escuro" />

              <h3 className="text-xl font-bold text-azul-escuro font-heading mb-6">
                Preencha o Formulário de Proposta
              </h3>

              {submitSuccess && (
                <div className="mb-6 p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-sm">Mensagem Enviada com Sucesso!</h4>
                    <p className="text-xs mt-0.5">A equipa ARCON Engenharia agradece o seu contacto. Um dos nossos especialistas irá responder em breve.</p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                
                {/* Name */}
                <div>
                  <label htmlFor="nome" className="block text-xs font-bold uppercase text-cinza-medio mb-1.5">
                    Nome Completo *
                  </label>
                  <input
                    type="text"
                    id="nome"
                    name="nome"
                    required
                    value={formData.nome}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-sm transition-all focus:border-azul-principal focus:outline-none focus:ring-3 focus:ring-azul-principal/15"
                    placeholder="Ex: Albino Mondlane"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Email */}
                  <div>
                    <label htmlFor="email" className="block text-xs font-bold uppercase text-cinza-medio mb-1.5">
                      Endereço de E-mail *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-sm transition-all focus:border-azul-principal focus:outline-none focus:ring-3 focus:ring-azul-principal/15"
                      placeholder="Ex: albino@email.com"
                    />
                  </div>

                  {/* Telefone */}
                  <div>
                    <label htmlFor="telefone" className="block text-xs font-bold uppercase text-cinza-medio mb-1.5">
                      Número de Telemóvel *
                    </label>
                    <input
                      type="tel"
                      id="telefone"
                      name="telefone"
                      required
                      value={formData.telefone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-sm transition-all focus:border-azul-principal focus:outline-none focus:ring-3 focus:ring-azul-principal/15"
                      placeholder="Ex: +258 83 533 7934"
                    />
                  </div>
                </div>

                {/* Tipo de Serviço / Orçamento Dropdown */}
                <div>
                  <label htmlFor="tipoServico" className="block text-xs font-bold uppercase text-cinza-medio mb-1.5">
                    Assunto do Projecto
                  </label>
                  <select
                    id="tipoServico"
                    name="tipoServico"
                    value={formData.tipoServico}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-sm transition-all focus:border-azul-principal focus:outline-none focus:ring-3 focus:ring-azul-principal/15"
                  >
                    <option value="construcao">Construção de Edifícios (Obras)</option>
                    <option value="civil">Engenharia Civil Geral</option>
                    <option value="estrutural">Desenho / Projeto Estrutural</option>
                    <option value="fiscalizacao">Fiscalização e Auditorias de Obra</option>
                    <option value="habitacao">Habitação e Planeamento Urbano</option>
                    <option value="orcamento">Solicitação Especial de Orçamento Detalhado</option>
                  </select>
                </div>

                {/* Mensagem */}
                <div>
                  <label htmlFor="mensagem" className="block text-xs font-bold uppercase text-cinza-medio mb-1.5">
                    Detalhes do vosso Plano / Mensagem *
                  </label>
                  <textarea
                    id="mensagem"
                    name="mensagem"
                    required
                    rows={4}
                    value={formData.mensagem}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-sm transition-all focus:border-azul-principal focus:outline-none focus:ring-3 focus:ring-azul-principal/15 resize-y"
                    placeholder="Descreva resumidamente as dimensões do terreno, escopo da obra, prazos desejados ou localização em Moçambique..."
                  />
                </div>

                {/* Submit button: Blue, Full-Width - Required */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full select-none cursor-pointer bg-azul-principal hover:bg-azul-medio disabled:bg-azul-principal/50 text-white font-subtitle-style font-black uppercase text-xs tracking-widest py-4 rounded-xl shadow-lg shadow-azul-principal/15 hover:shadow-xl hover:shadow-azul-principal/25 transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Enviando Dados Técnicos...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Submeter Pedido à ARCON</span>
                    </>
                  )}
                </button>

              </form>

            </div>
          </div>

        </div>
      </div>

      {/* Floating WhatsApp green button with custom shadow pulse - Required */}
      <a
        href="https://wa.me/258835337934?text=Olá%20ARCON%20Engenharia,%20gostaria%20de%20conversar%20sobre%20um%20projeto."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 bg-[#25D366] hover:bg-[#20BA56] hover:scale-105 active:scale-95 text-white p-4 rounded-full shadow-[0_4px_20px_rgba(37,211,102,0.4)] transition-all duration-300 animate-whatsapp-pulse flex items-center justify-center cursor-pointer group"
        title="Falar Connosco no WhatsApp"
        aria-label="Contactar via WhatsApp"
      >
        <svg
          viewBox="0 0 24 24"
          className="w-7 h-7 fill-white stroke-none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.458 5.705 1.459h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>

        {/* Small tooltip slide-in info */}
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 select-none text-xs font-bold whitespace-nowrap text-white pl-0 group-hover:pl-2">
          WhatsApp Online
        </span>
      </a>
    </section>
  );
}
