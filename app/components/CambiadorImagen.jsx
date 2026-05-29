'use client';
import { useState } from 'react';

export default function CambiadorImagen() {
  const [esReact, setEsReact] = useState(true);

  const imgReact = "https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg";
  const imgNode = "https://upload.wikimedia.org/wikipedia/commons/d/d9/Node.js_logo.svg";

  return (
    <div style={{ padding: '20px', border: '2px solid #4caf50', borderRadius: '10px', marginTop: '20px' }}>
      <h2>Práctica: Cambiar Imagen</h2>

      <img
        src={esReact ? imgReact : imgNode}
        alt="Logo dinámico"
        style={{ width: '150px', height: '150px', display: 'block', marginBottom: '15px' }}
      />

      <button
        onClick={() => setEsReact(!esReact)}
        style={{ padding: '10px 20px', cursor: 'pointer' }}
      >
        Cambiar Imagen
      </button>
    </div>
  );
}
