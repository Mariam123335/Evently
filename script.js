const events = [
  {
    id:"music",
    name:"Music Festival",
    date:"December 12, 2026",
    shortDate:"Dec 12 • 7:00 PM",
    time:"7:00 PM",
    location:"Cairo Festival City",
    category:"Concerts",
    description:"Live music, activities and entertainment for everyone. Come discover new artists, meet people and enjoy the night.",
    organizer:"Evently Events",
    image: "images/concert.png"
  },
  {
    id:"photo",
    name:"Photography Workshop",
    date:"December 15, 2026",
    shortDate:"Dec 15 • 3:00 PM",
    time:"3:00 PM",
    location:"New Cairo",
    category:"Workshops",
    description:"A practical photography workshop for beginners and anyone who wants to improve their photography skills.",
    organizer:"Evently Events",
   image: "images/photography workshop.png"
},
{
  id:"startup",
    name:"Startup Meetup",
    date:"December 18, 2026",
    shortDate:"Dec 18 • 6:00 PM",
    time:"6:00 PM",
    location:"Zamalek",
    category:"Business",
    description:"Meet founders, students and people interested in startups, innovation and entrepreneurship.",
    organizer:"Evently Events",
    image: "images/startup.png"
  },
  {
    id:"food",
    name:"Food Market",
    date:"December 20, 2026",
    shortDate:"Dec 20 • 1:00 PM",
    time:"1:00 PM",
    location:"Heliopolis",
    category:"Food",
    description:"Explore food stalls, local treats and new flavors at this weekend food market.",
    organizer:"Evently Events",
   image: "images/food market.png"
}
];

function getSaved(){
  return JSON.parse(localStorage.getItem("eventlySaved") || '["music","photo","startup"]');
}
function setSaved(arr){localStorage.setItem("eventlySaved",JSON.stringify(arr));}


function toggleSave(id) {
    let saved = getSaved();

    if (saved.includes(id)) {
        saved = saved.filter(x => x !== id);
    } else {
        saved.push(id);
    }

    setSaved(saved);

    document.querySelectorAll(".heart").forEach(button => {
        if (button.getAttribute("onclick").includes("'" + id + "'")) {
            const isSaved = saved.includes(id);
            button.classList.toggle("saved", isSaved);
            button.textContent = isSaved ? "♥" : "♡";
        }
    });

    if (document.getElementById("savedList")) {
        renderSaved();
    }
}


function heart(id){
  const saved=getSaved().includes(id);
  return `<button class="heart ${saved?"saved":""}" onclick="toggleSave('${id}');event.stopPropagation()">${saved?"♥":"♡"}</button>`;
}

function card(e){
  return `
  <div class="event-card" onclick="location.href='event-details.html?id=${e.id}'">
    <img src="${e.image}" alt="${e.name}">
    <div class="event-info">
      <h3>${e.name}</h3>
      <div class="meta">▣ ${e.shortDate}<br>⌖ ${e.location}</div>
    </div>
    ${heart(e.id)}
  </div>`;
}

function renderAllEventCards(list = events) {
    const sections = document.querySelectorAll(
        "[data-event-list]"
    );

    sections.forEach((el, index) => {
        let selectedEvents = list;

        if (sections.length === 2) {
            if (index === 0) {
                selectedEvents = list.filter(e =>
                    e.id === "music" || e.id === "photo"
                );
            } else {
                selectedEvents = list.filter(e =>
                    e.id === "startup"
                );
            }
        }

        el.innerHTML = selectedEvents.map(card).join("");
    });
}

function renderSaved(){
  const el=document.getElementById("savedList");
  if(!el)return;
  const saved=getSaved();
  const list=events.filter(e=>saved.includes(e.id));
  el.innerHTML=list.length?list.map(card).join(""):`<p>No saved events yet.</p>`;
  const count=document.getElementById("savedCount");
  if(count)count.textContent=`${list.length} event${list.length===1?"":"s"} saved`;
}

function searchEvents(input, targetSelector){
  const q=input.value.toLowerCase();
  const list=events.filter(e=>
    e.name.toLowerCase().includes(q) ||
    e.location.toLowerCase().includes(q) ||
    e.category.toLowerCase().includes(q)
  );
  const target=document.querySelector(targetSelector);
  if(target)target.innerHTML=list.map(card).join("");
}

function categoryFilter(category, targetSelector){
  const list=events.filter(e=>category==="All" || e.category===category);
  const target=document.querySelector(targetSelector);
  if(target)target.innerHTML=list.map(card).join("");
}

function eventFromUrl(){
  return new URLSearchParams(location.search).get("id") || "music";
}

function loadDetails(){
  const id=eventFromUrl();
  const e=events.find(x=>x.id===id)||events[0];
  const box=document.getElementById("details");
  if(!box)return;
  box.innerHTML=`
    <a class="back" href="search.html">← Back</a>
    <img class="detail-image" src="${e.image}" alt="${e.name}">
    <div class="detail-title-row">
      <h1>${e.name}</h1>
      ${heart(e.id)}
    </div>
    <div class="detail-meta">
      <div><span>▣</span>${e.date}</div>
      <div><span>◷</span>${e.time}</div>
      <div><span>⌖</span>${e.location}</div>
    </div>
    <h2>About this event</h2>
    <p>${e.description}</p>
    <p><strong>Organizer</strong><br>${e.organizer}</p>
    <button class="primary" onclick="location.href='registration.html?id=${e.id}'">Register now</button>
  `;
}

function loadRegistration(){
  const id=eventFromUrl();
  const e=events.find(x=>x.id===id)||events[0];
  const title=document.getElementById("regEvent");
  if(title)title.textContent=e.name;
  const form=document.getElementById("registrationForm");
  if(form){
    form.addEventListener("submit",ev=>{
      ev.preventDefault();
      const tickets=document.getElementById("tickets").value;
      localStorage.setItem("lastRegistration",JSON.stringify({id:e.id,tickets}));
      location.href=`confirmation.html?id=${e.id}`;
    });
  }
}

function loadConfirmation(){
  const id=eventFromUrl();
  const e=events.find(x=>x.id===id)||events[0];
  const box=document.getElementById("confirmation");
  if(!box)return;
  box.innerHTML=`
    <div class="success-icon">✓</div>
    <h1>You're registered!</h1>
    <h2>${e.name}</h2>
    <p>${e.date}<br>${e.time}<br>${e.location}</p>
    <button class="primary" onclick="location.href='profile.html'">View my registration</button>
    <br><br>
    <button class="secondary" onclick="location.href='index.html'">Back to home</button>
  `;
}

function setupSearch(){
  document.querySelectorAll("[data-search]").forEach(input=>{
    input.addEventListener("input",()=>searchEvents(input,input.dataset.search));
  });
}

async function loadWeather(){
  const el=document.getElementById("weather");
  if(!el)return;
  try{
    const response=await fetch("https://api.open-meteo.com/v1/forecast?latitude=30.0444&longitude=31.2357&current=temperature_2m,weather_code");
    const data=await response.json();
    el.textContent=`Cairo weather now: ${data.current.temperature_2m}°C`;
  }catch{
    el.textContent="Cairo weather: unavailable";
  }
}


function createEvent() {
    const form = document.getElementById("createEventForm");

    if (!form) return;

    form.addEventListener("submit", e => {
        e.preventDefault();

        const fields = form.querySelectorAll("input, select, textarea");

        const newEvent = {
            id: "event-" + Date.now(),
            name: fields[0].value,
            category: fields[1].value,
            date: fields[2].value,
            shortDate: fields[2].value + " • " + fields[3].value,
            time: fields[3].value,
            location: fields[4].value,
            description: fields[5].value,
            organizer: "Evently Events",
            image: events[0].image
        };

        const createdEvents = JSON.parse(
            localStorage.getItem("createdEvents") || "[]"
        );

        createdEvents.push(newEvent);

        localStorage.setItem(
            "createdEvents",
            JSON.stringify(createdEvents)
        );

        alert("Event created successfully!");

        window.location.href = "organizer.html";
    });
}


document.addEventListener("DOMContentLoaded",()=>{
  renderAllEventCards();
  renderSaved();
  loadDetails();
  loadRegistration();
  loadConfirmation();
  setupSearch();
  loadWeather();
  createEvent();
});
// Highlight the active navigation page

document.addEventListener("DOMContentLoaded", () => {

    const currentPage =
        window.location.pathname.split("/").pop();

    document.querySelectorAll(".nav-item").forEach(link => {

        const page = link.getAttribute("href");

        if (page === currentPage) {
            link.classList.add("active");
        }

        if (
            page === "search.html" &&
            ["categories.html", "event-details.html",
             "registration.html"].includes(currentPage)
        ) {
            link.classList.add("active");
        }

        if (
            page === "profile.html" &&
            ["organizer.html", "create-event.html"]
                .includes(currentPage)
        ) {
            link.classList.add("active");
        }

    });
});
// Display events on the search pages

document.addEventListener("DOMContentLoaded", () => {

    const results = document.querySelector("[data-results]");

    if (results) {

        const category = new URLSearchParams(
            window.location.search
        ).get("category");

        const filteredEvents = category
            ? events.filter(e => e.category === category)
            : events;

        results.innerHTML = filteredEvents.map(card).join("");

    }

});

// Ticket counter

function changeTickets(amount) {
    const tickets = document.getElementById("tickets");

    let number = Number(tickets.value) + amount;

    if (number < 1) {
        number = 1;
    }

    tickets.value = number;
}

const createdEvents = JSON.parse(
    localStorage.getItem("createdEvents") || "[]"
);

events.push(...createdEvents);

document.addEventListener("DOMContentLoaded", () => {

    const dashboard = document.getElementById("myEvents");

    if (dashboard) {
        createdEvents.forEach(event => {
            dashboard.insertAdjacentHTML(
                "beforeend",
                card(event)
            );
        });
    }

});
