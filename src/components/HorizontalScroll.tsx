import { useRef, ReactNode } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function HorizontalScroll({ children, title, subtitle }: { children: ReactNode[], title?: string, subtitle?: string }) {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"]
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "calc(-100% + 100vw)"]);

  return (
    <section ref={targetRef} className="relative bg-ardoise" style={{ height: `${children.length * 70}vh` }}>
      <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden">
        {(title || subtitle) && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mb-8 shrink-0">
            {title && <h2 className="text-4xl md:text-6xl font-black text-white mb-2 tracking-tight">{title}</h2>}
            {subtitle && <p className="text-xl text-gray-400 max-w-2xl">{subtitle}</p>}
          </div>
        )}
        <motion.div style={{ x }} className="flex gap-[4vw] px-[4vw] w-max items-center">
          {children.map((child, i) => (
            <div key={i} className="w-[85vw] md:w-[45vw] h-[65vh] shrink-0">
              {child}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
