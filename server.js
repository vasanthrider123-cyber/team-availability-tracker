const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const app = express();

app.use(express.json());
app.use(express.static('public'));

// DB will be created automatically as team.db in this folder
const db = new sqlite3.Database('./team.db');

// Create table + add dummy team members if empty
db.serialize(() => {
  db.run("CREATE TABLE IF NOT EXISTS members (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT, status TEXT DEFAULT 'Available')");
  
  db.get("SELECT COUNT(*) as count FROM members", (err, row) => {
    if(row.count === 0){
      const stmt = db.prepare("INSERT INTO members (name) VALUES (?)");
      stmt.run("Arun");
      stmt.run("Priya"); 
      stmt.run("Karthik");
      stmt.run("Meena");
      stmt.finalize();
      console.log("Added 4 dummy team members");
    }
  });
});

// API 1: Get all members
app.get('/api/members', (req,res) => {
  db.all("SELECT * FROM members ORDER BY id", [], (err, rows) => {
    if(err) return res.status(500).json({error: err.message});
    res.json(rows);
  });
});

// API 2: Update status
app.put('/api/members/:id', (req,res) => {
  const {status} = req.body;
  db.run("UPDATE members SET status = ? WHERE id = ?", [status, req.params.id], (err) => {
    if(err) return res.status(500).json({error: err.message});
    res.json({success:true});
  });
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));