import { useState, useEffect, useRef } from "react";
import { TESTIMONIALS_DATA } from "../types";
import { Star, Quote } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const autoPlayRef = useRef<NodeJS.Timeout | null>(null);

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS_DATA.length);
  };

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + TESTIMONIALS_DATA.length) % TESTIMONIALS_DATA.length);
  };

  // Autoplay function (4000ms as requested)
  useEffect(() => {
    autoPlayRef.current = setInterval(nextSlide, 4000);
    return () => {
      if (autoPlayRef.current) clearInterval(autoPlayRef.current);
    };
  }, []);

  const handleDotClick = (idx: number) => {
    setActiveIndex(idx);
    // Refresh autoplay countdown interval
    if (autoPlayRef.current) clearInterval(autoPlayRef.current);
    autoPlayRef.current = setInterval(nextSlide, 4000);
  };

  const activeTestimonial = TESTIMONIALS_DATA[activeIndex];

  return (
    <section id="depoimentos" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-black tracking-[0.25em] text-azul-principal uppercase font-subtitle-style block mb-3">
            Clientes Satisfeitos
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-azul-escuro font-heading tracking-tight">
            Depoimentos de Parceiros
          </h2>
          <div className="w-16 h-1 bg-azul-principal mx-auto mt-4 rounded-full" />
          <p className="mt-4 text-sm sm:text-base text-cinza-medio leading-relaxed">
            Consulte a opinião sincera de quem já firmou contratos, confiou na precisão fiscalizadora
            e comissionou obras estruturais e residenciais com a ARCON Engenharia.
          </p>
        </div>

        {/* Slider Viewport with framer-motion */}
        <div className="max-w-4xl mx-auto relative px-4" id="testimonials-carousel">
          
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTestimonial.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
              className="bg-[#F5F8FB] rounded-2xl p-6 sm:p-10 border-l-4 border-azul-principal shadow-sm relative"
            >
              {/* Giant decorative quotation mark */}
              <Quote className="absolute top-6 right-8 w-16 h-16 text-azul-principal/5 pointer-events-none stroke-[2]" />

              {/* Star Rating Rendered in Brand Blue - Required */}
              <div className="flex items-center gap-1 mb-6">
                {[...Array(activeTestimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-azul-principal text-azul-principal" />
                ))}
              </div>

              {/* Message Content */}
              <blockquote className="text-base sm:text-lg italic text-[#2D3748] font-subtitle-style leading-relaxed mb-8">
                "{activeTestimonial.content}"
              </blockquote>

              {/* Client Info Grid Block */}
              <div className="flex items-center gap-4">
                {/* Avatar with Custom Blue Border - Required */}
                <div className="w-14 h-14 rounded-full border-2 border-azul-principal p-0.5 overflow-hidden flex-shrink-0">
                  <img
                    src={activeTestimonial.image}
                    alt={activeTestimonial.name}
                    className="w-full h-full object-cover rounded-full pointer-events-none"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div className="flex flex-col">
                  <span className="font-bold font-heading text-azul-escuro">
                    {activeTestimonial.name}
                  </span>
                  <span className="text-xs text-cinza-medio">
                    {activeTestimonial.role} —{" "}
                    <strong className="text-azul-principal font-semibold">
                      {activeTestimonial.company}
                    </strong>
                  </span>
                </div>
              </div>

            </motion.div>
          </AnimatePresence>

          {/* Indicators / Dots - Required */}
          <div className="flex items-center justify-center gap-2 mt-8">
            {TESTIMONIALS_DATA.map((_, idx) => {
              const isActive = activeIndex === idx;
              return (
                <button
                  key={idx}
                  onClick={() => handleDotClick(idx)}
                  className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                    isActive ? "w-8 bg-azul-principal" : "w-2.5 bg-azul-principal/20 hover:bg-azul-principal/45"
                  }`}
                  aria-label={`Ir para slide ${idx + 1}`}
                />
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
