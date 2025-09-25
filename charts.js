// Chart.js initializations
/* ...existing code... */
let chartsInit = false;
function createChart(ctx, cfg) { return new Chart(ctx, cfg); }
/* ...existing code... */
function initAllCharts() {
  if (chartsInit) return; chartsInit = true;
  // Dashboard charts
  createChart(document.getElementById("barChart"), {
    type: "bar",
    data: {
      labels: ["Preescolar", "Primaria", "Secundaria", "Bachillerato"],
      datasets: [{ label: "Matrícula", data: [120, 340, 220, 160], backgroundColor: ["#ff4d4f","#3693ff","#34c759","#ff8a3d"] }]
    },
    options: { responsive: true, plugins: { legend: { labels: { color: "#e9edf3" } } }, scales: { x: { ticks:{ color:"#9aa4b2" }, grid:{ color:"rgba(255,255,255,0.08)" } }, y: { ticks:{ color:"#9aa4b2" }, grid:{ color:"rgba(255,255,255,0.08)" } } } }
  });
  createChart(document.getElementById("lineChart"), {
    type: "line",
    data: {
      labels: ["Lun","Mar","Mié","Jue","Vie"],
      datasets: [{ label:"Asistencia (%)", data:[92,95,90,93,96], fill:false, borderColor:"#62adff", tension:0.35 }]
    },
    options: { responsive: true, plugins: { legend: { labels: { color: "#e9edf3" } } }, scales: { x:{ ticks:{ color:"#9aa4b2" }, grid:{ display:false } }, y:{ ticks:{ color:"#9aa4b2" }, grid:{ color:"rgba(255,255,255,0.08)" } } } }
  });
  createChart(document.getElementById("pieChart"), {
    type: "doughnut",
    data: {
      labels: ["Infraestructura","Materiales","Becas","Eventos"],
      datasets: [{ data:[40,25,20,15], backgroundColor:["#3693ff","#34c759","#ff4d4f","#ff8a3d"] }]
    },
    options: { responsive:true, plugins:{ legend:{ labels:{ color:"#e9edf3" } } } }
  });
  // Alumnos
  createChart(document.getElementById("alumnosChart"), {
    type: "bar",
    data: { labels:["A","B","C","D"], datasets:[{ label:"Promedio por grupo", data:[8.7,9.1,8.9,9.3], backgroundColor:"#62adff" }] },
    options: { responsive:true, scales:{ x:{ ticks:{ color:"#9aa4b2" } }, y:{ ticks:{ color:"#9aa4b2" } } }, plugins:{ legend:{ labels:{ color:"#e9edf3" } } } }
  });
  // Docentes
  createChart(document.getElementById("docentesChart"), {
    type: "radar",
    data: { labels:["Puntualidad","Metodología","Resultados","Participación","Innovación"], datasets:[{ label:"Indicadores", data:[85,90,88,80,92], borderColor:"#34c759", backgroundColor:"rgba(52,199,89,0.25)" }] },
    options: { responsive:true, scales:{ r:{ angleLines:{ color:"rgba(255,255,255,0.08)" }, grid:{ color:"rgba(255,255,255,0.08)" }, pointLabels:{ color:"#9aa4b2" }, ticks:{ color:"#9aa4b2" } } }, plugins:{ legend:{ labels:{ color:"#e9edf3" } } } }
  });
  // Finanzas
  createChart(document.getElementById("finanzasChart"), {
    type: "line",
    data: { labels:["Ene","Feb","Mar","Abr","May","Jun"], datasets:[
      { label:"Ingresos", data:[120,140,135,150,160,170], borderColor:"#34c759", tension:0.3 },
      { label:"Gastos", data:[80,95,90,100,105,110], borderColor:"#ff4d4f", tension:0.3 }
    ]},
    options: { responsive:true, plugins:{ legend:{ labels:{ color:"#e9edf3" } } }, scales:{ x:{ ticks:{ color:"#9aa4b2" } }, y:{ ticks:{ color:"#9aa4b2" } } } }
  });
}
/* ...existing code... */
window.addEventListener("initCharts", initAllCharts);

