const fs = require('fs');
const path = require('path');
const http = require('http');

const server = http.createServer((req, res) => {
  console.log('Request received for:', req.url);

  // Home route → message.txt
  if (req.url === '/') {
    fs.readFile(path.join(__dirname, 'message.txt'), 'utf8', (err, data) => {
      if (err) {
        res.writeHead(500, { 'Content-Type': 'text/plain' });
        res.end('Error reading file');
        return;
      }

      res.writeHead(200, { 'Content-Type': 'text/plain' });
      res.end(data);
    });

  // Users route → data.json
  } else if (req.url === '/users') {
    fs.readFile(path.join(__dirname, 'data.json'), 'utf8', (err, data) => {
      if (err) {
        res.writeHead(500, { 'Content-Type': 'text/plain' });
        res.end('Error reading data.json');
        return;
      }

      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(data); // 👈 JSON file content
    });

  // Existing API route
  } else if (req.url === '/api') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ message: "This is your first API response!" }));

  // 404
  } else {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Page not found');
  }
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
