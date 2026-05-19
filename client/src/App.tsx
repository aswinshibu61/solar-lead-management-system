import { useEffect, useState } from "react";

function App() {
  const [formData, setFormData] = useState({
    full_name: "",
    phone: "",
    email: "",
    city: "",
    property_type: "Residential",
    system_size: "",
    source: "Website",
  });

  const [dashboard, setDashboard] = useState({
    totalLeads: 0,
    wonLeads: 0,
    conversionRate: 0,
  });

  const [leads, setLeads] = useState<any[]>([]);
  const [statusFilter, setStatusFilter] = useState("");
  const [cityFilter, setCityFilter] = useState("");

  const fetchLeads = async () => {
    const res = await fetch(
      `http://localhost:5000/api/leads?status=${statusFilter}&city=${cityFilter}`
    );

    const data = await res.json();
    setLeads(data);
  };

  const fetchDashboard = async () => {
    const res = await fetch("http://localhost:5000/api/dashboard");

    const data = await res.json();
    setDashboard(data);
  };

  useEffect(() => {
    fetchLeads();
    fetchDashboard();
  }, [statusFilter, cityFilter]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.full_name) return alert("Full Name required");
    if (!/^\d{10}$/.test(formData.phone))
      return alert("Invalid phone");
    if (!/\S+@\S+\.\S+/.test(formData.email))
      return alert("Invalid email");
    if (!formData.city) return alert("City required");

    await fetch("http://localhost:5000/api/leads", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    fetchLeads();
    fetchDashboard();

    setFormData({
      full_name: "",
      phone: "",
      email: "",
      city: "",
      property_type: "Residential",
      system_size: "",
      source: "Website",
    });
  };

  const updateStatus = async (id: number, status: string) => {
    await fetch(`http://localhost:5000/api/leads/${id}/status`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ status }),
    });

    fetchLeads();
    fetchDashboard();
  };

  const deleteLead = async (id: number) => {
    await fetch(`http://localhost:5000/api/leads/${id}`, {
      method: "DELETE",
    });

    fetchLeads();
    fetchDashboard();
  };

  const inputStyle = {
    padding: "14px",
    borderRadius: "12px",
    border: "1px solid #dbe2ea",
    width: "100%",
    fontSize: "14px",
    outline: "none",
    background: "#ffffff",
    boxSizing: "border-box" as const,
  };

  const buttonStyle = {
    background: "#2563eb",
    color: "white",
    border: "none",
    padding: "12px 18px",
    borderRadius: "12px",
    cursor: "pointer",
    fontWeight: "600",
    fontSize: "14px",
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f3f6fb",
        padding: "30px",
        fontFamily: "Inter, sans-serif",
      }}
    >
      {/* Header */}
      <div
        style={{
          marginBottom: "30px",
        }}
      >
        <h1
          style={{
            fontSize: "34px",
            margin: 0,
            fontWeight: "700",
            color: "#111827",
          }}
        >
          ☀ Solar CRM Dashboard
        </h1>

        <p
          style={{
            color: "#6b7280",
            marginTop: "8px",
            fontSize: "15px",
          }}
        >
          Solar Lead Management System
        </p>
      </div>

      {/* Dashboard Cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(250px,1fr))",
          gap: "20px",
          marginBottom: "30px",
        }}
      >
        {[
          {
            title: "Total Leads",
            value: dashboard.totalLeads,
            color: "#2563eb",
          },
          {
            title: "Won Leads",
            value: dashboard.wonLeads,
            color: "#16a34a",
          },
          {
            title: "Conversion Rate",
            value: `${dashboard.conversionRate}%`,
            color: "#9333ea",
          },
        ].map((card, index) => (
          <div
            key={index}
            style={{
              background: "white",
              padding: "28px",
              borderRadius: "20px",
              boxShadow: "0 4px 14px rgba(0,0,0,0.05)",
            }}
          >
            <p
              style={{
                color: "#6b7280",
                marginBottom: "12px",
                fontWeight: "500",
              }}
            >
              {card.title}
            </p>

            <h2
              style={{
                margin: 0,
                color: card.color,
                fontSize: "34px",
                fontWeight: "700",
              }}
            >
              {card.value}
            </h2>
          </div>
        ))}
      </div>

      {/* Recent Activity */}
      <div
        style={{
          background: "white",
          padding: "25px",
          borderRadius: "20px",
          marginBottom: "30px",
          boxShadow: "0 4px 14px rgba(0,0,0,0.05)",
        }}
      >
        <h3
          style={{
            marginTop: 0,
            marginBottom: "20px",
            color: "#111827",
          }}
        >
          Recent Activity
        </h3>

        {leads.slice(0, 5).map((lead) => (
          <div
            key={lead.id}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "14px 0",
              borderBottom: "1px solid #eef2f7",
            }}
          >
            <div>
              <strong>{lead.full_name}</strong>

              <p
                style={{
                  color: "#6b7280",
                  margin: "4px 0 0",
                  fontSize: "14px",
                }}
              >
                {lead.city}
              </p>
            </div>

            <span
              style={{
                background:
                  lead.status === "Won"
                    ? "#dcfce7"
                    : "#dbeafe",
                color:
                  lead.status === "Won"
                    ? "#15803d"
                    : "#1d4ed8",
                padding: "8px 14px",
                borderRadius: "999px",
                fontSize: "13px",
                fontWeight: "600",
              }}
            >
              {lead.status}
            </span>
          </div>
        ))}
      </div>

      {/* Add Lead Form */}
      <div
        style={{
          background: "white",
          padding: "25px",
          borderRadius: "20px",
          marginBottom: "30px",
          boxShadow: "0 4px 14px rgba(0,0,0,0.05)",
        }}
      >
        <h3
          style={{
            marginTop: 0,
            marginBottom: "20px",
            color: "#111827",
          }}
        >
          Add New Lead
        </h3>

        <form
          onSubmit={handleSubmit}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2,1fr)",
            gap: "18px",
          }}
        >
          <input
            name="full_name"
            placeholder="Full Name"
            value={formData.full_name}
            onChange={handleChange}
            style={inputStyle}
          />

          <input
            name="phone"
            placeholder="Phone"
            value={formData.phone}
            onChange={handleChange}
            style={inputStyle}
          />

          <input
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            style={inputStyle}
          />

          <input
            name="city"
            placeholder="City"
            value={formData.city}
            onChange={handleChange}
            style={inputStyle}
          />

          <select
            name="property_type"
            value={formData.property_type}
            onChange={handleChange}
            style={inputStyle}
          >
            <option>Residential</option>
            <option>Commercial</option>
            <option>Industrial</option>
          </select>

          <input
            name="system_size"
            placeholder="System Size"
            value={formData.system_size}
            onChange={handleChange}
            style={inputStyle}
          />

          <select
            name="source"
            value={formData.source}
            onChange={handleChange}
            style={inputStyle}
          >
            <option>Website</option>
            <option>Referral</option>
            <option>Walk-in</option>
            <option>Social Media</option>
          </select>

          <button type="submit" style={buttonStyle}>
            Add Lead
          </button>
        </form>
      </div>

      {/* Filters */}
      <div
        style={{
          display: "flex",
          gap: "16px",
          marginBottom: "20px",
        }}
      >
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          style={inputStyle}
        >
          <option value="">All Status</option>
          <option>New Lead</option>
          <option>Contacted</option>
          <option>Site Visit Scheduled</option>
          <option>Proposal Sent</option>
          <option>Won</option>
          <option>Lost</option>
        </select>

        <input
          placeholder="Search by City"
          value={cityFilter}
          onChange={(e) => setCityFilter(e.target.value)}
          style={inputStyle}
        />
      </div>

      {/* Leads Table */}
      <div
        style={{
          background: "white",
          borderRadius: "20px",
          overflow: "hidden",
          boxShadow: "0 4px 14px rgba(0,0,0,0.05)",
        }}
      >
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
          }}
        >
          <thead
            style={{
              background: "#f1f5f9",
            }}
          >
            <tr>
              {[
                "Name",
                "Phone",
                "City",
                "Property",
                "Size",
                "Source",
                "Status",
                "Actions",
              ].map((head) => (
                <th
                  key={head}
                  style={{
                    padding: "18px",
                    textAlign: "left",
                    color: "#475569",
                    fontSize: "14px",
                    fontWeight: "600",
                  }}
                >
                  {head}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {leads.map((lead, index) => (
              <tr
                key={lead.id}
                style={{
                  background:
                    index % 2 === 0
                      ? "#ffffff"
                      : "#f8fafc",
                }}
              >
                <td
                  style={{
                    padding: "18px",
                    fontWeight: "600",
                  }}
                >
                  {lead.full_name}
                </td>

                <td style={{ padding: "18px" }}>
                  {lead.phone}
                </td>

                <td style={{ padding: "18px" }}>
                  {lead.city}
                </td>

                <td style={{ padding: "18px" }}>
                  {lead.property_type}
                </td>

                <td style={{ padding: "18px" }}>
                  {lead.system_size} kW
                </td>

                <td style={{ padding: "18px" }}>
                  {lead.source}
                </td>

                <td style={{ padding: "18px" }}>
                  <select
                    value={lead.status}
                    onChange={(e) =>
                      updateStatus(
                        lead.id,
                        e.target.value
                      )
                    }
                    style={{
                      ...inputStyle,
                      padding: "10px",
                    }}
                  >
                    <option>New Lead</option>
                    <option>Contacted</option>
                    <option>Site Visit Scheduled</option>
                    <option>Proposal Sent</option>
                    <option>Won</option>
                    <option>Lost</option>
                  </select>
                </td>

                <td style={{ padding: "18px" }}>
                  <div
                    style={{
                      display: "flex",
                      gap: "10px",
                    }}
                  >
                    <button
                      type="button"
                      style={buttonStyle}
                      onClick={() =>
                        alert(
                          `${lead.full_name} - ${lead.status}`
                        )
                      }
                    >
                      View
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        deleteLead(lead.id)
                      }
                      style={{
                        ...buttonStyle,
                        background: "#ef4444",
                      }}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;