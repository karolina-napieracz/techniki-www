import express from 'express';
const app = express();
const PORT = 3000;
app.get('/', (req, res) => {
    res.send('serwer dziala');
});

app.get('/api/ping', (req, res) => {
    res.json({
        ok: true,
        czas: new Date().toISOString()
    });
});

app.listen(PORT, (err) => {
 if (err) throw err;
 console.log(`Serwer: http://localhost:${PORT}`);
});

app.get('/api/autor', (req, res) => {
    res.json({
        autor: 'Karolina Napieracz',
        kierunek: 'informatyka stosowana'
    });
});