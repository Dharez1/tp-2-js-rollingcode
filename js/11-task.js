/* 
11- Realiza un script que pida por teclado 3 edades y 3 nombres e indique el nombre del mayor. *

Nota: ver funcion Math() https://www.w3schools.com/js/js_math.asp
*/

let name1 = prompt("Ingresa el primer nombre");
let age1 = parseInt(prompt(`Ingresa la edad de ${name1}`));

let name2 = prompt("Ingresa el segundo nombre");
let age2 = parseInt(prompt(`Ingresa la edad de ${name2}`));

let name3 = prompt("Ingresa el tercer nombre");
let age3 = parseInt(prompt(`Ingresa la edad de ${name3}`));


let olderAge = Math.max(age1, age2, age3);

if (olderAge === age1) {
  console.log(`El nombre del mayor de los 3 es ${name1} con ${age1} años.`);
} else if (olderAge === age2) {
  console.log(`El nombre del mayor de los 3 es ${name2} con ${age2} años.`);
} else if (olderAge === age3) {
  console.log(`El nombre del mayor de los 3 es ${name3} con ${age3} años.`);
}
