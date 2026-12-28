const defaultUser = { name: 'Pengguna' };

function getCurrentUser() {
  try {
    return JSON.parse(localStorage.getItem('uxlearn_user') || 'null') || defaultUser;
  } catch (error) {
    return defaultUser;
  }
}

const currentUser = getCurrentUser();

document.querySelectorAll('#userName').forEach(element => {
  element.textContent = currentUser.name;
});
