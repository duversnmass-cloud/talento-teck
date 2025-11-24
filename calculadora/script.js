function sumar() {
    sonarBeep()
    let a = parseFloat(document.getElementById("num1").value);
    let b = parseFloat(document.getElementById("num2").value);
    document.getElementById("resultado").innerText = "Resultado: " + (a + b);
}
 
 
function restar() {
    sonarBeep()
    let a = parseFloat(document.getElementById("num1").value);
    let b = parseFloat(document.getElementById("num2").value);
    document.getElementById("resultado").innerText = "Resultado: " + (a - b);
}
 
function multiplicar() {
    sonarBeep()
    let a = parseFloat(document.getElementById("num1").value);
    let b = parseFloat(document.getElementById("num2").value);
    document.getElementById("resultado").innerText = "Resultado: " + (a * b);
}
 
function dividir() {
    sonarBeep()
    let a = parseFloat(document.getElementById("num1").value);
    let b = parseFloat(document.getElementById("num2").value);
 
    if (b === 0) {
        document.getElementById("resultado").innerText = "No se puede dividir entre 0";
    } else {
        document.getElementById("resultado").innerText = "Resultado: " + (a / b);
    }
}
 
// 4 casos
//1. Funciones SIN parametros y SIN retorno
//2. Funciones CON parametros y SIN retorno
//3. Funciones SIN parametros y CON retorno
//4. Funciones CON parametros y CON retorno
 
function sonarBeep() {
    let sonido = document.getElementById("beep");
    sonido.currentTime = 0;
    sonido.play();
}
 
function limpiar() {
    sonarBeep();
    let a = document.getElementById("num1").value = "";
    let b = document.getElementById("num2").value = "";
}


