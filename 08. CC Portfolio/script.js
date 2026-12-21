const lightbox = document.getElementById('lightbox');
const frame = document.getElementById('sketch-frame');
const title = document.getElementById('project-title');
const desc = document.getElementById('description');

document.querySelectorAll('.launch').forEach((btn) => {
    btn.addEventListener('click', () => {
        frame.src = btn.dataset.src;
        title.innerText = btn.dataset.title;
        desc.innerText = btn.dataset.desc;
        lightbox.classList.add('show');
    })
})

function closeModal() {
  frame.src = 'about:blank';  // unloads the sketch and stops it running
  lightbox.classList.remove('show');
}