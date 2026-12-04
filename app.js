const coordinadores = [
  {
    nombre: "MSc. Elena Villalobos",
    cargo: "Coordinadora General de Prácticas Profesionales",
    pnf: "Informática y Telecomunicaciones",
    pasantesAsignados: 42,
    correo: "e.villalobos@uptz.edu.ve",
    estado: "Activo · Validando informes"
  },
  {
    nombre: "Ing. Carlos Montiel",
    cargo: "Coordinador de Vinculación Socio-Productiva",
    pnf: "Mecánica y Electricidad",
    pasantesAsignados: 35,
    correo: "c.montiel@uptz.edu.ve",
    estado: "Activo · Asignación de jurados"
  },
  {
    nombre: "Lcda. Mariana Quintero",
    cargo: "Coordinadora de Seguimiento Curricular",
    pnf: "Administración y Contaduría",
    pasantesAsignados: 38,
    correo: "m.quintero@uptz.edu.ve",
    estado: "Activo · Revisión de convenios"
  }
];

const tutores = [
  {
    nombre: "Ing. Rafael Urdaneta",
    empresa: "PDVSA Occidente · Operaciones",
    especialidad: "Automatización e Informática Industrial",
    pasantesACargo: 6,
    evaluacionesPendientes: 1
  },
  {
    nombre: "Lcda. Sofía Bermúdez",
    empresa: "Alcaldía de Lagunillas · Dirección de Finanzas",
    especialidad: "Gestión Presupuestaria y Auditoría",
    pasantesACargo: 5,
    evaluacionesPendientes: 0
  },
  {
    nombre: "Ing. Héctor Colmenares",
    empresa: "CORPOELEC Zulia · Subestaciones",
    especialidad: "Mantenimiento Eléctrico de Potencia",
    pasantesACargo: 4,
    evaluacionesPendientes: 2
  }
];

let pasantes = [
  { nombre: "Valeria Andrade", cedula: "V-28.912.340", pnf: "Informática", empresa: "PDVSA Occidente", tutor: "Ing. Rafael Urdaneta", progreso: 85, estado: "Evaluación Final" },
  { nombre: "José Gregorio Pirela", cedula: "V-29.304.118", pnf: "Administración", empresa: "Alcaldía de Lagunillas", tutor: "Lcda. Sofía Bermúdez", progreso: 65, estado: "En Ejecución" },
  { nombre: "Mariángel Soto", cedula: "V-27.845.902", pnf: "Electricidad", empresa: "CORPOELEC Zulia", tutor: "Ing. Héctor Colmenares", progreso: 100, estado: "Aprobado" },
  { nombre: "Luisana Chacín", cedula: "V-30.112.675", pnf: "Mecánica", empresa: "TIVENCA Zulia", tutor: "Ing. Héctor Colmenares", progreso: 50, estado: "En Ejecución" },
  { nombre: "Andrés Felipe Rojas", cedula: "V-28.441.009", pnf: "Informática", empresa: "CANTV Región Occidente", tutor: "Ing. Rafael Urdaneta", progreso: 100, estado: "Aprobado" }
];

function renderAll() {
  const query = document.getElementById("searchInput").value.toLowerCase();
  const pnf = document.getElementById("pnfFilter").value;

  const filtrados = pasantes.filter(p => {
    const matchPnf = pnf === "TODOS" || p.pnf === pnf;
    const matchText = p.nombre.toLowerCase().includes(query) ||
                      p.empresa.toLowerCase().includes(query) ||
                      p.pnf.toLowerCase().includes(query);
    return matchPnf && matchText;
  });

  // KPIs
  document.getElementById("kpiTotal").textContent = filtrados.length;
  document.getElementById("kpiActivos").textContent = filtrados.filter(p => p.estado === "En Ejecución").length;
  document.getElementById("kpiEvaluacion").textContent = filtrados.filter(p => p.estado === "Evaluación Final").length;
  document.getElementById("kpiAprobados").textContent = filtrados.filter(p => p.estado === "Aprobado").length;

  // Tabla
  const tbody = document.getElementById("pasantesTableBody");
  tbody.innerHTML = filtrados.map(p => {
    const cls = p.estado === "Aprobado" ? "st-aprobado" : (p.estado === "Evaluación Final" ? "st-evaluacion" : "st-ejecucion");
    return `<tr>
      <td><strong>${p.nombre}</strong></td>
      <td>${p.cedula}</td>
      <td>${p.pnf}</td>
      <td>${p.empresa}</td>
      <td>${p.tutor}</td>
      <td>${p.progreso}%</td>
      <td><span class="status-pill ${cls}">${p.estado}</span></td>
    </tr>`;
  }).join("");

  // Gráfico PNF
  const pnfs = ["Informática", "Administración", "Mecánica", "Electricidad"];
  const maxCount = Math.max(...pnfs.map(name => pasantes.filter(p => p.pnf === name).length), 1);
  document.getElementById("pnfChart").innerHTML = pnfs.map(name => {
    const count = pasantes.filter(p => p.pnf === name).length;
    const pct = Math.round((count / maxCount) * 100);
    return `<div class="bar-row">
      <div class="bar-meta"><span>PNF ${name}</span><strong>${count} pasante(s)</strong></div>
      <div class="bar-track"><div class="bar-fill" style="width:${pct}%"></div></div>
    </div>`;
  }).join("");

  // Alertas
  document.getElementById("alertList").innerHTML = [
    "Cierre de entrega de informes finales Cohorte 2026-II: 18 de diciembre de 2026.",
    "Validación de actas de tutores empresariales habilitada en línea.",
    "3 convenios institucionales renovados en la Costa Oriental del Lago."
  ].map(a => `<li>${a}</li>`).join("");

  // Personal 1: Coordinadores
  document.getElementById("coordinadoresGrid").innerHTML = coordinadores.map(c => `
    <div class="staff-card">
      <span class="staff-badge">${c.pnf}</span>
      <h4>${c.nombre}</h4>
      <p class="muted">${c.cargo}</p>
      <p><strong>Pasantes supervisados:</strong> ${c.pasantesAsignados}</p>
      <p><strong>Contacto:</strong> ${c.correo}</p>
      <p><strong>Estado:</strong> ${c.estado}</p>
    </div>
  `).join("");

  // Personal 2: Tutores
  document.getElementById("tutoresGrid").innerHTML = tutores.map(t => `
    <div class="staff-card">
      <span class="staff-badge">${t.empresa}</span>
      <h4>${t.nombre}</h4>
      <p class="muted">${t.especialidad}</p>
      <p><strong>Pasantes a cargo:</strong> ${t.pasantesACargo}</p>
      <p><strong>Evaluaciones pendientes:</strong> ${t.evaluacionesPendientes}</p>
    </div>
  `).join("");
}

// Navegación
document.querySelectorAll(".nav-item").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".nav-item").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    const target = btn.dataset.section;
    document.querySelectorAll(".panel-section").forEach(s => s.classList.remove("active"));
    document.getElementById(`sec-${target}`).classList.add("active");
  });
});

document.getElementById("searchInput").addEventListener("input", renderAll);
document.getElementById("pnfFilter").addEventListener("change", renderAll);

document.getElementById("themeToggle").addEventListener("click", () => {
  const html = document.documentElement;
  html.dataset.theme = html.dataset.theme === "light" ? "dark" : "light";
});

// Modal
const modal = document.getElementById("assignModal");
document.getElementById("openModalBtn").addEventListener("click", () => modal.classList.remove("hidden"));
document.getElementById("closeModalBtn").addEventListener("click", () => modal.classList.add("hidden"));
document.getElementById("assignForm").addEventListener("submit", e => {
  e.preventDefault();
  pasantes.unshift({
    nombre: document.getElementById("fNombre").value,
    cedula: document.getElementById("fCedula").value,
    pnf: document.getElementById("fPnf").value,
    empresa: document.getElementById("fEmpresa").value,
    tutor: document.getElementById("fTutor").value,
    progreso: 10,
    estado: "En Ejecución"
  });
  e.target.reset();
  modal.classList.add("hidden");
  renderAll();
});

renderAll();
