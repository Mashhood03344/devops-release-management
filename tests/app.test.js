const { test } = require('node:test');
const assert = require('node:assert/strict');
const { once } = require('node:events');
const { createServer } = require('../src/app');

test('GET / returns application information', async () => {
    const server = createServer();

    server.listen(0, '127.0.0.1');
    await once(server, 'listening');

    try {
        const response = await fetch(
            `http://127.0.0.1:${server.address().port}/`
        );

        assert.equal(response.status, 200);

        assert.deepEqual(await response.json(), {
            message: 'DevOps Release Management'
        });
    } finally {
        await new Promise(resolve => server.close(resolve));
    }
});

test('GET /health returns healthy status', async () => {
    const server = createServer();

    server.listen(0, '127.0.0.1');
    await once(server, 'listening');

    try {
        const response = await fetch(
            `http://127.0.0.1:${server.address().port}/health`
        );

        assert.equal(response.status, 200);

        assert.deepEqual(await response.json(), {
            status: 'healthy'
        });
    } finally {
        await new Promise(resolve => server.close(resolve));
    }
});