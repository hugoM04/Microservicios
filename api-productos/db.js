const { Pool } = require('pg');

const pool = new Pool({
    user:'hmalagon',
    password:'12345',
    host:'localhost',
    database:'productosdb',
    port:5432
});

module.exports = pool;
