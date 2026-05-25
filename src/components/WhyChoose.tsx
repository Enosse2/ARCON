import React from "react";
import { WHY_CHOOSE_DATA } from "../types";
import * as Icons from "lucide-react";
import { motion } from "motion/react";

export default function WhyChoose() {
  return (
    <section id="por-que-escolher" className="py-24 bg-[#F5F8FB] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-black tracking-[0.25em] text-azul-principal uppercase font-subtitle-style block mb-3">
            Garantias De Rigor
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-azul-escuro font-heading tracking-tight">
            Por que Escolher a ARCON?
          </h2>
          <div className="w-16 h-1 bg-azul-principal mx-auto mt-4 rounded-full" />
          <p className="mt-4 text-sm sm:text-base text-cinza-medio leading-relaxed">
            Consolidamos a excelência produtiva em todas as tarefas técnicas que empreendemos.
            Descubra as premissas estruturais que marcam o nosso ADN empresarial.
          </p>
        </div>

        {/* Reason Grid 4 columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {WHY_CHOOSE_DATA.map((item, idx) => {
            // Resolve Lucide Icon component
            const IconComponent = Icons[item.icon as keyof typeof Icons] as React.ComponentType<{ className?: string }>;
            
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: idx * 0.12 }}
                className="group bg-white p-7 rounded-2xl border border-gray-100 shadow-[0_4px_20px_rgba(30,159,212,0.03)] hover:shadow-[0_12px_30px_rgba(30,159,212,0.12)] transition-all duration-300 transform hover:-translate-y-1.5 hover:border-azul-principal/20"
              >
                {/* Large Blue Icon */}
                <div className="w-14 h-14 bg-azul-principal/5 rounded-2xl flex items-center justify-center text-azul-principal mb-6 group-hover:bg-azul-principal group-hover:text-white transition-all duration-350 transform group-hover:rotate-6">
                  {IconComponent ? (
                    <IconComponent className="w-7 h-7 stroke-[2]" />
                  ) : (
                    <Icons.CheckCircle className="w-7 h-7" />
                  )}
                </div>

                {/* Card Title */}
                <h3 className="text-lg font-bold text-azul-escuro font-heading mb-3 transition-colors group-hover:text-azul-principal">
                  {item.title}
                </h3>

                {/* Card Description */}
                <p className="text-sm text-cinza-medio group-hover:text-cinza-texto leading-relaxed transition-colors">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
