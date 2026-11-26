const form = document.querySelector("#formLogin");
const correo = document.querySelector("#correo");
const password = document.querySelector("#password");
const error = document.querySelector("#errorLogin");

form.addEventListener("submit", function (evento) {
  evento.preventDefault();
  const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
  const direccion = correo.value.trim().toLowerCase();
  const usuario = usuarios.find(persona =>
    persona.correo.toLowerCase() === direccion && persona.password === password.value
  );

  if (!usuario) {
    error.textContent = "Correo o contraseña incorrectos.";
    return;
  }

  localStorage.setItem("usuarioActivo", JSON.stringify({ nombre: usuario.nombre, correo: usuario.correo }));
  window.location.href = "inicio.html";
});
