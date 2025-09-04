// Toggle Hamburger Menu
function toggleMenu() {
    const hamburger = document.querySelector(".hamburger");
    hamburger.classList.toggle("active");
    // You can expand this if you have a side menu that slides out, for now it's just for the hamburger.
  }
  
  // Show appointments based on the button clicked
  function showAppointments(type) {
    const todaySection = document.getElementById('today-appointments');
    const weekSection = document.getElementById('week-appointments');
    
    // Hide both sections by default
    todaySection.style.display = 'none';
    weekSection.style.display = 'none';
    
    // Show the selected section
    if (type === 'today') {
      todaySection.style.display = 'block';
    } else if (type === 'week') {
      weekSection.style.display = 'block';
    }
  }

  

  
  function toggleProfileDropdown() {
    const dropdown = document.getElementById("profileDropdown");
    dropdown.style.display = dropdown.style.display === "block" ? "none" : "block";
  }
  
  window.addEventListener("click", function (e) {
    const dropdown = document.getElementById("profileDropdown");
    if (!e.target.closest(".profile-menu")) {
      dropdown.style.display = "none";
    }
  });
  








  