const express = require('express')
const mysql = require("mysql2")
const { createTables } = require('./TablasMysql.js');
const { camposPermitidos } = require('./TablasMysql.js')
const { idTablas } = require('./TablasMysql.js')
const PORT = 3000
const cors = require('cors');
            
const app = express();

app.use(express.json())

const connection = mysql.createConnection(
    "mysql://root:YRUfMNwJpTFJiSJISwMneOZKpoanDaFz@crossover.proxy.rlwy.net:49217/railway"
);

connection.connect(error => {
  if (error) {
    console.error('Error conectando a MySQL:', error);
    return;
  }
  console.log('Conectado a MySQL');
  createTables(connection);
});

app.use(cors());

app.get('/:table', (req, res) => {
    const table = req.params.table;
    const tablas = ['Menu', 'Usuarios', 'Mesas', 'Empleados', 'MetodoPago', 'Comprobante'];

    if (!tablas.includes(table)) {
        return res.status(400).send('Tabla no permitida');
    }

    connection.query(`SELECT * FROM \`${table}\``, (error, results) => {
        if (error) {
            console.error('Error al obtener usuarios:', error);
            res.status(500).send('Error al obtener usuarios');
            return;
        }
        res.json(results);
    })
})

app.post('/:table', (req, res) => {
    const table = req.params.table;
    const data = req.body;
    const camposvalidos = camposPermitidos[table]

    const datosValidos = {};
    const tablas = ['Menu', 'Usuarios', 'Mesas', 'Empleados', 'MetodoPago', 'Comprobante'];

    for (let key in data) {
        if (camposvalidos.includes(key) && data[key] != null && data[key] !== '') {
            datosValidos[key] = data[key];
        }
    }

    if (!tablas.includes(table)) {
        return res.status(400).send('Tabla no permitida');
    }

    if (!data || Object.keys(data).length === 0) {
        return res.status(400).send('No se enviaron datos');
    }

    const columns = Object.keys(datosValidos);
    const values = Object.values(datosValidos);
    const marcadoresPosicion = columns.map(() => '?').join(', ');
    const consulta = `INSERT INTO \`${table}\` (${columns.join(', ')}) VALUES (${marcadoresPosicion})`;

    connection.query(consulta, values, (error, results) => {
        if (error) {
            console.error(`Error al insertar en la tabla ${table}:`, error);
            res.status(500).send('Error al insertar los datos');
            return;
        }

        res.status(201).send(`Registro insertado en ${table} con ID ${results.insertId}`);
    })
})

app.put('/:table', (req, res) => {
    const table = req.params.table;
    const data = req.body;
    const camposvalidos = camposPermitidos[table]
    const tablaId = idTablas[table]

    const datosValidos = {};
    const tablas = ['Menu', 'Usuarios', 'Mesas', 'Empleados', 'MetodoPago', 'Comprobante'];

    for (let key in data) {
        if (camposvalidos.includes(key) && data[key] != null && data[key] !== '') {
            datosValidos[key] = data[key];
        }
    }

    if (!tablas.includes(table)) {
        return res.status(400).send('Tabla no permitida');
    }

    if (!data[tablaId]) {
        return res.status(400).send(`Id no encontrado en la tabla ${table}`)
    }

    if (!data || Object.keys(data).length === 0) {
        return res.status(400).send('No se enviaron datos');
    }

    const columns = Object.keys(datosValidos);
    const values = Object.values(datosValidos);
    const actualizarValues = columns.map(campo => `\`${campo}\` = ?`).join(', ');
    const consulta = `UPDATE \`${table}\` SET ${actualizarValues} WHERE \`${tablaId}\` = ?`;
    values.push(data[tablaId]);

    connection.query(consulta, values, (error, results) => {
        if (error) {
            console.error(`Error al actualizar en la tabla ${table}:`, error);
            res.status(500).send('Error al actualizar los datos');
            return;
        }

        res.status(200).send(`Registro actualizado en ${table} con ID ${data[tablaId]}`);
    })
})

app.delete('/:table', (req, res) => {
    const table = req.params.table;
    const data = req.body;
    const tablaId = idTablas[table]

    const tablas = ['Menu', 'Usuarios', 'Mesas', 'Empleados', 'MetodoPago', 'Comprobante'];

    if (!tablas.includes(table)) {
        return res.status(400).send('Tabla no permitida');
    }

    if (!data[tablaId]) {
        return res.status(400).send(`Id no encontrado en la tabla ${table}`)
    }

    const consulta = `DELETE FROM \`${table}\` WHERE \`${tablaId}\` = ?`;
    const values = [data[tablaId]];

    connection.query(consulta, values, (error, results) => {
        if (error) {
            console.error(`Error al eliminar el los datos del ID ${data[tablaId]} de la tabla ${table}:`, error);
            res.status(500).send(`Error al eliminar los datos del ID ${data[tablaId]}`);
            return;
        }

        res.status(200).send(`Datos eliminados de la ${table} con ID ${data[tablaId]}`);
    })
})

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`)
})





/* Sin conexion a base de datos, es localmente
app.get('/Usuarios', (req, res) => {
    res.send(Usuarios)
})

app.post('/crear-Usuarios', (req, res) => {
    const { body } = req 
    const { IdUsuario, Nombre, Apellido, Direccion, Edad} = body

    Usuarios.push({
        IdUsuario, Nombre, Apellido, Direccion, Edad
    })

    res.send('Nuevo usuario creado')
})
 
app.put('/actualizar-Usuarios/:id', (req, res) => {
    const { id } = req.params
    const { body } = req 
    const { Nombre, Apellido, Direccion, Edad } = body

    const userIndex = Usuarios.findIndex(user => user.IdUsuario === parseInt(id))

    if (userIndex !== -1) {
        Usuarios[userIndex] = { IdUsuario: parseInt(id), Nombre, Apellido, Direccion, Edad }
        res.send('Usuario actualizado')
    } else {
        res.status(404).send('Usuario no encontrado')
    }
})

app.delete('/eliminar-Usuarios/:id', (req, res) => {
    const { id } = req.params

    const userIndex = Usuarios.findIndex(user => user.IdUsuario === parseInt(id))

    if (userIndex !== -1) {
        Usuarios.splice(userIndex, 1)
        res.send('Usuario eliminado')
    } else {
        res.status(404).send('Usuario no encontrado')
    }
})

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`)
})


*/



