import { useState } from "react";
import { PROJECTS_DATA, ProjectItem } from "../types";
import { motion, AnimatePresence } from "motion/react";
import { MapPin, X, Info, Layers } from "lucide-react";

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState<string>("todos");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filters = [
    { value: "todos", label: "Todos os Projectos" },
    { value: "civil", label: "Engenharia Civil" },
    { value: "construcao", label: "Construção" },
    { value: "estrutural", label: "Estrutural" },
    { value: "fiscalizacao", label: "Fiscalização" },
    { value: "habitacao", label: "Habitação" },
  ];

  const filteredProjects = activeFilter === "todos"
    ? PROJECTS_DATA
    : PROJECTS_DATA.filter(p => p.category === activeFilter);

  return (
    <section id="portfolio" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-black tracking-[0.25em] text-azul-principal uppercase font-subtitle-style block mb-3">
            Obras Em Destaque
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-azul-escuro font-heading tracking-tight">
            O Nosso Portfólio de Projectos
          </h2>
          <div className="w-16 h-1 bg-azul-principal mx-auto mt-4 rounded-full" />
          <p className="mt-4 text-sm sm:text-base text-cinza-medio leading-relaxed">
            Navegue pelos nossos projetos e verifique a solidez, técnica e engenharia de alto padrão 
            que desenvolvemos e fiscalizamos em diversas províncias de Moçambique.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-14" id="portfolio-filters">
          {filters.map((filter) => {
            const isActive = activeFilter === filter.value;
            return (
              <button
                key={filter.value}
                onClick={() => setActiveFilter(filter.value)}
                className={`px-5 py-2.5 rounded-full text-xs font-semibold font-subtitle-style tracking-wider uppercase transition-all duration-300 cursor-pointer ${
                  isActive
                    ? "bg-azul-principal text-white shadow-md shadow-azul-principal/20"
                    : "bg-white hover:bg-azul-principal/5 border border-azul-principal text-azul-principal"
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          id="portfolio-grid"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                onClick={() => setSelectedProject(project)}
                className="group relative h-72 sm:h-80 rounded-2xl overflow-hidden shadow-md hover:shadow-xl cursor-pointer bg-gray-100"
              >
                {/* Product Image */}
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
                  referrerPolicy="no-referrer"
                />

                {/* Initial Category badge top-left */}
                <span className="absolute top-4 left-4 bg-white/95 backdrop-blur shadow-sm text-azul-escuro text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-md z-10">
                  {project.categoryLabel}
                </span>

                {/* Semi-transparent blue overlay on hover - Required */}
                <div className="absolute inset-0 bg-gradient-to-t from-azul-escuro/95 via-azul-principal/85 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-end p-6 z-20">
                  <motion.div
                    initial={{ y: 20 }}
                    whileHover={{ y: 0 }}
                    className="text-white"
                  >
                    <span className="text-xs text-azul-claro uppercase tracking-widest font-black">
                      {project.categoryLabel}
                    </span>
                    <h3 className="text-xl font-bold font-heading uppercase mt-1 leading-tight">
                      {project.title}
                    </h3>

                    <div className="flex items-center gap-1.5 mt-3 text-xs text-white/90 font-light">
                      <MapPin className="w-3.5 h-3.5 text-azul-claro flex-shrink-0" />
                      <span>{project.location}</span>
                    </div>

                    <div className="mt-4 inline-flex items-center gap-1.5 text-xs text-azul-claro font-bold bg-white/10 px-3 py-1.5 rounded-lg border border-white/5 uppercase select-none group-hover:bg-white/20">
                      <Info className="w-3.5 h-3.5" />
                      <span>Detalhes da Obra</span>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty state if no projects match */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-20 text-cinza-medio">
            Sem projectos registados nesta categoria.
          </div>
        )}
      </div>

      {/* Project Detail Modal with Blue top outline - Required */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Modal backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            />

            {/* Modal Container */}
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 50, scale: 0.95 }}
              transition={{ type: "spring", stiffness: 350, damping: 25 }}
              className="relative w-full max-w-3xl bg-white rounded-2xl overflow-hidden shadow-2xl z-10 border-t-[6px] border-azul-principal outline-none"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 z-20 bg-black/50 hover:bg-black/75 text-white p-2 rounded-full cursor-pointer transition-colors"
                aria-label="Fecar modal"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-12">
                {/* Left detail grid image block */}
                <div className="md:col-span-6 h-64 md:h-auto min-h-[250px] relative bg-gray-100">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  
                  {/* Floating labels over image in modal */}
                  <div className="absolute bottom-5 left-5 text-white">
                    <span className="text-[10px] bg-azul-principal/90 font-bold uppercase tracking-widest px-2.5 py-1 rounded inline-block">
                      {selectedProject.categoryLabel}
                    </span>
                    <h4 className="text-lg font-bold font-heading uppercase mt-1.5 leading-tight">
                      {selectedProject.title}
                    </h4>
                  </div>
                </div>

                {/* Right text layout block */}
                <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-center">
                  <span className="text-[10px] md:text-xs font-black tracking-widest text-azul-principal uppercase mb-1 font-subtitle-style flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5" />
                    ARCON Engenharia
                  </span>
                  
                  <h3 className="text-2xl font-extrabold text-azul-escuro font-heading leading-tight mb-4">
                    {selectedProject.title}
                  </h3>

                  <div className="flex items-center gap-2 mb-4 text-xs font-semibold text-cinza-medio border-y border-gray-100 py-2">
                    <MapPin className="w-4 h-4 text-azul-principal flex-shrink-0" />
                    <span>{selectedProject.location}</span>
                  </div>

                  <p className="text-sm text-cinza-texto leading-relaxed mb-6">
                    {selectedProject.description}
                  </p>

                  <div className="mt-auto flex gap-3">
                    <a
                      href="#contacto"
                      onClick={() => setSelectedProject(null)}
                      className="flex-grow px-5 py-3 bg-azul-principal hover:bg-azul-medio text-white font-semibold rounded-lg text-sm text-center shadow transition-all cursor-pointer"
                    >
                      Solicitar Solução Similar
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
