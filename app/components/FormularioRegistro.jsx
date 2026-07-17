'use client';
import React, { useState } from 'react';
import { 
  Form, FormGroup, Label, Input, FormFeedback, Button, 
  Modal, ModalHeader, ModalBody, ModalFooter 
} from 'reactstrap';

export default function FormularioRegistro() {
  const estadoInicial = {
    nombre: '',
    apellido: '',
    email: '',
    contrasena: '',
    edad: '',
    genero: false,
    rol: '',
    opciones: false,
    notas: '',
    fecha: ''
  };

  const [formData, setFormData] = useState(estadoInicial);
  const [touched, setTouched] = useState({});
  const [modalOpen, setModalOpen] = useState(false);

  const validaciones = {
    nombre: (val) => /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(val),
    apellido: (val) => /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(val),
    email: (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val),
    edad: (val) => val !== '' && Number(val) > 0 && Number(val) <= 100,
    fecha: (val) => {
      if (!val) return false;
      const hoy = new Date();
      hoy.setHours(0, 0, 0, 0);
      const [y, m, d] = val.split('-');
      const fechaIngresada = new Date(y, m - 1, d);
      return fechaIngresada >= hoy;
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    let valorFinal = type === 'checkbox' ? checked : value;

    if (name === 'genero') {
      valorFinal = value === 'true'; 
    }

    setFormData({ ...formData, [name]: valorFinal });
    setTouched({ ...touched, [name]: true });
  };

  const reiniciarFormulario = () => {
    setFormData(estadoInicial);
    setTouched({});
  };

  const toggleModal = () => setModalOpen(!modalOpen);

  return (
    <div style={{ padding: '20px', border: '2px solid #17a2b8', borderRadius: '10px', marginTop: '20px' }}>
      {/* Título requerido por Práctica 5 */}
      <h2>Formulario de Registro</h2>

      <Form style={{ marginTop: '20px' }}>
        {/* 1. NOMBRE */}
        <FormGroup>
          <Label>Nombre</Label>
          <Input 
            type="text" name="nombre" value={formData.nombre} onChange={handleChange}
            valid={touched.nombre && validaciones.nombre(formData.nombre)}
            invalid={touched.nombre && !validaciones.nombre(formData.nombre)}
          />
          <FormFeedback>Este campo solo acepta letras (No números ni símbolos).</FormFeedback>
        </FormGroup>

        {/* 2. APELLIDO */}
        <FormGroup>
          <Label>Apellido</Label>
          <Input 
            type="text" name="apellido" value={formData.apellido} onChange={handleChange}
            valid={touched.apellido && validaciones.apellido(formData.apellido)}
            invalid={touched.apellido && !validaciones.apellido(formData.apellido)}
          />
          <FormFeedback>Este campo solo acepta letras (No números ni símbolos).</FormFeedback>
        </FormGroup>

        {/* 3. EMAIL */}
        <FormGroup>
          <Label>Email</Label>
          <Input 
            type="email" name="email" value={formData.email} onChange={handleChange}
            valid={touched.email && validaciones.email(formData.email)}
            invalid={touched.email && !validaciones.email(formData.email)}
          />
          <FormFeedback>Debe tener un formato de correo electrónico válido (ejemplo@mail.com).</FormFeedback>
        </FormGroup>

        {/* 4. CONTRASEÑA (Sin validación estricta en la práctica) */}
        <FormGroup>
          <Label>Contraseña</Label>
          <Input type="password" name="contrasena" value={formData.contrasena} onChange={handleChange} />
        </FormGroup>

        {/* 5. EDAD */}
        <FormGroup>
          <Label>Edad</Label>
          <Input 
            type="number" name="edad" value={formData.edad} onChange={handleChange}
            valid={touched.edad && validaciones.edad(formData.edad)}
            invalid={touched.edad && !validaciones.edad(formData.edad)}
          />
          <FormFeedback>Solo acepta números positivos, hasta el número 100.</FormFeedback>
        </FormGroup>

        {/* 6. GÉNERO (Radiobuttons) */}
        <FormGroup tag="fieldset">
          <Label>Género</Label>
          <FormGroup check>
            <Label check>
              <Input type="radio" name="genero" value="true" checked={formData.genero === true} onChange={handleChange} />{' '}
              Femenino
            </Label>
          </FormGroup>
          <FormGroup check>
            <Label check>
              <Input type="radio" name="genero" value="false" checked={formData.genero === false} onChange={handleChange} />{' '}
              Masculino
            </Label>
          </FormGroup>
        </FormGroup>

        {/* 7. ROL (Select - String) */}
        <FormGroup>
          <Label>Rol en el sistema</Label>
          <Input type="select" name="rol" value={formData.rol} onChange={handleChange}>
            <option value="">Selecciona un rol...</option>
            <option value="Administrador">Administrador</option>
            <option value="Editor">Editor</option>
            <option value="Lector">Lector</option>
          </Input>
        </FormGroup>

        {/* 8. FECHA DE REGISTRO */}
        <FormGroup>
          <Label>Fecha de Registro</Label>
          <Input 
            type="date" name="fecha" value={formData.fecha} onChange={handleChange}
            valid={touched.fecha && validaciones.fecha(formData.fecha)}
            invalid={touched.fecha && !validaciones.fecha(formData.fecha)}
          />
          <FormFeedback>Solo debe aceptar fechas a partir del día en curso (Hoy o futuro).</FormFeedback>
        </FormGroup>

        {/* 9. NOTAS (TextArea) */}
        <FormGroup>
          <Label>Notas</Label>
          <Input type="textarea" name="notas" value={formData.notas} onChange={handleChange} />
        </FormGroup>

        {/* 10. OPCIONES (Checkbox) */}
        <FormGroup check style={{ marginBottom: '20px' }}>
          <Label check>
            <Input type="checkbox" name="opciones" checked={formData.opciones} onChange={handleChange} />{' '}
            Acepto los términos y condiciones
          </Label>
        </FormGroup>

        {/* BOTONES FINALES DE LA PRÁCTICA 5 */}
        <Button color="primary" onClick={toggleModal} style={{ marginRight: '10px' }}>Mostrar</Button>
        <Button color="secondary" onClick={reiniciarFormulario}>Reiniciar</Button>
      </Form>

      {/* MODAL PARA MOSTRAR LA INFORMACIÓN GUARDADA */}
      <Modal isOpen={modalOpen} toggle={toggleModal}>
        <ModalHeader toggle={toggleModal}>Información Registrada</ModalHeader>
        <ModalBody>
          <ul>
            <li><strong>Nombre:</strong> {formData.nombre}</li>
            <li><strong>Apellido:</strong> {formData.apellido}</li>
            <li><strong>Email:</strong> {formData.email}</li>
            <li><strong>Contraseña:</strong> {formData.contrasena ? '********' : ''}</li>
            <li><strong>Edad:</strong> {formData.edad}</li>
            <li><strong>Género (Booleano):</strong> {formData.genero ? 'True' : 'False'}</li>
            <li><strong>Rol:</strong> {formData.rol}</li>
            <li><strong>Fecha:</strong> {formData.fecha}</li>
            <li><strong>Notas:</strong> {formData.notas}</li>
            <li><strong>Términos (Booleano):</strong> {formData.opciones ? 'True' : 'False'}</li>
          </ul>
        </ModalBody>
        <ModalFooter>
          <Button color="primary" onClick={toggleModal}>Aceptar</Button>
        </ModalFooter>
      </Modal>
    </div>
  );
}