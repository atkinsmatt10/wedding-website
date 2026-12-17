const photos = [...document.querySelectorAll('.album a')]
const viewer = document.querySelector('dialog')
const [closePhoto, previousPhoto, nextPhoto] = viewer.querySelectorAll('button')
let index = 0
function show(i) {
  index = (i + photos.length) % photos.length
  const image = viewer.querySelector('img')
  image.src = photos[index].href
  image.alt = photos[index].firstElementChild.alt
  viewer.querySelector('span').textContent = (index + 1) + ' / ' + photos.length
}
if (typeof viewer.showModal === 'function') {
  photos.forEach((link,i) => link.addEventListener('click', e => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return
    e.preventDefault()
    show(i)
    viewer.showModal()
  }))
  closePhoto.onclick = () => viewer.close()
  previousPhoto.onclick = () => show(index - 1)
  nextPhoto.onclick = () => show(index + 1)
  viewer.onkeydown = e => {
    if (e.key === 'ArrowLeft') show(index - 1)
    if (e.key === 'ArrowRight') show(index + 1)
  }
  viewer.onclick = e => { if (e.target === viewer) viewer.close() }
}
