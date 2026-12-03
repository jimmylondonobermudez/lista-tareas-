const formulario = document.querySelector("#formulario");
const entradaTarea = document.querySelector("#entradaTarea");
const listaTareas = document.querySelector("#listaTareas");
const mensajeError = document.querySelector("#mensajeError");

const totalTexto = document.querySelector("#total");
const completadasTexto = document.querySelector("#completadas");
const pendientesTexto = document.querySelector("#pendientes");
const porcentajeTexto = document.querySelector("#porcentaje");
const barraProgreso = document.querySelector("#barraProgreso");

function actualizarProgreso() {
    const tareas = listaTareas.querySelectorAll("li[data-tarea]");
    const completadas = listaTareas.querySelectorAll("li.completada").length;
    const total = tareas.length;
    const pendientes = total - completadas;

    let porcentaje = 0;

    if (total > 0) {
        porcentaje = Math.round((completadas / total) * 100);
    }

    totalTexto.textContent = total;
    completadasTexto.textContent = completadas;
    pendientesTexto.textContent = pendientes;
    porcentajeTexto.textContent = porcentaje + " % completado";
    barraProgreso.style.width = porcentaje + "%";

    const mensajeVacio = document.querySelector("#mensajeVacio");

    if (total === 0) {
        mensajeVacio.style.display = "flex";
    } else {
        mensajeVacio.style.display = "none";
    }
}

function agregarTarea(texto) {
    const nuevaTarea = document.createElement("li");
    nuevaTarea.setAttribute("data-tarea", "true");

    const textoTarea = document.createElement("span");
    textoTarea.classList.add("texto-tarea");
    textoTarea.textContent = texto;

    const botones = document.createElement("div");
    botones.classList.add("botones");

    const botonCompletar = document.createElement("button");
    botonCompletar.textContent = "Completar";
    botonCompletar.classList.add("boton-completar");

    const botonEliminar = document.createElement("button");
    botonEliminar.textContent = "Eliminar";
    botonEliminar.classList.add("boton-eliminar");

    botones.append(botonCompletar, botonEliminar);
    nuevaTarea.append(textoTarea, botones);
    listaTareas.append(nuevaTarea);

    actualizarProgreso();
}

formulario.addEventListener("submit", function(evento) {
    evento.preventDefault();

    const texto = entradaTarea.value.trim();

    if (texto === "") {
        mensajeError.textContent = "Escribe una tarea antes de agregarla.";
        return;
    }

    agregarTarea(texto);
    entradaTarea.value = "";
    mensajeError.textContent = "";
    entradaTarea.focus();
});

// Un solo evento para los botones de todas las tareas
listaTareas.addEventListener("click", function(evento) {
    const boton = evento.target;

    if (boton.classList.contains("boton-completar")) {
        const tarea = boton.closest("li");
        tarea.classList.toggle("completada");

        if (tarea.classList.contains("completada")) {
            boton.textContent = "Desmarcar";
        } else {
            boton.textContent = "Completar";
        }

        actualizarProgreso();
    }

    if (boton.classList.contains("boton-eliminar")) {
        const tarea = boton.closest("li");
        tarea.remove();
        actualizarProgreso();
    }
});

actualizarProgreso();