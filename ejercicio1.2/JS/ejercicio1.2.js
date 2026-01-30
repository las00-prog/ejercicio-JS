let numero1 = 1;//variable1
let numero2 = 2;//variable2
let resultado;

//Suma//

resultado= numero1 + numero2;

//1.1 salida por consola 
console.log(`El segundo primer vale ${resultado}`);
document.getElementById("linea1").innerHTML=(`la suma vale: ${resultado}`);

// resta
resultado= numero1 - numero2;
console.log(`El segundo resultado vale ${resultado}`);
document.getElementById("linea2").innerHTML=(`la resta vale: ${resultado}`);
//multiplicacion

resultado= numero1 * numero2;
console.log(`El tercer resultado vale ${resultado}`);
document.getElementById("linea3").innerHTML=(`la multiplicacion vale: ${resultado}`);

//division

resultado= numero1 / numero2;
console.log(`El cuarto resultado vale ${resultado}`);
document.getElementById("linea4").innerHTML=(`la division vale: ${resultado}`);

//potencia

resultado= numero1 ** numero2;
console.log(`El quinto resultado vale ${resultado}`);
document.getElementById("linea5").innerHTML=(`la potencia vale: ${resultado}`);


//modulo

resultado= numero1 % numero2;
console.log(`El sexto resultado vale ${resultado}`);
document.getElementById("linea6").innerHTML=(`el modulo vale: ${resultado}`);

