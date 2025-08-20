
function createTables(connection) {
  connection.query(`
    CREATE TABLE IF NOT EXISTS Menu (
      IdMenu INT AUTO_INCREMENT PRIMARY KEY,
      Platillos VARCHAR(40),
      Entradas VARCHAR(40),
      Bebidas VARCHAR(40),
      Total DECIMAL(10,2)
    )
  `, handleResult('Menu'));

  connection.query(`
    CREATE TABLE IF NOT EXISTS Usuarios (
      IdUsuario INT AUTO_INCREMENT PRIMARY KEY,
      Nombre VARCHAR(20),
      Apellido VARCHAR(20),
      Direccion VARCHAR(100),
      Edad INT
    )
  `, handleResult('Usuarios'));

  connection.query(`
    CREATE TABLE IF NOT EXISTS Mesas (
      IdMesa INT AUTO_INCREMENT PRIMARY KEY,
      NumeroMesa INT,
      Capacidad INT
    )
  `, handleResult('Mesas'));

  connection.query(`
    CREATE TABLE IF NOT EXISTS Empleados (
      IdEmpleado INT AUTO_INCREMENT PRIMARY KEY,
      Nombre VARCHAR(100),
      Cargo VARCHAR(50),
      Email VARCHAR(100)
    )
  `, handleResult('Empleados'));

  connection.query(`
    CREATE TABLE IF NOT EXISTS MetodoPago (
      IdMetodoPago INT AUTO_INCREMENT PRIMARY KEY,
      Pago VARCHAR(20),
      CONSTRAINT CHK_MetodoPago CHECK (Pago IN ('Efectivo', 'Tarjeta'))
    )
  `, handleResult('MetodoPago'));

  connection.query(`
    CREATE TABLE IF NOT EXISTS Comprobante (
      IdComprobante INT AUTO_INCREMENT PRIMARY KEY,
      IdMenu INT,
      IdUsuario INT,
      Monto DECIMAL(10,2),
      FOREIGN KEY (IdMenu) REFERENCES Menu(IdMenu),
      FOREIGN KEY (IdUsuario) REFERENCES Usuarios(IdUsuario)
    )
  `, handleResult('Comprobante'));
}

function handleResult(tableName) {
  return (err) => {
    if (err) {
      console.error(`❌ Error creando tabla ${tableName}:`, err.message);
    } else {
      console.log(`✅ Tabla ${tableName} lista`);
    }
  };
}

const camposPermitidos = {
  Menu: ['Platillos', 'Entradas', 'Bebidas', 'Total'],
  Usuarios: ['Nombre', 'Apellido', 'Direccion', 'Edad'],
  Mesas: ['NumeroMesa', 'Capacidad'],
  Empleados: ['Nombre', 'Cargo', 'Email'],
  MetodoPago: ['Pago'],
  Comprobante: ['IdMenu', 'IdUsuario', 'Monto']
};

const idTablas = {
  Menu: 'IdMenu',
  Usuarios: 'IdUsuario',
  Mesas: 'IdMesa',
  Empleados: 'IdEmpleado',
  MetodoPago: 'IdMetodoPago',
  Comprobante: 'IdComprobante',
}

module.exports = {
  createTables,
  camposPermitidos,
  idTablas
};
