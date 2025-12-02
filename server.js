const express = require('express');
const path = require('path');
const app = express();

// Раздаем статические файлы
app.use(express.static(__dirname));

// Основные маршруты
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/chat', (req, res) => {
    res.sendFile(path.join(__dirname, 'pages', 'chat.html'));
});

app.get('/schedule', (req, res) => {
    res.sendFile(path.join(__dirname, 'pages', 'schedule.html'));
});

// Для всех остальных путей
app.get('*', (req, res) => {
    // Если файл существует в папке pages
    if (req.path.endsWith('.html')) {
        const pagePath = path.join(__dirname, 'pages', req.path);
        if (require('fs').existsSync(pagePath)) {
            return res.sendFile(pagePath);
        }
    }
    res.status(404).send('Page not found');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});