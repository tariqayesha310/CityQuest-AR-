const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();
require('dotenv').config();

const app = express();
const port = process.env.PORT || 3001;

const db = new sqlite3.Database('./cityquest_ar.db');

app.use(cors());
app.use(express.json());

// Routes
app.get('/api/events', (req, res) => {
  db.all('SELECT id, name, pois FROM events', [], (err, rows) => {
    if (err) {
      console.error(err);
      res.status(500).json({ error: 'Internal server error' });
    } else {
      const events = rows.map(row => ({
        id: row.id,
        name: row.name,
        pois: JSON.parse(row.pois)
      }));
      res.json(events);
    }
  });
});

app.post('/api/events', (req, res) => {
  const { name, pois } = req.body;
  db.run(
    'INSERT INTO events (name, pois) VALUES (?, ?)',
    [name, JSON.stringify(pois)],
    function(err) {
      if (err) {
        console.error(err);
        res.status(500).json({ error: 'Internal server error' });
      } else {
        res.json({ id: this.lastID, name, pois });
      }
    }
  );
});

app.get('/api/userevents/:userId', (req, res) => {
  const { userId } = req.params;
  db.all('SELECT * FROM userevents WHERE user_id = ?', [userId], (err, rows) => {
    if (err) {
      console.error(err);
      res.status(500).json({ error: 'Internal server error' });
    } else {
      res.json(rows);
    }
  });
});

app.post('/api/userevents', (req, res) => {
  const { userId, eventId, progress, timestamps, photos } = req.body;
  db.run(
    'INSERT INTO userevents (user_id, event_id, progress, timestamps, photos) VALUES (?, ?, ?, ?, ?)',
    [userId, eventId, progress, JSON.stringify(timestamps), JSON.stringify(photos)],
    function(err) {
      if (err) {
        console.error(err);
        res.status(500).json({ error: 'Internal server error' });
      } else {
        res.json({ id: this.lastID, userId, eventId, progress, timestamps, photos });
      }
    }
  );
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
