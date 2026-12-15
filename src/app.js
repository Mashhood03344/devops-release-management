const http = require('node:http');

function createServer() {
    return http.createServer((req, res) => {
        res.setHeader('Content-Type', 'application/json');

        if (req.method === 'GET' && req.url === '/') {
            res.writeHead(200);
            return res.end(JSON.stringify({
                message: 'DevOps Release Management'
            }));
        }

        if (req.method === 'GET' && req.url === '/health') {
            res.writeHead(200);
            return res.end(JSON.stringify({
                status: 'healthy'
            }));
        }

        res.writeHead(404);
        res.end(JSON.stringify({
            error: 'Not Found'
        }));
    });
}

if (require.main === module) {
    createServer().listen(process.env.PORT || 3000);
}

module.exports = { createServer };