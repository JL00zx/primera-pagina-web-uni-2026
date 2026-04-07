const datosCuriosos = [
    "Los loros son las únicas aves que pueden comer con sus patas",
    "El kakapo es el único loro del mundo que no puede volar.",
    "Algunos loros pueden vivir más de 80 años.",
    "Los periquitos tienen una visión excelente y pueden ver en el espectro ultravioleta.",
    "Los psitácidos no tienen cuerdas vocales; usan los músculos de la tráquea para hablar.",
    "El Amazona amazonica puede vivir hasta 50 o 60 años con los cuidados adecuados."
];

const boton = document.getElementById('botonMensaje');
const textoMensaje = document.getElementById('mensajeCurioso');

// Cambiar mensaje
boton.addEventListener('click', () => {
    const indiceAleatorio = Math.floor(Math.random() * datosCuriosos.length);
    textoMensaje.textContent = datosCuriosos[indiceAleatorio];
    
    
    textoMensaje.style.opacity = 0;
    setTimeout(() => {
        textoMensaje.style.opacity = 1;
        textoMensaje.style.transition = "opacity 0.5s";
    }, 50);
});