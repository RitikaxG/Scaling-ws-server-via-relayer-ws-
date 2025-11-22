// 2 socket socnnect : 1 socket sends a msg, other receives it.
// Make sure sockets are connected only then message should be sent

import { test, describe, expect } from "bun:test";

describe("Chat Application",() => {
    test("Message sent from room1 reaches another participant in room1", async () => {


        const BACKEND_URL1 = "ws://localhost:8080";
        const BACKEND_URL2= "ws://localhost:8081";
        const ws1 = new WebSocket(BACKEND_URL1);
        const ws2 = new WebSocket(BACKEND_URL2);

        // Await a Promise which resolves only when both sockets are connected.

        // Since this Promise is not returning anything , so <void> 
        await new Promise<void>((resolve, reject) => {
            let count = 0;
            // 1. Client 1 connects
            ws1.onopen = () => {
                count = count + 1;
                if(count == 2){
                    resolve();
                }
            }

            // 2. Client 2 connects
            ws2.onopen = () => {
                count = count + 1;
                if(count == 2){
                    resolve();
                }
            }
        })

        // 3. Wait for both clients to be connected
        console.log("hi there after connecting to both sockets")

        // Try using Promise.all syntax

        // 4. Socket1 sends join-room msg
        ws1.send(JSON.stringify({
            type : "join-room",
            roomId : "room1"
        }))

        // 5. Socket2 sends "join-room" msg
        ws2.send(JSON.stringify({
            type : "join-room",
            roomId : "room1"
        }))

        // Promise resolves only when Socket2 receives msg sent by socket1 
        // It await for msg beforehand

        await new Promise<void>((resolve) => {
            // 7. Socket2 checks if any msg came
            ws2.onmessage = ({data}) => { // {data} : Destructures data
                const parsedData = JSON.parse(data);
                expect(parsedData.type === "chat");
                expect(parsedData.message === "hi there");
                resolve();
            }

            // 6. Socket1 sends "hi there" msg
            ws1.send(JSON.stringify({
                type : "chat",
                roomId : "room1",
                message : "hi there"
            }))
        })
       
    })
})

// Write test send msg in room1 make sure its not received by room2

