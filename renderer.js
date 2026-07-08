const {obtenerProductos, insertarProducto, actualizarProducto, eliminarProducto} = require('./productos');

const btnCargar = document.getElementById('btnCargar');
const tablaProductos = document.getElementById('tablaProductos');

const nombre = document.getElementById('nombre');
const descripcion = document.getElementById('descripcion');
const cantidad = document.getElementById('cantidad');
const precio = document.getElementById('precio');
const estado = document.getElementById('estado');

let codigoEditar = null;

const btnGuardar = document.getElementById('btnGuardar');

btnCargar.addEventListener("click", function(){
    cargarProductos();
});

btnGuardar.addEventListener("click", function(){

    if(nombre.value === "" || descripcion.value === "" || cantidad.value === "" || precio.value === "" || estado.value === ""){
        mostrarMensaje("Por favor, complete todos los campos", "warning");
        return;
    }

    if(codigoEditar !== null){

        actualizarProducto(codigoEditar, nombre.value, descripcion.value, cantidad.value, precio.value, estado.value, function(error, resultados){

            if(error){
                console.log("Error al actualizar producto: ", error);
                mostrarMensaje("Error: " + error.message, "danger");
                return;
            }

            mostrarMensaje("Producto actualizado correctamente", "success");

            codigoEditar = null;
            limpiarCampos();
            cargarProductos();

            btnGuardar.textContent = "Guardar";
            btnGuardar.classList.remove("btn-warning");
            btnGuardar.classList.add("btn-success");

        });

    }else{

        insertarProducto(nombre.value, descripcion.value, cantidad.value, precio.value, estado.value, function(error, resultados){

            if(error){
                console.log("Error al insertar producto: ", error);
                mostrarMensaje("Error: " + error.message, "danger");
                return;
            }

            mostrarMensaje("Producto insertado correctamente", "success");

            limpiarCampos();
            cargarProductos();

        });

    }

});

function limpiarCampos(){

    nombre.value = "";
    descripcion.value = "";
    cantidad.value = "";
    precio.value = "";
    estado.value = "";
    
    nombre.focus();
}

function cargarProductos(){

    obtenerProductos(function(error, resultados){

        if(error){
            console.log("Error al obtener productos: ", error);
            return;
        }

        tablaProductos.innerHTML = "";

        resultados.forEach(function(producto){

            const fila = document.createElement("tr");

            fila.innerHTML = `
                <td>${producto.Cod_Producto}</td>
                <td>${producto.Nom_Prod}</td>
                <td>${producto.Desc_Producto}</td>
                <td>${producto.Can_Producto}</td>
                <td>${producto.Pre_Producto}</td>
                <td>${producto.Est_Producto}</td>
                <td>
                    <button class="btn btn-warning btn-sm" onclick="editarProducto(${producto.Cod_Producto}, '${producto.Nom_Prod}', '${producto.Desc_Producto}', ${producto.Can_Producto}, ${producto.Pre_Producto}, '${producto.Est_Producto}')">Editar</button>

                    <button class="btn btn-danger btn-sm" onclick="borrarProducto(${producto.Cod_Producto})">Eliminar</button>
                </td>
            `;

            tablaProductos.appendChild(fila);

        });

    });

}

function editarProducto(codigo, nombreProducto, descripcionProducto, cantidadProducto, precioProducto, estadoProducto){

    codigoEditar = codigo;

    nombre.value = nombreProducto;
    descripcion.value = descripcionProducto;
    cantidad.value = cantidadProducto;
    precio.value = precioProducto;
    estado.value = estadoProducto;

    btnGuardar.textContent = "Actualizar";
    btnGuardar.classList.remove("btn-success");
    btnGuardar.classList.add("btn-warning");

}

function borrarProducto(codigo){

    

    eliminarProducto(codigo, function(error, resultados){

        if(error){
            console.log("Error al eliminar producto: ", error);
            mostrarMensaje("Error: " + error.message, "danger");
            return;
        }

        mostrarMensaje("Producto eliminado correctamente", "success");

        codigoEditar = null;

        btnGuardar.textContent = "Guardar";
        btnGuardar.classList.remove("btn-warning");
        btnGuardar.classList.add("btn-success");

        limpiarCampos();

        cargarProductos();

        nombre.focus();

    });

}

function mostrarMensaje(texto, tipo){

    const mensaje = document.getElementById("mensaje");

    mensaje.innerHTML = `
        <div class="alert alert-${tipo} alert-dismissible fade show" role="alert">
            ${texto}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        </div>
    `;

    setTimeout(function(){
        mensaje.innerHTML = "";
    }, 3000);

}

// Exportamos las funciones para poder usarlas en el HTML
window.editarProducto = editarProducto;
window.borrarProducto = borrarProducto;