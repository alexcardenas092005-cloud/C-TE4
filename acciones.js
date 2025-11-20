
function aplicarNegrita() {
    let t = document.getElementById("texto");
    t.style.fontWeight = t.style.fontWeight === "bold" ? "normal" : "bold";
}

function aplicarCursiva() {
    let t = document.getElementById("texto");
    t.style.fontStyle = t.style.fontStyle === "italic" ? "normal" : "italic";
}

function aplicarSubrayado() {
    let t = document.getElementById("texto");
    t.style.textDecoration =
        t.style.textDecoration === "underline" ? "none" : "underline";
}

function aumentarTamano() {
    let t = document.getElementById("texto");
    let actual = parseInt(window.getComputedStyle(t).fontSize);
    t.style.fontSize = (actual + 2) + "px";
}

function disminuirTamano() {
    let t = document.getElementById("texto");
    let actual = parseInt(window.getComputedStyle(t).fontSize);
    if (actual > 8) {
        t.style.fontSize = (actual - 2) + "px";
    }
}

function invertirTexto() {
    let contenido = document.getElementById("texto").value;
    let analizador = new AnalizadorTexto(contenido);
    document.getElementById("salida").textContent = analizador.invertirTexto();
}

function buscarPalabra() {
    let palabra = prompt("¿Qué palabra deseas buscar?");
    let texto = document.getElementById("texto").value;

    if (!palabra) return;

    let veces = texto.split(palabra).length - 1;

    document.getElementById("salida").textContent =
        `La palabra "${palabra}" aparece ${veces} veces.`;
}

function contarCaracter() {
    let caracter = prompt("¿Qué carácter deseas contar?");
    let texto = document.getElementById("texto").value;
    let contador = 0;

    for (let i = 0; i < texto.length; i++) {
        if (texto[i] === caracter) contador++;
    }

    document.getElementById("salida").textContent =
        `El carácter "${caracter}" aparece ${contador} veces.`;
}

function agregarTexto() {
    let extra = prompt("Texto a agregar:");
    if (extra) {
        let t = document.getElementById("texto");
        t.value += " " + extra;
    }
}

function analizarTexto() {
    let contenido = document.getElementById("texto").value;
    let a = new AnalizadorTexto(contenido);

    let result = `
Palabras: ${a.contarPalabras()}
Vocales: ${a.contarVocales()}
Consonantes: ${a.contarConsonantes()}
Dígitos: ${a.contarDigitos()}
Signos puntuación: ${a.contarSignosPuntuacion()}
Mayúscula inicial: ${a.contarPalabrasMayuscula()}
Minúscula inicial: ${a.contarPalabrasMinuscula()}
Párrafos: ${a.contarParrafos()}
Líneas: ${a.contarLineas()}
Espacios: ${a.contarEspacios()}
Caracteres especiales: ${a.contarCaracteresEspeciales()}
Palabras largas (>=5): ${a.contarPalabrasLargas()}
Palabras cortas (1-3): ${a.contarPalabrasCortas()}
Total caracteres: ${a.totalCaracteres()}
`;

    document.getElementById("salida").textContent = result;
}
