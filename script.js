const tablero = document.getElementById('tablero');
const mensaje = document.getElementById('mensaje');
const btnFiesta = document.getElementById('fiesta');
const btnDetener = document.getElementById('detener');
const btnApagar = document.getElementById('apagar');
const btnTexto = document.getElementById('mostrarTexto');
const contenedorMensajes = document.getElementById('contenedor-mensajes');
const colorPicker = document.getElementById('colorPicker');
const btnAgregarInput = document.getElementById('btnAgregarInput');
const sliderVelocidad = document.getElementById('velocidad');
const valorVelocidad = document.getElementById('valorVelocidad');

let velocidadTexto = 150;
const separador = "  ---  ";


let intervaloFiesta = null;
let intervaloTexto = null;
let colorTexto = "#ff0000"; // Color inicial


const colores = ['red', 'yellow', 'lime', 'cyan', 'magenta', 'orange', 'blue'];

// Esta función extrae el texto de todos los inputs y los une con el separador
function obtenerTextoDeInputs() {
    const inputs = document.querySelectorAll('.frase-led');
    const separador = "  -  "; // Aquí puedes cambiar el separador
    
    return Array.from(inputs)
        .map(i => i.value.trim())
        .filter(t => t !== "")
        .join(separador);
}

// Actualizar color en tiempo real
colorPicker.addEventListener('input', () => {
    colorTexto = colorPicker.value;
});

sliderVelocidad.addEventListener('input', () => {
    velocidadTexto = parseInt(sliderVelocidad.value);
    valorVelocidad.textContent = velocidadTexto;

    // Si el texto ya está corriendo, lo reiniciamos con la nueva velocidad y el texto unido
    if (intervaloTexto) {
        let texto = obtenerTextoDeInputs() || "HOLA MUNDO !!";
        mostrarTextoLED(texto);
    }
});

// Función para añadir nuevos campos de texto
btnAgregarInput.addEventListener('click', () => {
    const div = document.createElement('div');
    div.className = 'grupo-input';
    div.innerHTML = `
        <input type="text" class="frase-led" placeholder="Escribe otra frase">
        <button class="btn-borrar" onclick="this.parentElement.remove()">❌</button>
    `;
    contenedorMensajes.appendChild(div);
});


// Crear 8 filas x 40 columnas de bombillas
const filas = 8;
const columnas = 40;
for (let i = 0; i < filas * columnas; i++) {
    const bombilla = document.createElement('div');
    bombilla.className = 'bombilla';
    bombilla.style.background = luzApagada();
    bombilla.addEventListener('click', () => {
        bombilla.classList.toggle('encendida');
        if (bombilla.classList.contains('encendida')) {
            const color = colorAleatorio();
            bombilla.style.background = luzEncendida(color);
            bombilla.style.boxShadow = `0 0 10px ${color}`;
        } else {
            bombilla.style.background = luzApagada();
            bombilla.style.boxShadow = '0 0 5px #000';
        }
    });
    tablero.appendChild(bombilla);
}


const bombillas = document.querySelectorAll('.bombilla');


function colorAleatorio() {
    return colores[Math.floor(Math.random() * colores.length)];
}


function luzEncendida(color) {
    return `radial-gradient(circle at 30% 30%, white, ${color})`;
}


function luzApagada() {
    return 'radial-gradient(circle at 30% 30%, #333, #000)';
}


const esperar = (ms) => new Promise(resolve => setTimeout(resolve, ms));


async function modoFiesta() {
    while (intervaloFiesta) {
        bombillas.forEach(b => {
            if (Math.random() > 0.5) {
                const color = colorAleatorio();
                b.classList.add('encendida');
                b.style.background = luzEncendida(color);
                b.style.boxShadow = `0 0 10px ${color}`;
            } else {
                b.classList.remove('encendida');
                b.style.background = luzApagada();
                b.style.boxShadow = '0 0 5px #000';
            }
        });
        await esperar(200);
    }
}


const letras = {
    A: ["01110","10001","10001","11111","10001","10001","10001"],
    B: ["11110","10001","11110","10001","10001","10001","11110"],
    C: ["01110","10001","10000","10000","10000","10001","01110"],
    D: ["11100","10010","10001","10001","10001","10010","11100"],
    E: ["11111","10000","11110","10000","10000","10000","11111"],
    F: ["11111","10000","11110","10000","10000","10000","10000"],
    G: ["01110","10001","10000","10111","10001","10001","01110"],
    H: ["10001","10001","10001","11111","10001","10001","10001"],
    I: ["01110","00100","00100","00100","00100","00100","01110"],
    J: ["00001","00001","00001","00001","10001","10001","01110"],
    K: ["10001","10010","10100","11000","10100","10010","10001"],
    L: ["10000","10000","10000","10000","10000","10000","11111"],
    M: ["10001","11011","10101","10101","10001","10001","10001"],
    N: ["10001","10001","11001","10101","10011","10001","10001"],
    "Ñ": ["01010","10001","11001","10101","10011","10001","10001"],
    O: ["01110","10001","10001","10001","10001","10001","01110"],
    P: ["11110","10001","10001","11110","10000","10000","10000"],
    Q: ["01110","10001","10001","10001","10101","10010","01101"],
    R: ["11110","10001","10001","11110","10100","10010","10001"],
    S: ["01111","10000","10000","01110","00001","00001","11110"],
    T: ["11111","00100","00100","00100","00100","00100","00100"],
    U: ["10001","10001","10001","10001","10001","10001","01110"],
    V: ["10001","10001","10001","10001","10001","01010","00100"],
    W: ["10001","10001","10001","10101","10101","10101","01010"],
    X: ["10001","10001","01010","00100","01010","10001","10001"],
    Y: ["10001","10001","01010","00100","00100","00100","00100"],
    Z: ["11111","00001","00010","00100","01000","10000","11111"],
    "Á": ["00100","01110","10001","11111","10001","10001","10001"],
    "É": ["00100","11111","10000","11110","10000","10000","11111"],
    "Í": ["00100","01110","00100","00100","00100","00100","01110"],
    "Ó": ["00100","01110","10001","10001","10001","10001","01110"],
    "Ú": ["00100","10001","10001","10001","10001","10001","01110"],
    "Ü": ["01010","10001","10001","10001","10001","10001","01110"],
    "0": ["01110","10001","10011","10101","11001","10001","01110"],
    "1": ["00100","01100","00100","00100","00100","00100","01110"],
    "2": ["01110","10001","00001","00010","00100","01000","11111"],
    "3": ["11110","00001","00001","01110","00001","00001","11110"],
    "4": ["00010","00110","01010","10010","11111","00010","00010"],
    "5": ["11111","10000","11110","00001","00001","10001","01110"],
    "6": ["00110","01000","10000","11110","10001","10001","01110"],
    "7": ["11111","00001","00010","00100","01000","01000","01000"],
    "8": ["01110","10001","10001","01110","10001","10001","01110"],
    "9": ["01110","10001","10001","01111","00001","00010","11100"],
    ".": ["00000","00000","00000","00000","00000","01100","01100"],
    ",": ["00000","00000","00000","00000","01100","01100","01000"],
    ":": ["00000","01100","01100","00000","01100","01100","00000"],
    ";": ["00000","01100","01100","00000","01100","01100","01000"],
    "!": ["00100","00100","00100","00100","00100","00000","00100"],
    "¡": ["00100","00000","00100","00100","00100","00100","00100"],
    "?": ["01110","10001","00001","00010","00100","00000","00100"],
    "¿": ["00100","00000","01110","10001","00001","00010","00100"],
    "-": ["00000","00000","00000","11111","00000","00000","00000"],
    "_": ["00000","00000","00000","00000","00000","00000","11111"],
    "/": ["00001","00010","00100","01000","10000","00000","00000"],
    "\\": ["10000","01000","00100","00010","00001","00000","00000"],
    "(": ["00010","00100","01000","01000","01000","00100","00010"],
    ")": ["01000","00100","00010","00010","00010","00100","01000"],
    " ": ["00000","00000","00000","00000","00000","00000","00000"],
};


function generarPatron(texto) {

    texto = texto.normalize("NFC");

    let patron = Array(filas).fill("").map(() => "");

    const segmentador = new Intl.Segmenter("es", { granularity: "grapheme" });
    const caracteres = [...segmentador.segment(texto)].map(s => s.segment);

    for (let letra of caracteres) {

        let letraProcesada = /^[a-záéíóúüñ]$/i.test(letra)
            ? letra.toUpperCase()
            : letra;

        let matriz = letras[letraProcesada] || letras[" "];

        for (let f = 0; f < filas - 1; f++) {
            patron[f] += matriz[f] + "0";
        }
    }

    for (let f = 0; f < filas - 1; f++) {
        patron[f] += "000000";
    }

    return patron;
}





function mostrarTextoLED(texto) {
    clearInterval(intervaloTexto);
    let patron = generarPatron(texto);
    let offset = 0;
    intervaloTexto = setInterval(() => {
        for (let f = 0; f < filas; f++) {
            for (let c = 0; c < columnas; c++) {
                let index = f * columnas + c;
                if (patron[f][(c + offset) % patron[f].length] === "1") {
                    bombillas[index].style.background = luzEncendida(colorTexto);
                    bombillas[index].style.boxShadow = `0 0 10px ${colorTexto}`;
                } else {
                    bombillas[index].style.background = luzApagada();
                    bombillas[index].style.boxShadow = '0 0 5px #000';
                }
            }
        }
        offset++;
    }, velocidadTexto);
}


btnFiesta.addEventListener('click', () => {
    if (!intervaloFiesta) {
        mensaje.textContent = "¡Modo Fiesta Activado! 🎉";
        intervaloFiesta = true;
        modoFiesta();
    }
});


btnDetener.addEventListener('click', () => {
    intervaloFiesta = null;
    clearInterval(intervaloTexto);
    mensaje.textContent = "Modo detenido.";
});


btnApagar.addEventListener('click', () => {
    bombillas.forEach(b => {
        b.className = 'bombilla';
        b.style.background = luzApagada();
        b.style.boxShadow = '0 0 5px #000';
    });
    mensaje.textContent = "Todas apagadas.";
    intervaloFiesta = null;
    clearInterval(intervaloTexto);
});


btnTexto.addEventListener('click', () => {
    let texto = obtenerTextoDeInputs() || "HOLA MUNDO !!"; // Si está vacío, muestra HOLA
    mensaje.textContent = `Mostrando: "${texto}"`;
    mostrarTextoLED(texto);
});
