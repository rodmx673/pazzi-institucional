// Routing, splash, sidebar, data tables
/* ...existing code... */
const routes = {
  "#/dashboard": "dashboardView",
  "#/alumnos": "alumnosView",
  "#/docentes": "docentesView",
  "#/control": "controlView",
  "#/ai": "aiView",
  "#/ajustes": "ajustesView",
};
/* ...existing code... */
function showView(hash) {
  const target = routes[hash] || routes["#/dashboard"];
  document.querySelectorAll(".view").forEach(v => v.classList.add("hidden"));
  document.getElementById(target).classList.remove("hidden");
  const title = {
    "dashboardView":"Dashboard",
    "alumnosView":"Alumnos",
    "docentesView":"Docentes",
    "controlView":"Control Escolar",
    "aiView":"ASISTENTE AI",
    "ajustesView":"Ajustes"
  }[target];
  document.getElementById("viewTitle").textContent = title;
}
/* ...existing code... */
window.addEventListener("hashchange", () => showView(location.hash));
document.addEventListener("DOMContentLoaded", () => {
  feather.replace();
  // splash -> dashboard
  setTimeout(() => {
    document.getElementById("splash").style.display = "none";
    document.getElementById("app").classList.remove("hidden");
    location.hash = "#/dashboard";
    showView(location.hash);
    window.dispatchEvent(new Event("initCharts"));
  }, 3000);

  // sidebar toggle
  document.getElementById("toggleSidebar").addEventListener("click", () => {
    document.getElementById("sidebar").classList.toggle("collapsed");
  });

  // Quick action buttons navigation
  document.querySelectorAll(".action-btn.red").forEach(b => b.addEventListener("click", () => location.hash = "#/alumnos"));
  document.querySelectorAll(".action-btn.blue").forEach(b => b.addEventListener("click", () => location.hash = "#/docentes"));
  document.querySelectorAll(".action-btn.green").forEach(b => b.addEventListener("click", () => location.hash = "#/control"));
  document.querySelectorAll(".action-btn.orange").forEach(b => b.addEventListener("click", () => location.hash = "#/ai"));

  // Populate sample tables
  const alumnos = [
    { nombre:"María López", grado:"3° Primaria", promedio:"9.2", estado:"Regular" },
    { nombre:"Juan Pérez", grado:"2° Secundaria", promedio:"8.7", estado:"Becado" },
    { nombre:"Ana Torres", grado:"1° Bachillerato", promedio:"9.6", estado:"Excelente" },
  ];
  const docentes = [
    { nombre:"Prof. García", materia:"Matemáticas", antiguedad:"6 años", estado:"Activo" },
    { nombre:"Mtra. Ramos", materia:"Inglés", antiguedad:"3 años", estado:"Activo" },
    { nombre:"Prof. Díaz", materia:"Historia", antiguedad:"10 años", estado:"Licencia" },
  ];
  const aBody = document.getElementById("alumnosTableBody");
  const dBody = document.getElementById("docentesTableBody");
  aBody.innerHTML = alumnos.map(a => `<tr><td>${a.nombre}</td><td>${a.grado}</td><td>${a.promedio}</td><td>${a.estado}</td></tr>`).join("");
  dBody.innerHTML = docentes.map(d => `<tr><td>${d.nombre}</td><td>${d.materia}</td><td>${d.antiguedad}</td><td>${d.estado}</td></tr>`).join("");
});
/* ...existing code... */