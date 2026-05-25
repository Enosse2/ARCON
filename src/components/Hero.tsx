import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { ArrowDown, Flame, ArrowRight } from "lucide-react";

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [typedText, setTypedText] = useState("");
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const phrases = [
    "Precisão técnica.",
    "Inovação estrutural.",
    "Resultados que perduram.",
    "Projetos com segurança máxima.",
    "Selo de confiança em Moçambique."
  ];

  // Particle Canvas effect
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
    }> = [];

    const particleCount = Math.min(60, Math.floor((width * height) / 18000));

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.6,
        vy: (Math.random() - 0.5) * 0.6,
        radius: Math.random() * 2 + 1,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = "rgba(255, 255, 255, 0.8)";
      ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";

      // Update & Draw particles
      particles.forEach((p, idx) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();

        // Connect particles close to each other
        for (let j = idx + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
          if (dist < 110) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };

    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // Typewriter effect
  useEffect(() => {
    let timer: NodeJS.Timeout;
    const currentPhrase = phrases[currentWordIndex];
    
    if (isDeleting) {
      timer = setTimeout(() => {
        setTypedText(currentPhrase.substring(0, typedText.length - 1));
      }, 40);
    } else {
      timer = setTimeout(() => {
        setTypedText(currentPhrase.substring(0, typedText.length + 1));
      }, 75);
    }

    // Determine state changes
    if (!isDeleting && typedText === currentPhrase) {
      // Pause at full phrase
      timer = setTimeout(() => setIsDeleting(true), 2500);
    } else if (isDeleting && typedText === "") {
      setIsDeleting(false);
      setCurrentWordIndex((prev) => (prev + 1) % phrases.length);
    }

    return () => clearTimeout(timer);
  }, [typedText, isDeleting, currentWordIndex]);

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center pt-24 pb-32 overflow-hidden bg-gradient-to-br from-[#0A5C8A] via-[#1E9FD4] to-[#6DD5F5]"
    >
      {/* Canvas for connecting particles */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none mix-blend-screen"
      />

      {/* Decorative large logo watermark */}
      <div className="absolute right-0 bottom-1/4 lg:right-12 lg:bottom-1/6 w-[45%] h-[50%] opacity-8 flex items-center justify-center pointer-events-none select-none">
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full text-white fill-current"
          xmlns="http://www.w3.org/2000/svg"
        >
          <polygon points="50,15 15,85 85,85" />
        </svg>
      </div>

      {/* Hero Content */}
      <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 flex flex-col justify-center">
        <div className="max-w-3xl text-white">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/20 text-xs font-semibold tracking-wider uppercase mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Empresa de Engenharia Civil — Maputo
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-5xl sm:text-6xl md:text-7xl font-extrabold uppercase tracking-tighter leading-[1.1] font-heading mb-6"
          >
            Engenharia que <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-50 to-[#E0F2FE]">
              Transforma Moçambique
            </span>
          </motion.h1>

          {/* Subtitle with typewriter */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="text-lg sm:text-xl md:text-2xl mb-10 h-16 sm:h-auto font-subtitle-style text-white"
          >
            <span className="opacity-75 mr-1">Tornando realidade:</span>
            <span className="font-extrabold text-white underline decoration-azul-claro decoration-wavy underline-offset-4">
              {typedText}
            </span>
            <span className="animate-pulse font-light text-azul-claro ml-1">|</span>
          </motion.div>

          {/* Actions */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.7 }}
            className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center"
          >
            <a
              href="#portfolio"
              className="px-8 py-4 bg-white hover:bg-[#EBF6FD] text-azul-escuro font-bold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 text-center flex items-center justify-center gap-2"
            >
              <span>Ver os Nossos Projectos</span>
              <ArrowRight className="w-4 h-4 text-azul-escuro group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#contacto"
              className="px-8 py-4 bg-transparent hover:bg-white/10 text-white font-semibold border-2 border-white rounded-xl transition-all duration-300 text-center flex items-center justify-center gap-2"
            >
              <span>Falar Connosco</span>
            </a>
          </motion.div>
        </div>
      </div>

      {/* SVG Animated Waves on base for transition */}
      <div className="absolute bottom-0 left-0 right-0 w-full overflow-hidden leading-none z-20 pointer-events-none select-none">
        <svg
          className="relative block w-full h-[60px] sm:h-[100px]"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Back wave */}
          <path
            d="M0,32L120,42.7C240,53,480,75,720,74.7C960,75,1200,53,1320,42.7L1440,32L1440,120L1320,120C1200,120,960,120,720,120C480,120,240,120,120,120L0,120Z"
            fill="rgba(255, 255, 255, 0.45)"
            className="animate-wave-2 origin-center"
          />
          {/* Front wave (solid white) */}
          <path
            d="M0,64L120,58.7C240,53,480,43,720,48C960,53,1200,75,1320,85.3L1440,96L1440,120L1320,120C1200,120,960,120,720,120C480,120,240,120,120,120L0,120Z"
            fill="#FFFFFF"
            className="animate-wave-1 origin-center"
          />
        </svg>
      </div>
    </section>
  );
}
