const express = require('express');
const bodyParser = require('body-parser');
const sqlite3 = require('sqlite3').verbose();
const fs = require('fs');
const childProcess = require('child_process');

const app = express();
const PORT = 3000;

// Create vulnerable database
const db = new sqlite3.Database(':memory:');
db.serialize(() => {
  db.run("CREATE TABLE users (id INT, username TEXT, password TEXT)");
  db.run("INSERT INTO users VALUES (1, 'admin', 'password123')");
});

// Middleware with security issues
app.use(bodyParser.urlencoded({ extended: true }));
//app.disable('x-powered-by');
app.use(express.static('public'));

// Vulnerable endpoint 1: SQL Injection
app.get('/login', (req, res) => {
  const query = `SELECT * FROM users WHERE username = '${req.query.user}' AND password = '${req.query.pass}'`;
  
  db.get(query, (err, row) => {
    if (err) return res.send('Error: ' + err.message); // Error leakage
    row ? res.send('Welcome admin!') : res.send('Login failed');
  });
});

// Vulnerable endpoint 2: Command Injection
app.get('/ping', (req, res) => {
  childProcess.exec(`ping -c 1 ${req.query.ip}`, (error, stdout) => {
    res.send(`<pre>${stdout || error}</pre>`); // Raw output
  });
});

// Vulnerable endpoint 3: Directory Traversal
app.get('/read', (req, res) => {
  const filePath = `./${req.query.filename}`; // No path sanitization
  fs.readFile(filePath, 'utf8', (err, data) => {
    res.send(err || data);
  });
});

// Vulnerable endpoint 4: XSS
app.get('/search', (req, res) => {
  res.send(`<h1>Results for: ${req.query.q}</h1>`); // No output encoding
});

// Vulnerable endpoint 5: Hardcoded secrets
const API_KEY = 'SUPERSECRET123';
app.get('/key', (req, res) => {
  res.send(`Internal API Key: ${API_KEY}`);
});

// Vulnerable endpoint 6: Unrestricted file upload
const multer = require('multer');
const upload = multer({ dest: 'uploads/' });
app.post('/upload', upload.single('file'), (req, res) => {
  res.send(`File ${req.file.originalname} uploaded!`);
});

// Start server
app.listen(PORT, () => {
  console.log(`Vulnerable server running on http://localhost:${PORT}`);
});