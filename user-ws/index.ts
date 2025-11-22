import { WebSocketServer } from 'ws';
import { rooms } from './store';

const wss = new WebSocketServer({ port: 8080 });

const RELAYER_URL = "ws://localhost:3001";
// Here you have used the native WebSocket in JS. To establish a connection to relayerSocket
const relayerSocket = new WebSocket(RELAYER_URL); // Connect to relayerSocket

// Whenever message comes from relayerSocket to clientServer, 
// if its type === "chat" send it to sockets that has subscribed to room
relayerSocket.onmessage = ({data}) => {
    const parsedData = JSON.parse(data);
  
    // Only if message is chat should it get relayed to other sockets
    if(parsedData.type === "chat"){
        const roomId  = parsedData.roomId;
        rooms[roomId]?.sockets.map(socket => {
            socket.send(data);
        })
    }
}
wss.on('connection', function connection(ws) {
  ws.on('error', console.error);

  ws.on('message', function message(data : string) {
    console.log('received: %s', data);

    const parsedData = JSON.parse(data);
    if(parsedData.type === "join-room"){
        const roomId = parsedData.roomId;
        if(!rooms[roomId]){
            rooms[roomId] = {
                sockets : []
            }
        }

        rooms[roomId].sockets.push(ws);
    }

    // Whenever u recieve msg from any of the sockets part of this client server
    // send it to relayerSocket
    if(parsedData.type === "chat"){
        relayerSocket.send(data);
    }
    
  });
});

/*
1. If type === "join-room". A websocket (socket1) is trying to connect to a room (room1).
Send this data only to the server having socket1. Only this server needs to know
socket1 is part of room1 
2. If type === "chat" send the data to relayerSocket.
3. relayerSocket broadcast chat to all servers
4. When clientServer receives message from relayerSocket , it forwards it to socket
part of that room 
*/
