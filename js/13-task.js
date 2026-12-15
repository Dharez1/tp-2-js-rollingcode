/* 
13- Realiza un script que pida un texto y lo muestre en mayúsculas.
*/
let text = prompt("Ingresa un texto para transformarlo a  MAYÚSCULAS");

if (text) {
  console.log(text.toLocaleUpperCase());
} else {
  alert("Debes de ingresar un texto valido.");
}
