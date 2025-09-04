document.getElementById("healthForm").addEventListener("submit", function (e) {
    e.preventDefault();
  
    let isValid = true;
  
    const fields = [
      { id: "studentId", name: "Student ID" },
      { id: "visitDate", name: "Date of Visit" },
      { id: "symptoms", name: "Symptoms" },
      { id: "diagnosis", name: "Diagnosis" },
      { id: "prescription", name: "Prescription" }
    ];
  
    fields.forEach(field => {
      const input = document.getElementById(field.id);
      const error = document.getElementById(field.id + "Error");
  
      if (!input.value.trim()) {
        error.textContent = `${field.name} is required.`;
        isValid = false;
      } else {
        error.textContent = "";
      }
    });
  
    if (isValid) {
      alert("Form submitted successfully!");
      // Optionally send data using fetch()
      // this.submit(); // if connected to backend
    }
  });
  


















  