/* 
1- Escribir un programa que solicite la edad y si es mayor de 18 años mostrar un mensaje 
que ya puede conducir, si la edad ingresada no es un número válido indicarlo en un mensaje.
*/

const age = parseInt(prompt("¿Que edad tienes?"));

if (!isNaN(age)) {
  console.log(age > 18 ? "Ya puedes conducir!! 🎉" : "Aun no puedes conducir 🙈");
} else {
  console.log("Debes de ingresar una edad valida.");
}
