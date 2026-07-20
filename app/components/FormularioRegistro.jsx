'use client';
import React, { useState } from 'react';
import { 
  Form, FormGroup, Label, Input, FormFeedback, Button, 
  Modal, ModalHeader, ModalBody, ModalFooter, Table
} from 'reactstrap';

export default function FormularioRegistro() {
  const estadoInicial = {
    nombre: '', apellido: '', email: '', contrasena: '', 
    edad: '', genero: false, rol: '', opciones: false, notas: '', fecha: ''
  };

  // Estados del Formulario Principal
  const [formData, setFormData] = useState(estadoInicial);
  const [touched, setTouched] = useState({});
  const [modalOpen, setModalOpen] = useState(false);

  // --- NUEVOS ESTADOS PARA LA PRÁCTICA 7 ---
  const [registros, setRegistros] = useState([]); // ARRAY para guardar la lista de registros
  const [modalEditar, setModalEditar] = useState(false); // Modal exclusivo para editar
  const [registroEditando, setRegistroEditando] = useState(estadoInicial); // Datos temporales al editar
  const [indexEditando, setIndexEditando] = useState(null); // Saber qué fila estamos editando

  // Validaciones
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
      return new Date(y, m - 1, d) >= hoy;
    }
  };

  // Manejo de cambios en el formulario principal
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    let valorFinal = type === 'checkbox' ? checked : value;
    if (name === 'genero') valorFinal = value === 'true';
    setFormData({ ...formData, [name]: valorFinal });
    setTouched({ ...touched, [name]: true });
  };

  // --- FUNCIONES DE LA TABLA Y ARRAYS (PRÁCTICA 7) ---
  
  // Guardar en el Array
  const guardarRegistro = () => {
    // Usamos el operador spread [...] para copiar el array anterior y agregar el nuevo al final
    setRegistros([...registros, formData]);
    reiniciarFormulario();
  };

  // Eliminar del Array usando .filter()
  const eliminarRegistro = (indexParaBorrar) => {
    const nuevosRegistros = registros.filter((_, index) => index !== indexParaBorrar);
    setRegistros(nuevosRegistros);
  };

  // Abrir Modal de Edición
  const abrirModalEditar = (registro, index) => {
    setRegistroEditando(registro);
    setIndexEditando(index);
    setModalEditar(true);
  };

  // Manejo de cambios en el Modal de Edición
  const handleChangeEditar = (e) => {
    const { name, value, type, checked } = e.target;
    let valorFinal = type === 'checkbox' ? checked : value;
    if (name === 'genero') valorFinal = value === 'true';
    setRegistroEditando({ ...registroEditando, [name]: valorFinal });
  };

  // Guardar cambios editados usando .map()
  const guardarEdicion = () => {
    const registrosActualizados = registros.map((registro, index) => 
      index === indexEditando ? registroEditando : registro
    );
    setRegistros(registrosActualizados);
    setModalEditar(false);
  };

  // Utilidades
  const reiniciarFormulario = () => {
    setFormData(estadoInicial);
    setTouched({});
  };
  const toggleModal = () => setModalOpen(!modalOpen);
  const toggleModalEditar = () => setModalEditar(!modalEditar);

  return (
    <div style={{ padding: '20px', border: '2px solid #17a2b8', borderRadius: '10px', marginTop: '20px' }}>
      <h2>Formulario de Registro</h2>

      <Form style={{ marginTop: '20px' }}>
        <FormGroup>
          <Label>Nombre</Label>
          <Input type="text" name="nombre" value={formData.nombre} onChange={handleChange} valid={touched.nombre && validaciones.nombre(formData.nombre)} invalid={touched.nombre && !validaciones.nombre(formData.nombre)} />
        </FormGroup>

        <FormGroup>
          <Label>Apellido</Label>
          <Input type="text" name="apellido" value={formData.apellido} onChange={handleChange} valid={touched.apellido && validaciones.apellido(formData.apellido)} invalid={touched.apellido && !validaciones.apellido(formData.apellido)} />
        </FormGroup>

        <FormGroup>
          <Label>Email</Label>
          <Input type="email" name="email" value={formData.email} onChange={handleChange} valid={touched.email && validaciones.email(formData.email)} invalid={touched.email && !validaciones.email(formData.email)} />
        </FormGroup>

        <FormGroup>
          <Label>Contraseña</Label>
          <Input type="password" name="contrasena" value={formData.contrasena} onChange={handleChange} />
        </FormGroup>

        <FormGroup>
          <Label>Edad</Label>
          <Input type="number" name="edad" value={formData.edad} onChange={handleChange} valid={touched.edad && validaciones.edad(formData.edad)} invalid={touched.edad && !validaciones.edad(formData.edad)} />
        </FormGroup>

        <FormGroup tag="fieldset">
          <Label>Género</Label>
          <FormGroup check>
            <Label check>
              <Input type="radio" name="genero" value="true" checked={formData.genero === true} onChange={handleChange} /> Femenino
            </Label>
          </FormGroup>
          <FormGroup check>
            <Label check>
              <Input type="radio" name="genero" value="false" checked={formData.genero === false} onChange={handleChange} /> Masculino
            </Label>
          </FormGroup>
        </FormGroup>

        <FormGroup>
          <Label>Rol en el sistema</Label>
          <Input type="select" name="rol" value={formData.rol} onChange={handleChange}>
            <option value="">Selecciona un rol...</option>
            <option value="Administrador">Administrador</option>
            <option value="Editor">Editor</option>
            <option value="Lector">Lector</option>
          </Input>
        </FormGroup>

        <FormGroup>
          <Label>Fecha de Registro</Label>
          <Input type="date" name="fecha" value={formData.fecha} onChange={handleChange} valid={touched.fecha && validaciones.fecha(formData.fecha)} invalid={touched.fecha && !validaciones.fecha(formData.fecha)} />
        </FormGroup>

        <FormGroup>
          <Label>Notas</Label>
          <Input type="textarea" name="notas" value={formData.notas} onChange={handleChange} />
        </FormGroup>

        <FormGroup check style={{ marginBottom: '20px' }}>
          <Label check>
            <Input type="checkbox" name="opciones" checked={formData.opciones} onChange={handleChange} /> Acepto los términos y condiciones
          </Label>
        </FormGroup>

        <Button color="success" onClick={guardarRegistro} style={{ marginRight: '10px' }}>Guardar</Button>
        <Button color="primary" onClick={toggleModal} style={{ marginRight: '10px' }}>Mostrar</Button>
        <Button color="secondary" onClick={reiniciarFormulario}>Reiniciar</Button>
      </Form>

      {/* --- TABLA DE REGISTROS (PRÁCTICA 7) --- */}
      <h3 style={{ marginTop: '40px' }}>Registros Guardados ({registros.length})</h3>
      <Table striped bordered responsive style={{ marginTop: '15px' }}>
        <thead className="table-dark">
          <tr>
            <th>Nombre</th>
            <th>Email</th>
            <th>Rol</th>
            <th style={{ textAlign: 'center' }}>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {registros.length === 0 ? (
            <tr><td colSpan="4" style={{ textAlign: 'center' }}>No hay registros en el Array.</td></tr>
          ) : (
            registros.map((reg, index) => (
              <tr key={index}>
                <td>{reg.nombre} {reg.apellido}</td>
                <td>{reg.email}</td>
                <td>{reg.rol}</td>
                <td style={{ textAlign: 'center' }}>
                  {/* Botón Editar (Lápiz) */}
                  <Button color="warning" size="sm" onClick={() => abrirModalEditar(reg, index)} style={{ marginRight: '10px' }}>
                    <i className="fa fa-pencil"></i>
                  </Button>
                  {/* Botón Eliminar (Basurero) */}
                  <Button color="danger" size="sm" onClick={() => eliminarRegistro(index)}>
                    <i className="fa fa-trash"></i>
                  </Button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </Table>

      {/* Modal Mostrar Información Original */}
      <Modal isOpen={modalOpen} toggle={toggleModal}>
        <ModalHeader toggle={toggleModal}>Información en el Formulario</ModalHeader>
        <ModalBody>
          <p>Revisa los campos actuales antes de guardar.</p>
        </ModalBody>
        <ModalFooter><Button color="primary" onClick={toggleModal}>Aceptar</Button></ModalFooter>
      </Modal>

      {/* Modal Editar (PRÁCTICA 7) */}
      <Modal isOpen={modalEditar} toggle={toggleModalEditar}>
        <ModalHeader toggle={toggleModalEditar}>Editar Registro</ModalHeader>
        <ModalBody>
          <FormGroup>
            <Label>Nombre</Label>
            <Input type="text" name="nombre" value={registroEditando.nombre} onChange={handleChangeEditar} />
          </FormGroup>
          <FormGroup>
            <Label>Apellido</Label>
            <Input type="text" name="apellido" value={registroEditando.apellido} onChange={handleChangeEditar} />
          </FormGroup>
          <FormGroup>
            <Label>Email</Label>
            <Input type="email" name="email" value={registroEditando.email} onChange={handleChangeEditar} />
          </FormGroup>
          <FormGroup>
            <Label>Rol</Label>
            <Input type="select" name="rol" value={registroEditando.rol} onChange={handleChangeEditar}>
              <option value="Administrador">Administrador</option>
              <option value="Editor">Editor</option>
              <option value="Lector">Lector</option>
            </Input>
          </FormGroup>
        </ModalBody>
        <ModalFooter>
          <Button color="success" onClick={guardarEdicion}>Guardar Cambios</Button>
          <Button color="secondary" onClick={toggleModalEditar}>Cancelar</Button>
        </ModalFooter>
      </Modal>

    </div>
  );
}