import React, { useState } from 'react';
import './Login.css';

const Login = ({ setVista, onLogin }) => {
  const [correo, setCorreo] = useState('');
  const [pass, setPass] = useState('');

  const verificar = () => {
    const guardado = JSON.parse(localStorage.getItem('usuario_registrado'));
    if (guardado && guardado.correo === correo && guardado.password === pass) {
      onLogin(guardado);
      setVista('dashboard');
    } else {
      alert("Correo o contraseña incorrectos");
    }
  };

  return (
    <div className="login-wrapper">
      <div className="login-card">
        <h2>Iniciar sesión</h2>
        <input placeholder="Correo" onChange={(e) => setCorreo(e.target.value)} />
        <input type="password" placeholder="Contraseña" onChange={(e) => setPass(e.target.value)} />
        <button className="login-button" onClick={verificar}>Iniciar sesión</button>
        <button className="register-link" onClick={() => setVista('registro')}>¿No tienes cuenta? Regístrate</button>
      </div>
    </div>
  );
};
export default Login;