import io from 'socket.io-client';
import * as msg from './messageConstants.js';
import UIController from './uiController.js';

export default class GameLogic {
  #socket;
  #ui;

  constructor() {
    this.#socket = io();
    this.#ui = new UIController();
    this.#ui.hideRestartButton();
    this.setupSocketListeners();
    this.setupUIListeners();
  }

  setupSocketListeners() {
    this.#socket.on(msg.GAME_FULL, () => this.gameFull());
    this.#socket.on(msg.WAIT_OTHER_PLAYER, () => this.waitOtherPlayer());
    this.#socket.on(msg.GAME_READY, () => this.gameReady());
    this.#socket.on(msg.OTHER_PLAYER_DECONNECTION, () => this.otherPlayerDeconnection());
    this.#socket.on(msg.WAIT_OTHER_PLAYER_CHOICE, () => this.waitOtherPlayerChoice());
    this.#socket.on(msg.GAME_RESULT, (res) => this.gameResult(res));
    this.#socket.on(msg.RESTART_GAME, () => this.restartGame());
  }

  setupUIListeners() {
    const choiceButtons = document.getElementsByClassName('choice-btn');
    for(const btn of choiceButtons){
      btn.addEventListener('click', () => {
        const choice = btn.dataset.choice;
        this.#socket.emit(msg.PLAYER_CHOICE, choice);
        this.#ui.disableChoiceButtons();
        this.#ui.appendMessage(`your move: ${choice}`);
      });
    };

    const restartButton = document.getElementById('restart-btn');
    restartButton.addEventListener('click', () => {
      this.#socket.emit(msg.RESTART_GAME);
    });
  }

  gameFull(){
    this.#ui.showMessage("game full, come back later");
  }

  waitOtherPlayer(){
    this.#ui.showMessage("welcome, waiting to second player to join");
    this.#ui.disableChoiceButtons();
  }

  gameReady(){
    this.#ui.showMessage("game start: choose your move");
    this.#ui.enableChoiceButtons();
  }

  otherPlayerDeconnection(){
    this.#ui.showMessage("other player has disconnected, waiting to join again");
    this.#ui.disableChoiceButtons();
    this.#ui.hideRestartButton();
  }

  waitOtherPlayerChoice(){
    this.#ui.appendMessage("waiting for second player to play");
  }

  gameResult(res){
    this.#ui.appendMessage(`you play ${res.yourChoice} and ${res.result} against ${res.opponentChoice}`);
    this.#ui.showRestartButton();
  }

  restartGame(){
    this.#ui.hideRestartButton();
    this.gameReady();
  }
}