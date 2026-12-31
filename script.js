const fadeElements = document.querySelectorAll(".fade-up");

function showOnScroll() {
  fadeElements.forEach((element) => {
    const elementTop = element.getBoundingClientRect().top;
    const screenHeight = window.innerHeight;

    if (elementTop < screenHeight - 80) {
      element.classList.add("show");
    }
  });
}

window.addEventListener("scroll", showOnScroll);
window.addEventListener("load", showOnScroll);

/* =========================
   EVENT CAROUSEL - SMOOTH
========================= */

const events = [
   
  {
    title: "FA26 UIUC X UCLA X UC Berkeley Call Session",
    description: "Date: 11 / 07 - 08 / 2026 (7:00 PM CST)",
    button: "Details",
    link: "https://forms.gle/2bp3TBAABWDrZkBK7",
    type: "beige"
  },
  {
    title: "AI Business Startup: 라이트앵커 박상하 대표님",
    description: "Date: 11 / 12 (6:00 PM - 7:00 PM) Location: Zoom",
    button: "Details",
    link: "https://docs.google.com/forms/d/e/1FAIpQLSccDMKmUuctBXUfyNEFLc1lDws6OdAgVTsstUtmM4hxYa0jOg/viewform?usp=publish-editor",
    type: "navy"
  },
  {
    title: "Recruiter Session: 한화에어로스페이스 김동혁님",
    description: "Date: 10 / 30 / 2026 (8:00 PM) Location: Zoom",
    button: "Details",
    link: "https://docs.google.com/forms/d/e/1FAIpQLSd39_vGxvgXJTNmM2wUpZhHSptZvfsZV63FhmtH_uXiWtWySg/viewform",
    type: "beige"
  },
  {
    title: "Cabin Trip",
    description: "Date: 11 / 14 - 15 / 2026",
    button: "Details",
    link: "#",
    type: "navy"
  }

];

let currentEventIndex = 0;
let isSliding = false;


function renderEvents() {
  const carousel = document.getElementById("eventCarousel");

  if (!carousel) return;

  carousel.innerHTML = "";

  for (let i = 0; i < 3; i++) {
    const eventIndex = (currentEventIndex + i) % events.length;
    const event = events[eventIndex];

    const card = document.createElement("div");
    card.className =
      event.type === "navy"
        ? "event-card-item navy-card"
        : "event-card-item beige-card";

    if(event.title === "Samsung Semiconductor Campus Career Day") {
      card.classList.add("samsung-card");
    }

    card.innerHTML = `
      <h2>${event.title}</h2>
      <p>${event.description}</p>
      <button 
        class="${event.type === "navy" ? "small-gold-btn" : "small-white-btn"}"
        onclick="openPopup('${event.title}', '${event.description}', '${event.link}')"
      >

        ${event.button}
      </button>
    `;

    carousel.appendChild(card);
  }
}

function moveEvent(direction) {
  const carousel = document.getElementById("eventCarousel");

  if (!carousel || isSliding) return;

  isSliding = true;

  carousel.classList.remove("slide-left", "slide-right");

  if (direction === 1) {
    carousel.classList.add("slide-left");
  } else {
    carousel.classList.add("slide-right");
  }

  setTimeout(() => {
    currentEventIndex += direction;

    if (currentEventIndex < 0) {
      currentEventIndex = events.length - 1;
    }

    if (currentEventIndex >= events.length) {
      currentEventIndex = 0;
    }

    renderEvents();

    carousel.classList.remove("slide-left", "slide-right");
    carousel.classList.add("slide-reset");

    setTimeout(() => {
      carousel.classList.remove("slide-reset");
      isSliding = false;
    }, 50);
  }, 450);
}

window.addEventListener("load", renderEvents);


/* =========================
   POSTS DATA
========================= */

const kojobsPosts = [
  
  {
    title: "SGD x 커리어그룹 밥조",
    author: "KOJOBS",
    date: "2026.10.26",
    photos: [ 
      "images/BJ (1).jpg",
      "images/BJ (2).jpg",
      "images/BJ (3).jpg",
      "images/BJ (4).jpg",
      "images/BJ (5).jpg",
      "images/BJ (6).jpg"
    ]
  },
  {
    title: "KOJOBS x KASA 운동회",
    author: "KOJOBS",
    date: "2026.10.24",
    photos: [
      "images/KKSD (5).jpg",
      "images/KKSD (2).jpg",
      "images/KKSD (3).jpg",
      "images/KKSD (4).jpg",
      "images/KKSD (1).jpg",
      "images/KKSD (6).jpg",
      "images/KKSD (7).jpg",
      "images/KKSD (8).jpg",
      "images/KKSD (9).jpg",
      "images/KKSD (10).jpg",
      "images/KKSD (11).jpg",
      "images/KKSD (12).jpg",
      "images/KKSD (13).jpg",
      "images/KKSD (14).jpg",
      "images/KKSD (15).jpg",
      "images/KKSD (16).jpg",
      "images/KKSD (17).jpg"
    ]
  },
  {
    title: "KOJOBS x Star Karaoke 커리어 x 기획 x PR팀 회식",
    author: "KOJOBS",
    date: "2026.10.09",
    photos: [
      "images/DSCN3939.JPG",
      "images/DSCN3940.JPG",
      "images/DSCN3941.JPG",
      "images/DSCN3943.JPG",
      "images/DSCN3944.JPG",
      "images/DSCN3946.JPG",
      "images/DSCN3947.JPG",
      "images/DSCN3951.JPG",
      "images/DSCN3952.JPG",
      "images/DSCN3956.JPG",
      "images/DSCN3957.JPG",
      "images/DSCN3961.JPG"
    ]
  },
  {
    title: "KOJOBS x Star Karaoke 대외팀 회식",
    author: "KOJOBS",
    date: "2026.10.02",
    photos: [
      "images/TEAMFOOD.jpg",
      "images/TeamFood (1).jpg"
    ]
  },
  {
    title: "KOJOBS 펀드레이징",
    author: "KOJOBS",
    date: "2026.10.08",
    photos: [
      "images/Fund1.png",
      "images/Fund 2 (1).jpg",
      "images/Fund 2 (1)(1).jpg",
      "images/Fund 2 (2).jpg",
      "images/Fund 2 (3).jpg",
    ]
  },
  {
    title: "대학원생 Q&A 세션",
    author: "KOJOBS",
    date: "2026.09.24",
    photos: [
      "images/GQA 11.jpg",
      "images/GQA 3.jpg",
      "images/GQA 5.jpg",
      "images/GQA 6.jpg",
      "images/GQA 7.jpg",
      "images/GQA 8.jpg",
      "images/GQA 9.jpg",
      "images/GQA 10.jpg",
      "images/GQA 1.jpg",
    ]
  },
  {
    title: "월별 스타트업 세션: VoyagerX 남세동 대표님",
    author: "KOJOBS",
    date: "2026.09.17",
    photos: [
      "images/VoyX (2).png",
      "images/VoyX (1).png",
      "images/VoyX (3).png",
      "images/VoyX (4).png",
      "images/VoyX (5).png",
      "images/VoyX (6).png",
      "images/VoyX (7).png",
      "images/VoyX (8).png",
    ]
  },
  {
    title: "First General Meeting & 전체회식",
    author: "KOJOBS",
    date: "2026.09.11",
    photos: [
      "images/GM1.jpg",
      "images/GM2.jpg",
      "images/GM3.jpg",
      "images/GM4.jpg",
      "images/GM5.jpg",
      "images/GM6.jpg",
      "images/GM7.jpg",
      "images/GM8.jpg",
      "images/GM9.jpg",
      "images/GM10.jpg",
      "images/GM11.jpg",
    ]
  },
  {
    title: "Free Donuts from KOJOBS @ Illini Union",
    author: "KOJOBS",
    date: "2026.08.28",
    photos: [
      "images/Free_Donut_Event(1).png",
      "images/Free_Donut_Event(2).jpg",
      "images/Free_Donuts_Event(3).jpg"
    ]
  },
  {
    title: "KOJOBS 일일호프 나잇 KOJOBS @ UCSD x UCLA x UW-Madison x UIUC",
    author: "KOJOBS",
    date: "2026.08.08",
    photos: [
      "images/Post (11)_ilhop.png",
      "images/Ilhop.jpg",
      "images/Ilhop (2).JPG"
    ]
  },
  {
    title: "UIUC X UCSD X UW Cross Call Session",
    author: "KOJOBS",
    date: "2026.04.17",
    photos: [
      "images/CrossCall.png"
    ]
  },
  {
    title: "SP26 KOJOBS Cabin Trip",
    author: "KOJOBS",
    date: "2026.02.28",
    photos: [
      "images/Cabintrip.png",
      "images/Post (7).png",
      "images/Post (6).png",
      "images/Post (8).png",
      "images/Post (9).png",
      "images/Post (10).png",
      "images/Post (12).png",
      "images/Post (13).png"
    ]
  },
  {
    title: "FA2025 Mock Interview",
    author: "KOJOBS",
    date: "2025.11.16",
    photos: [
      "images/Grouppic.jpg"
    ]
  },
  {
    title: "KOJOBS x KSA Sports Day",
    author: "KOJOBS",
    date: "2025.10.19",
    photos: [
      "images/groupsportsday.png",
      "images/Post (4).png",
      "images/Post (3).png"
    ]
  },
  {
    title: "KOJOBS Fall 2025 Resume Workshop",
    author: "KOJOBS",
    date: "2025.10.06",
    photos: [
      "images/Post (1).png",
      "images/Post (2).png"
    ]
  },
  {
    title: "박운영 선생님  Resume Session",
    author: "KOJOBS",
    date: "2025.03.05",
    photos: [
      "images/post_3_1.png",
      "images/post_3_2.png"
    ]
  },
  {
    title: "Fall 2024 Mock Interview Session",
    author: "KOJOBS",
    date: "2024.10.01-27",
    photos: [
      "images/post1.png",
      "images/post2.png"
    ]
  }
];

/* =========================
   LOAD ONE POST PAGE
========================= */

function loadPostPage() {
  const titleElement = document.getElementById("postTitle");
  const authorElement = document.getElementById("postAuthor");
  const dateElement = document.getElementById("postDate");
  const photoArea = document.getElementById("postPhotos");
  const nextBtn = document.getElementById("nextPostBtn");

  if (!titleElement || !authorElement || !dateElement || !photoArea || !nextBtn) {
    return;
  }

  const params = new URLSearchParams(window.location.search);
  let postId = Number(params.get("id"));

  if (isNaN(postId) || postId < 0 || postId >= kojobsPosts.length) {
    postId = 0;
  }

  const post = kojobsPosts[postId];

  titleElement.textContent = post.title;
  authorElement.textContent = "Author: " + post.author;
  dateElement.textContent = "Date: " + post.date;

  photoArea.innerHTML = "";

  post.photos.forEach((photoSrc, index) => {
    const photoBox = document.createElement("div");
    photoBox.className = "small-post-photo";

    const img = document.createElement("img");
    img.src = photoSrc;
    img.alt = post.title + " photo " + (index + 1);

    photoBox.appendChild(img);
    photoArea.appendChild(photoBox);
  });

  const nextPostId = (postId + 1) % kojobsPosts.length;
  nextBtn.href = "post.html?id=" + nextPostId;
}

window.addEventListener("load", loadPostPage);

/* =========================
   POPUP
========================= */

function openPopup(title, description, link) {
  const popupOverlay = document.getElementById("popupOverlay");
  const popupTitle = document.getElementById("popupTitle");
  const popupDescription = document.getElementById("popupDescription");
  const popupLink = document.getElementById("popupLink");

  if (!popupOverlay || !popupTitle || !popupDescription || !popupLink) return;

  popupTitle.textContent = title;
  popupDescription.textContent = description;
  popupLink.href = link;
  popupLink.style.display = "flex";

  popupOverlay.classList.add("show");
}

function closePopup() {
  const popupOverlay = document.getElementById("popupOverlay");

  if (!popupOverlay) return;

  popupOverlay.classList.remove("show");
}

/* =========================
   SHOW MORE POSTS
========================= */

function showMorePosts() {
  const hiddenPosts = document.querySelectorAll(".hidden-post");
  const showMoreBtn = document.querySelector(".show-more-btn");

  hiddenPosts.forEach((post) => {
    post.classList.remove("hidden-post");
    post.style.display = "grid";
  });

  if (showMoreBtn) {
    showMoreBtn.style.display = "none";
  }
}


/* =========================
   KOJOBS APPLICATION CLOSED
   Works on every HTML page
========================= */

function openApplicationClosedPopup(event) {
  if (event) event.preventDefault();

  // Find the existing popup or create it if it doesn't exist.
  let popupOverlay = document.getElementById("applicationClosedOverlay");

  if (!popupOverlay) {
    popupOverlay = document.createElement("div");
    popupOverlay.id = "applicationClosedOverlay";
    popupOverlay.className = "popup-overlay";

    popupOverlay.innerHTML = `
      <div class="popup-box" role="dialog" aria-modal="true"
           aria-labelledby="applicationClosedTitle">
        <button class="popup-close"
                type="button"
                aria-label="Close popup"
                onclick="closeApplicationClosedPopup()">×</button>

        <h2 id="applicationClosedTitle">Applications Are Closed</h2>

        <p>
          Thanks for your interest! Applications are currently closed.
          Please check back and join us for the Spring 2027 recruitment cycle.
        </p>

        <button type="button"
                class="popup-apply-btn"
                onclick="closeApplicationClosedPopup()">
          Close
        </button>
      </div>
    `;

    document.body.appendChild(popupOverlay);
  }

  popupOverlay.classList.add("show");
}

function closeApplicationClosedPopup() {
  const popupOverlay = document.getElementById("applicationClosedOverlay");

  if (popupOverlay) {
    popupOverlay.classList.remove("show");
  }
}