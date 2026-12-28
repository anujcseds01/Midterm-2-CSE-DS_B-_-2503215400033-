const express = require('express');
const fs = require('fs');

const app = express();

app.get('/', (req, res) => {
    fs.readFile('index.html', 'utf8', (err, data) => {
        if (err) {
            res.send('File not found');
        } else {
            res.send(data);
        }
    });
});

app.listen(3000, () => {
    console.log('Server running on port 3000');
});

// Create index.html file
fs.writeFileSync('index.html', `
<!DOCTYPE html>
<html>
<head>
    <title>My Website</title>
</head>
<body>
    <h1>Welcome to Express JS</h1>
    <p>HTML file served using FS module.</p>
</body>
</html>
`);