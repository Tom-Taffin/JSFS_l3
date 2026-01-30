export default class IOController {

    #io;
    #clients;

    constructor(io) {
        this.#io = io;
        this.#clients = new Map();
    }

    registerSocket(socket) {
        console.log(`new connection with id ${socket.id}`);
        this.setupListeners(socket);
    }

    setupListeners(socket) {
    }

}
