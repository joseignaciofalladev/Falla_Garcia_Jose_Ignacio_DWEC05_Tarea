// creacion deel titulo con mi nombre, haciendo el titulo, asignarle clase css y mostrarlo en el body del html
const titulo = document.createElement('h1');
titulo.textContent = 'Jose Ignacio Falla Garcia';
titulo.classList.add('titulo');
document.body.appendChild(titulo);

// creacion del contenedor donde iran los articulos, haciendo el div y asignarle clase para el css
const contenedor = document.createElement('div');
contenedor.classList.add('contenedor');
document.body.appendChild(contenedor);

// Recorrer el array de los datos y generar html
datos.forEach((articulo) => {

    // crear el div de cada articulo
    const articuloelem = document.createElement('div');
    articuloelem.classList.add('articulo');

    // se crea y agrega el nombre del articulo
    const nombreelem = document.createElement('h2');
    nombreelem.textContent = articulo.nombre;
    nombreelem.classList.add('nombre');
    articuloelem.appendChild(nombreelem);

    // la descripcion del articulo
    const descripcionelem = document.createElement('p');
    descripcionelem.textContent = articulo.descripcion;
    descripcionelem.classList.add('descripcion');
    articuloelem.appendChild(descripcionelem);

    // el precio del articulo
    const precioelem = document.createElement('p');
    precioelem.textContent = `Precio: ${articulo.precio}€`;
    precioelem.classList.add('precio');
    articuloelem.appendChild(precioelem);

    // la imagen del articulo
    const imagenelem = document.createElement('img');
    imagenelem.src = articulo.imagen;
    imagenelem.alt = articulo.nombre;
    imagenelem.classList.add('imagen');
    articuloelem.appendChild(imagenelem);

    // se añade el articulo hecho al div general
    contenedor.appendChild(articuloelem);
});
