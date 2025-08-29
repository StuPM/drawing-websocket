import ReconnectingWebSocket from 'reconnecting-websocket'
import EventEmitter from 'events'


class Server extends EventEmitter {
    init(options) {
        // Need to get the uuid to get to the right channel

        this.webSocket = new ReconnectingWebSocket('ws://localhost:8080')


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

    send (data) {
        this.webSocket.send(data)
    }

    static create(options) {
        return new this(options)
    }

}

export default Server