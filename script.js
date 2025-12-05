const b_menu = document.getElementById('b_menu');
const b_button = document.getElementById('b_menu_button');
const close = document.getElementById('close');

b_button.addEventListener('click', () => {
    b_menu.classList.toggle('active');
})
close.addEventListener('click', () => {
    b_menu.classList.remove('active');
})
window.addEventListener('click', (event) => {
    if (event.target === b_menu) {
        b_menu.classList.remove('active');
    }
})