const catalogo = [
    { codigo: "P001", nombre: "Hamburguesa", precio: 15000 },
    { codigo: "P002", nombre: "Perro caliente", precio: 12000 },
    { codigo: "P003", nombre: "Sándwich", precio: 10000 },
    { codigo: "P004", nombre: "Papas fritas", precio: 7000 },
    { codigo: "P005", nombre: "Bebida", precio: 5000 }
];

let pedido = [];

const selectProducto = document.getElementById("producto");
const inputPrecio = document.getElementById("precio");
const inputCantidad = document.getElementById("cantidad");
const subtotalActual = document.getElementById("subtotal-actual");
const btnAgregar = document.getElementById("agregar");
const btnReiniciar = document.getElementById("reiniciar");
const mensaje = document.getElementById("mensaje");
const detalle = document.getElementById("detalle");
const resumen = document.getElementById("resumen");

function buscarProducto(codigo) {
    for (let i = 0; i < catalogo.length; i++) {
        if (catalogo[i].codigo === codigo) {
            return catalogo[i];
        }
    }
    return null;
}

function mostrarPrecioYSubtotal() {
    let prod = buscarProducto(selectProducto.value);
    let cant = Number(inputCantidad.value);

    if (prod === null) {
        inputPrecio.value = "$0";
        subtotalActual.textContent = "Subtotal: $0";
        return;
    }

    inputPrecio.value = `$${prod.precio}`;

    if (cant > 0 && Number.isInteger(cant)) {
        let sub = prod.precio * cant;
        subtotalActual.textContent = `Subtotal: $${sub}`;
    } else {
        subtotalActual.textContent = "Subtotal: $0";
    }
}

function agregarProducto() {
    let prod = buscarProducto(selectProducto.value);
    let cant = Number(inputCantidad.value);

    if (prod === null) {
        mensaje.textContent = "Selecciona un producto.";
        return;
    }

    if (inputCantidad.value === "" || !Number.isInteger(cant) || cant <= 0) {
        mensaje.textContent = "Ingresa una cantidad entera mayor que 0.";
        return;
    }

    mensaje.textContent = "Producto agregado.";

    let nuevoRegistro = {
        nombre: prod.nombre,
        precio: prod.precio,
        cantidad: cant,
        subtotal: prod.precio * cant
    };

    pedido.push(nuevoRegistro);
    inputCantidad.value = "";
    mostrarPrecioYSubtotal();
    mostrarPedido();
}

function mostrarPedido() {
    if (pedido.length === 0) {
        detalle.innerHTML = "";
        resumen.textContent = "Total de unidades: 0 | Subtotal: $0 | Descuento (0%): $0 | Total a pagar: $0";
        return;
    }

    let lista = "<ul>";
    let totalUnidades = 0;
    let subtotalPedido = 0;

    pedido.forEach(function (item) {
        totalUnidades = totalUnidades + item.cantidad;
        subtotalPedido = subtotalPedido + item.subtotal;
        lista += `<li>${item.nombre} - $${item.precio} x ${item.cantidad} = $${item.subtotal}</li>`;
    });

    lista += "</ul>";
    detalle.innerHTML = lista;

    let porcentaje = 0;
    if (subtotalPedido >= 100000) {
        porcentaje = 10;
    } else if (subtotalPedido >= 50000) {
        porcentaje = 5;
    }

    let descuento = subtotalPedido * (porcentaje / 100);
    let total = subtotalPedido - descuento;

    resumen.textContent = `Total de unidades: ${totalUnidades} | Subtotal: $${subtotalPedido} | Descuento (${porcentaje}%): $${descuento} | Total a pagar: $${total}`;
}

function reiniciarPedido() {
    pedido = [];
    selectProducto.value = "";
    inputCantidad.value = "";
    mensaje.textContent = "";
    mostrarPrecioYSubtotal();
    mostrarPedido();
}

selectProducto.addEventListener("change", mostrarPrecioYSubtotal);
inputCantidad.addEventListener("input", mostrarPrecioYSubtotal);
btnAgregar.addEventListener("click", agregarProducto);
btnReiniciar.addEventListener("click", reiniciarPedido);

mostrarPrecioYSubtotal();
mostrarPedido();

console.log(mostrarPedido);
