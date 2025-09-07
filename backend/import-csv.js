const fs = require('fs');
const sqlite3 = require('sqlite3').verbose();
const csv = require('csv-parser');

const db = new sqlite3.Database('./inventory.db');
const insertStmt = db.prepare(
  `INSERT INTO products (name, category, cost, price) VALUES (?, ?, ?, ?)`
);

fs.createReadStream('products.csv')
  .pipe(csv())
  .on('data', (row) => {
  // デバッグ用に行を表示
  console.log('読み込み行:', row);

  // 無条件でINSERT（まずは確実に入れる）
  db.run(
    `INSERT INTO products (name, category, cost, price) VALUES (?, ?, ?, ?)`,
    [row.name, row.category, parseFloat(row.cost), parseFloat(row.price)],
    (err) => {
      if (err) {
        console.error('挿入エラー:', err.message, row);
      }
    }
  );
})
