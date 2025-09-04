const dummyRecords = [
    {
      name: "John Doe",
      date: "2025-04-10",
      symptoms: "Fever, cough",
      diagnosis: "Flu"
    },
    {
      name: "Jane Smith",
      date: "2025-04-12",
      symptoms: "Toothache",
      diagnosis: "Dental Infection"
    },
    {
      name: "Emily Green",
      date: "2025-04-13",
      symptoms: "Headache",
      diagnosis: "Migraine"
    }
  ];
  
  function loadRecords(records) {
    const tbody = document.getElementById("recordsTableBody");
    tbody.innerHTML = "";
    records.forEach(record => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${record.name}</td>
        <td>${record.date}</td>
        <td>${record.symptoms}</td>
        <td>${record.diagnosis}</td>
        <td><button class="action-btn">View Full Report</button></td>
      `;
      tbody.appendChild(tr);
    });
  }
  
  function applyFilters() {
    const search = document.getElementById("searchInput").value.toLowerCase();
    const filtered = dummyRecords.filter(r =>
      r.name.toLowerCase().includes(search) || r.symptoms.toLowerCase().includes(search)
    );
    loadRecords(filtered);
  }
  
  document.addEventListener("DOMContentLoaded", () => {
    loadRecords(dummyRecords);
  });
  