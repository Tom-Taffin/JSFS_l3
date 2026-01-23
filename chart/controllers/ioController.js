import * as msg from '../public/scripts/messageConstants.js';

const PRIVATE_ROOM = 'private';

export default class IOController {

    #io;
    #clients;

    constructor(io) {
        this.#io = io;
        this.#clients = new Map();
        setInterval( this.sendRandomNumber.bind(this) , 2000 );

    }

    registerSocket(socket) {
        console.log(`new connection with id ${socket.id}`);
        socket.emit(msg.PING);
        this.setupListeners(socket);
    }

    setupListeners(socket) {
        socket.on(msg.PONG, () => console.log('pong id:'+socket.id));
    }

    sendRandomNumber() {
        const number = Math.floor(Math.random()*7) +2;
        console.log(`new number : ${number}`);
        this.#io.emit(msg.NUMBER, number);
  }

}
