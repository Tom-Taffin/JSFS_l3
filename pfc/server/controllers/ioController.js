import * as msg from '../public/scripts/messageConstants.js';

export default class IOController {

    #io;
    #clients;

    constructor(io) {
        this.#io = io;
        this.#clients = new Map();
    }

    registerSocket(socket) {
        console.log(`new connection with id ${socket.id}`);
        if (this.acceptPlayer(socket)){
            this.#clients.set(socket,null);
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
            socket.emit(msg.WAIT_OTHER_PLAYER);
        } else{
            console.log(`game ready !`);
            this.#io.emit(msg.GAME_READY);
        }
    }

    setupListeners(socket) {
        socket.on(msg.DISCONNECT, () => this.disconnect(socket));
        socket.on(msg.PLAYER_CHOICE, (choice) => this.playerChoice(socket,choice));
        socket.on(msg.RESTART_GAME, () => this.restart_game(socket));
    }

    disconnect(socket) {
        console.log(`${socket.id} is disconnect`);
        this.#clients.delete(socket);
        this.resetChoice();
        console.log(`player disconnected: wait new player`);
        this.#io.emit(msg.OTHER_PLAYER_DECONNECTION);
    }

    playerChoice(socket,choice){
        console.log(`${socket.id} choice: ${choice}`);
        this.#clients.set(socket,choice);
        if(this.#clients.values().every((value) => value!=null)){
            console.log("all choices received");
            this.executeGame();
        } else {
            console.log("wait other player choice");
            socket.emit(msg.WAIT_OTHER_PLAYER_CHOICE);
        }
    }

    resetChoice(){
        for(const key of this.#clients.keys()){
            this.#clients.set(key,null);
        }
    }

    restart_game(){
        console.log("restart game");
        this.resetChoice();
        this.#io.emit(msg.RESTART_GAME);
    }

    executeGame(){
        const players = Array.from(this.#clients.keys());
        const choice1 = this.#clients.get(players[0]);
        const choice2 = this.#clients.get(players[1]);
        let winner = null;
        if (choice1 === choice2) {
            winner = 'draw';
        } 
        else if (
            (choice1 === 'rock' && choice2 === 'scissors') ||
            (choice1 === 'paper' && choice2 === 'rock') ||
            (choice1 === 'scissors' && choice2 === 'paper')
            ) {
            winner = 'player1';
        } 
        else {
            winner = 'player2';
        }

        players[0].emit(msg.GAME_RESULT, {
            result: (winner === 'player1') ? 'won' : ((winner === 'player2') ? 'lost' : 'draw'),
            yourChoice: choice1,
            opponentChoice: choice2
        });

        players[1].emit(msg.GAME_RESULT, {
            result: (winner === 'player2') ? 'won' : ((winner === 'player1') ? 'lost' : 'draw'),
            yourChoice: choice2,
            opponentChoice: choice1
        });

        console.log(`Result: ${(winner === 'player1') ? players[0].id + ' win' : (winner === 'player2') ? players[1].id + ' win': 'draw'}`);
    }

}   
