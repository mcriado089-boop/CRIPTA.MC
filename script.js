// ===== Número de WhatsApp (Paraguay +595) =====
const WHATSAPP_NUMERO = "5953834325665";

// ===== Marcar enlace activo en el menú =====
document.addEventListener("DOMContentLoaded", () => {
  const pagina = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll("nav a").forEach((a) => {
    if (a.getAttribute("href") === pagina) a.classList.add("activo");
  });
});

// ===== Función genérica para abrir WhatsApp =====
function abrirWhatsApp(mensaje) {
  const url = `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensaje)}`;
  window.open(url, "_blank");
}

// ===== Manejo del formulario de presupuesto =====
function enviarPresupuesto(e) {
  e.preventDefault();

  const nombre = document.getElementById("nombre").value.trim();
  const telefono = document.getElementById("telefono").value.trim();
  const modelo = document.getElementById("modelo").value.trim();
  const servicio = document.getElementById("servicio").value;
  const problema = document.getElementById("problema").value.trim();
  const urgencia = document.querySelector('input[name="urgencia"]:checked');
  const acepta = document.getElementById("acepta").checked;

  const resultado = document.getElementById("resultado");

  if (!nombre || !telefono || !modelo || !servicio || !problema) {
    resultado.innerHTML = `<p class="error">⚠️ Por favor completá todos los campos obligatorios.</p>`;
    return;
  }
  if (!acepta) {
    resultado.innerHTML = `<p class="error">⚠️ Debés aceptar los términos para continuar.</p>`;
    return;
  }

  const mensaje =
    `🔧 *NUEVO PRESUPUESTO - CRIPTA.MC*%0A%0A` +
    `👤 *Nombre:* ${nombre}%0A` +
    `📞 *Teléfono:* ${telefono}%0A` +
    `📱 *Modelo:* ${modelo}%0A` +
    `🛠️ *Servicio:* ${servicio}%0A` +
    `⚡ *Urgencia:* ${urgencia ? urgencia.value : "No especificada"}%0A` +
    `📝 *Problema:* ${problema}`;

  // Mostrar resumen con innerHTML
  resultado.innerHTML = `
    <h4>✅ ¡Listo, ${nombre}!</h4>
    <p>Se abrirá WhatsApp con tu pedido de presupuesto.</p>
    <p><strong>Modelo:</strong> ${modelo}</p>
    <p><strong>Servicio:</strong> ${servicio}</p>
    <p><strong>Urgencia:</strong> ${urgencia ? urgencia.value : "No especificada"}</p>
    <p style="color: var(--verde); margin-top: 0.8rem;">📲 Si no se abrió automáticamente, <a href="https://wa.me/${WHATSAPP_NUMERO}?text=${mensaje}" target="_blank" style="color: var(--naranja);">hacé clic acá</a>.</p>
  `;

  window.open(`https://wa.me/${WHATSAPP_NUMERO}?text=${mensaje}`, "_blank");
}

// ===== Demo innerHTML: agregar tarjeta dinámica =====
function agregarTarjeta() {
  const contenedor = document.getElementById("contenedor-dinamico");
  const servicios = [
    { titulo: "Cambio de pantalla", precio: "Gs. 250.000", color: "naranja" },
    { titulo: "Cambio de batería", precio: "Gs. 120.000", color: "rojo" },
    { titulo: "Reparación de carga", precio: "Gs. 80.000", color: "azul" },
    { titulo: "Liberación de equipo", precio: "Gs. 100.000", color: "verde" },
    { titulo: "Limpieza interna", precio: "Gs. 50.000", color: "naranja" },
  ];
  const s = servicios[Math.floor(Math.random() * servicios.length)];

  const div = document.createElement("div");
  div.className = "card";
  div.innerHTML = `
    <h3>${s.titulo}</h3>
    <p>Servicio profesional con garantía.</p>
    <span class="precio">${s.precio}</span>
    <span class="badge badge-${s.color}">Disponible</span>
  `;
  contenedor.appendChild(div);
}

// ===== Demo innerHTML: mostrar saludo =====
function mostrarSaludo() {
  const nombre = document.getElementById("nombre-demo").value.trim();
  const salida = document.getElementById("salida-saludo");
  if (!nombre) {
    salida.innerHTML = `<p class="error">Escribí un nombre primero.</p>`;
    return;
  }
  salida.innerHTML = `
    <h4>👋 ¡Hola, ${nombre}!</h4>
    <p>Bienvenido/a a <strong style="color: var(--naranja);">CRIPTA.MC</strong>.</p>
    <p>Tu celular está en las mejores manos.</p>
  `;
}

// ===== Demo innerHTML: contador =====
let contador = 0;
function sumarContador() {
  contador++;
  document.getElementById("salida-contador").innerHTML =
    `<h4 style="color: var(--verde);">Contador: ${contador}</h4>
     <p>Hiciste clic ${contador} ${contador === 1 ? "vez" : "veces"}.</p>`;
}

function resetContador() {
  contador = 0;
  document.getElementById("salida-contador").innerHTML =
    `<p>Contador reiniciado a 0.</p>`;
}

// ===== Demo innerHTML: lista dinámica =====
function agregarItemLista() {
  const input = document.getElementById("item-lista");
  const valor = input.value.trim();
  if (!valor) return;
  const ul = document.getElementById("lista-dinamica");
  const li = document.createElement("li");
  li.innerHTML = `${valor} <button onclick="this.parentElement.remove()" style="background: var(--rojo); color: white; border: none; border-radius: 4px; padding: 2px 8px; cursor: pointer; margin-left: 8px;">✕</button>`;
  ul.appendChild(li);
  input.value = "";
}
