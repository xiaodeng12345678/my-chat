const WebSocket = require("ws");

const port = process.env.PORT || 10000;
const server = new WebSocket.Server({ port });

let clients = [];

server.on("connection", (ws) => {
  clients.push(ws);

  ws.on("message", (message) => {
    // 广播给所有客户端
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

console.log("WebSocket server running on port " + port);
