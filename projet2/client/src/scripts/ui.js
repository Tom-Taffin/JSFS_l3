import * as api from './api.js';

export const displayUserInfo = async () => {
  const user = await api.getUser();
  document.getElementById('userinfo').textContent = `${user.name} vous avez ${user.money}€`;
}

export const displayUserItems = async () => {
  const items = await api.getUserItems();
  const myItems = document.getElementById('myItems');
  myItems.textContent = '';
  items.forEach(item => {
    const itemDiv = createMyItemDiv(item);
    myItems.appendChild(itemDiv);
  });
}

export const displayOthersItems = async () => {
  const items = await api.getOthersItems();
  const user = await api.getUser();
  const othersItems = document.getElementById('othersItems');
  othersItems.textContent = '';
  items.forEach(item => {
    const itemDiv = createOthersItemDiv(item, user);
    othersItems.appendChild(itemDiv);
  });
}

const createMyItemDiv = item => {
  const itemDiv = createItemDiv(item);
  itemDiv.appendChild(createDeleteButton(item));
  return itemDiv;
}

const createOthersItemDiv = (item, user) => {
  const itemDiv = createItemDiv(item);
  if(user.money >= item.price){
    itemDiv.appendChild(createBuyButton(item));
  }
  return itemDiv;
}

const createItemDiv = item => {
  const itemDiv = document.createElement('div');
  itemDiv.className = 'item';
  itemDiv.appendChild(createDescriptionDiv(item));
  itemDiv.appendChild(createPriceDiv(item));
  return itemDiv;
}

const createDescriptionDiv = item => {
  const descriptionDiv = document.createElement('div');
  descriptionDiv.className = 'itemDesc';
  descriptionDiv.textContent = `${item.description}`;
  return descriptionDiv;
}

const createPriceDiv = item => {
  const priceDiv = document.createElement('div');
  priceDiv.className = 'itemPrice';
  priceDiv.textContent = `${item.price}€`;
  return priceDiv;
}

const createDeleteButton = item => {
  const deleteBtn = document.createElement('button');
  deleteBtn.className = 'deleteItem';
  deleteBtn.textContent = 'X';
  deleteBtn.addEventListener('click', () => deleteItem(item._id));
  return deleteBtn;
}

const deleteItem = async deletedItemId => {
  await api.deleteItem(deletedItemId);
  await displayUserItems();
}

const createBuyButton = item => {
  const buyBtn = document.createElement('button');
  buyBtn.className = 'buyItem';
  buyBtn.textContent = 'Acheter';
  buyBtn.addEventListener('click', () => buyItem(item._id));
  return buyBtn;
}

const buyItem = async purchasedItemId => {
  const lastPurchasedItem = await api.buyItem(purchasedItemId);
  await displayUserInfo();
  await displayOthersItems();
  displayLastPurchasedItem(lastPurchasedItem);
}

const displayLastPurchasedItem = item => {
  const itemDiv = document.getElementById('lastPurchasedItem');
  itemDiv.textContent = '';
  itemDiv.className = 'item';
  itemDiv.appendChild(createDescriptionDiv(item));
  itemDiv.appendChild(createPriceDiv(item));
}