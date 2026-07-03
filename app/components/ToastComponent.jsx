'use client';
import React, { useState } from 'react';
import { Button, Toast, ToastBody, ToastHeader } from 'reactstrap';

export default function ToastComponent() {
  // Estado para controlar si el Toast se muestra o está oculto
  const [mostrar, setMostrar] = useState(false);

  const toggleToast = () => setMostrar(!mostrar);

  return (
    <div style={{ padding: '20px', border: '2px solid #007bff', borderRadius: '10px', marginTop: '20px' }}>
      <h2>Práctica: Toast de Reactstrap</h2>
      
      <Button color="primary" onClick={toggleToast} style={{ marginBottom: '15px' }}>
        {mostrar ? 'Ocultar Toast' : 'Mostrar Toast Azul'}
      </Button>

      {/* El atributo color="primary" le da el color azul oficial de Bootstrap */}
      <Toast isOpen={mostrar} className="bg-primary text-white" style={{ border: 'none' }}>
        <ToastHeader toggle={toggleToast} className="bg-dark text-white">
          Notificación
        </ToastHeader>
        <ToastBody>
          ¡Este es un Toast de color azul accionado por un botón!
        </ToastBody>
      </Toast>
    </div>
  );
}