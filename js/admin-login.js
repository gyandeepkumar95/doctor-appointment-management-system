// document.addEventListener("DOMContentLoaded", () => {
//     const loginForm = document.getElementById('admin-login-form');
//     const loginError = document.getElementById('error-msg');

//     loginForm.addEventListener('submit', async (e) => {
//         e.preventDefault();

//         const username = document.getElementById('admin-username').value;
//         const password = document.getElementById('admin-password').value;

//         // Demo credentials (for testing purposes)
//         const demoUsername = "admin";
//         const demoPassword = "admin123";

//         // Check if the entered credentials match the demo credentials
//         if (username === demoUsername && password === demoPassword) {
//             // If login is successful, redirect to the dashboard
//             window.location.href = 'admin-dashboard.html';
//         } else {
//             // Show error message if login fails
//             loginError.textContent = "Invalid username or password!";
//         }
//     });
// });
