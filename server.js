const express = require("express");
const http = require("http");
const WebSocket = require("ws");

const app = express();
const server = http.createServer(app);

const wss = new WebSocket.Server({ server });

let clients = [];

wss.on("connection", (ws) => {
  clients.push(ws);

  ws.on("message", (message) => {
    // 广播消息给所有客户端
    clients.forEach(client => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(message.toString());
      }
    });
  });

  ws.on("close", () => {
    clients = clients.filter(client => client !== ws);
  });
});

// 从环境变量读取端口，Railway 会自动设置 process.env.PORT
const PORT = process.env.PORT || 10000;

// 监听在 '::' 上，以同时支持 IPv4 和 IPv6
server.listen(PORT, '::', () => {
  console.log(`Server is running on port ${PORT} (IPv4 & IPv6)`);
});
