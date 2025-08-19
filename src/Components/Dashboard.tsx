import React from "react";

const Dashboard: React.FC = () => {
  return (
    <div
      style={{
        fontFamily: "Arial, sans-serif",
        backgroundColor: "#f9f9f9",
        padding: "20px",
      }}
    >
      {/* Top Bar */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <input
          type="text"
          placeholder="Search..."
          style={{
            padding: "8px",
            borderRadius: "8px",
            border: "1px solid #ddd",
            width: "250px",
          }}
        />
        <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
          <span style={{ fontSize: "18px", cursor: "pointer" }}>🔔</span>
          <span style={{ fontWeight: "bold" }}>Admin</span>
        </div>
      </div>

      {/* Header */}
      <div style={{ marginTop: "20px" }}>
        <h2 style={{ margin: "0" }}>Admin Dashboard</h2>
        <p>Welcome back! Here's what's happening with your platform today.</p>
      </div>

      {/* Stats Cards */}
      <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
        {[
          { number: 352, label: "Total users" },
          { number: 9, label: "Categories" },
          { number: 45, label: "Documents" },
          { number: 45, label: "Business" },
        ].map((stat, index) => (
          <div
            key={index}
            style={{
              flex: 1,
              backgroundColor: "white",
              padding: "20px",
              borderRadius: "12px",
              textAlign: "center",
              boxShadow: "0px 2px 5px rgba(0,0,0,0.1)",
            }}
          >
            <h2 style={{ color: "#2563eb", margin: 0 }}>
              {stat.number.toString().padStart(2, "0")}
            </h2>
            <p style={{ margin: "8px 0 0 0" }}>{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Analytics Section */}
      <div style={{ marginTop: "30px" }}>
        <h3>Analytics</h3>

        <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
          {/* User Statistics */}
          <div
            style={{
              flex: 1,
              backgroundColor: "white",
              padding: "20px",
              borderRadius: "12px",
              boxShadow: "0px 2px 5px rgba(0,0,0,0.1)",
            }}
          >
            <h4>User statistics</h4>
            <p>User activity overview</p>

            {/* Fake chart */}
            <div style={{ display: "flex", gap: "15px", alignItems: "center" }}>
              <div
                style={{
                  width: "100px",
                  height: "100px",
                  borderRadius: "50%",
                  border: "12px solid #2563eb",
                  borderTopColor: "#eee",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  fontWeight: "bold",
                }}
              >
                650
              </div>
              <ul style={{ listStyle: "none", padding: 0 }}>
                <li>🔵 Mon-Tue 150 (23%)</li>
                <li>🔵 Wed-Thu 200 (31%)</li>
                <li>🔵 Fri-Sat 180 (28%)</li>
                <li>🔵 Sunday 120 (18%)</li>
              </ul>
            </div>
          </div>

          {/* User Location */}
          <div
            style={{
              flex: 1,
              backgroundColor: "white",
              padding: "20px",
              borderRadius: "12px",
              boxShadow: "0px 2px 5px rgba(0,0,0,0.1)",
            }}
          >
            <h4>User Location</h4>
            <p>Geographic distribution of users</p>

            <div style={{ display: "flex", gap: "15px", alignItems: "center" }}>
              <div
                style={{
                  width: "100px",
                  height: "100px",
                  borderRadius: "50%",
                  border: "12px solid #2563eb",
                  borderTopColor: "#eee",
                  borderRightColor: "#60a5fa",
                  borderBottomColor: "#a5b4fc",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  fontWeight: "bold",
                }}
              >
                1300
              </div>
              <ul style={{ listStyle: "none", padding: 0 }}>
                <li>🔵 North America 450 (35%)</li>
                <li>🔵 Europe 320 (25%)</li>
                <li>🔵 Asia Pacific 280 (22%)</li>
                <li>🔵 South America 150 (12%)</li>
                <li>🔵 Africa 100 (8%)</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
