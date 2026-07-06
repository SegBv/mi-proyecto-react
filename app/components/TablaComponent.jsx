'use client';
import React, { useState } from 'react';
import { Table, Button, Modal, ModalHeader, ModalBody, ModalFooter } from 'reactstrap';
// Importamos nuestro archivo JSON directamente
import datos from './datos.json';

export default function TablaComponent() {
  // Estado para controlar si el Modal está abierto o cerrado
  const [modalOpen, setModalOpen] = useState(false);
  // Estado para saber CUÁL de los 20 registros fue el que seleccionamos
  const [registroSeleccionado, setRegistroSeleccionado] = useState(null);

  // Función para abrir el modal pasándole el registro correspondiente a la fila
  const abrirModal = (registro) => {
    setRegistroSeleccionado(registro);
    setModalOpen(true);
  };

  const cerrarModal = () => {
    setModalOpen(false);
    setRegistroSeleccionado(null);
  };

  return (
    <div style={{ padding: '20px', border: '2px solid #6c757d', borderRadius: '10px', marginTop: '20px' }}>
      <h2>Práctica #4: Tabla Dinámica con JSON y Font-Awesome</h2>
      <p>Total de registros cargados: {datos.length}</p>

      {/* Tabla de Reactstrap (responsive, con bordes y filas alternadas) */}
      <Table striped bordered hover responsive style={{ marginTop: '15px' }}>
        <thead className="table-dark">
          <tr>
            <th>#</th>
            <th>Producto / Equipo</th>
            <th>Categoría</th>
            <th style={{ textAlign: 'center' }}>Icono</th>
            <th style={{ textAlign: 'center' }}>Acción</th>
          </tr>
        </thead>
        <tbody>
          {/* Recorremos los 20 registros con un .map() */}
          {datos.map((item, index) => (
            <tr key={item.id}>
              {/* Columna 1: Número consecutivo del 1 al n */}
              <th scope="row">{index + 1}</th>
              
              {/* Columna 2: Texto 1 */}
              <td>{item.producto}</td>
              
              {/* Columna 3: Texto 2 */}
              <td>{item.categoria}</td>
              
              {/* Columna 4: Icono usando la clase de Font-Awesome que viene en el JSON */}
              <td style={{ textAlign: 'center', fontSize: '20px' }}>
                <i className={item.icono} style={{ color: '#007bff' }}></i>
              </td>
              
              {/* Columna 5: Botón color gris (secondary) que abre el modal */}
              <td style={{ textAlign: 'center' }}>
                <Button color="secondary" size="sm" onClick={() => abrirModal(item)}>
                  <i className="fa fa-eye"></i> Ver Imagen
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      {/* MODAL DINÁMICO: Solo se muestra y carga datos si hay un registro seleccionado */}
      {registroSeleccionado && (
        <Modal isOpen={modalOpen} toggle={cerrarModal} size="lg">
          <ModalHeader toggle={cerrarModal}>
            <i className={registroSeleccionado.icono} style={{ marginRight: '10px' }}></i>
            {registroSeleccionado.producto} - {registroSeleccionado.categoria}
          </ModalHeader>
          
          <ModalBody style={{ textAlign: 'center' }}>
            <p><strong>ID del Registro:</strong> #{registroSeleccionado.id}</p>
            {/* Imagen distinta para cada registro cargada desde el JSON */}
            <img 
              src={registroSeleccionado.imagen} 
              alt={registroSeleccionado.producto} 
              style={{ width: '100%', maxHeight: '400px', objectFit: 'cover', borderRadius: '8px', border: '1px solid #ccc' }} 
            />
          </ModalBody>
          
          <ModalFooter>
            <Button color="secondary" onClick={cerrarModal}>
              Cerrar
            </Button>
          </ModalFooter>
        </Modal>
      )}
    </div>
  );
}