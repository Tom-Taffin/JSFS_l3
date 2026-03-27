import * as api from './api.js';
import * as ui from './ui.js';

const setup = async () => {
  await ui.displayUserInfo();
  await ui.displayUserItems();
  await ui.displayOthersItems();
  document.getElementById('logout').addEventListener('click', logout);
  document.getElementById('sellBtn').addEventListener('click', sellItem);
}
window.addEventListener('DOMContentLoaded', setup);

const logout = async () => {
  const requestOptions = {
                         method :'GET',
                       };
  await fetch(`/access/logout`, requestOptions);
  window.location.href= '/access/login';
}

const sellItem = async () => {
  const desc = document.getElementById('description').value;
  const price = parseInt(document.getElementById('price').value);
  document.getElementById('errorMsg').textContent = '';
  const response = await api.createItem(desc, price);
  if (!response.ok){
    const error = await response.json();
    document.getElementById('errorMsg').textContent = error.message;
    return;
  }
  document.getElementById('description').value = '';
  document.getElementById('price').value = '';
  await ui.displayUserItems();
}