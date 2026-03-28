export const getUser = async () => {
  const response = await fetch('/user');
  if (response.status == 401) {
    window.location.href = '/access/login';
  }
  const user = await response.json();
  return user;
}

export const getUserItems = async () => {
  const response = await fetch('/item');
  if (response.status == 401) {
    window.location.href= '/access/login';
  }
  const items = await response.json();
  return items;
}

export const getOthersItems = async () => {
  const response = await fetch('/item/others');
  if (response.status == 401) {
    window.location.href= '/access/login';
  }
  const items = await response.json();
  return items;
}

export const deleteItem = async deletedItemId => {
  const requestOptions = {
    method: 'DELETE'        
  };
  const response = await fetch(`/item/${deletedItemId}`, requestOptions);
  if (response.status == 401) {
    window.location.href= '/access/login';
  }
}

export const createItem = async (desc, price) => {

  const newItem = {
    description: desc,
    price: price
  };

  const bodyContent = JSON.stringify(newItem);

  const requestOptions = {
      method: 'POST',
      headers: { "Content-Type": "application/json" },
      body: bodyContent
  };

  const response = await fetch('/item', requestOptions);
  if (response.status == 401) {
    window.location.href= '/access/login';
  }
  return response;
}

export const buyItem = async purchasedItemId => {
  const requestOptions = {
    method: 'PUT'        
  };
  const response = await fetch(`/item/buy/${purchasedItemId}`, requestOptions);
  if (response.status == 401) {
    window.location.href= '/access/login';
  }
  return await response.json();
}

export const updateItemPrice = async (itemId, price) => {
  const requestOptions = {
    method: 'PUT' ,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ price: price })      
  };
  const response = await fetch(`/item/${itemId}`, requestOptions);
  if (response.status == 401) {
    window.location.href= '/access/login';
  }
  return response;
}
