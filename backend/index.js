require('dotenv').config();
const express = require('express');
const mysql = require('mysql2/promise');
const bodyParser = require('body-parser');
const app = express();
app.use(bodyParser.json());

// MySQL connection pool - configure via .env
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASS || '',
  database: process.env.DB_NAME || 'assignment_db',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

app.get('/', (req, res) => res.send('Assignment backend running. See /api/users'));

// CRUD endpoints for 'users' table
app.get('/api/users', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM users');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({error: 'db error'});
  }
});

app.get('/api/users/:id', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM users WHERE id = ?', [req.params.id]);
    res.json(rows[0] || null);
  } catch (err) {
    console.error(err);
    res.status(500).json({error: 'db error'});
  }
});

app.post('/api/users', async (req, res) => {
  try {
    const {name, email} = req.body;
    const [result] = await pool.query('INSERT INTO users (name, email) VALUES (?,?)', [name, email]);
    res.json({id: result.insertId, name, email});
  } catch (err) {
    console.error(err);
    res.status(500).json({error: 'db error'});
  }
});

app.put('/api/users/:id', async (req, res) => {
  try {
    const {name, email} = req.body;
    await pool.query('UPDATE users SET name=?, email=? WHERE id=?', [name, email, req.params.id]);
    res.json({id: req.params.id, name, email});
  } catch (err) {
    console.error(err);
    res.status(500).json({error: 'db error'});
  }
});

app.delete('/api/users/:id', async (req, res) => {
  try {
    await pool.query('DELETE FROM users WHERE id=?', [req.params.id]);
    res.json({deleted: true});
  } catch (err) {
    console.error(err);
    res.status(500).json({error: 'db error'});
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('Server started on port', PORT));
