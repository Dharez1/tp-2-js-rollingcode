/* 
3- Realiza un script que pida cadenas de texto  hasta que se pulse “cancelar”.
Al salir con “cancelar” deben mostrarse todas las cadenas concatenadas con un guión -.

Nota: usar confirm() https://www.w3schools.com/jsref/met_win_confirm.asp
*/

let textString = "";

do {
  let text = prompt("Escribe una cadena de texto.");

  if (text && text !== " ") {
    if (textString === "") {
      textString = text;
    } else {
      textString = textString + "-" + text;
      console.log(textString);
    }
  } else {
    alert("Debes de ingresar una cadena de texto.");
  }
} while (confirm("Quieres agregar mas cadenas de texto?"));
