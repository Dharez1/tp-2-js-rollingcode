/* 
10- Realiza un script que pida número de filas y columnas y escriba una tabla. 
Dentro de cada una de las celdas deberá escribirse un número consecutivo en orden descendente. 
Si, por ejemplo, la tabla es de 7×5 los números irán del 35 al 1.
*/

let row = parseInt(prompt("Ingresa la cantidad de filas"));
let col = parseInt(prompt("Ingresa la cantidad de columnas"));
let cells = row * col;

for (let indexRow = 1; indexRow <= row; indexRow++) {
  let line = "";
  for (let indexCol = 1; indexCol <= col; indexCol++) {
    line += cells + "\t";
    cells--;
  }
  console.log(line);
}
