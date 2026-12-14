const http = require('node:http');

const server = http.createServer((req, res) => {
  const now = new Date().toLocaleString('zh-CN', { timeZone: 'Asia/Shanghai' });
  console.log(`${new Date().toISOString()} ${req.method} ${req.url}`);
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(`
    <h1>Hello from WSL 2 🐧</h1>
    <p>Node ${process.version}</p>
    <p>服务器时间：${now}</p>
  `);
});

server.listen(3000, () => {
  console.log('服务已启动: http://localhost:3000');
});
