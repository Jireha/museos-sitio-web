
const btn = document.querySelector('.nav-toggle');
const list = document.querySelector('.main-nav ul');
if (btn && list) {
  btn.addEventListener('click', () => list.classList.toggle('open'));
}
