// app.js — Exp 09/10/11: AJAX, JSON, XML & jQuery
// MUST run via Live Server (http://localhost:...) NOT file://

/* ========================================================
   PART C — Fetch API: JSON Loader
   ======================================================== */
function displayStudents(students, containerId) {
  const tbody = document.querySelector(`#${containerId} tbody`);
  tbody.innerHTML = "";
  students.forEach(s => {
    const tr = document.createElement("tr");
    ["id","name","course","semester","email"].forEach(key => {
      const td = document.createElement("td");
      td.textContent = s[key] ?? "—";
      tr.appendChild(td);
    });
    tbody.appendChild(tr);
  });
}

document.getElementById("loadJson").addEventListener("click", async () => {
  const statusEl = document.getElementById("jsonStatus");
  statusEl.textContent = "⏳ Loading JSON…";
  statusEl.className = "status";
  try {
    const response = await fetch("students.json");
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const students = await response.json();
    displayStudents(students, "jsonTable");
    statusEl.textContent = `✅ Loaded ${students.length} students via Fetch API (JSON)`;
    statusEl.className = "status success";
    window._allStudents = students;  // cache for search/filter
  } catch (err) {
    statusEl.textContent = `❌ Error: ${err.message}`;
    statusEl.className = "status error";
  }
});

/* ========================================================
   PART D — Fetch API: XML Loader
   ======================================================== */
document.getElementById("loadXml").addEventListener("click", async () => {
  const statusEl = document.getElementById("xmlStatus");
  statusEl.textContent = "⏳ Loading XML…";
  statusEl.className = "status";
  try {
    const response = await fetch("students.xml");
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const text = await response.text();
    const parser = new DOMParser();
    const xmlDoc = parser.parseFromString(text, "application/xml");
    const parseErr = xmlDoc.querySelector("parsererror");
    if (parseErr) throw new Error("XML parse error");
    const nodes = [...xmlDoc.querySelectorAll("student")];
    const students = nodes.map(n => ({
      id:       n.querySelector("id")?.textContent,
      name:     n.querySelector("name")?.textContent,
      course:   n.querySelector("course")?.textContent,
      semester: n.querySelector("semester")?.textContent,
      email:    n.querySelector("email")?.textContent,
    }));
    displayStudents(students, "xmlTable");
    statusEl.textContent = `✅ Loaded ${students.length} students via Fetch API (XML)`;
    statusEl.className = "status success";
  } catch (err) {
    statusEl.textContent = `❌ Error: ${err.message}`;
    statusEl.className = "status error";
  }
});

/* ========================================================
   PART E — jQuery AJAX: JSON Loader
   ======================================================== */
$(function() {
  $("#loadJsonJQ").on("click", function() {
    const $status = $("#jqStatus");
    $status.text("⏳ Loading with jQuery AJAX…").attr("class","status");
    $.ajax({
      url: "students.json",
      dataType: "json",
      success: function(students) {
        displayStudents(students, "jqTable");
        $status.text(`✅ Loaded ${students.length} students via jQuery $.ajax`).attr("class","status success");
        window._allStudents = students;
      },
      error: function(xhr, status, err) {
        $status.text(`❌ jQuery Error: ${status} — ${err}`).attr("class","status error");
      }
    });
  });

  /* ========================================================
     Practice Task 2 — Search (native JS)
     ======================================================== */
  $("#searchInput").on("input", function() {
    const q = $(this).val().trim().toLowerCase();
    if (!window._allStudents) return;
    const filtered = window._allStudents.filter(s => s.name.toLowerCase().includes(q));
    displayStudents(filtered, "jsonTable");
  });

  /* ========================================================
     Practice Task 3 — Filter by Course (jQuery)
     ======================================================== */
  $("#filterSelect").on("change", function() {
    const course = $(this).val();
    if (!window._allStudents) return;
    const filtered = course ? window._allStudents.filter(s => s.course === course) : window._allStudents;
    displayStudents(filtered, "jsonTable");
  });
});
