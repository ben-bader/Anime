let navList = document.querySelector('.nav-list');
let menu = document.querySelector('.menu');
let signUp = document.querySelector('.sign-up')
let logIn = document.querySelector('.log-in')
let animeList = document.querySelector('.anime-list')
menu.addEventListener('click', ()=> {
  
         navList.classList.toggle('active');
         if(navList.classList.contains('active')){
            menu.innerHTML = '&#x2715;';}
        else{
            menu.innerHTML = '&#9776;';}
})

document.addEventListener("DOMContentLoaded", () => {
  const animeContainer = document.querySelector(".anime__list_content");

  fetch("https://api.jikan.moe/v4/seasons/now")
      .then(response => response.json())
      .then(data => {
          const animeList = data.data.slice(0, 10); // Get the first 10 anime

          animeList.forEach(anime => {
              const animeCard = document.createElement("div");
              animeCard.classList.add("anime");

              animeCard.innerHTML = `
                  <img src="${anime.images.jpg.large_image_url}" 
                       alt="${anime.title}" 
                       class="anime-image" 
                       data-id="${anime.mal_id}"
                       loading="lazy"
                       > 
                  <div class="content">
                     <h3>${anime.title}</h3>
                  </div>
                       
                `;

              animeContainer.appendChild(animeCard);
          });

          // Add click event to images
          document.querySelectorAll(".anime-image").forEach(image => {
              image.addEventListener("click", (event) => {
                  const animeId = event.target.getAttribute("data-id");
                  openAnimeDetails(animeId);
              });
          });
      })
      .catch(error => console.error("Error fetching anime data:", error));
});

// Function to open new window with anime details
function openAnimeDetails(animeId) {
  const detailsUrl = `https://myanimelist.net/anime/${animeId}`;
  window.open(detailsUrl, "_blank");
}

  // Process data and display it in the slider
  const sliderContainer = document.getElementById('slider');
  const dotContainer = document.getElementById('dotContainer');
  const activeDot = document.createElement('div');
  activeDot.classList.add('active-indicator');
  dotContainer.appendChild(activeDot);

  // Fetch data from Jikan API (top anime)
  fetch('https://api.jikan.moe/v4/top/anime')
    .then(response => response.json())
    .then(data => {
      // Process data and display it in the slider
      const slides = data.data.slice(0, 12); // Get first 4 animes
      slides.forEach((anime, index) => {
        const slide = document.createElement('div');
        slide.classList.add('slide');
        slide.style.backgroundImage = `url(${anime.images.jpg.large_image_url})`;

        // Create overlay content
        const overlay = document.createElement('div');
        overlay.classList.add('overlay');
        overlay.innerHTML = `
          <h1>${anime.title}</h1>
          <p>${anime.synopsis ? anime.synopsis.substring(0,600) + '...' : "No description available" }</p>
          <button onclick="window.location.href='https://www.jikan.moe/anime/${anime.mal_id}'">Watch Now</button>
        `;
        slide.appendChild(overlay);

        // Append slide to slider container
        sliderContainer.appendChild(slide);

        // Create dots
        const dot = document.createElement('div');
        dot.classList.add('dot');
        dotContainer.appendChild(dot);
      });

      // Track scroll and update the active dot
      const dots = document.querySelectorAll('.dot');
      sliderContainer.addEventListener('scroll', () => {
        const scrollLeft = sliderContainer.scrollLeft;
        const slideWidth = sliderContainer.offsetWidth;
        const activeIndex = Math.round(scrollLeft / slideWidth);

        // Update active dot position
        activeDot.style.transform = `translateX(${activeIndex * 30}px)`; // Adjust for your dot size
        
        // Update active dot color
        dots.forEach((dot, index) => {
          dot.style.backgroundColor = index === activeIndex ? 'var(--primary-color)' : 'var(--text-color)';
        });
      });

      // Initialize the active dot position
      dots[0].style.backgroundColor = 'var(--primary-color)';
    })
    .catch(error => {
      console.error('Error fetching anime data:', error);
    });
// API fetch to get top anime (replace with your query/endpoint as needed)
const navbar = document.querySelector('.nav-list');
const triggerSection = document.querySelector('dark');

window.addEventListener('scroll', () => {
  const rect = triggerSection.getBoundingClientRect();
  const inView = rect.top <= window.innerHeight && rect.bottom >= 0;

  if (inView) {
    navbar.classList.add('navbar-dark');
  } else {
    navbar.classList.remove('navbar-dark');
  }
});
let inputs = document.querySelectorAll('input');
inputs.forEach((input) => { 
  let label = input.nextElementSibling;
  input.addEventListener('focus',()=>{
    label.classList.add('label');
  })
  input.addEventListener('blur',()=>{
    if (input.value.trim() ==='') {
      label.classList.remove('label')
    }
  })
})


