/* =======================================================
   REGISTRO DE ESTUDIANTES - LÓGICA PRINCIPAL
   ======================================================= */

// Arreglo global: fuente principal de datos del sistema
let estudiantes = [];

// Controla si el formulario está en modo edición y qué índice se edita
let indiceEdicion = null;

/* -------------------- REFERENCIAS DOM -------------------- */
const inputNombre = document.getElementById("nombre");
const selectCarrera = document.getElementById("carrera");
const inputSemestre = document.getElementById("semestre");

const btnRegistrar = document.getElementById("btnRegistrar");
const btnLimpiar = document.getElementById("btnLimpiar");
const btnVerJsonGeneral = document.getElementById("btnVerJsonGeneral");

const cuerpoTabla = document.getElementById("cuerpoTabla");
const contadorEstudiantes = document.getElementById("contadorEstudiantes");
const mensajeAlerta = document.getElementById("mensajeAlerta");

const inputBusqueda = document.getElementById("inputBusqueda");
const btnBuscar = document.getElementById("btnBuscar");
const btnLimpiarBusqueda = document.getElementById("btnLimpiarBusqueda");

const selectFiltroCarrera = document.getElementById("selectFiltroCarrera");
const btnFiltrar = document.getElementById("btnFiltrar");

const contenidoJson = document.getElementById("contenidoJson");
const modalJsonEl = document.getElementById("modalJson");
const modalJson = new bootstrap.Modal(modalJsonEl);

/* -------------------- EVENTOS -------------------- */
btnRegistrar.addEventListener("click", registrarOEditarEstudiante);
btnLimpiar.addEventListener("click", limpiarTodo);
btnVerJsonGeneral.addEventListener("click", mostrarJsonGeneral);

btnBuscar.addEventListener("click", buscarEstudiantes);
btnLimpiarBusqueda.addEventListener("click", limpiarBusqueda);
btnFiltrar.addEventListener("click", filtrarPorCarrera);

/* =======================================================
   REGISTRO / EDICIÓN
   ======================================================= */
function registrarOEditarEstudiante() {
  const nombre = inputNombre.value.trim();
  const carrera = selectCarrera.value;
  const semestre = inputSemestre.value;

  if (!validarCampos(nombre, carrera, semestre)) {
    return;
  }

  const estudiante = {
    nombre: nombre,
    carrera: carrera,
    semestre: Number(semestre)
  };

  if (indiceEdicion === null) {
    // Modo agregar
    estudiantes.push(estudiante);
    mostrarMensaje("Estudiante registrado correctamente.", "success");
    notificarToast("Estudiante agregado", "#198754");
  } else {
    // Modo edición: se reemplaza el estudiante en el índice correspondiente
    estudiantes[indiceEdicion] = estudiante;
    mostrarMensaje("Estudiante actualizado correctamente.", "info");
    notificarToast("Cambios guardados", "#0d6efd");
    finalizarModoEdicion();
  }

  renderizarTabla(estudiantes);
  actualizarContador();
  limpiarFormulario();
}

function validarCampos(nombre, carrera, semestre) {
  if (nombre === "" || carrera === "" || semestre === "") {
    mostrarMensaje("Debe completar todos los campos.", "warning");
    return false;
  }
  if (nombre.length < 3) {
    mostrarMensaje("El nombre debe tener al menos 3 caracteres.", "warning");
    return false;
  }
  const sem = Number(semestre);
  if (Number.isNaN(sem) || sem < 1 || sem > 10) {
    mostrarMensaje("El semestre debe estar entre 1 y 10.", "warning");
    return false;
  }
  return true;
}

/* =======================================================
   RENDERIZADO DE TABLA
   ======================================================= */
function renderizarTabla(lista) {
  // Se limpia el contenido actual del cuerpo de la tabla
  cuerpoTabla.innerHTML = "";

  lista.forEach((estudiante, index) => {
    // Se busca el índice REAL dentro del arreglo original,
    // necesario porque "lista" puede ser un subconjunto filtrado
    const indiceReal = estudiantes.indexOf(estudiante);

    const fila = document.createElement("tr");

    const celdaNumero = document.createElement("td");
    celdaNumero.textContent = index + 1;

    const celdaNombre = document.createElement("td");
    celdaNombre.textContent = estudiante.nombre;

    const celdaCarrera = document.createElement("td");
    celdaCarrera.textContent = nombreCarreraLegible(estudiante.carrera);

    const celdaSemestre = document.createElement("td");
    celdaSemestre.textContent = estudiante.semestre;

    const celdaAcciones = document.createElement("td");
    celdaAcciones.appendChild(crearBotonAccion("JSON", "btn-outline-dark", () => mostrarJsonIndividual(indiceReal)));
    celdaAcciones.appendChild(crearBotonAccion("Editar", "btn-outline-primary", () => editarEstudiante(indiceReal)));
    celdaAcciones.appendChild(crearBotonAccion("Eliminar", "btn-outline-danger", () => confirmarEliminacion(indiceReal)));

    fila.appendChild(celdaNumero);
    fila.appendChild(celdaNombre);
    fila.appendChild(celdaCarrera);
    fila.appendChild(celdaSemestre);
    fila.appendChild(celdaAcciones);

    cuerpoTabla.appendChild(fila);
  });
}

function crearBotonAccion(texto, clase, accion) {
  const boton = document.createElement("button");
  boton.type = "button";
  boton.textContent = texto;
  boton.className = `btn btn-sm ${clase} me-1 mb-1`;
  boton.addEventListener("click", accion);
  return boton;
}

function nombreCarreraLegible(valor) {
  switch (valor) {
    case "TI": return "Tecnologías de la Información";
    case "Software": return "Software";
    case "Redes": return "Redes";
    default: return valor;
  }
}

/* =======================================================
   JSON INDIVIDUAL Y GENERAL (MODAL)
   ======================================================= */
function mostrarJsonIndividual(indice) {
  const estudiante = estudiantes[indice];
  abrirModalJson(JSON.stringify(estudiante, null, 2), `JSON de ${estudiante.nombre}`);
}

function mostrarJsonGeneral() {
  if (estudiantes.length === 0) {
    abrirModalJson("No existen estudiantes registrados todavía.", "JSON general");
    return;
  }
  abrirModalJson(JSON.stringify(estudiantes, null, 2), "JSON general de estudiantes");
}

function abrirModalJson(texto, titulo) {
  document.getElementById("modalJsonLabel").textContent = titulo;
  contenidoJson.textContent = texto;
  modalJson.show();
}

/* =======================================================
   EDICIÓN
   ======================================================= */
function editarEstudiante(indice) {
  const estudiante = estudiantes[indice];

  inputNombre.value = estudiante.nombre;
  selectCarrera.value = estudiante.carrera;
  inputSemestre.value = estudiante.semestre;

  indiceEdicion = indice;

  btnRegistrar.textContent = "Guardar cambios";
  btnRegistrar.classList.remove("btn-primary");
  btnRegistrar.classList.add("btn-warning");

  mostrarMensaje(`Editando a ${estudiante.nombre}. Modifique los datos y presione "Guardar cambios".`, "info");

  // Se lleva al usuario hacia el formulario
  inputNombre.scrollIntoView({ behavior: "smooth", block: "center" });
}

function finalizarModoEdicion() {
  indiceEdicion = null;
  btnRegistrar.textContent = "Registrar estudiante";
  btnRegistrar.classList.remove("btn-warning");
  btnRegistrar.classList.add("btn-primary");
}

/* =======================================================
   ELIMINACIÓN
   ======================================================= */
function confirmarEliminacion(indice) {
  const estudiante = estudiantes[indice];

  Swal.fire({
    title: "¿Eliminar estudiante?",
    text: `Se eliminará el registro de ${estudiante.nombre}. Esta acción no se puede deshacer.`,
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Sí, eliminar",
    cancelButtonText: "Cancelar",
    confirmButtonColor: "#dc3545"
  }).then((resultado) => {
    if (resultado.isConfirmed) {
      eliminarEstudiante(indice);
    }
  });
}

function eliminarEstudiante(indice) {
  const eliminado = estudiantes.splice(indice, 1)[0];

  // Si se elimina el registro que estaba en edición, se cancela ese modo
  if (indiceEdicion === indice) {
    finalizarModoEdicion();
    limpiarFormulario();
  }

  renderizarTabla(estudiantes);
  actualizarContador();
  mostrarMensaje(`Estudiante ${eliminado.nombre} eliminado.`, "danger");
  notificarToast("Estudiante eliminado", "#dc3545");
}

/* =======================================================
   BÚSQUEDA
   ======================================================= */
function buscarEstudiantes() {
  const texto = inputBusqueda.value.trim().toLowerCase();

  if (texto === "") {
    renderizarTabla(estudiantes);
    return;
  }

  const resultados = estudiantes.filter((estudiante) => {
    const nombre = estudiante.nombre.toLowerCase();
    const carrera = nombreCarreraLegible(estudiante.carrera).toLowerCase();
    const semestre = String(estudiante.semestre);

    return nombre.includes(texto) || carrera.includes(texto) || semestre.includes(texto);
  });

  renderizarTabla(resultados);

  if (resultados.length === 0) {
    mostrarMensaje("No se encontraron estudiantes con ese criterio de búsqueda.", "warning");
  }
}

function limpiarBusqueda() {
  inputBusqueda.value = "";
  renderizarTabla(estudiantes);
}

/* =======================================================
   FILTRO POR CARRERA
   ======================================================= */
function filtrarPorCarrera() {
  const carreraSeleccionada = selectFiltroCarrera.value;

  if (carreraSeleccionada === "Todas") {
    renderizarTabla(estudiantes);
    return;
  }

  const resultados = estudiantes.filter(
    (estudiante) => estudiante.carrera === carreraSeleccionada
  );

  renderizarTabla(resultados);

  if (resultados.length === 0) {
    mostrarMensaje("No hay estudiantes registrados en esa carrera.", "warning");
  }
}

/* =======================================================
   CONTADOR
   ======================================================= */
function actualizarContador() {
  contadorEstudiantes.textContent = estudiantes.length;
}

/* =======================================================
   LIMPIEZA
   ======================================================= */
function limpiarFormulario() {
  inputNombre.value = "";
  selectCarrera.value = "";
  inputSemestre.value = "";
}

function limpiarTodo() {
  Swal.fire({
    title: "¿Limpiar todo?",
    text: "Se eliminarán todos los estudiantes registrados, la tabla y el formulario.",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Sí, limpiar",
    cancelButtonText: "Cancelar",
    confirmButtonColor: "#dc3545"
  }).then((resultado) => {
    if (resultado.isConfirmed) {
      estudiantes = [];
      finalizarModoEdicion();
      limpiarFormulario();
      renderizarTabla(estudiantes);
      actualizarContador();
      inputBusqueda.value = "";
      selectFiltroCarrera.value = "Todas";
      mostrarMensaje("Se limpiaron todos los registros.", "secondary");
      notificarToast("Todo se limpió correctamente", "#6c757d");
    }
  });
}

/* =======================================================
   MENSAJES VISUALES
   ======================================================= */
function mostrarMensaje(texto, tipo) {
  mensajeAlerta.className = `alert alert-${tipo} mt-4`;
  mensajeAlerta.textContent = texto;
}

function notificarToast(texto, color) {
  Toastify({
    text: texto,
    duration: 2500,
    gravity: "top",
    position: "right",
    style: { background: color }
  }).showToast();
}

/* =======================================================
   ESTADO INICIAL
   ======================================================= */
renderizarTabla(estudiantes);
actualizarContador();
