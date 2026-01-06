const express = require('express');
const app = express();
const path = require('path');

app.use(express.urlenconded({ extended: true }));
app.use(express.json());

app.use(express.static(path.join(__dirname, '..')));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'Pembelajaran.web' ,'index.html'));
})

app.listen(3000, () =>  {
    console.long("Server jalan di http://localhost:3000")
});