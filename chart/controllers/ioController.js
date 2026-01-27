import * as msg from '../public/scripts/messageConstants.js';

const PRIVATE_ROOM = 'private';

export default class IOController {

    #io;
    #clients;

    constructor(io) {
        this.#io = io;
        this.#clients = new Map();
        /*
        setInterval( this.sendEveryoneRandomNumber.bind(this) , 2000 ); // sends a new number every 2 seconds to all sockets
        */
    }

    registerSocket(socket) {
        console.log(`new connection with id ${socket.id}`);
        socket.emit(msg.PING);
        const id = setInterval( () => this.sendRandomNumber(socket) , 2000 ); // sends a new number every 2 seconds to the connected socket
        this.#clients.set(socket.id, id);
        this.setupListeners(socket);
    }

    setupListeners(socket) {
        socket.on(msg.PONG, () => console.log('pong id:'+socket.id));
        socket.on(msg.DISCONNECT, () => this.disconnect(socket));
    }

    sendEveryoneRandomNumber() {
        const number = Math.floor(Math.random()*7) +2;
        console.log(`new number : ${number}`);
        this.#io.emit(msg.NUMBER, number);
    }

    sendRandomNumber(socket) {
        const number = Math.floor(Math.random()*7) +2;
        console.log(`new number : ${number} id: ${socket.id}`);
        socket.emit(msg.NUMBER, number);
    }

    disconnect(socket) {
        clearInterval(this.#clients.get(socket.id));
        this.#clients.delete(socket.id);
    }

}
