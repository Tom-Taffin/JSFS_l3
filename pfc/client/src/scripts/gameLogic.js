import io from 'socket.io-client';
import * as msg from './messageConstants.js';

export default class GameLogic {
  #socket;
  #ui;

  constructor() {
    this.#socket = io();
    this.setupSocketListeners();
    this.setupUIListeners();
  }

  setupSocketListeners() {
    this.#socket.on(msg.GAME_FULL, () => this.gameFull());
    this.#socket.on(msg.WAIT_PLAYER, () => this.waitPlayer());
    this.#socket.on(msg.GAME_READY, () => this.gameReady());
  }

  setupUIListeners() {
  }

  gameFull(){
    console.log("game full");
  }

  waitPlayer(){
    console.log("wait other player");
  }

  gameReady(){
    console.log("game ready !");
  }
}