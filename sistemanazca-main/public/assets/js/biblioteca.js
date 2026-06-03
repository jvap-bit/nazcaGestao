// Exemplo de conexão Node + MySQL
const mysql = require('mysql2');

const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  database: 'nazca_db'
});

connection.query('SELECT * FROM colaborador', (err, results) => {
  console.log(results); // Aqui estão os dados para mandar pro seu site
});