import React, { useState } from 'react';
import Login from './components/Login';
import Registro from './components/Registro';
import Dashboard from './components/Dashboard';

function App() {
  const [vista, setVista] = useState('login'); // 'login', 'registro', o 'dashboard'
  const [usuario, setUsuario] = useState(null); // Aquí guardamos los datos

  return (
    <>
      {vista === 'login' && <Login setVista={setVista} onLogin={setUsuario} />}
      {vista === 'registro' && <Registro setVista={setVista} onRegistrar={setUsuario} />}
      {vista === 'dashboard' && (
        <Dashboard 
          usuario={usuario} 
          onLogout={() => { setUsuario(null); setVista('login'); }} 
        />
      )}
    </>
  );
}
export default App;