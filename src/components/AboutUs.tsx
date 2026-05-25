import { Check } from "lucide-react";
import { motion } from "motion/react";

export default function AboutUs() {
  const checkList = [
    "Equipa de engenheiros altamente experientes e certificados",
    "Seleção minuciosa de materiais de alta qualidade e durabilidade",
    "Estrita pontualidade com prazos acordados em contrato",
    "Suporte pós-obra rigoroso com planos de vistoria continuada",
  ];

  return (
    <section id="sobre-nos" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Panel: Narrative Text */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            {/* Header elements with left brand line indicator */}
            <div className="flex items-center gap-3 mb-6">
              <div className="w-[4px] h-8 bg-azul-principal self-stretch rounded-full" />
              <span className="text-sm font-black tracking-widest text-azul-principal uppercase font-subtitle-style">
                Quem Somos
              </span>
            </div>

            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="text-3xl sm:text-4xl font-extrabold text-azul-escuro font-heading tracking-tight mb-6 leading-tight"
            >
              Construindo as Estruturas que Moldam o Futuro da Nossa Nação
            </motion.h2>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-cinza-texto space-y-4 text-sm sm:text-base leading-relaxed"
            >
              <p>
                Sediada na vibrante cidade de Maputo, a{" "}
                <strong className="text-azul-escuro font-semibold">ARCON Engenharia</strong> é uma
                referência na prestação de soluções inovadoras, eficientes e de alto desempenho no
                sector de engenharia civil, infraestruturas e fiscalização de obras.
              </p>
              <p>
                Desde a nossa fundação, temos como objectivo primordial a entrega de precisão técnica
                e resultados consistentes. Assentamos a nossa metodologia de actuação no rigor das
                normas regulamentares moçambicanas e globais, impulsionando empreendimentos que
                contribuem activamente para o desenvolvimento sustentável das nossas comunidades.
              </p>
            </motion.div>

            {/* Diferenciais list with check icon */}
            <div className="mt-8">
              <h3 className="text-sm font-bold text-azul-escuro font-heading uppercase tracking-wider mb-4">
                Por que nos Confiar a vossa Obra?
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {checkList.map((item, idx) => (
                  <motion.li
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: idx * 0.1 }}
                    className="flex items-start gap-2.5 text-sm text-cinza-texto"
                  >
                    <div className="flex-shrink-0 w-5 h-5 bg-azul-principal/10 rounded-full flex items-center justify-center text-azul-principal mt-0.5">
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                    </div>
                    <span className="leading-tight">{item}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Panel: Imagem with Decorative Frame */}
          <div className="lg:col-span-5 relative flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="relative w-full max-w-sm sm:max-w-md"
            >
              {/* Decorative Blue Outline Frame - Requested in prompt */}
              <div className="absolute -inset-3 border-4 border-azul-principal/80 rounded-2xl -z-10 translate-x-2 translate-y-2 lg:translate-x-4 lg:translate-y-4 hover:translate-x-1 hover:translate-y-1 transition-all duration-300 shadow-lg shadow-azul-principal/15" />

              {/* Core Image container */}
              <div className="relative overflow-hidden rounded-2xl bg-gray-100 shadow-xl border border-gray-100 h-[380px] sm:h-[450px]">
                <img
                  src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=800"
                  alt="Trabalhos estruturais de engenharia civil por ARCON Engenharia"
                  className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700 pointer-events-none"
                  referrerPolicy="no-referrer"
                />
                
                {/* Embedded Floating Tag */}
                <div className="absolute bottom-5 left-5 right-5 bg-azul-escuro/90 backdrop-blur-md p-4 rounded-xl border border-white/10 text-white">
                  <div className="text-xl font-black font-heading leading-none">Maputo, Moçambique</div>
                  <div className="text-xs text-azul-claro font-subtitle-style mt-1 uppercase tracking-widest">
                    Av. Sebastião Mabote
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
