document.addEventListener("DOMContentLoaded", () => {
    const tableBody = document.getElementById("appointment-table-body");
  
    fetch("http://localhost:8080/api/appointments") // replace with actual endpoint
      .then(response => {
        if (!response.ok) {
          throw new Error("Failed to fetch appointment data.");
        }
        return response.json();
      })
      .then(data => {
        data.forEach((appointment) => {
          const row = document.createElement("tr");
  
          row.innerHTML = `
            <td>${appointment.bookingNumber}</td>
            <td>${appointment.patientId}</td>
            <td>${appointment.patientName}</td>
            <td>${appointment.patientAge}</td>
            <td>${appointment.patientBodyWeight}</td>
            <td>${appointment.appointmentDate}</td>
            <td>${appointment.appointmentTime}</td>
            <td>${appointment.reason}</td>
          `;
  
          tableBody.appendChild(row);
        });
      })
      .catch(error => {
        console.error("Error loading appointment records:", error);
      });
  });
  