const conexion = require("./database.js");

function obtenerProductos(callback){ //Obtener todos los registros que tenemos en la tabla

    const consulta = "SELECT * FROM productos";

    conexion.query(consulta, function(error, resultados){

        if(error){
            callback(error, null);
            return;
        }

        callback(null, resultados);

    });

}

function insertarProducto(nombre, descripcion, cantidad, precio, estado, callback){ //Insertar un nuevo registro

    const consulta = `INSERT INTO productos (Nom_Prod, Desc_Producto, Can_Producto, Pre_Producto, Est_Producto) VALUES (?, ?, ?, ?, ?)`;
    const valores = [nombre, descripcion, cantidad, precio, estado];

    conexion.query(consulta, valores, function(error, resultados){

        if(error){
            callback(error, null);
            return;
        }

        callback(null, resultados);

    });

}

function actualizarProducto(codigo, nombre, descripcion, cantidad, precio, estado, callback){ //Actualizar un registro que ya existe

    const consulta = `UPDATE productos SET Nom_Prod = ?, Desc_Producto = ?, Can_Producto = ?, Pre_Producto = ?, Est_Producto = ? WHERE Cod_Producto = ?`;
    const valores = [nombre, descripcion, cantidad, precio, estado, codigo];

    conexion.query(consulta, valores, function(error, resultados){

        if(error){
            callback(error, null);
            return;
        }

        callback(null, resultados);

    });

}

function eliminarProducto(codigo, callback){ //Eliminar un registro

    const consulta = "DELETE FROM productos WHERE Cod_Producto = ?";

    conexion.query(consulta, [codigo], function(error, resultados){

        if(error){
            callback(error, null);
            return;
        }

        callback(null, resultados);

    });

}

module.exports = {obtenerProductos, insertarProducto, actualizarProducto, eliminarProducto}; //Exportamos las funciones para usarlas desde nuestro renderer