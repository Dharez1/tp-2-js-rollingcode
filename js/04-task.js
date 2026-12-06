/* 
4- Realiza un script que pida números hasta que se pulse “cancelar”. Si no es un número deberá indicarse con un «alert»
y seguir pidiendo números. Al salir con “cancelar” deberá indicarse la suma total de los números introducidos.
*/
let resultSum = 0;

do {
  let number = parseInt(prompt("Escribe un numero para sumarlo."));

  if (!isNaN(number)) {
    console.log(number);
    resultSum += number;
  } else {
    alert("Debes de ingresar un numero valido.");
  }
} while (confirm("¿Quieres seguir agregando numeros?"));

if (resultSum) {
  console.log(`La suma de los numeros es: ${resultSum}`);
}
