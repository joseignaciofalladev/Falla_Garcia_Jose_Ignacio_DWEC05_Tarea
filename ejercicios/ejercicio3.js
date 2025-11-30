// creacion elemento div general
const div = document.createElement("div");
document.body.appendChild(div);

// creacion elemento input del nombre
const inputnombre = document.createElement("input");
inputnombre.placeholder = "Nombre";
div.appendChild(inputnombre);

// creacion elemento input del apellido
const inputapellido = document.createElement("input");
inputapellido.placeholder = "Apellido";
div.appendChild(inputapellido);

// creacion elemento botón añadir
const botonañadir = document.createElement("button");
botonañadir.textContent = "Añadir";
div.appendChild(botonañadir);

// creacion elemento boton eliminar
const botoneliminar = document.createElement("button");
botoneliminar.textContent = "Eliminar";
div.appendChild(botoneliminar);

// creacion elemento Tabla
const tabla = document.createElement("table");

const header = document.createElement("tr");
header.innerHTML = "<th>Nombre</th><th>Apellidos</th>";
tabla.appendChild(header);
document.body.appendChild(tabla);

// creacion elemento mensaje de error
const mensaje = document.createElement("p");
document.body.appendChild(mensaje);

// array de personas por defecto
const datosiniciales = [
    { nombre: "Raul", apellido: "Serrano" },
    { nombre: "Pedro", apellido: "Lopez" },
    { nombre: "Ana", apellido: "Perez" },
    { nombre: "Maria", apellido: "Carrasco" }
];

// creacion de las filas por defecto
datosiniciales.forEach(p => {
    const fila = document.createElement("tr");
    fila.innerHTML = `<td>${p.nombre}</td><td>${p.apellido}</td>`;
    tabla.appendChild(fila);
});

// mostrar mensajes de error
function mensajeerror(texto) {
    mensaje.textContent = texto;
}

// buscar una persona en la tabla recorriendo cada fila de la tabla
function busquedapersona(nombre, apellido) {

    // seleccionamos las filas de la tabla
    const filas = tabla.querySelectorAll("tr");

    // recorremos cada fila hasta conseguir una fila con el mismo nombre y apellido
    for (let i = 1; i < filas.length; i++) {
        const celdas = filas[i].querySelectorAll("td");
        if (celdas[0].textContent === nombre && celdas[1].textContent === apellido) {
            return filas[i];
        }
    }

    // por si no se encuentra nombre y apellido se devuelve nada
    return null;
}

// evento añadir persona
botonañadir.addEventListener("click", () => {
    // obtenemos los datos introducidos
    const nombre = inputnombre.value.trim();
    const apellido = inputapellido.value.trim();

    // para que no siga apareciendo un mensajo de error cuando hayamos añadido
    mensajeerror("");

    // mensajes de error
    if (!nombre || !apellido) {
        mensajeerror("hay que rellenar los campos");
        return;
    }

    if (busquedapersona(nombre, apellido)) {
        mensajeerror("ya existe en la tabla");
        return;
    }

    // se crea nueva fila en la tabla y se añade el nombre y apellido
    const fila = document.createElement("tr");
    fila.innerHTML = `<td>${nombre}</td><td>${apellido}</td>`;
    tabla.appendChild(fila);
});

// evento eliminar persona
botoneliminar.addEventListener("click", () => {
    const nombre = inputnombre.value.trim();
    const apellido = inputapellido.value.trim();

    mensajeerror("");

    if (!nombre || !apellido) {
        mensajeerror("hay que rellenar los campos");
        return;
    }

    // encontrar la fila con el nombre y apellido
    // ubicado entre los mensajes de error para que funcione durante el recorrido del evento
    const fila = busquedapersona(nombre, apellido);

    if (!fila) {
        mensajeerror("no existe en la tabla");
        return;
    }

   // eliminar fila 
    fila.remove();
});