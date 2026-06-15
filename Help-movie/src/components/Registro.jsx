import React, { useState } from 'react';
import './Registro.css';

const Registro = ({ onRegistrar }) => {
  const [formData, setFormData] = useState({
    nombre: '', apellidoP: '', apellidoM: '', matricula: '', correo: '', telefono: '',
    tipoUsuario: 'Pasajero', licencia: 'No', color: '', modelo: '', capacidad: '', placas: ''
  });

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  return (
    <div className="registro-container">
      <h2>Registro de Usuario</h2>
      <form className="registro-form">
        <input name="nombre" placeholder="Nombre" onChange={handleChange} />
        <input name="apellidoP" placeholder="Apellido Paterno" onChange={handleChange} />
        <input name="apellidoM" placeholder="Apellido Materno" onChange={handleChange} />
        <input name="matricula" placeholder="Matrícula" onChange={handleChange} />
        <input name="correo" placeholder="Correo" onChange={handleChange} />
        <input name="telefono" placeholder="Teléfono" onChange={handleChange} />
        
        <label>Tipo de Usuario:</label>
        <select name="tipoUsuario" onChange={handleChange}>
          <option value="Pasajero">Pasajero</option>
          <option value="Conductor">Conductor</option>
          <option value="Ambos">Ambos</option>
        </select>

        {(formData.tipoUsuario === 'Conductor' || formData.tipoUsuario === 'Ambos') && (
          <div className="datos-conductor-box">
            <h3>Datos de Conductor</h3>
            <label>¿Cuentas con licencia vigente?:</label>
            <select name="licencia" onChange={handleChange}>
              <option value="No">No</option>
              <option value="Sí">Sí</option>
            </select>
            <input name="color" placeholder="Color del Auto" onChange={handleChange} />
            <input name="modelo" placeholder="Modelo del Auto" onChange={handleChange} />
            <input name="capacidad" placeholder="Capacidad (pasajeros)" onChange={handleChange} />
            <input name="placas" placeholder="Placas" onChange={handleChange} />
          </div>
        )}
        <button type="submit" className="btn-registro">Registrarse</button>
      </form>
    </div>
  );
};

export default Registro;