import { fetchPixabay } from "./api/fetchPixabay";

const pictures = document.querySelector('.pictures')
const btn = document.querySelector('.btn')

let page = 1

const loadPictures = async () => {
    const images = await fetchPixabay(page)
    renderPicture(images)
    page += 1
}
btn.addEventListener('click', async () => {
    await loadPictures()
})
const renderPicture = (images) => {
    const markup = images.map(image => (
        `<img src="${image.webformatURL}" alt="${image.tags}">`
    ))
    .join("");
    pictures.insertAdjacentHTML("beforeend", markup)
}
loadPictures()