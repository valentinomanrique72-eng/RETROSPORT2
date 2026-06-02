// =========================
// RETRO SPORT
// =========================

let carrito = [];
const envio = 10;

// =========================
// ABRIR Y CERRAR CARRITO
// =========================

function abrirCarrito() {
    document.getElementById("carrito").classList.toggle("activo");
}

// =========================
// AGREGAR PRODUCTO
// =========================

function agregarCarrito(nombre, precio) {

    carrito.push({
        nombre: nombre,
        precio: precio
    });

    actualizarCarrito();

    alert("Tu pedido ha sido agregado al carrito de compras");
}

// =========================
// ACTUALIZAR CARRITO
// =========================

function actualizarCarrito() {

    const lista = document.getElementById("listaCarrito");

    lista.innerHTML = "";

    let subtotal = 0;

    carrito.forEach((producto, index) => {

        subtotal += producto.precio;

        lista.innerHTML += `
        <li>
            <span>
                ${producto.nombre}
                <br>
                S/${producto.precio}
            </span>

            <button onclick="eliminarProducto(${index})">
                X
            </button>
        </li>
        `;
    });

    const total = subtotal + envio;

    document.getElementById("subtotal").innerText =
        "S/" + subtotal;

    document.getElementById("total").innerText =
        "S/" + total;

    document.getElementById("cantidad-carrito").innerText =
        carrito.length;
}

// =========================
// ELIMINAR PRODUCTO
// =========================

function eliminarProducto(index) {

    carrito.splice(index, 1);

    actualizarCarrito();
}

// =========================
// GENERAR PDF
// =========================

function generarPDF() {

    const nombre =
        document.getElementById("nombre").value;

    const direccion =
        document.getElementById("direccion").value;

    const correo =
        document.getElementById("correo").value;

    const telefono =
        document.getElementById("telefono").value;

    if (
        nombre === "" ||
        direccion === "" ||
        correo === "" ||
        telefono === ""
    ) {

        alert("Completa todos los campos");

        return;
    }

    if (carrito.length === 0) {

        alert("No tienes productos en el carrito");

        return;
    }

    const { jsPDF } = window.jspdf;

    const doc = new jsPDF();

    let y = 20;

    doc.setFontSize(22);
    doc.text("RETRO SPORT", 20, y);

    y += 15;

    doc.setFontSize(12);

    doc.text("Cliente: " + nombre, 20, y);
    y += 10;

    doc.text("Direccion: " + direccion, 20, y);
    y += 10;

    doc.text("Correo: " + correo, 20, y);
    y += 10;

    doc.text("Telefono: " + telefono, 20, y);
    y += 20;

    doc.setFontSize(15);
    doc.text("PRODUCTOS COMPRADOS", 20, y);

    y += 15;

    let subtotal = 0;

    carrito.forEach((producto) => {

        doc.text(
            producto.nombre +
            " - S/" +
            producto.precio,
            20,
            y
        );

        subtotal += producto.precio;

        y += 10;
    });

    const total = subtotal + envio;

    y += 10;

    doc.text(
        "Subtotal: S/" + subtotal,
        20,
        y
    );

    y += 10;

    doc.text(
        "Envio: S/" + envio,
        20,
        y
    );

    y += 10;

    doc.setFontSize(16);

    doc.text(
        "TOTAL: S/" + total,
        20,
        y
    );

    doc.save("Voucher-RetroSport.pdf");

    alert("Pago realizado correctamente");

    carrito = [];

    actualizarCarrito();

    document.getElementById("nombre").value = "";
    document.getElementById("direccion").value = "";
    document.getElementById("correo").value = "";
    document.getElementById("telefono").value = "";
}

// =========================
// CERRAR CARRITO CON ESC
// =========================

document.addEventListener("keydown", function (e) {

    if (e.key === "Escape") {

        document
            .getElementById("carrito")
            .classList.remove("activo");
    }
});

// =========================
// INICIO
// =========================

actualizarCarrito();