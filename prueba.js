function validarTransacciones(transacciones) {

  return transacciones.map(tx => {//sirve para recorrer el arreglo

    //creación de variables
    let esValida = true;
    let motivo = "";

    // Regla 1: Monto positivo
    if (tx.monto <= 0) { // tx es para ver cada transacción individual dentro del arreglo

        esValida = false;
        motivo = "El monto debe ser mayor a 0.";

    }   else if (tx.moneda === "USD" && tx.monto > 2000) {// Regla 2: Límite de monto USD

        esValida = false;
        motivo = "El monto en USD no puede superar 2000.";

    }   else if (tx.moneda !== "USD" && tx.moneda !== "EUR") {// Regla 3: Moneda aceptada

        esValida = false;
        motivo = "La moneda no es aceptada (solo USD o EUR).";

    }

    return {
      ...tx,        //para tomat todos los valores originales del arreglo
      esValida,     //se añaden los nuevos valores
      motivo
    };
  });
}