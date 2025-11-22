import { WebSocket } from "ws";

// List of sockets that are connected to `relayerSocket`.
// All sockets must be connected to relayerSocket
export const servers : WebSocket[] = [];

// Sockets are distributed across servers.