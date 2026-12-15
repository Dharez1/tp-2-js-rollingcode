/* 
7- Haz un script que escriba una pirámide inversa de los números del 1 al número que indique el 
 usuario (no mayor de 50)  de la siguiente forma : (suponiendo que indica 30).
s
303030303030303030303030303030303030303030303030303030303030
2929292929292929292929292929292929292929292929292929292929
28282828282828282828282828282828282828282828282828282828
…..
333
22
1

*/

let numberUser = parseInt(prompt("Ingresa un numero (No mayor a 50)"));

if (numberUser >= 1 && numberUser <= 50) {
  for (let num = numberUser; num >= 1; num--) {
    let row = "";
    for (let repeat = 1; repeat <= num; repeat++) {
      row += num;
    }
    console.log(row);
  }
} else {
  alert("Debes de ingresar un numero valido. (1 al 50)");
}
