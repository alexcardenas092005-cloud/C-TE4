class AnalizadorTexto {

    constructor(texto) {
        this.texto = texto;
    }

    // 1. Contar palabras
    contarPalabras() {
        let palabras = 0;
        let dentro = false;

        for (let i = 0; i < this.texto.length; i++) {
            const c = this.texto[i];

            if (c !== " " && c !== "\n" && !dentro) {
                palabras++;
                dentro = true;
            }

            if (c === " " || c === "\n") {
                dentro = false;
            }
        }
        return palabras;
    }

    // 2. Contar vocales
    contarVocales() {
        let contador = 0;
        const vocales = "aeiouAEIOU";

        for (let i = 0; i < this.texto.length; i++) {
            const c = this.texto[i];

            for (let j = 0; j < vocales.length; j++) {
                if (c === vocales[j]) contador++;
            }
        }
        return contador;
    }

    // 3. Contar consonantes
    contarConsonantes() {
        let contador = 0;
        const letras = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
        const vocales = "aeiouAEIOU";

        for (let i = 0; i < this.texto.length; i++) {
            const c = this.texto[i];

            // Primero verificar si es letra
            let esLetra = false;
            for (let j = 0; j < letras.length; j++) {
                if (c === letras[j]) esLetra = true;
            }

            // Verificar si es vocal
            let esVocal = false;
            for (let k = 0; k < vocales.length; k++) {
                if (c === vocales[k]) esVocal = true;
            }

            if (esLetra && !esVocal) contador++;
        }
        return contador;
    }

    // 4. Contar dígitos
    contarDigitos() {
        let contador = 0;
        const digitos = "0123456789";

        for (let i = 0; i < this.texto.length; i++) {
            const c = this.texto[i];

            for (let j = 0; j < digitos.length; j++) {
                if (c === digitos[j]) contador++;
            }
        }
        return contador;
    }

    // 5. Contar signos de puntuación
    contarSignosPuntuacion() {
        let contador = 0;
        const signos = ".,;:!?¿¡\"'()-";

        for (let i = 0; i < this.texto.length; i++) {
            const c = this.texto[i];

            for (let j = 0; j < signos.length; j++) {
                if (c === signos[j]) contador++;
            }
        }
        return contador;
    }

    // 6. Palabras con mayúscula inicial
    contarPalabrasMayuscula() {
        let contador = 0;
        let dentro = false;

        for (let i = 0; i < this.texto.length; i++) {
            const c = this.texto[i];

            if (c !== " " && c !== "\n" && !dentro) {
                if (c >= "A" && c <= "Z") contador++;
                dentro = true;
            }

            if (c === " " || c === "\n") dentro = false;
        }
        return contador;
    }

    // 7. Palabras con minúscula inicial
    contarPalabrasMinuscula() {
        let contador = 0;
        let dentro = false;

        for (let i = 0; i < this.texto.length; i++) {
            const c = this.texto[i];

            if (c !== " " && c !== "\n" && !dentro) {
                if (c >= "a" && c <= "z") contador++;
                dentro = true;
            }

            if (c === " " || c === "\n") dentro = false;
        }
        return contador;
    }

    // 8. Contar párrafos
    contarParrafos() {
        let contador = 1;

        for (let i = 0; i < this.texto.length; i++) {
            if (this.texto[i] === "\n") contador++;
        }
        return contador;
    }

    // 9. Invertir texto
    invertirTexto() {
        let invertido = "";

        for (let i = this.texto.length - 1; i >= 0; i--) {
            invertido += this.texto[i];
        }
        return invertido;
    }

    // 10. Total de caracteres
    totalCaracteres() {
        return this.texto.length;
    }

    // 11. Contar espacios
    contarEspacios() {
        let contador = 0;

        for (let i = 0; i < this.texto.length; i++) {
            if (this.texto[i] === " ") contador++;
        }
        return contador;
    }

    // 12. Contar líneas
    contarLineas() {
        let lineas = 1;

        for (let i = 0; i < this.texto.length; i++) {
            if (this.texto[i] === "\n") lineas++;
        }
        return lineas;
    }

    // 13. Contar caracteres especiales
    contarCaracteresEspeciales() {
        let contador = 0;
        const normales = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789 ";

        for (let i = 0; i < this.texto.length; i++) {
            const c = this.texto[i];
            let esNormal = false;

            for (let j = 0; j < normales.length; j++) {
                if (c === normales[j]) esNormal = true;
            }

            if (!esNormal) contador++;
        }
        return contador;
    }

    // 14. Palabras largas (más de 5 letras)
    contarPalabrasLargas() {
        let contador = 0;
        let longitud = 0;

        for (let i = 0; i <= this.texto.length; i++) {
            const c = this.texto[i];

            if (c !== " " && c !== "\n" && i < this.texto.length) {
                longitud++;
            } else {
                if (longitud >= 5) contador++;
                longitud = 0;
            }
        }
        return contador;
    }

    // 15. Palabras cortas (1-3 letras)
    contarPalabrasCortas() {
        let contador = 0;
        let longitud = 0;

        for (let i = 0; i <= this.texto.length; i++) {
            const c = this.texto[i];

            if (c !== " " && c !== "\n" && i < this.texto.length) {
                longitud++;
            } else {
                if (longitud > 0 && longitud <= 3) contador++;
                longitud = 0;
            }
        }
        return contador;
    }
}

let texto = `
Hola Mundo.
Tengo 2 perros y 1 gato.
Ellos son felices!
`;

let analizador = new AnalizadorTexto(texto);
console.log( analizador.contarPalabras() );
console.log( analizador.contarSignosPuntuacion() );
console.log( analizador.contarVocales() );
console.log( analizador.contarConsonantes() );
console.log( analizador.contarDigitos() );
console.log( analizador.contarPalabrasMayuscula() );
console.log( analizador.contarPalabrasMinuscula() );
console.log( analizador.contarParrafos() );
console.log( analizador.invertirTexto() );
console.log( analizador.totalCaracteres() );
console.log("Espacios:", analizador.contarEspacios());
console.log("Número de líneas:", analizador.contarLineas());
console.log("Caracteres especiales:", analizador.contarCaracteresEspeciales());
console.log("Palabras largas (>=5 caracteres):", analizador.contarPalabrasLargas());
console.log("Palabras cortas (1-3 caracteres):", analizador.contarPalabrasCortas());
