// // Toggle form display on button click
// document.getElementById("openAppointmentBtn").addEventListener("click", function (e) {
//     e.preventDefault();
//     document.getElementById("appointment-form").classList.remove("hidden");
//     document.getElementById("appointment-form").scrollIntoView({ behavior: "smooth" });
//   });
  
//   // Simple validation logic
//   document.getElementById("appointmentForm").addEventListener("submit", function (e) {
//     e.preventDefault();
  
//     const form = e.target;
//     const errors = form.querySelectorAll(".error-msg");
//     errors.forEach(e => e.textContent = "");
  
//     const fields = ["studentName", "studentId", "appointmentDate", "appointmentTime", "reason"];
//     let hasError = false;
  
//     fields.forEach(id => {
//       const input = document.getElementById(id);
//       if (!input.value.trim()) {
//         input.nextElementSibling.textContent = "This field is required.";
//         hasError = true;
//       }
//     });
  
//     if (!hasError) {
//       alert("Appointment booked successfully!");
//       form.reset();
//       document.getElementById("appointment-form").classList.add("hidden");
//     }
//   });
  
//   document.getElementById("successCard").style.display = "block";
function updateHeaderText() {
  const title = document.getElementById('header-title');
  if (window.innerWidth <= 768) {
    title.textContent = 'HCMS';
  } else {
    title.textContent = 'College Healthcare Management System';
  }
}

// Initial check
updateHeaderText();

// Update on window resize
window.addEventListener('resize', updateHeaderText);
