const header = document.querySelector('.hdr');
const menus = [...header.querySelectorAll('.festival-menu')];

function closeMenus(except) {
  for (const menu of menus) {
    if (menu !== except) menu.open = false;
  }
}

for (const menu of menus) {
  menu.addEventListener('toggle', () => {
    if (menu.open) closeMenus(menu);
  });
}

document.addEventListener('click', event => {
  if (!event.target.closest('.festival-menu') || event.target.closest('.dropdown-menu a')) closeMenus();
});
document.addEventListener('focusin', event => closeMenus(event.target.closest('.festival-menu')));
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  const open = menus.find(menu => menu.open);
  if (open) {
    open.open = false;
    open.querySelector('summary').focus();
  } else if (header.querySelector('.hdr-mobile.open')) {
    const button = header.querySelector('.hdr-ham');
    button.click();
    button.focus();
  }
});
