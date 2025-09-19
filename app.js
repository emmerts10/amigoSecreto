let listaAmigos = document.getElementById("listaAmigos"); //Lista de amigos mostrada
let numeroOpciones = 10; //Limite de amigos agregados
let numeroAmigoAgregados = 0;
let amigoSecretos = [];
document.querySelector(".botonReini").style.display = "none";
inicializarValores();

function inicializarValores() {
    numeroAmigoAgregados = 0;
    listaAmigos.innerHTML = "";
    document.querySelector(".botonAmigoSec").style.display = "none";    
    document.getElementById("nuevoAmigo").value = "";
}

function reiniciarJuego() {
    document.querySelector(".botonReini").style.display = "none";
    document.getElementById("textoAmigo").innerText = "";
    document.querySelector(".ingresarDatos").style.display = "inline";
    inicializarValores(); 
}

function nuevoAmigo() {
    let amigo = document.getElementById('nuevoAmigo').value;
    if (numeroAmigoAgregados > numeroOpciones) {
        alert('No puedes agregar mas que diez amigos!!!');
        return 1;
    }
    if (validarTexto(amigo) == 1) {
        return 1;
    }
    numeroAmigoAgregados++;
    document.querySelector(".botonAmigoSec").style.display = "inline"; 
    document.querySelector(".botonReini").style.display = "inline"; 
    amigoSecretos.push(amigo);
    // Create a new LI element
    let ol = document.createElement("ol");
    ol.textContent = amigo; // Agrega amigo a la lista 
    // Append LI to UL
    listaAmigos.appendChild(ol);
    document.getElementById("nuevoAmigo").value = "";
}

function validarTexto(nombreAmigo) {
    let texto = nombreAmigo.trim();
    let soloLetras = /^[A-Za-zÁÉÍÓÚáéíóúñÑ\s]+$/;
    if (texto === "") {
        alert("El campo no puede estar vacío");
        return 1;
    }
    if (!soloLetras.test(nombreAmigo)) {
        alert("El texto solo puede contener letras");
        return 1;
    }
    return 0;
}

function amigoSecreto() {
    let numeroGenerado = Math.floor((Math.random()*numeroAmigoAgregados));
    document.getElementById("textoAmigo").innerText = `Tu amigo secreto es: ${amigoSecretos[numeroGenerado]} !!!`;
    inicializarValores();
    document.querySelector(".botonReini").style.display = "inline";  
    document.querySelector(".ingresarDatos").style.display = "none";
}
