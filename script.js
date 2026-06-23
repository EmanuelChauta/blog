// =========================================
// 1. LÓGICA DEL MODO OSCURO
// =========================================
const toggleBtn = document.getElementById('toggleBtn');
const body = document.body;

toggleBtn.addEventListener('click', () => {
// Alternamos la clase dark-mode en el elemento body
body.classList.toggle('dark-mode');

// Cambiamos el texto y el emoji del botón según el estado actual
if (body.classList.contains('dark-mode')) {
toggleBtn.textContent = '☀️ Modo Claro';
} else {
toggleBtn.textContent = '🌙 Modo Oscuro';
}
});

// =========================================
// 2. LÓGICA DEL MENÚ DESPLEGABLE (ACORDEÓN)
// =========================================
// Seleccionamos todos los botones que sirven de cabecera en el acordeón
const accordionHeaders = document.querySelectorAll('.accordion-header');

accordionHeaders.forEach(header => {
header.addEventListener('click', () => {
const accordionItem = header.parentElement;
const accordionContent = header.nextElementSibling;

// Alternamos la clase 'active' en el contenedor principal (.accordion-item)
accordionItem.classList.toggle('active');

if (accordionItem.classList.contains('active')) {
// Si el elemento está activo, calculamos dinámicamente su altura interna real
accordionContent.style.maxHeight = accordionContent.scrollHeight + "px";
} else {
// Si se desactiva, reducimos la altura a cero para colapsarlo
accordionContent.style.maxHeight = "0px";
}
});
});