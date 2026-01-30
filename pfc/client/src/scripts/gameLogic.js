// client/src/scripts/gameLogic.js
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
  }

  setupUIListeners() {
  }
}