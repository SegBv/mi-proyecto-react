'use client';
import { useState, useEffect } from 'react';

export default function CambiadorFondo() {
  const [fondoOscuro, setFondoOscuro] = useState(true);

  useEffect(() => {
    document.body.style.backgroundColor = fondoOscuro ? '#1e1e1e' : '#ffffff';
    document.body.style.color = fondoOscuro ? '#ffffff' : '#000000';

  }, [fondoOscuro]);

  return (
    <div style={{ padding: '20px', border: '2px solid #ff9800', borderRadius: '10px', marginTop: '20px' }}>
      <h2>Práctica: Efectos (useEffect)</h2>
      <button
        onClick={() => setFondoOscuro(!fondoOscuro)}
        style={{ padding: '10px 20px', cursor: 'pointer' }}
      >
        Cambiar Fondo del Sitio
      </button>
    </div>
  );
}
