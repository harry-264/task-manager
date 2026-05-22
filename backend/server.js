const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'root',
    database: 'blog_db'
});

db.connect((err) => {
    if (err) {
        console.log(err);
    } else {
        console.log('MySQL Connected');
    }
});

app.post('/add-blog', (req, res) => {

    const { title, content } = req.body;

    const sql =
        'INSERT INTO blogs(title, content) VALUES (?, ?)';

    db.query(sql, [title, content], (err, result) => {

        if (err) {
            res.send(err);
        } else {
            res.send('Blog Added');
        }

    });

});

app.get('/blogs', (req, res) => {

    db.query('SELECT * FROM blogs', (err, result) => {

        if (err) {
            res.send(err);
        } else {
            res.send(result);
        }

    });

});

app.listen(5000, () => {
    console.log('Server Started');
});