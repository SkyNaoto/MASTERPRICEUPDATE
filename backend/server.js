const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');
const fs = require('fs');
const csv = require('csv-parser');

const app = express();
app.use(cors());
app.use(express.json());

const db = new sqlite3.Database('./inventory.db');

// 商品一覧取得
app.get('/api/products', (req, res) => {
  db.all('SELECT * FROM products', [], (err, rows) => {
    if (err) return res.status(500).send(err.message);
    res.json(rows);
  });
});

// 商品追加
app.post('/api/products', (req, res) => {
  const { name, category, cost, price } = req.body;
  db.run(
    `INSERT INTO products (name, category, cost, price) VALUES (?, ?, ?, ?)`,
    [name, category, cost, price],
    function (err) {
      if (err) return res.status(500).send(err.message);
      res.json({ id: this.lastID });
    }
  );
});

// 商品更新
app.put('/api/products/:id', (req, res) => {
  const { name, category, cost, price } = req.body;
  const id = req.params.id;

  db.get('SELECT price FROM products WHERE id = ?', [id], (err, row) => {
    if (err) return res.status(500).send(err.message);

    const oldPrice = row?.price;

    db.run(
      `UPDATE products SET name = ?, category = ?, cost = ?, price = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?`,
      [name, category, cost, price, id],
      function (err) {
        if (err) return res.status(500).send(err.message);

        // 履歴に記録
        if (oldPrice !== price) {
          db.run(
            `INSERT INTO price_history (product_id, old_price, new_price) VALUES (?, ?, ?)`,
            [id, oldPrice, price]
          );
        }

        res.json({ updated: this.changes });
      }
    );
  });
});

app.listen(3000, () => {
  console.log('Server running at http://localhost:3000');
});
