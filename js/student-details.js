document.addEventListener("DOMContentLoaded", () => {
    const studentName = "John Doe";
    const studentId = "ST12345";
  
    // Set name & ID
    document.getElementById("studentName").innerText = studentName;
    document.getElementById("studentId").innerText = studentId;
  
    // Simulated medical records
    const records = [
      {
        date: "April 5, 2025",
        symptoms: "Fever, Headache",
        diagnosis: "Viral Infection",
        prescription: "Paracetamol, Rest",
        notes: "Hydration advised.",
        reportUrl: "https://example.com/report1.pdf"
      },
      {
        date: "March 12, 2025",
        symptoms: "Stomach ache",
        diagnosis: "Indigestion",
        prescription: "Antacids",
        notes: "Avoid spicy food.",
        reportUrl: ""
      }
    ];
  
    const container = document.getElementById("historyContainer");
  
    records.forEach((record, index) => {
      const card = document.createElement("div");
      card.className = "history-card";
  
      card.innerHTML = `
        <h4>Visit on ${record.date}</h4>
        <p><strong>Symptoms:</strong> ${record.symptoms}</p>
        <p><strong>Diagnosis:</strong> ${record.diagnosis}</p>
        <p><strong>Prescription:</strong> ${record.prescription}</p>
        <p><strong>Doctor's Notes:</strong> ${record.notes}</p>
        ${record.reportUrl ? `<a class="download-btn" href="${record.reportUrl}" target="_blank">📄 View Report</a>` : ''}
      `;
  
      container.appendChild(card);
    });
  });
  