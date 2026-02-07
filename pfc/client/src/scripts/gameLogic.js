import io from 'socket.io-client';
import * as msg from './messageConstants.js';
import UIController from './uiController.js';

export default class GameLogic {
  #socket;
  #ui;

  constructor() {
    this.#socket = io();
    this.#ui = new UIController();
    this.setupSocketListeners();
    this.setupUIListeners();
  }

  setupSocketListeners() {
    this.#socket.on(msg.GAME_FULL, () => this.gameFull());
    this.#socket.on(msg.WAIT_PLAYER, () => this.waitPlayer());
    this.#socket.on(msg.GAME_READY, () => this.gameReady());
    this.#socket.on(msg.PLAYER_DECONNECTION, () => this.playerDeconnection());
  }

  setupUIListeners() {
    const choiceButtons = document.getElementsByClassName('choice-btn');
    for(const btn of choiceButtons){
      btn.addEventListener('click', () => {
        const choice = btn.dataset.choice;
        this.#socket.emit(msg.PLAYER_CHOICE, choice);
        console.log(`my choice: ${choice}`);
      });
    };
  }

  gameFull(){
    console.log("game full");
    this.#ui.showMessage("game full, come back later");
  }

  waitPlayer(){
    console.log("wait other player");
    this.#ui.showMessage("welcome, waiting to second player to join");
    this.#ui.disableChoiceButtons();
  }

  gameReady(){
    console.log("game ready !");
    this.#ui.showMessage("game start: choose your move");
    this.#ui.enableChoiceButtons();
  }

  playerDeconnection(){
    console.log(`player deconnected: wait new one`);
    this.#ui.showMessage("other player has disconnected, waiting to join again");
    this.#ui.disableChoiceButtons();
  }
}