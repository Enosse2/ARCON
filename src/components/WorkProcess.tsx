import { WORK_STEPS } from "../types";
import { motion } from "motion/react";
import { Clipboard, FileCode, Wrench, ShieldCheck } from "lucide-react";

export default function WorkProcess() {
  // Mapping icons to steps for extra design polish
  const stepIcons = [
    <Clipboard className="w-5 h-5" />,
    <FileCode className="w-5 h-5" />,
    <Wrench className="w-5 h-5" />,
    <ShieldCheck className="w-5 h-5" />
  ];

  return (
    <section id="processo" className="py-24 bg-azul-principal text-white relative overflow-hidden">
      {/* Decorative light atmospheric circles behind */}
      <div className="absolute top-0 left-0 w-80 h-80 bg-white/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-azul-claro/10 rounded-full blur-3xl translate-x-1/3 translate-y-1/3 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-xs font-black tracking-[0.25em] text-white/80 uppercase font-subtitle-style block mb-3">
            Fluxo Metódico
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-heading tracking-tight">
            Nosso Processo de Trabalho
          </h2>
          <div className="w-16 h-1 bg-white mx-auto mt-4 rounded-full" />
          <p className="mt-4 text-sm sm:text-base text-white/90 leading-relaxed">
            Unimos rigor administrativo a práticas ágeis. Conheça as 4 fases que garantem a exatidão
            e a qualidade suprema do primeiro contacto à vistoria de entrega.
          </p>
        </div>

        {/* Steps Container relative for the connection lines */}
        <div className="relative mt-8" id="timeline-container">
          
          {/* Horizontal Connection Line (desktop) */}
          <div className="hidden md:block absolute top-[44px] left-[12%] right-[12%] h-[2px] border-t-2 border-dashed border-white/40 -z-0" />

          {/* Vertical Connection Line (mobile) */}
          <div className="md:hidden absolute top-[44px] bottom-10 left-[43px] w-[2px] border-l-2 border-dashed border-white/30 -z-0" />

          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 relative z-10">
            {WORK_STEPS.map((step, idx) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6, delay: idx * 0.18 }}
                className="flex flex-col md:items-center text-left md:text-center group"
              >
                {/* Responsive Row Layout for Mobile, Block for Desktop */}
                <div className="flex flex-row md:flex-col items-center md:items-center gap-5 md:gap-0">
                  
                  {/* Circle Badge Connector */}
                  <div className="flex-shrink-0 w-11 h-11 bg-white text-azul-principal rounded-full flex items-center justify-center font-bold text-lg font-heading shadow-lg shadow-black/10 transition-transform duration-300 group-hover:scale-115 relative">
                    <span className="absolute -inset-1.5 rounded-full border border-white/10 group-hover:border-white/40 group-hover:scale-110 transition-all duration-300" />
                    {step.number}
                  </div>

                  {/* Icon indicator for extra beauty */}
                  <div className="hidden md:flex w-8 h-8 bg-white/10 rounded-full items-center justify-center mt-3 text-white/80 border border-white/5">
                    {stepIcons[idx]}
                  </div>

                  {/* Title and Badge layout on mobile side-by-side */}
                  <div className="md:hidden py-1">
                    <h3 className="text-xl font-subtitle-style font-black tracking-tight text-white mb-0.5">
                      {step.title}
                    </h3>
                    <span className="text-[10px] uppercase font-bold tracking-widest text-azul-claro bg-white/10 px-2 py-0.5 rounded">
                      Fase {step.number}
                    </span>
                  </div>

                </div>

                {/* Body paragraph content */}
                <div className="mt-4 md:mt-6 pl-[64px] md:pl-0">
                  <h3 className="hidden md:block text-lg font-subtitle-style font-extrabold tracking-tight text-white mb-3">
                    {step.title}
                  </h3>
                  <p className="text-sm text-white/80 leading-relaxed font-light">
                    {step.description}
                  </p>
                </div>

              </motion.div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
