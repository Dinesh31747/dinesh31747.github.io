'use strict';
const projects = {
  refract: { title: 'Refract — gameplay', id: '1gqTpGe5Irk67jwq0TBMsVQKpwxO39Hwl', src: 'assets/refract-demo.mp4', poster: 'assets/refract-2.jpg' },
  apex: { title: 'Apex Drift — gameplay', id: '1DBsnkyx3Q69L4IyShRdQ7z9qbZMJA-0Y', src: 'assets/apex-demo.mp4', poster: 'assets/apex-thumb.jpg' },
  merge: { title: 'Merge Shop — earlier gameplay build', id: '1PuOTl1_PIb_9zViBYrqU6fIcM0OLgvWb', src: 'assets/merge-demo.mp4', poster: 'assets/merge-thumb.jpg' }
};
const galleries = {
  chain: { title: 'Chain Spark', images: [
    ['chain-spark-level101-real.webp', 'Puzzle gameplay — level 101. Actual Android development capture.'],
    ['chain-spark-menu-real.webp', 'Main menu. Actual Android development capture.']
  ]},
  merge: { title: 'Merge Shop', images: [
    ['merge-shop-gameplay-2026-10-22.webp', 'Board and customer orders — Android development build, 22 October 2026.'],
    ['merge-shop-daily-gifts-2026-10-22.webp', 'Daily gifts — Android development build, 22 October 2026.'],
    ['merge-shop-stash-2026-10-22.webp', 'Stash and inventory — Android development build, 22 October 2026.'],
    ['merge-shop-gameplay-alt-2026-10-22.webp', 'Alternate board capture — Android development build, 22 October 2026.']
  ]},
  pocket: { title: 'Pocket Sweep', images: [
    ['pocket-sweep-gameplay.webp', 'Level five — real editor capture, 22 November 2026. Work-in-progress presentation.'],
    ['pocket-sweep-home.webp', 'Home — real editor capture, 22 November 2026. Work-in-progress presentation.']
  ]}
};
const videoDialog = document.querySelector('#video-dialog');
const videoContainer = document.querySelector('#video-container');
const galleryDialog = document.querySelector('#gallery-dialog');
let videoTrigger;
let galleryTrigger;
let activeGallery;
let activeIndex = 0;

function openDialog(dialog) {
  dialog.showModal();
  document.body.classList.add('modal-open');
}
function attachDialog(dialog, restoreFocus) {
  dialog.querySelector('.close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => {
    if (!document.querySelector('dialog[open]')) document.body.classList.remove('modal-open');
    restoreFocus()?.focus();
  });
}
attachDialog(videoDialog, () => videoTrigger);
attachDialog(galleryDialog, () => galleryTrigger);

document.querySelectorAll('[data-video]').forEach(button => {
  button.addEventListener('click', () => {
    const item = projects[button.dataset.video];
    if (!item) return;
    videoTrigger = button;
    document.querySelector('#video-title').textContent = item.title;
    document.querySelector('#full-video').href = `https://drive.google.com/file/d/${item.id}/view`;
    const video = document.createElement('video');
    Object.assign(video, { src: item.src, poster: item.poster, controls: true, playsInline: true, preload: 'metadata' });
    video.setAttribute('aria-label', item.title);
    videoContainer.replaceChildren(video);
    openDialog(videoDialog);
    video.play().catch(() => {});
  });
});
videoDialog.addEventListener('close', () => {
  const video = videoContainer.querySelector('video');
  if (video) { video.pause(); video.removeAttribute('src'); video.load(); }
  videoContainer.replaceChildren();
});

function renderGallery() {
  const gallery = galleries[activeGallery];
  const [file, caption] = gallery.images[activeIndex];
  const image = document.querySelector('#gallery-image');
  image.src = `assets/${file}`;
  image.alt = `${gallery.title}: ${caption}`;
  document.querySelector('#gallery-title').textContent = gallery.title;
  document.querySelector('#gallery-caption').textContent = caption;
  document.querySelector('#gallery-count').textContent = `${activeIndex + 1} / ${gallery.images.length}`;
}
function stepGallery(direction) {
  const length = galleries[activeGallery].images.length;
  activeIndex = (activeIndex + direction + length) % length;
  renderGallery();
}
document.querySelectorAll('[data-gallery]').forEach(link => {
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    if (!galleries[link.dataset.gallery]) return;
    event.preventDefault();
    galleryTrigger = link;
    activeGallery = link.dataset.gallery;
    activeIndex = Number(link.dataset.index || 0);
    renderGallery();
    openDialog(galleryDialog);
  });
});
document.querySelector('#gallery-prev').addEventListener('click', () => stepGallery(-1));
document.querySelector('#gallery-next').addEventListener('click', () => stepGallery(1));
galleryDialog.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    stepGallery(event.key === 'ArrowLeft' ? -1 : 1);
  }
});
