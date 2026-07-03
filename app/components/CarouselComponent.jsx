'use client';
import React, { useState } from 'react';
import { Button } from 'reactstrap';

// Las 4 imágenes que pide tu práctica
const items = [
  {
    src: 'https://picsum.photos/id/1018/800/400',
    altText: 'Primera Imagen',
    caption: 'Paisaje Natural',
  },
  {
    src: 'https://picsum.photos/id/1015/800/400',
    altText: 'Segunda Imagen',
    caption: 'Vista del Río',
  },
  {
    src: 'https://picsum.photos/id/1019/800/400',
    altText: 'Tercera Imagen',
    caption: 'Atardecer en la Costa',
  },
  {
    src: 'https://picsum.photos/id/1016/800/400',
    altText: 'Cuarta Imagen',
    caption: 'Montañas y Montañas',
  },
];

export default function CarouselComponent() {
  const [activeIndex, setActiveIndex] = useState(0);

  // Funciones para avanzar y retroceder sin animaciones viejas de DOM
  const next = () => {
    const nextIndex = activeIndex === items.length - 1 ? 0 : activeIndex + 1;
    setActiveIndex(nextIndex);
  };

  const previous = () => {
    const nextIndex = activeIndex === 0 ? items.length - 1 : activeIndex - 1;
    setActiveIndex(nextIndex);
  };

  return (
    <div style={{ padding: '20px', border: '2px solid #28a745', borderRadius: '10px', marginTop: '20px' }}>
      <h2>Práctica: Carousel de Reactstrap</h2>

      {/* Contenedor principal de la imagen actual */}
      <div style={{ position: 'relative', textAlign: 'center', marginTop: '15px' }}>
        
        {/* Imagen actual */}
        <img 
          src={items[activeIndex].src} 
          alt={items[activeIndex].altText} 
          style={{ width: '100%', maxHeight: '450px', objectFit: 'cover', borderRadius: '10px' }} 
        />

        {/* Texto en color verde como pide la práctica */}
        <div style={{
          position: 'absolute',
          bottom: '20px',
          left: '10%',
          right: '10%',
          backgroundColor: 'rgba(0, 0, 0, 0.6)',
          padding: '10px',
          borderRadius: '8px',
          color: '#28a745',
          fontWeight: 'bold',
          textShadow: '1px 1px 2px black'
        }}>
          <h3 style={{ margin: '0', color: '#28a745' }}>{items[activeIndex].caption}</h3>
          <p style={{ margin: '0', color: '#28a745' }}>{items[activeIndex].altText}</p>
        </div>

        {/* Flecha Izquierda (Color Verde) */}
        <button 
          onClick={previous} 
          style={{
            position: 'absolute',
            top: '50%',
            left: '10px',
            transform: 'translateY(-50%)',
            background: 'transparent',
            border: 'none',
            color: '#28a745',
            fontSize: '50px',
            fontWeight: 'bold',
            cursor: 'pointer',
            textShadow: '2px 2px 4px rgba(0,0,0,0.8)'
          }}
        >
          &#10094;
        </button>

        {/* Flecha Derecha (Color Verde) */}
        <button 
          onClick={next} 
          style={{
            position: 'absolute',
            top: '50%',
            right: '10px',
            transform: 'translateY(-50%)',
            background: 'transparent',
            border: 'none',
            color: '#28a745',
            fontSize: '50px',
            fontWeight: 'bold',
            cursor: 'pointer',
            textShadow: '2px 2px 4px rgba(0,0,0,0.8)'
          }}
        >
          &#10095;
        </button>
      </div>

      {/* Indicadores abajo para saber en qué foto vas */}
      <div style={{ textAlign: 'center', marginTop: '10px' }}>
        {items.map((_, index) => (
          <span
            key={index}
            onClick={() => setActiveIndex(index)}
            style={{
              display: 'inline-block',
              width: '12px',
              height: '12px',
              margin: '0 5px',
              backgroundColor: index === activeIndex ? '#28a745' : '#ccc',
              borderRadius: '50%',
              cursor: 'pointer'
            }}
          />
        ))}
      </div>

    </div>
  );
}