const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Backend is running");
});

app.post("/api/leads", (req, res) => {
  const {
    full_name,
    phone,
    email,
    city,
    property_type,
    system_size,
    source
  } = req.body;

  const query = `
    INSERT INTO leads
    (full_name, phone, email, city, property_type, system_size, source)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;

  db.run(
    query,
    [full_name, phone, email, city, property_type, system_size, source],
    function (err) {
      if (err) {
        res.status(500).json({ error: err.message });
      } else {
        res.json({
          message: "Lead added successfully",
          id: this.lastID
        });
      }
    }
  );
});

app.get("/api/leads", (req, res) => {
  const { status, city } = req.query;

  let query = "SELECT * FROM leads WHERE 1=1";
  let params = [];

  if (status) {
    query += " AND status = ?";
    params.push(status);
  }

  if (city) {
    query += " AND city LIKE ?";
    params.push(`%${city}%`);
  }

  query += " ORDER BY created_at DESC";

  db.all(query, params, (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
    } else {
      res.json(rows);
    }
  });
});

app.put("/api/leads/:id/status", (req, res) => {
  const { status } = req.body;
  const { id } = req.params;

  db.run(
    "UPDATE leads SET status = ? WHERE id = ?",
    [status, id],
    function (err) {
      if (err) {
        res.status(500).json({ error: err.message });
      } else {
        res.json({ message: "Status updated" });
      }
    }
  );
});

app.get("/api/dashboard", (req, res) => {
  db.all("SELECT * FROM leads", [], (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }

    const totalLeads = rows.length;
    const wonLeads = rows.filter(
      (lead) => lead.status === "Won"
    ).length;

    const conversionRate =
      totalLeads > 0
        ? ((wonLeads / totalLeads) * 100).toFixed(2)
        : 0;

    res.json({
      totalLeads,
      wonLeads,
      conversionRate,
    });
  });
});

app.delete("/api/leads/:id", (req, res) => {
  const { id } = req.params;

  db.run("DELETE FROM leads WHERE id = ?", [id], function (err) {
    if (err) {
      res.status(500).json({ error: err.message });
    } else {
      res.json({ message: "Lead deleted" });
    }
  });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});