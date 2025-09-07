＜backend を gitからダウンロードしてきた直後にすること＞
npm init -y
npm install express sqlite3 cors csv-parser
sqlite3 inventory.db < schema.sql
node import-csv.js
node server.js
＜frontendを gitからダウンロードしてきた直後にすること＞
npm install
ng serve


backend 実行方法
1 inventory.db を削除
2 csvからdatabaseを作成
  qlite3 inventory.db < schema.sql 
3 serverに databaseのデータをインポート
  node import-csv.js
4 サーバー起動
  node server.js





frontend 実行方法
1 ng serve で起動

その他
 backend の中の 商品マスタTest.csvが店のデータのサンプル
 products.csv が現時点のソフトのデータ　これを、店のデータを読み取れる様にするところから次は再開する。
 
