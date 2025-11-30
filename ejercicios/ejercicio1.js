// 1
const titulo = document.getElementById('titulo');
titulo.textContent = 'José Ignacio Falla García';

// 2
const articulos = document.querySelectorAll('article');
articulos[1].querySelector('img').src = 'RealMurcia.jpg';

// 3
articulos[articulos.length - 1].style.display = 'none';

// 4
articulos.forEach((art, index) => {
    const cabecera = art.querySelector('div');
    cabecera.textContent = `${index + 1}- ${cabecera.textContent}`;
});

// 5
articulos.forEach(art => {
    const div = art.querySelector('div');
    div.classList.add('cabecera');
});

// 6
articulos.forEach(art => {
    const cuerpo = art.querySelector('.cuerpo');
    if (cuerpo && cuerpo.textContent.includes('Servicio Murciano de Salud')) {
        cuerpo.textContent = cuerpo.textContent.replace(/Servicio Murciano de Salud/g, 'S.M.S');
    }
});