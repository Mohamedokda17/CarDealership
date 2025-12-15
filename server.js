const express = require('express');
const path = require('path');
const cors = require('cors');
const pool = require('./db');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

app.use(express.static(__dirname));

app.get('/api/managers', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT Manager_ID, F_Name, L_Name FROM Manager');
    const data = rows.map(r => ({
      id: r.Manager_ID,
      firstName: r.F_Name,
      lastName: r.L_Name,
      hireDate: null,
      salary: null,
      department: null
    }));
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'DB error' });
  }
});

app.post('/api/managers', async (req, res) => {
  try {
    const { firstName, lastName } = req.body;
    const [[maxRow]] = await pool.query('SELECT IFNULL(MAX(Manager_ID), 0) as maxId FROM Manager');
    const newId = maxRow.maxId + 1;
    await pool.query('INSERT INTO Manager (Manager_ID, F_Name, L_Name) VALUES (?, ?, ?)', [newId, firstName, lastName]);
    res.status(201).json({ id: newId, firstName, lastName });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'DB error' });
  }
});

app.delete('/api/managers/:id', async (req, res) => {
  try {
    const id = Number(req.params.id);
    await pool.query('DELETE FROM Manager_Phone WHERE Manager_ID = ?', [id]);
    await pool.query('DELETE FROM Manager WHERE Manager_ID = ?', [id]);
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'DB error' });
  }
});

app.get('/api/managerPhones', async (req, res) => {
  try {
    const [rows] = await pool.query(`SELECT mp.Manager_ID, mp.Phone, m.F_Name, m.L_Name FROM Manager_Phone mp LEFT JOIN Manager m ON m.Manager_ID = mp.Manager_ID`);
    res.json(rows.map(r => ({
      managerId: r.Manager_ID,
      phone: r.Phone,
      managerName: r.F_Name ? `${r.F_Name} ${r.L_Name}` : ''
    })));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'DB error' });
  }
});

app.post('/api/managerPhones', async (req, res) => {
  try {
    const { managerId, phone } = req.body;
    await pool.query('INSERT INTO Manager_Phone (Manager_ID, Phone) VALUES (?, ?)', [managerId, phone]);
    res.status(201).json({ managerId, phone });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'DB error' });
  }
});

app.delete('/api/managerPhones/:managerId/:phone', async (req, res) => {
  try {
    const { managerId, phone } = req.params;
    await pool.query('DELETE FROM Manager_Phone WHERE Manager_ID = ? AND Phone = ?', [managerId, phone]);
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'DB error' });
  }
});

app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

const PORT = process.env.PORT || 3000;

if (require.main === module) {
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}

module.exports = app;