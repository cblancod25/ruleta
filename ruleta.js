// VARIABLES GLOBALES
let ganadas = 0;
let perdidas = 0;
let mensaje;
let saldo = 0;
let premio = 0;


// FUNCIÓN PARA JUGAR
function jugar() {

    let numero = document.getElementById("numero");
    let cantidadApostada = document.getElementById("cantidad");
    let numeroRuleta = Math.floor(Math.random() * 37);

    if(cantidadApostada.value <= 0) {
        alert("Por favor, introduce una cantidad válida para apostar.");
    } else {
        if(numero.value >= 0 && numero.value <= 36) {
            if(numero.value == numeroRuleta) {
                saldo += 35 * cantidadApostada.value;
                ganadas++;
                mensaje = "¡Felicidades! Has ganado. Tu saldo actual es: " + saldo;
                premio = cantidadApostada.value * 35;
            } else {
                saldo -= cantidadApostada.value;
                perdidas++;
                mensaje = "Lo siento, has perdido. Tu saldo actual es: " + saldo;
                premio = 0;
            }

        } else {
            alert("Por favor, introduce un número válido entre 0 y 36.");
        }
    }

    document.getElementById("numero-ruleta").textContent = `Número de la ruleta: ${numeroRuleta}`;
    document.getElementById("mensaje").textContent = mensaje;
    document.getElementById("premio").textContent = `Premio: ${premio}€`;
    
    document.getElementById("saldo").textContent = `Saldo acumulado: ${saldo}€`;
    document.getElementById("ganadas").textContent = `Apuestas ganadas: ${ganadas}`;
    document.getElementById("perdidas").textContent = `Apuestas perdidas: ${perdidas}`;

}


// FUNCIÓN PARA REINICIAR LA PARTIDA
function reiniciar() {

    ganadas = 0;
    perdidas = 0;
    saldo = 0;
    premio = 0;
    mensaje = "";

    document.getElementById("numero-ruleta").textContent = `La ruleta está esperando...`;
    document.getElementById("mensaje").textContent = mensaje;
    document.getElementById("premio").textContent = mensaje;
    
    document.getElementById("saldo").textContent = `Saldo acumulado: ${saldo}€`;
    document.getElementById("ganadas").textContent = `Apuestas ganadas: ${ganadas}`;
    document.getElementById("perdidas").textContent = `Apuestas perdidas: ${perdidas}`; 

}

