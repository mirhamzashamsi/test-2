const container = document.querySelector('.container');
const singupBtn = document.querySelector('.green-bg button');
singupBtn.addEventListener('click', () => {
    container.classList.toggle('change')
});