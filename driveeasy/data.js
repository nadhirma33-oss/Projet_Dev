const cars = [
  { id: "corolla", name: "Toyota Corolla", type: "Economy",  seats: 5, transmission: "Automatic", price: 45, ac: true, gps: false, childSeat: true,  minAge: 21, image: "images/toyota.jpg" },
  { id: "golf",    name: "Volkswagen Golf", type: "Compact", seats: 5, transmission: "Manual",    price: 55, ac: true, gps: false, childSeat: false, minAge: 21, image: "images/golf.png" },
  { id: "tucson",  name: "Hyundai Tucson",  type: "SUV",     seats: 5, transmission: "Automatic", price: 75, ac: true, gps: true,  childSeat: true,  minAge: 25, image: "images/tucson.jpg" },
  { id: "tesla",   name: "Tesla Model 3",   type: "Electric", seats: 5, transmission: "Automatic", price: 95, ac: true, gps: true,  childSeat: false, minAge: 25, image: "images/images.jpg" }
];

const defaultSearch = {
  pickupPlace: "Tunis-Carthage Airport",
  returnPlace: "Same as pick-up",
  startLabel: "27 Nov",
  endLabel: "28 Nov",
  pickupTime: "10:00",
  returnTime: "10:00",
  days: 1,
  type: "All vehicle types",
  age25: true,
  autoOnly: false
};

const demoBookings = [
  { id: "#DE-1039", customer: "Taylor Brooks", phone: "+1 202 555 0193", car: "Tesla Model 3",    dates: "01-04 Dec 2026", total: 285, status: "Completed" },
  { id: "#DE-1040", customer: "Sam Rivera",    phone: "+1 202 555 0184", car: "Hyundai Tucson",   dates: "08-11 Dec 2026", total: 225, status: "Confirmed" },
  { id: "#DE-1041", customer: "Jamie Chen",    phone: "+1 202 555 0171", car: "Volkswagen Golf",  dates: "10-12 Dec 2026", total: 110, status: "Pending" },
  { id: "#DE-1042", customer: "Alex Morgan",   phone: "+1 202 555 0142", car: "Toyota Corolla",   dates: "12-15 Dec 2026", total: 135, status: "Confirmed" }
];

const demoMessages = [
  { customer: "Riley Kim",   email: "riley@example.com",  text: "Thanks for updating my booking.", status: "Replied" },
  { customer: "Casey Patel", email: "casey@example.com",  text: "Is airport pick-up available?",   status: "New" },
  { customer: "Jordan Lee",  email: "jordan@example.com", text: "Can I add a second driver?",      status: "New" }
];

function getSearch() {
  return JSON.parse(localStorage.getItem("search")) || defaultSearch;
}

function getCar(id) {
  let found = cars.filter((car) => car.id === id);
  if (found.length === 0) {
    return cars[0];
  }
  return found[0];
}

function daysText(count) {
  if (count === 1) {
    return "1 day";
  }
  return count + " days";
}

function loadBookings() {
  return JSON.parse(localStorage.getItem("bookings")) || demoBookings;
}
function saveBookings(list) {
  localStorage.setItem("bookings", JSON.stringify(list));
}

function loadMessages() {
  return JSON.parse(localStorage.getItem("messages")) || demoMessages;
}
function saveMessages(list) {
  localStorage.setItem("messages", JSON.stringify(list));
}

function buildCard(car) {
  let info = car.seats + " seats &middot; " + car.transmission;
  if (car.ac) {
    info = info + " &middot; A/C";
  }
  if (car.gps) {
    info = info + " &middot; GPS";
  }

  let card = document.createElement("article");
  card.classList.add("card");
  card.innerHTML = `
    <div class="card-image"><img src="${car.image}" alt="${car.name}"></div>
    <div class="card-body">
      <p class="card-type">${car.type}</p>
      <h3 class="card-name">${car.name}</h3>
      <p class="card-info">${info}</p>
      <div class="card-footer">
        <span class="price">$${car.price} / day</span>
        <a href="booking.html" class="btn btn-red">Book now</a>
      </div>
    </div>`;

  let bookButton = card.querySelector(".btn");
  bookButton.addEventListener("click", function () {
    localStorage.setItem("chosenCar", car.id);
  });

  return card;
}

function showUser() {
  let name = sessionStorage.getItem("user");
  let chip = document.querySelector("#user-chip");

  if (name && chip) {
    let avatar = document.createElement("span");
    avatar.classList.add("avatar");
    avatar.textContent = "☺";

    let nameText = document.createElement("span");
    nameText.textContent = name;

    chip.textContent = "";
    chip.classList.add("user-chip");
    chip.appendChild(avatar);
    chip.appendChild(nameText);
  }
}
