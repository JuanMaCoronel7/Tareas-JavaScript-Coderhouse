/* Precios de los platillos */
let precioHamburguesa = 15;
let precioEnsalada = 10;
let precioRefresco = 3;
let precioPostre = 5;

/* Almacenar total de cuenta */
let totalCuenta = 0.0;

/* Variable control bucle */
let continuarPedido = true;

/* Variable nombre del usuario */
let nombreCliente = "";

/* FUNCIONES */
function darBienvenida(){
    nombreCliente = prompt ("!Bienvenido/a al Monarca. Por favor ingresa tu nombre:");
    console.log("Iniciando pedido para:", nombreCliente);
    alert("Hola " + nombreCliente + "! Estas a punto de ver nuestro menú.");
}

function mostrarMenu(){
    console.log("--- Menú de 'El Sazón' ---");
    console.log("1. Hamburguesa: $" + precioHamburguesa.toFixed(2));
    console.log("2. Ensalada:    $" + precioEnsalada.toFixed(2));
    console.log("3. Refresco:    $" + precioRefresco.toFixed(2));
    console.log("4. Postre:      $" + precioPostre.toFixed(2));
    console.log("5. Terminar Pedido");
    console.log("----------------------------");
}

function procesarEleccion(opcion){
    let costoPlatillo = 0.0;

    if(opcion === 1){
        costoPlatillo = precioHamburguesa;
        alert("Agregaste una Hamburguesa");
    } else if (opcion === 2){
        costoPlatillo = precioEnsalada
        alert("Agregaste una Ensalada");
    } else if (opcion === 3){
        costoPlatillo = precioRefresco;
        alert("Agregaste un Refresco");
    } else if (opcion === 4) {
        costoPlatillo = precioPostre;
        alert ("Agregaste un postre");
    } else{
        alert(" Opción no válida. Porfavor elige un número del 1 al 5.");
        return 0;
    }

    return costoPlatillo;
}

function finalizarPedido(esCancelacion){
    console.log("Gracias por tu visita. " + nombreCliente + ".");
    console.log("El total final de tu cuenta es: $" + totalCuenta.toFixed(2) + ". ¡Vuelve pronto!");

    if (esCancelacion === true) {
        alert("Has cancelado tu orden. ¡Esperamos verte pronto!");
        console.log("Pedido cancelado.");
    } else {
        alert("¡Pedido Terminado! El total final de tu cuenta es: $" + totalCuenta.toFixed(2) + ". ¡Vuelve pronto!");
        console.log("El total final de tu cuenta es: $" + totalCuenta.toFixed(2));
    }
}

/* LOGICA */
darBienvenida();
let fueCancelado = false;

while (continuarPedido === true){
    mostrarMenu();
    let eleccion = parseInt(prompt("Ingresa el número del platillo que deseas ordenar: \n 1. Hamburguesa \n 2. Ensalada \n 3. Refresco \n 4. Postre \n 5. Terminar orden"));

    if (eleccion === 5) {
        continuarPedido = false;

        if (totalCuenta === 0.0)  {
            fueCancelado = true;
            console.log("El usuario cancelo la ordén.");
        } else {
            console.log ("El usuario decidió finalizar el pedido.");
        }
        
    } else if (eleccion >= 1 && eleccion <=4) {
        let costo = procesarEleccion(eleccion);
        totalCuenta = totalCuenta + costo;
        console.log("subtotal actual:", totalCuenta.toFixed(2));
    } else {
        alert ("Entrada inválida. Por favor, ingresa solo el número de la opción.");
  }
}

finalizarPedido();