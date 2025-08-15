const WebSocket = require("ws");
const wss = new WebSocket.Server({ port: 8082 });

wss.on("connection", function (ws) {
        console.log("New client connected!");

        ws.on("message", function (data) {
                console.log(`Client has sent us: ${data}.`);

                ws.send(`${data}`.toUpperCase());
        });

        ws.on("close", () => console.log("Client has disconnected!"));
});
