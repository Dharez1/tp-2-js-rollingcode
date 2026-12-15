/* 
17- Realiza un script que muestre la posición de la primera vocal de un texto introducido por teclado.
Ejemplo:
Input: Hola mundo      Output: la vocal ‘o’ está en la posición 1
*/

let text = prompt("Ingresa una cadena de texto.").toLowerCase();
let found = false;

for (let index = 0; index < text.length && !found; index++) {
  switch (text[index]) {
    case "a":
    case "e":
    case "i":
    case "o":
    case "u":
      console.log(
        `La primera vocal esta en la posicion ${index} y es la ${text[index].toUpperCase()}.`,
      );
      found = true;
      break;
  }
}
