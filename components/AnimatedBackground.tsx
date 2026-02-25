import React from 'react';

const AnimatedBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden" aria-hidden="true">
      {/* Base */}
      <div className="absolute inset-0 bg-[#030014]" />

      {/* Aurora roxa (movimento suave) */}
      <div className="bg-aurora" />

      {/* Grade sutil (bem UI) */}
      <div className="bg-grid" />

      {/* Camada de brilho de código (Chadrez vibe) */}
      <div className="bg-code-sheen" />

      {/* “Scanlines” muito leves */}
      <div className="bg-scan" />

      {/* Ruído sutil pra dar textura premium */}
      <div className="bg-noise" />

      {/* Vinheta pra dar profundidade */}
      <div className="bg-vignette" />
    </div>
  );
};

export default AnimatedBackground;