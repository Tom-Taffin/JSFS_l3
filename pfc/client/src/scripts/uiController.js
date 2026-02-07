export default class UIController {
  
  showMessage(message) {
    const displayer = document.getElementById('message');
    displayer.innerHTML = message;
  }

  appendMessage(message) {
    const displayer = document.getElementById('message');
    displayer.innerHTML += "<br>" + message;
  }

  enableChoiceButtons() {
    const buttons = document.getElementsByClassName('choice-btn');
    for (const btn of buttons) {
        btn.disabled = false;
    };
  }

  disableChoiceButtons() {
    const buttons = document.getElementsByClassName('choice-btn');
    for (const btn of buttons) {
        btn.disabled = true;
    };
  }

  hideRestartButton() {
    const btn = document.getElementById('restart-btn');
    btn.style.display = 'none';
  }

  showRestartButton() {
    const btn = document.getElementById('restart-btn');
    btn.style.display = '';
  }
}