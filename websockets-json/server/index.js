const WebSocket = require("ws");
const wss = new WebSocket.Server({ port: 8082 });

wss.on("connection", function (ws) {
        ws.on("message", function (message) {
                try {
                        const data = JSON.parse(message);

                        console.log(data.x, data.y);
                } catch (error) {
                        console.log(`Something went wrong with the message: ${error.message}`);
                }
        });
});
