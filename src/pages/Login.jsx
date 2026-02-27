export default function Login() {
  return (
    <div style={{ padding: 24 }}>
      <h1>Inicio de sesión</h1>
      <p>Hola esto es un prototipo na mas</p>

      <div style={{ display: "grid", gap: 12, maxWidth: 320 }}>
        <input placeholder="Correo" />
        <input placeholder="Contraseña" type="password" />
        <button>Entrar</button>
      </div>
    </div>
  );
}