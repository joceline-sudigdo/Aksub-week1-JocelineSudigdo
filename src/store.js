//array of objects untuk nyimpen data user

export function getUsers() {
  const data = localStorage.getItem('users');
  return data ? JSON.parse(data) : [];
}

export function saveUsers(users) {
  localStorage.setItem('users', JSON.stringify(users));
}

//array method 1 = find
export function findUserByEmail(email) {
  const users = getUsers();
  return users.find(user => user.email === email);
}

//array method 2 = filter
export function getUsersExcept(email) {
  const users = getUsers();
  return users.filter(user => user.email !== email);
}

export function addUser(newUser) {
  const users = getUsers();
  users.push(newUser);
  saveUsers(users);
}