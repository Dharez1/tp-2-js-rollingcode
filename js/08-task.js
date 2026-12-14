/* 
8- Crea script para generar pirámide siguiente con los números del 1 al número que indique el usuario (no mayor de 50) 

1
12
123
1234
12345
123456
……
*/

let numberUser = parseInt(prompt("Ingresa un numero (No mayor a 50)"));

if (numberUser >= 1 && numberUser <= 50) {
  for (let num = 1; num <= numberUser; num++) {
    let row = "";
    for (let repeat = 1; repeat <= num; repeat++) {
      row += num;
    }
    console.log(row);
  }
} else {
  alert("Debes de ingresar un numero valido. (1 al 50)");
}