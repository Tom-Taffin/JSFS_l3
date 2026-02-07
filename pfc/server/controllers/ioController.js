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
        if (this.acceptPlayer(socket)){
            this.#clients.add(socket);
            this.setupListeners(socket);
            this.checkGameReady(socket);
        }
    }

    acceptPlayer(socket){
        if(this.#clients.size >= 2){
            console.log(`game full`);
            console.log(`disconnect: ${socket.id}`);
            socket.emit(msg.GAME_FULL);
            socket.disconnect(true);
            return false;
        }
        return true;
    }

    checkGameReady(socket){
        if(this.#clients.size == 1){
            console.log(`wait other player`);
            socket.emit(msg.WAIT_PLAYER);
        } else{
            console.log(`game ready !`);
            this.#io.emit(msg.GAME_READY);
        }
    }

    setupListeners(socket) {
        socket.on(msg.DISCONNECT, () => this.disconnect(socket));
        socket.on(msg.PLAYER_CHOICE, (choice) => this.playerChoice(socket,choice));
    }

    disconnect(socket) {
        console.log(`${socket.id} is disconnect`);
        this.#clients.delete(socket);
        console.log(`player deconnected: wait new one`);
        this.#io.emit(msg.PLAYER_DECONNECTION);
    }

    playerChoice(socket,choice){
        console.log(`${socket.id} choice: ${choice}`);
    }

}
