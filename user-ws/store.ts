import { WebSocket } from "ws";
interface Room {
    // Here `WebSocket` is the type imported from "ws" npm library
    sockets : WebSocket[] // Array of websockets
}

export const rooms : Record<string,Room> = {}; // "roomId" -> { sockets: [...] } 

