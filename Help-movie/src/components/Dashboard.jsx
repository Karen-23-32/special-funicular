import React, { useState } from 'react';
import './Dashboard.css';

const Dashboard = ({ usuario, onLogout }) => {
  const [seccion, setSeccion] = useState('inicio');
  const [editando, setEditando] = useState(false);
  const [solicitudes, setSolicitudes] = useState([]);
  
  const [nuevoViaje, setNuevoViaje] = useState({ 
    origen: '', destino: '', precio: '', pasajeros: '', fecha: '', hora: '', metodoPago: 'Efectivo' 
  });

  const [vehiculo, setVehiculo] = useState(() => {
    const guardado = localStorage.getItem("vehiculo");
    return guardado ? JSON.parse(guardado) : { color: '', modelo: '', capacidad: '', placas: '' };
  });

  const [datosEditables, setDatosEditables] = useState(() => {
    const guardado = localStorage.getItem("perfilUsuario");
    return guardado ? JSON.parse(guardado) : {
      nombre: usuario?.nombre || '',
      telefono: usuario?.telefono || '',
      licencia: usuario?.licencia || ''
    };
  });

  const handleGuardarVehiculo = () => { localStorage.setItem("vehiculo", JSON.stringify(vehiculo)); alert("Vehículo guardado"); };
  const handleGuardar = () => { localStorage.setItem("perfilUsuario", JSON.stringify(datosEditables)); setEditando(false); alert("Datos guardados permanentemente"); };

  const gestionarSolicitud = (id, accion) => {
    if (accion === 'rechazar') {
      setSolicitudes(solicitudes.filter(s => s.id !== id));
      alert("Solicitud eliminada.");
    } else {
      setSolicitudes(solicitudes.map(s => s.id === id ? { ...s, estado: 'confirmado' } : s));
      alert("¡Viaje aceptado! El viaje iniciará pronto.");
    }
  };

  const handlePublicarViaje = () => {
    const nuevaSolicitud = { id: Date.now(), pasajero: datosEditables.nombre || 'Pasajero', ...nuevoViaje, estado: 'pendiente' };
    setSolicitudes([...solicitudes, nuevaSolicitud]);
    alert("¡Tu solicitud se ha publicado!");
    setSeccion('inicio');
    setNuevoViaje({ origen: '', destino: '', precio: '', pasajeros: '', fecha: '', hora: '', metodoPago: 'Efectivo' });
  };

  return (
    <div className="dashboard-container">
      <div className="sidebar">
        <div>
          <h2>Help Móvil</h2>
          <div className="menu-items">
            <p className="menu-link" onClick={() => setSeccion('inicio')}>Inicio</p>
            <p className="menu-link" onClick={() => setSeccion('usuario')}>Usuario</p>
            {(usuario?.tipo === 'Conductor' || usuario?.tipo === 'Ambos') && <p className="menu-link" onClick={() => setSeccion('buscar')}>Solicitudes recibidas</p>}
            {(usuario?.tipo === 'Pasajero' || usuario?.tipo === 'Ambos') && <p className="menu-link" onClick={() => setSeccion('publicar')}>Publicar mi viaje</p>}
          </div>
        </div>
        <button className="logout-btn" onClick={onLogout}>Cerrar sesión</button>
      </div>

      <div className="main-content">
        {seccion === 'inicio' && (
          <div className="user-details">
            <h2>Bienvenido</h2>
            <p>Hola, {datosEditables.nombre}. ¿A dónde vamos hoy?</p>
          </div>
        )}

        {seccion === 'usuario' && (
          <div className="user-details">
            <h2>Datos del Usuario</h2>
            <button onClick={() => editando ? handleGuardar() : setEditando(true)}>
              {editando ? 'Guardar Cambios' : 'Editar Perfil'}
            </button>
            <hr />
            <p><strong>Nombre:</strong> {editando ? <input value={datosEditables.nombre} onChange={(e) => setDatosEditables({...datosEditables, nombre: e.target.value})} /> : datosEditables.nombre}</p>
            <p><strong>Teléfono:</strong> {editando ? <input value={datosEditables.telefono} onChange={(e) => setDatosEditables({...datosEditables, telefono: e.target.value})} /> : datosEditables.telefono}</p>
            {!editando && (
              <>
                <p><strong>Matrícula:</strong> {usuario?.matricula}</p>
                <p><strong>Correo:</strong> {usuario?.correo}</p>
                <p><strong>Tipo:</strong> {usuario?.tipo === 'Ambos' ? 'Pasajero/Conductor' : usuario?.tipo}</p>
              </>
            )}
            {(usuario?.tipo === 'Conductor' || usuario?.tipo === 'Ambos') && (
              <div style={{ marginTop: '40px', padding: '15px', border: '1px solid #2d5a27', borderRadius: '8px' }}>
                <h3>Información de Conductor y Vehículo</h3>
                <p><strong>Licencia:</strong> {editando ? <input value={datosEditables.licencia} onChange={(e) => setDatosEditables({...datosEditables, licencia: e.target.value})} /> : datosEditables.licencia}</p>
                <p><strong>Color:</strong> {editando ? <input value={vehiculo.color} onChange={(e) => setVehiculo({...vehiculo, color: e.target.value})} /> : vehiculo.color}</p>
                <p><strong>Modelo:</strong> {editando ? <input value={vehiculo.modelo} onChange={(e) => setVehiculo({...vehiculo, modelo: e.target.value})} /> : vehiculo.modelo}</p>
                <p><strong>Capacidad:</strong> {editando ? <input type="number" value={vehiculo.capacidad} onChange={(e) => setVehiculo({...vehiculo, capacidad: e.target.value})} /> : vehiculo.capacidad}</p>
                <p><strong>Placas:</strong> {editando ? <input value={vehiculo.placas} onChange={(e) => setVehiculo({...vehiculo, placas: e.target.value})} /> : vehiculo.placas}</p>
                {editando && <button onClick={handleGuardarVehiculo}>Guardar cambios del vehículo</button>}
              </div>
            )}
          </div>
        )}

        {seccion === 'buscar' && (
           <div className="user-details">
             <h2>Solicitudes de Pasajeros</h2>
             {solicitudes.map(s => (
               <div key={s.id} style={{ border: '1px solid #2d5a27', padding: '15px', margin: '10px 0', borderRadius: '8px' }}>
                 <p><strong>Pasajero:</strong> {s.pasajero}</p>
                 <p><strong>Ruta:</strong> {s.origen} a {s.destino}</p>
                 <p><strong>Pasajeros:</strong> {s.pasajeros} | <strong>Costo:</strong> ${s.precio}</p>
                 <p><strong>Fecha:</strong> {s.fecha} a las {s.hora}</p>
                 <p><strong>Método de pago:</strong> {s.metodoPago}</p>
                 {s.estado === 'pendiente' && (
                   <div style={{marginTop: '10px'}}>
                     <button onClick={() => gestionarSolicitud(s.id, 'aceptar')} style={{marginRight: '10px'}}>Aceptar</button>
                     <button onClick={() => gestionarSolicitud(s.id, 'rechazar')}>Rechazar</button>
                   </div>
                 )}
               </div>
             ))}
           </div>
        )}

        {seccion === 'publicar' && (
           <div className="user-details">
             <h2>Publicar mi necesidad de viaje</h2>
             <input placeholder="Origen" style={{display: 'block', margin: '10px 0'}} onChange={(e) => setNuevoViaje({...nuevoViaje, origen: e.target.value})} />
             <input placeholder="Destino" style={{display: 'block', margin: '10px 0'}} onChange={(e) => setNuevoViaje({...nuevoViaje, destino: e.target.value})} />
             <input placeholder="Precio" type="number" style={{display: 'block', margin: '10px 0'}} onChange={(e) => setNuevoViaje({...nuevoViaje, precio: e.target.value})} />
             <input placeholder="Número de personas" type="number" style={{display: 'block', margin: '10px 0'}} onChange={(e) => setNuevoViaje({...nuevoViaje, pasajeros: e.target.value})} />
             <select style={{display: 'block', margin: '10px 0'}} onChange={(e) => setNuevoViaje({...nuevoViaje, metodoPago: e.target.value})}>
               <option value="Efectivo">Efectivo</option>
               <option value="Tarjeta">Tarjeta</option>
             </select>
             <input type="date" style={{display: 'block', margin: '10px 0'}} onChange={(e) => setNuevoViaje({...nuevoViaje, fecha: e.target.value})} />
             <input type="time" style={{display: 'block', margin: '10px 0'}} onChange={(e) => setNuevoViaje({...nuevoViaje, hora: e.target.value})} />
             <button onClick={handlePublicarViaje}>Publicar solicitud</button>
           </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;