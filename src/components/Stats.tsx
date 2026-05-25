import React, { useEffect, useState, useRef } from "react";
import * as Icons from "lucide-react";

interface StatItemProps {
  iconName: keyof typeof Icons;
  target: number;
  suffix: string;
  label: string;
}

function StatCounter({ iconName, target, suffix, label }: StatItemProps) {
  const [count, setCount] = useState(0);
  const elementRef = useRef<HTMLDivElement | null>(null);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasStarted(true);
        }
      },
      { threshold: 0.2 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasStarted) return;

    let start = 0;
    const duration = 1500; // 1.5s
    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const elapsedTime = currentTime - startTime;
      const progress = Math.min(elapsedTime / duration, 1);
      
      // Ease out quad
      const easeProgress = progress * (2 - progress);
      const currentCount = Math.floor(easeProgress * target);
      
      setCount(currentCount);

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setCount(target);
      }
    };

    requestAnimationFrame(animate);
  }, [hasStarted, target]);

  // Dynamically resolve lucide icon
  const IconComponent = Icons[iconName] as React.ComponentType<{ className?: string }>;

  return (
    <div
      ref={elementRef}
      className="flex flex-col sm:flex-row items-center justify-start p-5 bg-white rounded-xl shadow-sm border-l-4 border-azul-principal gap-4 transition-all duration-300 transform hover:scale-102"
    >
      {/* Circle Icon Container */}
      <div className="w-12 h-12 bg-azul-principal/5 rounded-full flex items-center justify-center text-azul-principal border border-azul-claro/10 flex-shrink-0">
        {IconComponent && <IconComponent className="w-6 h-6" />}
      </div>

      {/* Numerical Data */}
      <div className="text-center sm:text-left">
        <div className="text-3xl font-bold text-azul-principal font-heading tracking-tight flex items-center justify-center sm:justify-start">
          <span>{suffix === "+" ? "+" : ""}{count}{suffix !== "+" ? suffix : ""}</span>
        </div>
        <p className="text-xs font-semibold uppercase tracking-wider text-cinza-medio font-subtitle-style mt-0.5">
          {label}
        </p>
      </div>
    </div>
  );
}

export default function Stats() {
  const statsData: StatItemProps[] = [
    {
      iconName: "HardHat",
      target: 200,
      suffix: "+",
      label: "Projectos Realizados",
    },
    {
      iconName: "CalendarDays",
      target: 8,
      suffix: "+",
      label: "Anos no Mercado",
    },
    {
      iconName: "Users",
      target: 300,
      suffix: "+",
      label: "Clientes Satisfeitos",
    },
    {
      iconName: "Map",
      target: 3,
      suffix: "",
      label: "Províncias de Actuação",
    },
  ];

  return (
    <section id="estatisticas" className="relative bg-cinza-suave py-8 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {statsData.map((stat, idx) => (
            <div key={idx}>
              <StatCounter
                iconName={stat.iconName}
                target={stat.target}
                suffix={stat.suffix}
                label={stat.label}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
