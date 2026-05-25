import React from "react";
import { SERVICES_DATA, ServiceItem } from "../types";
import * as Icons from "lucide-react";
import { motion } from "motion/react";

interface ServiceCardProps {
  service: ServiceItem;
  index: number;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service, index }) => {
  // Dynamically extract the Lucide Icon
  const IconComponent = Icons[service.icon as keyof typeof Icons] as React.ComponentType<{ className?: string }>;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative bg-white rounded-xl p-8 border border-transparent hover:border-azul-principal shadow-[0_4px_20px_rgba(30,159,212,0.06)] hover:shadow-[0_12px_28px_rgba(30,159,212,0.15)] transition-all duration-300 transform hover:-translate-y-1.5 flex flex-col justify-start overflow-hidden origin-bottom"
    >
      {/* Decorative accent background on hover */}
      <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-azul-principal/3 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

      {/* Floating Service Badge Number */}
      <div className="absolute top-4 right-6 text-sm font-black font-mono text-azul-claro/20 group-hover:text-azul-principal/15 transition-colors">
        {String(index + 1).padStart(2, "0")}
      </div>

      {/* Icon wrapper styling from the design HTML */}
      <div className="w-12 h-12 rounded bg-[#EBF6FD] flex items-center justify-center text-[#1E9FD4] group-hover:bg-[#1E9FD4] group-hover:text-white mb-6 transition-all duration-300 transform group-hover:scale-110">
        {IconComponent ? (
          <IconComponent className="w-6 h-6 stroke-[2]" />
        ) : (
          <Icons.Layers className="w-6 h-6" />
        )}
      </div>

      {/* Title */}
      <h3 className="text-xl font-bold text-azul-escuro font-heading mb-3 group-hover:text-azul-principal transition-colors duration-200">
        {service.title}
      </h3>

      {/* Description */}
      <p className="text-sm text-cinza-medio group-hover:text-cinza-texto leading-relaxed transition-colors duration-200">
        {service.description}
      </p>
    </motion.div>
  );
}

export default function Services() {
  return (
    <section id="servicos" className="py-24 bg-[#F5F8FB] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Centered Heading Layout */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-black tracking-widest text-azul-principal uppercase font-subtitle-style block mb-3">
            Especializações Técnicas
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-azul-escuro font-heading tracking-tight">
            Nossos Serviços de Engenharia
          </h2>
          <div className="w-16 h-1 bg-azul-principal mx-auto mt-4 rounded-full" />
          <p className="mt-4 text-sm sm:text-base text-cinza-medio leading-relaxed">
            Oferecemos um portfólio abrangente e integrado em construção e planeamento inteligente.
            Combinamos metodologias modernas para garantir segurança legal e desempenho estrutural supremo.
          </p>
        </div>

        {/* Responsive Grid 3x2 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES_DATA.map((service, idx) => (
            <ServiceCard key={service.id} service={service} index={idx} />
          ))}
        </div>

      </div>
    </section>
  );
}
