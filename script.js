const productosDiv = document.getElementById("productos");
const pedidoUl = document.getElementById("pedido");
const totalSpan = document.getElementById("total");
const resumenDiaDiv = document.getElementById("resumenDia");
const nombreInput = document.getElementById("nombreCliente");
const clienteMostrado = document.getElementById("clienteMostrado");
const numeroPedidoSpan = document.getElementById("numeroPedido");

let pedido = [];
let total = 0;
let pedidosDia = {};
let ingredientesDia = {};
let numeroPedido = 1;

/* ================= CARTA COMPLETA ================= */
const productos = [

/* CHURRASCOS */
{nombre:"Italiano", precio:3500, ingredientes:["Pan","Churrasco","Tomate","Palta","Mayo"]},
{nombre:"Italiano 2x", precio:6000, ingredientes:["Pan","Churrasco","Tomate","Palta","Mayo"]},
{nombre:"A lo pobre", precio:5000, ingredientes:["Pan","Churrasco","Cebolla","Huevo","Papas"]},
{nombre:"A lo pobre 2x", precio:9000, ingredientes:["Pan","Churrasco","Cebolla","Huevo","Papas"]},
{nombre:"Chacarero", precio:3500, ingredientes:["Pan","Churrasco","Poroto verde","Ají verde","Tomate","Mayo"]},
{nombre:"Chacarero 2x", precio:6000, ingredientes:["Pan","Churrasco","Poroto verde","Ají verde","Tomate","Mayo"]},
{nombre:"Barros Luco", precio:5000, ingredientes:["Pan","Churrasco","Queso"]},
{nombre:"Barros Luco 2x", precio:9000, ingredientes:["Pan","Churrasco","Queso"]},

/* MECHADA */
{nombre:"Mechada Italiano", precio:5000, ingredientes:["Pan","Mechada","Tomate","Palta","Mayo"]},
{nombre:"Mechada Luco", precio:5000, ingredientes:["Pan","Mechada","Queso"]},
{nombre:"Mechada A lo pobre", precio:5000, ingredientes:["Pan","Mechada","Cebolla","Huevo","Papas"]},

/* HAMBURGUESAS */
{nombre:"Hamburguesa (3 ingredientes)", precio:6000, ingredientes:["Pan","Hamburguesa","Queso","Tomate","Lechuga","Cebolla"]},
{nombre:"Hamburguesa 2x", precio:11000, ingredientes:["Pan","Hamburguesa","Queso","Tomate","Lechuga","Cebolla"]},

/* EMPANADAS */
{nombre:"Empanada Queso", precio:2000, ingredientes:["Queso"]},
{nombre:"Empanada Queso Merkén", precio:2000, ingredientes:["Queso","Merkén"]},
{nombre:"Empanada Camarón Queso", precio:2000, ingredientes:["Camarón","Queso"]},
{nombre:"Empanada Pollo Choclo Queso", precio:2000, ingredientes:["Pollo","Choclo","Queso"]},
{nombre:"Empanada Napolitana", precio:2000, ingredientes:["Queso","Jamón","Tomate"]},
{nombre:"Empanada Mechada Queso", precio:2000, ingredientes:["Mechada","Queso"]},

/* COMPLETOS */
{nombre:"Completo chico", precio:1800, ingredientes:["Pan","Vienesa","Tomate","Palta","Mayo"]},
{nombre:"Completo XL", precio:2800, ingredientes:["Pan","Vienesa","Tomate","Palta","Mayo"]},
{nombre:"Completo Jumbo", precio:5000, ingredientes:["Pan","Vienesa","Tomate","Palta","Mayo"]},

/* ASS */
{nombre:"ASS chico", precio:2600, ingredientes:["Pan","Salchicha","Tomate","Palta","Mayo"]},
{nombre:"ASS XL", precio:3400, ingredientes:["Pan","Salchicha","Tomate","Palta","Mayo"]},
{nombre:"ASS Luco", precio:3600, ingredientes:["Pan","Salchicha","Queso"]},
{nombre:"ASS Brasileño", precio:3800, ingredientes:["Pan","Salchicha","Huevo","Papas"]},
{nombre:"ASS Jumbo", precio:6500, ingredientes:["Pan","Salchicha","Tomate","Palta","Mayo"]},

/* PAPAS */
{nombre:"Papas fritas", precio:2500, ingredientes:["Papas"]},
{nombre:"Papas grandes", precio:5000, ingredientes:["Papas"]},
{nombre:"Sachi papas", precio:3000, ingredientes:["Papas","Salchicha"]},
{nombre:"Sachi papas grandes", precio:6000, ingredientes:["Papas","Salchicha"]},

/* CHORRILLANA */
{nombre:"Chorrillana chica", precio:9000, ingredientes:["Papas","Carne","Huevo","Cebolla"]},
{nombre:"Chorrillana mediana", precio:14000, ingredientes:["Papas","Carne","Huevo","Cebolla"]},
{nombre:"Chorrillana grande", precio:19000, ingredientes:["Papas","Carne","Huevo","Cebolla"]},

/* BEBIDAS */
{nombre:"Bebida lata", precio:1200, ingredientes:["Bebida"]},
{nombre:"Spresa", precio:800, ingredientes:["Bebida"]},
{nombre:"Bebida 1.25L", precio:1800, ingredientes:["Bebida"]},
{nombre:"Bebida 3L", precio:3000, ingredientes:["Bebida"]}

];

/* ============== MOSTRAR PRODUCTOS ============== */
productos.forEach(prod => {
    const div = document.createElement("div");
    div.className = "producto";
    div.innerHTML = `<h3>${prod.nombre}</h3><p>$${prod.precio}</p>`;
    div.onclick = () => agregarProducto(prod);
    productosDiv.appendChild(div);
});

/* ============== AGREGAR PRODUCTO ============== */
function agregarProducto(prod) {
    const quitar = prompt(
        `Ingredientes:\n${prod.ingredientes.join(", ")}\n\nQuitar ingredientes (separados por coma):`
    );

    const quitados = quitar
        ? quitar.split(",").map(i => i.trim()).filter(i => i)
        : [];

    pedido.push({ ...prod, quitados });
    total += prod.precio;

    pedidosDia[prod.nombre] = (pedidosDia[prod.nombre] || 0) + 1;

    prod.ingredientes.forEach(ing => {
        if (!quitados.includes(ing)) {
            ingredientesDia[ing] = (ingredientesDia[ing] || 0) + 1;
        }
    });

    actualizar();
}

/* ============== ACTUALIZAR COMANDA ============== */
function actualizar() {
    pedidoUl.innerHTML = "";

    clienteMostrado.textContent =
        nombreInput.value.trim() || "Sin nombre";

    pedido.forEach((p, i) => {
        const li = document.createElement("li");
        li.innerHTML = `
            <span>
                ${p.nombre}
                ${p.quitados.length ? "(sin " + p.quitados.join(", ") + ")" : ""}
            </span>
            <span>$${p.precio}</span>
            <button onclick="eliminarProducto(${i})">❌</button>
        `;
        pedidoUl.appendChild(li);
    });

    totalSpan.textContent = total;
}

/* ============== ELIMINAR PRODUCTO ============== */
function eliminarProducto(index) {
    total -= pedido[index].precio;
    pedido.splice(index, 1);
    actualizar();
}

/* ============== RESUMEN DEL DÍA ============== */
document.getElementById("verDia").onclick = () => {
    resumenDiaDiv.innerHTML = "<h3>📊 Resumen del día</h3>";

    resumenDiaDiv.innerHTML += "<h4>Productos vendidos</h4>";
    for (let p in pedidosDia) {
        resumenDiaDiv.innerHTML += `<p>${p}: ${pedidosDia[p]}</p>`;
    }

    resumenDiaDiv.innerHTML += "<h4>Ingredientes usados</h4>";
    for (let ing in ingredientesDia) {
        resumenDiaDiv.innerHTML += `<p>${ing}: ${ingredientesDia[ing]}</p>`;
    }
};

/* ============== IMPRIMIR ============== */
document.getElementById("imprimir").onclick = () => {
    if (!pedido.length) return alert("No hay pedido");

    numeroPedidoSpan.textContent = numeroPedido;
    numeroPedido++;

    window.print();
};
