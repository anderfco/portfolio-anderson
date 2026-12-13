// Seleciona o botão do menu e a lista de links.
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

// Abre e fecha o menu em telas pequenas.
menuToggle.addEventListener('click', () => {
  const menuIsOpen = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', menuIsOpen);
});

// Fecha o menu depois que uma opção é selecionada.
navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});
