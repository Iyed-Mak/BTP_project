import React from "react";

const suppliers = [
  { id: 1, name: "Alger Steel", status: "Approved" },
  { id: 2, name: "BuildPro Cement", status: "Pending" },
  { id: 3, name: "Techno Pipes", status: "Rejected" },
];

export default function SuppliersPage() {
  return (
    <div style={{ padding: "30px" }}>
      <h1>Suppliers Management</h1>
      <p>Manage all suppliers here.</p>

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          marginTop: "20px",
        }}
      >
        <thead>
          <tr>
            <th style={thStyle}>ID</th>
            <th style={thStyle}>Supplier Name</th>
            <th style={thStyle}>Status</th>
          </tr>
        </thead>
        <tbody>
          {suppliers.map((supplier) => (
            <tr key={supplier.id}>
              <td style={tdStyle}>{supplier.id}</td>
              <td style={tdStyle}>{supplier.name}</td>
              <td style={tdStyle}>{supplier.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const thStyle = {
  border: "1px solid #ddd",
  padding: "12px",
  background: "#f5f5f5",
};

const tdStyle = {
  border: "1px solid #ddd",
  padding: "12px",
};