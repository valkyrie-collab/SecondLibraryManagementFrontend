import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import "./styles/LoginPage.css";
import axios from "axios";

function Entity() {
  const location = useLocation();
  const navigate = useNavigate();

  // username and role come from navigation state
  const { username, role } = location.state || {};

  // get token from localStorage
  const token = localStorage.getItem("token");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [number, setNumber] = useState("");

//   async function handleEntity(event) {
//     event.preventDefault();

//     if (!token) {
//       alert("Authentication token missing. Please login again.");
//       navigate("/login-intimation");
//       return;
//     }

//     try {
//        console.log("Token:", token);
//       // Use backticks for template string interpolation
//       //const url =`http://localhost:8080/entity/save-entity?token=${token}`;
//       const url = "http://localhost:8080/entity/save-entity";


//       const response = await fetch(url, {
//         method: "POST",
//         headers: {
//           "Authorization": `Bearer ${token}`,
//           "Content-Type": "application/json"
//                 },
//     body: JSON.stringify({ name, email, phone }),
//             });

//   if (!response.ok) {
//     const errorText = await response.text();
//     throw new Error(errorText || "Failed to save entity data");
//   }
//   console.log(response);
//   alert("Entity created!");

//   if (role === "Staff") {
//     navigate("/staff/dashboard", { state: { profileName: username, token } });
//   } else if (role === "Member") {
//     navigate("/member/dashboard", { state: { profileName: username, token } });
//   } else {
//     navigate("/login-intimation");
//   }
// } catch (error) {
//   alert("Error: " + error.message);
// }
//     }

// 

async function handleEntity(event) {
  event.preventDefault();

  if (!token) {
    alert("Authentication token missing. Please login again.");
    navigate("/login-intimation");
    return;
  }

  // ✅ Ensure phone/number is digits only
  // const digitsOnlyNumber = number.replace(/\D/g, ""); // strips non-digits
  // const numericNumber = digitsOnlyNumber ? Number(digitsOnlyNumber) : null; // convert to number

  console.log("Sending entity data:", { name, email, number });
  console.log("Token in localStorage:", localStorage.getItem("token"));

  try {
    const url = `http://localhost:8080/entity/save-entity?token=${token}`;

    const resp = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`   // ✅ Send token properly  
      },
      
      body: JSON.stringify({ name, email, number}), // ✅ backend field is phone
    });

    // ✅ backend returns plain text (ResponseEntity<String>)
    const data = await resp.text();
    console.log("Response from backend:", data);
    if(!resp.ok) { alert ("Entity not created");}
    alert("Entity created!");

    if (role === "Staff") {
      navigate("/staff/dashboard", { state: { profileName: username, token } });
    } else if (role === "Member") {
      navigate("/member/dashboard", { state: { profileName: username, token } });
    } else {
      navigate("/login-intimation");
    }
  } catch (error) {
    console.error("Entity save error:", error);
    alert("Error: " + error.message);
  }
}


// async function handleEntity(event) {
//   event.preventDefault();

//   if (!token) {
//     alert("Authentication token missing. Please login again.");
//     navigate("/login-intimation");
//     return;
//   }

//   // ✅ Ensure phone is digits only
//   const digitsOnlyPhone = phone.replace(/\D/g, "");

//   console.log("Sending entity data:", { name, email, number: digitsOnlyPhone });
//   console.log("Token in localStorage:", localStorage.getItem("token"));

//   try {
//     // ✅ Pass token as query param
//     const url = `http://localhost:8080/entity/save-entity?token=${token}`;

//     const response = await axios.post(
//       url,
//       { name, email, number: digitsOnlyPhone }, // ✅ body maps to Users
//       {
//         headers: {
//           "Content-Type": "application/json",
//         },
//       }
//     );

//     console.log("Response from backend:", response.data);
//     alert("Entity created!");

//     if (role === "Staff") {
//       navigate("/staff/dashboard", { state: { profileName: username, token } });
//     } else if (role === "Member") {
//       navigate("/member/dashboard", { state: { profileName: username, token } });
//     } else {
//       navigate("/login-intimation");
//     }
//   } catch (error) {
//     console.error("Entity save error:", error);
//     console.error("Error response data:", error.response?.data);
//     console.error("Error status:", error.response?.status);
//     alert("Error: " + (error.response?.data || error.message));
//   }
// }

return (
  <div className="page-container">
    <Header />
    <div className="login-box">
      <h2>Enter Details</h2>
      <p>Signed up as: <strong>{username}</strong></p>
      <form onSubmit={handleEntity}>
        <input
          type="text" placeholder="Name" value={name}
          onChange={(e) => setName(e.target.value)} required
        />
        <input
          type="email" placeholder="Email" value={email}
          onChange={(e) => setEmail(e.target.value)} required
        />
        <input
          type="tel" placeholder="Phone" value={number}
          onChange={(e) => setNumber(e.target.value.replace(/\D/g, ""))}
          // onChange={(e) => setPhone(e.target.value)} required
        />
        <button type="submit">Save Entity</button>
      </form>
    </div>
    <Footer />
  </div>
);
}

export default Entity;
// end of previous code 

