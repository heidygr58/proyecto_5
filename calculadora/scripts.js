let resultado = document.getElementById("resultado");
let botones = document.querySelectorAll("button");

resultado.value = "0";

// funcion agrega numeros y operadores
function agregarDato(valor){

    if(resultado.value === "0"){
        if(["+","-","x","/"].includes(valor)){
            alert("El formato usado no es válido!");
            return;
        }
        if(valor === "."){
            resultado.value = "0.";
            return;
        }
        resultado.value = valor;
        return;
    }
    if(valor === "." && resultado.value.includes(".")){
        return;
    }
    resultado.value += valor;
}

// funcion limpiar
function limpiarPantalla () {
    resultado.value = "0";
}

// funcion borra ultimo caracter
function borrarUltimo () {
    if (resultado.value.length > 1) {
        resultado.value = resultado.value.slice (0,-1);
    } else {
        resultado.value ="0";
    }
}

// funcion tiempo borrar
function reiniciarPantalla(){
    setTimeout(function(){
        resultado.value = "0";
    },2000);
}

// funcion sumar
function sumar (a,b) {
    return a+b;
}

// funcion restar
function restar (a,b) {
    return a-b;
}

// funcion multiplicar 
function multiplicar (a,b) {
    return a*b;
}

// funcion dividir
function dividir (a,b) {
    if (b === 0) {
        throw new Error ("Esta dividiendo por 0");
    }
    return a/b;
}

// funcion porcentaje 
function porcentaje () {
    let numero = parseFloat (resultado.value);
    resultado.value = numero / 100;
    reiniciarPantalla();
}

// funcion calcular resultado
function calcularResultado(){
    try{

        let expresion = resultado.value;
        expresion = expresion.replace(/x/g, "*");
        let respuesta = eval(expresion);

        if(!isFinite(respuesta)){
            throw new Error("División por cero");
        }

        resultado.value = respuesta;
        reiniciarPantalla();

    }catch(error){
        resultado.value = "Error";
        reiniciarPantalla();
    }

}

botones.forEach(function(boton){
    boton.addEventListener("click", function(){

        let valor = boton.textContent;

        if(valor === "C"){

            limpiarPantalla();

        }

        else if(valor === "←"){
            borrarUltimo();
        }

        else if(valor === "%"){

            if(resultado.value === "0"){
                alert("El formato usado no es válido!");
                return;
            }
            porcentaje();
        }

        else if(valor === "="){

            if(resultado.value === "0"){
                alert("El formato usado no es válido!");
                return;
            }
            calcularResultado();
        }

        else{
            agregarDato(valor);
        }

    });

});

