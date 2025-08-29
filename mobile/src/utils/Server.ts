import ReconnectingWebSocket from "reconnecting-websocket";
import EventEmitter from 'eventemitter3';

class Server extends EventEmitter {
    webSocket: ReconnectingWebSocket 

    constructor(options = {} ){
        super();
        this.init(options)
        
                this.webSocket = new ReconnectingWebSocket('ws://localhost:8080')

    }

    init (options) {
       


        this.webSocket.onopen = () => {
            console.log('Client connected to the server!');
        };

        this.webSocket.onmessage = (event) => {
            console.log('Client received message:', event.data);
        };

        this.webSocket.onclose = () => {
            console.log('Client disconnected from the server.');
        };
    }

    send (message: JSON) {
        this.webSocket.send(JSON.stringify(message))
    }


    static create (options) {
        return new this(options)
    }

}

export default Server