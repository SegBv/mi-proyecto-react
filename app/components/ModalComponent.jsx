'use client';
import React, { useState } from 'react';
import { Button, Modal, ModalHeader, ModalBody, ModalFooter } from 'reactstrap';

export default function ModalComponent() {
  const [abierto, setAbierto] = useState(false);

  // Función que invierte el valor para abrir/cerrar el modal
  const toggleModal = () => setAbierto(!abierto);

  return (
    <div style={{ padding: '20px', border: '2px solid #6c757d', borderRadius: '10px', marginTop: '20px' }}>
      <h2>Práctica: Modal de Reactstrap</h2>

      <Button color="success" onClick={toggleModal}>
        Abrir Modal
      </Button>

      <Modal isOpen={abierto} toggle={toggleModal}>
        <ModalHeader toggle={toggleModal}>Título del Modal</ModalHeader>
        <ModalBody>
          Este es el contenido de la ventana emergente Modal. Puedes poner texto, formularios o imágenes aquí dentro.
        </ModalBody>
        <ModalFooter>
          <Button color="primary" onClick={toggleModal}>
            Aceptar
          </Button>{' '}
          <Button color="secondary" onClick={toggleModal}>
            Cancelar
          </Button>
        </ModalFooter>
      </Modal>
    </div>
  );
}