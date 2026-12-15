/* 
16- Realiza un script que pida una cadena de texto y la de vuelva al revés.
Es decir, si tecleo “hola que tal” deberá mostrar “lat euq aloh”.
*/

let text = prompt("Ingresa una cadena de texto.");
let invertedText = "";

if (text && text !== " ") {
  for (let i = text.length - 1; i >= 0; i--) {
    invertedText += text[i];
  }

  console.log(`La frase original: ${text}`);
  console.log(`La frase invertida: ${invertedText}`);
} else {
  alert("Debes de ingresar una cadena texto valido.");
}
