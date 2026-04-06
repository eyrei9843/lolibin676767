const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(__dirname)); // dient index.html und CSS

const DATA_FILE = path.join(__dirname, 'posts.json');

// Lade Posts
function loadPosts() {
    if (!fs.existsSync(DATA_FILE)) return [];
    return JSON.parse(fs.readFileSync(DATA_FILE));
}

// Speichere Posts
function savePosts(posts) {
    fs.writeFileSync(DATA_FILE, JSON.stringify(posts, null, 2));
}

// API: alle Posts bekommen
app.get('/posts', (req, res) => {
    res.json(loadPosts());
});

// API: neuen Post erstellen
app.post('/posts', (req, res) => {
    const posts = loadPosts();
    const text = req.body.text;
    if (!text) return res.status(400).json({ error: 'Text fehlt' });

    posts.unshift({ text, time: new Date().toLocaleString() });
    savePosts(posts);
    res.json({ success: true });
});

app.listen(PORT, () => console.log(`Server läuft auf http://localhost:${PORT}`));