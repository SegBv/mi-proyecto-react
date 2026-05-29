'use client';
import { useState } from 'react';

export default function Contador() {

  const [cuenta, setCuenta] = useState(0);

  return (
    <div style={{ padding: '20px', border: '2px solid #61dafb', borderRadius: '10px', marginTop: '20px' }}>
      <h2>Práctica de Contador</h2>

      <p style={{ fontSize: '24px' }}>Contador: {cuenta}</p>

      <button
        onClick={() => setCuenta(cuenta + 1)}
        style={{ padding: '10px 20px', fontSize: '16px', cursor: 'pointer' }}
      >
        Aumentar
      </button>
    </div>
  );
}
