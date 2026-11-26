const bienvenida = document.querySelector("#bienvenida");
const cerrarSesion = document.querySelector("#cerrarSesion");

const formulario = document.querySelector("#formProyecto");
const registros = document.querySelector("#registros");
const mensaje = document.querySelector("#mensajeProyecto");

function mostrarProyectos(proyectos) {
  registros.replaceChildren();
  if (proyectos.length === 0) {
    registros.textContent = "Aún no has registrado proyectos.";
    return;
  }

  for (const proyecto of proyectos) {
    const detalle = document.createElement("details");
    const titulo = document.createElement("summary");
    titulo.textContent = proyecto.titulo;
    detalle.append(titulo);

    const lista = document.createElement("dl");
    for (const campo of formulario.querySelectorAll("input[name]")) {
      const etiqueta = document.createElement("dt");
      etiqueta.textContent = campo.labels[0].textContent;
      const valor = document.createElement("dd");
      valor.textContent = proyecto[campo.name];
      lista.append(etiqueta, valor);
    }
    detalle.append(lista);
    registros.append(detalle);
  }
}

function verificarSesion() {
  const usuario = JSON.parse(localStorage.getItem("usuarioActivo"));
  if (!usuario) {
    window.location.replace("index.html");
    return;
  }
  bienvenida.textContent = usuario.nombre;
  return "proyectos:" + usuario.correo.toLowerCase();
}

function obtenerProyectos(clave) {
  return JSON.parse(localStorage.getItem(clave)) || [];
}

window.addEventListener("pageshow", function () {
  const clave = verificarSesion();
  if (clave) mostrarProyectos(obtenerProyectos(clave));
});

formulario.addEventListener("input", function (evento) {
  evento.target.setCustomValidity("");
  mensaje.textContent = "";
});

formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();
  const clave = verificarSesion();
  if (!clave) return;

  const proyecto = {};
  for (const [nombre, valor] of new FormData(formulario)) {
    proyecto[nombre] = valor.trim();
    if (!proyecto[nombre]) {
      const campo = formulario.elements.namedItem(nombre);
      campo.setCustomValidity("Completa este campo.");
      campo.reportValidity();
      return;
    }
  }
  if (proyecto.entrega < proyecto.inicio) {
    mensaje.textContent = "La fecha de entrega debe ser igual o posterior a la fecha de inicio.";
    formulario.elements.entrega.focus();
    return;
  }

  const proyectos = obtenerProyectos(clave);
  proyectos.push(proyecto);
  try {
    localStorage.setItem(clave, JSON.stringify(proyectos));
  } catch {
    mensaje.textContent = "El navegador no pudo guardar el proyecto. Revisa el espacio disponible.";
    return;
  }
  mostrarProyectos(proyectos);
  formulario.reset();
  mensaje.textContent = "Proyecto guardado.";
});

cerrarSesion.addEventListener("click", function () {
  localStorage.removeItem("usuarioActivo");
  window.location.replace("index.html");
});
