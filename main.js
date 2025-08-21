const inputBox = document.querySelector(".box");
const button = document.querySelector("button");
const bigbox = document.querySelector(".bigbox");

function getPhotos() {
  const number = parseInt(inputBox.value);

  // Clear old photos
  const oldGallery = document.querySelector(".gallery");
  if (oldGallery) oldGallery.remove();

  // Check if number is valid
  if (isNaN(number) || number <= 0) {
    alert("Please enter a valid number greater than 0");
    return;
  }

  // Create a container for photos
  const gallery = document.createElement("div");
  gallery.classList.add("gallery");

  // Loop to create photo elements
  for (let i = 0; i < number; i++) {
    const img = document.createElement("img");
    img.src = `https://picsum.photos/200?random=${Math.floor(Math.random() * 1000)}`;
    img.alt = "Random Photo";
    gallery.appendChild(img);
  }

  // Add the gallery to the page
  bigbox.appendChild(gallery);
}

// Add click event
button.addEventListener("click", getPhotos);
