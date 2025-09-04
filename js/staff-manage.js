// document.addEventListener("DOMContentLoaded", () => {
//     const token = localStorage.getItem("adminToken");
//     if (!token) {
//       window.location.href = "/pages/index.html";
//       return;
//     }
  
//     // Fetch the staff data from the updated API endpoint
//     fetch("http://localhost:8080/api/tester/getAllstaff", {
//       headers: {
//         "Authorization": "Bearer " + token
//       }
//     })
//       .then(res => {
//         if (!res.ok) throw new Error("Failed to fetch staff profiles");
//         return res.json();  // Assuming the response is an array of staff objects
//       })
//       .then(data => {
//         const container = document.getElementById("staff-container");
//         if (Array.isArray(data)) {
//           data.forEach(staff => {
//             const card = document.createElement("div");
//             card.className = "staff-card";
  
//             // Check if there's a profile picture URL, use a default if not
//             const profilePicture = staff.pictureUrl || "/images/default-profile.png";  // Adjust this path as needed
  
//             card.innerHTML = `
//               <div class="staff-card-header">
//                 <img src="${profilePicture}" alt="${staff.name}'s profile picture" class="staff-card-img" />
//               </div>
//               <div class="staff-card-body">
//                 <h3>${staff.name}</h3>
//                 <p><strong>Department:</strong> ${staff.department}</p>
//                 <p><strong>Email:</strong> ${staff.email}</p>
//                 <p><strong>Phone:</strong> ${staff.phone}</p>
//                 <p><strong>Role:</strong> ${staff.role}</p>
//               </div>
//             `;
  
//             container.appendChild(card);
//           });
//         }
//       })
//       .catch(err => {
//         console.error("Error fetching staff:", err);
//         const container = document.getElementById("staff-container");
//         container.innerHTML = `<p style="color:red;">Unable to load staff profiles. Please try again later.</p>`;
//       });
//   });
  