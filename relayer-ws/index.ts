import { WebSocketServer } from 'ws';
import { servers } from './store';

const wss = new WebSocketServer({ port: 3001 });

wss.on('connection', function connection(ws) {
  ws.on('error', console.error);

  // Everytime a socket connects to relayerSocket, push it to servers array
  servers.push(ws);
  ws.on('message', function message(data) {
    // Whenever a message comes to relayerSocket, send it to all sockets that are connected to relayerSocket
    servers.map((socket)=> {
        socket.send(data);
    })
  });
});