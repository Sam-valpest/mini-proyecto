const form = document.querySelector("#formRegistro");
const nombre = document.querySelector("#nombre");
const correo = document.querySelector("#correo");
const password = document.querySelector("#password");

function mostrarError(campo, selector, mensaje) {
  document.querySelector(selector).textContent = mensaje;
  campo.setAttribute("aria-invalid", String(Boolean(mensaje)));
  return !mensaje;
}

function validarNombre() {
  const valido = nombre.value.trim().length >= 3;
  return mostrarError(nombre, "#errorNombre", valido ? "" : "Escribe al menos 3 caracteres.");
}

function validarCorreo() {
  const valido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo.value.trim());
  return mostrarError(correo, "#errorCorreo", valido ? "" : "Escribe un correo válido.");
}

function validarPassword() {
  const valido = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^a-zA-Z0-9\s]).{8,}$/.test(password.value);
  return mostrarError(password, "#errorPassword", valido ? "" : "Revisa los requisitos de la contraseña.");
}

nombre.addEventListener("input", validarNombre);
correo.addEventListener("input", validarCorreo);
password.addEventListener("input", validarPassword);

form.addEventListener("submit", function (evento) {
  evento.preventDefault();
  const resultados = [validarNombre(), validarCorreo(), validarPassword()];
  if (resultados.includes(false)) {
    form.querySelector('[aria-invalid="true"]').focus();
    return;
  }

  const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
  const direccion = correo.value.trim().toLowerCase();
  if (usuarios.some(usuario => usuario.correo.toLowerCase() === direccion)) {
    mostrarError(correo, "#errorCorreo", "Este correo ya está registrado.");
    correo.focus();
    return;
  }

  usuarios.push({ nombre: nombre.value.trim(), correo: direccion, password: password.value });
  localStorage.setItem("usuarios", JSON.stringify(usuarios));
  window.alert("Registro exitoso");
  window.location.href = "index.html";
});
