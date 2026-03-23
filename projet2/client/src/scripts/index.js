let username;

const setup = async () => {
  const response = await fetch('/user');
  if (!response.ok) {
    window.location.href = '/access/login';
    return;
  }
  const user = await response.json();
  document.getElementById('username').textContent = `Bonjour ${user.name}`;
  document.getElementById('money').textContent = `Vous avez ${user.money}€`;
  document.getElementById('logout').addEventListener('click', logout);
}
window.addEventListener('DOMContentLoaded', setup);

const logout = async () => {
  const requestOptions = {
                         method :'GET',
                       };
  const response = await fetch(`/access/logout`, requestOptions);
  if (response.ok) {
    window.location.href= '/';
  }
}
