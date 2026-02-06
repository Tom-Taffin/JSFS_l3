import * as msg from '../public/scripts/messageConstants.js';

export default class IOController {

    #io;
    #clients;

    constructor(io) {
        this.#io = io;
        this.#clients = new Set();
    }

    registerSocket(socket) {
        console.log(`new connection with id ${socket.id}`);
        if(this.#clients.size >= 2){
            console.log(`Too many players`);
            console.log(`disconnect: ${socket.id}`);
            socket.disconnect(true);
        }
        else{
            this.#clients.add(socket);
            this.setupListeners(socket);
        }
    }

    setupListeners(socket) {
        socket.on(msg.DISCONNECT, () => this.disconnect(socket));
    }

    disconnect(socket) {
        console.log(`${socket.id} is disconnect`);
        this.#clients.delete(socket);
    }

}
