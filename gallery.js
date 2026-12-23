const strip = document.querySelector('.shots ul');
const links = [...strip.querySelectorAll('a')];
const controls = document.querySelector('.shots .gallery-nav');
const [back, forward] = controls.querySelectorAll('button');
const viewer = document.querySelector('dialog');
const [previous, next, closeViewer] = viewer.querySelectorAll('button');
const picture = viewer.querySelector('img');
const count = viewer.querySelector('output');

function updateControls() {
  back.disabled = strip.scrollLeft < 1;
  forward.disabled = strip.scrollLeft + strip.clientWidth >= strip.scrollWidth - 1;
}

function step(direction) {
  const stride = links[1].offsetLeft - links[0].offsetLeft;
  strip.scrollBy({ left: direction * stride });
}

controls.hidden = false;
back.onclick = () => step(-1);
forward.onclick = () => step(1);
strip.addEventListener('scroll', updateControls);
window.addEventListener('resize', updateControls);
updateControls();

let current = 0;
function display(index) {
  current = (index + links.length) % links.length;
  const shot = links[current].querySelector('img');
  picture.alt = shot.alt;
  picture.src = shot.src;
  count.value = (current + 1) + ' / ' + links.length;
}

if (viewer.showModal) {
  links.forEach((link, index) => link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    display(index);
    viewer.showModal();
  }));
  previous.onclick = () => display(current - 1);
  next.onclick = () => display(current + 1);
  closeViewer.onclick = () => viewer.close();
  viewer.onclick = event => { if (event.target === viewer) viewer.close(); };
  viewer.onkeydown = event => {
    if (event.key === 'ArrowLeft') previous.click();
    if (event.key === 'ArrowRight') next.click();
  };
}
