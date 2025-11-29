function calcularPropina(montoCuenta, porcentajePropina) {
  const propina = montoCuenta * (porcentajePropina / 100);
  return propina;
}

let monto = prompt("Ingresa el monto total de la cuenta:");
let porcentaje = prompt("Ingresa el porcentaje de propina que deseas dejar (%):");

monto = parseFloat(monto);
porcentaje = parseFloat(porcentaje);

let montoPropina = calcularPropina(monto, porcentaje);
let totalPagar = monto + montoPropina;

console.log("--- Resumen de la Cuenta ---");
console.log(`Monto de la cuenta: $${monto}`);
console.log(`Propina (${porcentaje}%): $${montoPropina}`);
console.log(`Total a pagar: $${totalPagar}`);

