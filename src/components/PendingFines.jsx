import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useLocation } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import "./styles/MemberDashboard.css"; // shared sidebar/dashboard styles
import Sidebar from "./Sidebar";
import "./styles/PendingFines.css";    

function PendingFines() {
  const location = useLocation();
  const profileName =
  location.state?.profileName || localStorage.getItem("profileName") || "Member User";
  const token = localStorage.getItem("token");
  const [fines, setFines] = useState([]);

  useEffect(() => {
    const fetchFineData = async () => {
      const response = await fetch("http://localhost:8080/fine/find-fine?token="+token,
        {
          method: "GET",
          headers: {"Authorization":"Bearer " + token},
        }
      );

      if (response.ok) {
        const data = await response.json();
        console.log("This is the user data:", data);
        setFines(data);
      } else {
        console.log("no fine");
        return;
      }

    };

    fetchFineData();
  }, [token]);

  return (
<div className="page-container">
      <Header />
    <div className="member-dashboard">
      {/* Sidebar */}
          <Sidebar profileName={profileName} />

      {/* Main Content */}
      <main className="main-content2">
        <div className="pending-fines-container">
        <div className="dashboard-header-mid">
          <h2>Pending Fines</h2>
          <p>Track and manage your fines</p>
        </div>

        {/* Fine Cards */}
        <div className="fines-list">
          {fines.map((fine, index) => (
            <div key={index} className="fine-card">
              <h3>{fine.id}</h3>
              <p><strong>Member ID:</strong> {fine.memberId}</p>
              <p><strong>Reason:</strong> {fine.reason}</p>
              {/* <p><strong>Return:</strong> {fine.returnDate}</p> */}
              {
                fine.status ? (
                  <p className={`status Paid`}>
                    {fine.status}
                  </p>
                ) : (
                  <p className={`status Not Paid`}>
                    {fine.status}
                  </p>
                )
              }
              {fine.fine > 0 && (
                <p className="fine-amount">Fine: ₹{fine.amount}</p>
              )}
            </div>
          ))}
        </div>
        </div>
      </main>
    </div>
    <Footer />
</div>
  );
}

export default PendingFines;
