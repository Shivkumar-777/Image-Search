const accessKey = "FVtqFoudvkBED9GWE6w-s7F8iHXmHMxdK-0p7fv4R3o"; // Replace with your Unsplash API access key
const searchInput = document.getElementById("search-input");
const resultsEl = document.querySelector(".search-results");
const loader = document.getElementById("loader");
const showMoreBtn = document.getElementById("show-more-button");
const modal = document.getElementById("image-modal");
const modalImg = document.getElementById("modal-img");
const downloadBtn = document.getElementById("download-btn");

let page = 1;
let keyword = "";

async function searchImages() {
  loader.style.display = "block";
  const res = await fetch(`https://api.unsplash.com/search/photos?page=${page}&query=${keyword}&client_id=${accessKey}`);
  const data = await res.json();
  loader.style.display = "none";

  data.results.forEach(img => {
    const div = document.createElement("div");
    div.className = "search-result";

    const image = document.createElement("img");
    image.src = img.urls.small;

    div.appendChild(image);
    resultsEl.appendChild(div);

    div.addEventListener("click", () => {
      modal.style.display = "block";
      modalImg.src = img.urls.full;
      downloadBtn.href = img.links.download;
    });
  });

  showMoreBtn.style.display = "block";
  page++;
}

// Search submit
document.querySelector("form").addEventListener("submit", e => {
  e.preventDefault();
  resultsEl.innerHTML = "";
  page = 1;
  keyword = searchInput.value;
  searchImages();
});

// Suggestions click
document.querySelectorAll(".suggestions span").forEach(s => {
  s.onclick = () => {
    searchInput.value = s.textContent;
    keyword = s.textContent;
    resultsEl.innerHTML = "";
    page = 1;
    searchImages();
  };
});

// Categories
document.querySelectorAll(".categories button").forEach(btn => {
  btn.onclick = () => {
    keyword = btn.dataset.cat;
    resultsEl.innerHTML = "";
    page = 1;
    searchImages();
  };
});

// Load more
showMoreBtn.onclick = searchImages;

// Modal close
document.querySelector(".close").onclick = () => modal.style.display = "none";
