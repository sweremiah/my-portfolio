"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Braces, Cloud, Network } from "lucide-react";

/** Decorative exploration notes; motion values update outside React's render loop. */
export default function TechCuriosityBackground() {
  const { scrollYProgress } = useScroll();
  const reducedMotion = useReducedMotion();
  const developmentY = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const cloudY = useTransform(scrollYProgress, [0, 1], [0, 85]);
  const modelY = useTransform(scrollYProgress, [0, 1], [0, -75]);
  const orbitRotation = useTransform(scrollYProgress, [0, 1], [0, 32]);

  return (
    <div className="curiosity-background" aria-hidden="true">
      <div className="curiosity-ambient" />
      <svg className="curiosity-traces" viewBox="0 0 1440 1000" preserveAspectRatio="xMidYMid slice" fill="none">
        <path d="M0 145H85Q110 145 110 170V410Q110 435 135 435H260M1440 180H1350Q1320 180 1320 210V480Q1320 510 1290 510H1190M1440 850H1320Q1290 850 1290 820V700H1160" />
        <path className="trace-secondary" d="M0 740H65V600H160M1440 340H1380V80H1220" />
        <circle cx="110" cy="300" r="4" /><circle cx="1320" cy="380" r="4" /><circle cx="1290" cy="740" r="4" />
      </svg>

      <motion.div className="curiosity-note curiosity-development" style={reducedMotion ? undefined : { y: developmentY }}>
        <div className="curiosity-note-heading"><Braces size={15} /><span>01 / build</span></div>
        <svg className="development-sketch" viewBox="0 0 120 64" fill="none">
          <rect x="1" y="1" width="118" height="62" rx="4" />
          <path d="M1 15H119M10 8H12M17 8H19M24 8H26M13 28L7 34L13 40M24 28L30 34L24 40M20 25L16 43M42 28H91M42 36H76M10 51H58M65 51H98" />
        </svg>
        <p>idea → code → learn</p>
        <div className="curiosity-note-rule"><span /><span /><span /></div>
      </motion.div>

      <motion.div className="curiosity-note curiosity-cloud" style={reducedMotion ? undefined : { y: cloudY }}>
        <div className="curiosity-note-heading"><Cloud size={15} /><span>02 / connect</span></div>
        <svg className="cloud-sketch" viewBox="0 0 120 83" fill="none">
          <path d="M40 32H80C94 32 94 14 83 14C81 -1 58 -1 54 13C40 8 30 21 40 32ZM60 33V49M20 49H100M20 49V61M60 49V61M100 49V61" />
          <rect x="9" y="61" width="22" height="16" rx="3" /><rect x="49" y="61" width="22" height="16" rx="3" /><rect x="89" y="61" width="22" height="16" rx="3" />
          <circle cx="60" cy="49" r="3" />
        </svg>
        <p>services, connected.</p>
      </motion.div>

      <motion.div className="curiosity-note curiosity-model" style={reducedMotion ? undefined : { y: modelY }}>
        <div className="curiosity-note-heading"><Network size={15} /><span>03 / explore</span></div>
        <motion.svg className="model-sketch" viewBox="0 0 120 100" fill="none" style={reducedMotion ? undefined : { rotate: orbitRotation }}>
          <ellipse cx="60" cy="50" rx="46" ry="20" /><ellipse cx="60" cy="50" rx="46" ry="20" transform="rotate(60 60 50)" /><ellipse cx="60" cy="50" rx="46" ry="20" transform="rotate(120 60 50)" />
          <circle cx="60" cy="50" r="5" /><circle cx="106" cy="50" r="3" /><circle cx="37" cy="10" r="3" /><circle cx="37" cy="90" r="3" />
        </motion.svg>
        <p>questions → experiments</p>
        <span className="curiosity-model-label">AI / always learning</span>
      </motion.div>
    </div>
  );
}
