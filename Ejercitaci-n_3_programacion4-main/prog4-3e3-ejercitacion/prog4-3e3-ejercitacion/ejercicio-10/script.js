// Clase ES6 que modela una cuenta bancaria con validaciones de negocio
class CuentaBancaria {
  constructor(titular, saldoInicial = 0) {
    this.titular = titular;
    this.saldo = saldoInicial;
    this.historialTransacciones = [];
  }

  // Registra un depósito positivo y actualiza el saldo
  depositar(monto) {
    if (monto <= 0) {
      console.warn("El monto a depositar debe ser mayor a cero.");
      return false;
    }
    this.saldo += monto;
    this.historialTransacciones.push({
      tipo: "Depósito",
      monto,
      saldoResultante: this.saldo
    });
    return true;
  }

  // Valida que exista saldo suficiente antes de ejecutar el retiro
  retirar(monto) {
    if (monto <= 0) {
      console.warn("El monto a retirar debe ser mayor a cero.");
      return false;
    }
    if (monto > this.saldo) {
      console.warn(`Fondos insuficientes para retirar $${monto}. Saldo actual: $${this.saldo}`);
      return false;
    }
    this.saldo -= monto;
    this.historialTransacciones.push({
      tipo: "Retiro",
      monto,
      saldoResultante: this.saldo
    });
    return true;
  }

  // Muestra el historial de operaciones en formato tabular
  mostrarResumen() {
    console.log(`Titular: ${this.titular} | Saldo actual: $${this.saldo}`);
    console.table(this.historialTransacciones);
  }
}

// Instancia y ejecución de operaciones de prueba
const cuenta = new CuentaBancaria("Valentín Ortega", 10000);
cuenta.depositar(5000);
cuenta.retirar(3000);

// Intentar retirar más dinero del disponible (debe ser rechazado)
const retiroExcedido = cuenta.retirar(50000);

// Pruebas automáticas de comportamiento esperado con console.assert
console.assert(cuenta.saldo === 12000, `Error: se esperaba saldo 12000 y se obtuvo ${cuenta.saldo}`);
console.assert(retiroExcedido === false, "Error: el sistema permitió retirar más del saldo disponible");
console.assert(cuenta.historialTransacciones.length === 2, "Error: el historial debería tener 2 transacciones válidas");

cuenta.mostrarResumen();
