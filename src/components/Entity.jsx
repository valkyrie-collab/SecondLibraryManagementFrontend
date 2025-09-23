// import React, { useState } from "react";
// import { useLocation, useNavigate } from "react-router-dom";
// import Header from "./Header";
// import Footer from "./Footer";
// import "./styles/LoginPage.css";
// import axios from "axios";

// function Entity() {
//   const location = useLocation();
//   const navigate = useNavigate();

//   // username and role come from navigation state
//   const { username, role } = location.state || {};

//   // get token from localStorage
//   const token = localStorage.getItem("token");

//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [number, setNumber] = useState("");

// //   async function handleEntity(event) {
// //     event.preventDefault();

// //     if (!token) {
// //       alert("Authentication token missing. Please login again.");
// //       navigate("/login-intimation");
// //       return;
// //     }

// //     try {
// //        console.log("Token:", token);
// //       // Use backticks for template string interpolation
// //       //const url =`http://localhost:8080/entity/save-entity?token=${token}`;
// //       const url = "http://localhost:8080/entity/save-entity";


// //       const response = await fetch(url, {
// //         method: "POST",
// //         headers: {
// //           "Authorization": `Bearer ${token}`,
// //           "Content-Type": "application/json"
// //                 },
// //     body: JSON.stringify({ name, email, phone }),
// //             });

// //   if (!response.ok) {
// //     const errorText = await response.text();
// //     throw new Error(errorText || "Failed to save entity data");
// //   }
// //   console.log(response);
// //   alert("Entity created!");

// //   if (role === "Staff") {
// //     navigate("/staff/dashboard", { state: { profileName: username, token } });
// //   } else if (role === "Member") {
// //     navigate("/member/dashboard", { state: { profileName: username, token } });
// //   } else {
// //     navigate("/login-intimation");
// //   }
// // } catch (error) {
// //   alert("Error: " + error.message);
// // }
// //     }

// // 

// async function handleEntity(event) {
//   event.preventDefault();

//   if (!token) {
//     alert("Authentication token missing. Please login again.");
//     navigate("/login-intimation");
//     return;
//   }

//   // ✅ Ensure phone/number is digits only
//   // const digitsOnlyNumber = number.replace(/\D/g, ""); // strips non-digits
//   // const numericNumber = digitsOnlyNumber ? Number(digitsOnlyNumber) : null; // convert to number

//   console.log("Sending entity data:", { name, email, number });
//   console.log("Token in localStorage:", localStorage.getItem("token"));

//   try {
//     const url = `http://localhost:8080/entity/save-entity?token=${token}`;

//     const resp = await fetch(url, {
//       method: "POST",
//       headers: { "Content-Type": "application/json",
//       "Authorization": `Bearer ${token}`   // ✅ Send token properly  
//       },
      
//       body: JSON.stringify({ name, email, number}), // ✅ backend field is phone
//     });

//     // ✅ backend returns plain text (ResponseEntity<String>)
//     const data = await resp.text();
//     console.log("Response from backend:", data);
//     if(!resp.ok) { alert ("Entity not created");}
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
//     alert("Error: " + error.message);
//   }
// }


// // async function handleEntity(event) {
// //   event.preventDefault();

// //   if (!token) {
// //     alert("Authentication token missing. Please login again.");
// //     navigate("/login-intimation");
// //     return;
// //   }

// //   // ✅ Ensure phone is digits only
// //   const digitsOnlyPhone = phone.replace(/\D/g, "");

// //   console.log("Sending entity data:", { name, email, number: digitsOnlyPhone });
// //   console.log("Token in localStorage:", localStorage.getItem("token"));

// //   try {
// //     // ✅ Pass token as query param
// //     const url = `http://localhost:8080/entity/save-entity?token=${token}`;

// //     const response = await axios.post(
// //       url,
// //       { name, email, number: digitsOnlyPhone }, // ✅ body maps to Users
// //       {
// //         headers: {
// //           "Content-Type": "application/json",
// //         },
// //       }
// //     );

// //     console.log("Response from backend:", response.data);
// //     alert("Entity created!");

// //     if (role === "Staff") {
// //       navigate("/staff/dashboard", { state: { profileName: username, token } });
// //     } else if (role === "Member") {
// //       navigate("/member/dashboard", { state: { profileName: username, token } });
// //     } else {
// //       navigate("/login-intimation");
// //     }
// //   } catch (error) {
// //     console.error("Entity save error:", error);
// //     console.error("Error response data:", error.response?.data);
// //     console.error("Error status:", error.response?.status);
// //     alert("Error: " + (error.response?.data || error.message));
// //   }
// // }

// return (
//   <div className="page-container">
//     <Header />
//     <div className="login-box">
//       <h2>Enter Details</h2>
//       <p>Signed up as: <strong>{username}</strong></p>
//       <form onSubmit={handleEntity}>
//         <input
//           type="text" placeholder="Name" value={name}
//           onChange={(e) => setName(e.target.value)} required
//         />
//         <input
//           type="email" placeholder="Email" value={email}
//           onChange={(e) => setEmail(e.target.value)} required
//         />
//         <input
//           type="tel" placeholder="Phone" value={number}
//           onChange={(e) => setNumber(e.target.value.replace(/\D/g, ""))}
//           // onChange={(e) => setPhone(e.target.value)} required
//         />
//         <button type="submit">Save Entity</button>
//       </form>
//     </div>
//     <Footer />
//   </div>
// );
// }

// export default Entity;
// // end of previous code 

import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import "./styles/LoginPage.css";

function Entity() {
  const location = useLocation();
  const navigate = useNavigate();
  const { username, role } = location.state || {};
  const token = localStorage.getItem("token");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [number, setNumber] = useState("");
  const [entities, setEntities] = useState([]); // saved entities

  async function handleEntity(event) {
    event.preventDefault();

    if (!token) {
      alert("Authentication token missing. Please login again.");
      navigate("/login-intimation");
      return;
    }

    try {
      // Save entity
      const saveResp = await fetch(`http://localhost:8080/entity/save-entity?token=${token}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`, // ✅ correct syntax
        },
        body: JSON.stringify({ username, name, email, number }),
      });

      const data = await saveResp.text();
      if (!saveResp.ok) throw new Error(data || "Failed to save entity");

      alert("Entity created successfully!");

      // Fetch all entities after saving
      const fetchResp = await fetch(`http://localhost:8080/entity/find-entity?token=${token}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      if (!fetchResp.ok) throw new Error("Failed to fetch entities");

      const entityData = await fetchResp.json();
      setEntities(entityData);

      // Clear input fields
      setName("");
      setEmail("");
      setNumber("");
      if (role === "Staff") {
      navigate("/staff/dashboard", { state: { profileName: username, token } });
    } else if (role === "Member") {
      navigate("/member/dashboard", { state: { profileName: username, token } });
    } else {
      navigate("/login-intimation");
    }
  } catch (error) {
    console.error("Entity error:", error);
    alert("Error: " + error.message);
  }
}

  
  return (
    <div className="page-container">
      <Header />
      <div className="login-box">
        <h2>Enter Details</h2>
        <p>
          Signed up as: <strong>{username}</strong>
        </p>

        <form onSubmit={handleEntity}>
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="tel"
            placeholder="Phone"
            value={number}
            onChange={(e) => setNumber(e.target.value.replace(/\D/g, ""))}
            required
          />
          <button type="submit">Save Entity</button>
        </form>

        {entities.length > 0 && (
          <div className="saved-entities">
            <h3>Saved Entities</h3>
            <table>
              <thead>
                <tr>
                  <th>Username</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                </tr>
              </thead>
              <tbody>
                {entities.map((ent, idx) => (
                  <tr key={idx}>
                    <td>{ent.username}</td>
                    <td>{ent.name}</td>
                    <td>{ent.email}</td>
                    <td>{ent.number || ent.phone}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}

export default Entity;
