/*
15- Realiza un script que cuente el número de vocales que tiene un texto.
 */

let text = prompt("Ingresa una cadena de texto.").toLowerCase();
let counter = 0;

for (let i = 0; i < text.length; i++) {
  switch (text[i]) {
    case "a":
    case "e":
    case "i":
    case "o":
    case "u":
      counter++;
      break;
  }
}

if (counter > 0) {
  console.log(`La cadena de texto tiene ${counter} de vocales.`);
} else {
  console.log("La cadena de texto no tiene vocales.");
}
