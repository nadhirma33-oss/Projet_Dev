// 1. Get HTML elements
let search = getSearch();

let form = document.querySelector("#form-booking");
let formBox = document.querySelector("#form-box");
let steps = document.querySelector("#steps");
let message = document.querySelector("#booking-message");

let carSelect = document.querySelector("#car");
let nameField = document.querySelector("#name");
let phoneField = document.querySelector("#phone");
let pickupPlace = document.querySelector("#pickup-place");
let returnPlace = document.querySelector("#return-place");
let pickupDate = document.querySelector("#pickup");
let dropoffDate = document.querySelector("#dropoff");
let pickupTime = document.querySelector("#pickup-time");
let dropoffTime = document.querySelector("#dropoff-time");

let sumImage = document.querySelector("#sum-image");
let sumName = document.querySelector("#sum-name");
let sumDetails = document.querySelector("#sum-details");
let sumPickup = document.querySelector("#sum-pickup");
let sumDropoff = document.querySelector("#sum-dropoff");
let sumDays = document.querySelector("#sum-days");
let sumLineTotal = document.querySelector("#sum-line-total");
let sumTotal = document.querySelector("#sum-total");

// 2. Functions
function fillCarList() {
  // Loop through all cars and add each one to the dropdown
  for (let i = 0; i < cars.length; i++) {
    let car = cars[i];
    carSelect.innerHTML += '<option value="' + car.id + '">' + car.name + " - $" + car.price + " / day</option>";
  }

  // Pick the car the user clicked earlier
  let chosen = localStorage.getItem("chosenCar");
  if (chosen) {
    carSelect.value = chosen;
  }
}

function fillFromSearch() {
  pickupPlace.value = search.pickupPlace;
  returnPlace.value = search.returnPlace;
  pickupTime.value = search.pickupTime;
  dropoffTime.value = search.returnTime;
  pickupDate.value = search.startLabel + " 2026";
  dropoffDate.value = search.endLabel + " 2026";

  // Fill user name if saved in this tab
  let user = sessionStorage.getItem("user");
  if (user) {
    nameField.value = user;
  }
}

function updateSummary() {
  let car = getCar(carSelect.value);
  let total = car.price * search.days;

  sumImage.src = car.image;
  sumImage.alt = car.name;
  sumName.textContent = car.name;
  sumDetails.textContent = car.type + " - " + car.transmission + " - " + car.seats + " seats";
  sumPickup.textContent = search.startLabel + ", " + pickupTime.value;
  sumDropoff.textContent = search.endLabel + ", " + dropoffTime.value;
  sumDays.textContent = daysText(search.days) + " x $" + car.price;
  sumLineTotal.textContent = "$" + total;
  sumTotal.textContent = "$" + total;
}

function showError(text) {
  message.textContent = text;
  message.style.color = "red";
}

function saveBooking(name, phone) {
  let car = getCar(carSelect.value);
  let list = loadBookings();

  let booking = {
    id: "#DE-" + (1039 + list.length),
    customer: name,
    phone: phone,
    car: car.name,
    dates: search.startLabel + " - " + search.endLabel + " 2026",
    total: car.price * search.days,
    status: "Pending"
  };

  list.push(booking);
  saveBookings(list);
  showConfirmation(booking);
}

function showConfirmation(booking) {
  steps.innerHTML = "01 Your details &nbsp;&mdash;&nbsp; <b>02 Confirmation</b>";
  formBox.innerHTML =
    "<h2>Booking received!</h2>" +
    "<p class='hint'>Thank you, <b>" + booking.customer + "</b>. We will call you to confirm.</p>" +
    "<p><b>Booking number:</b> " + booking.id + "</p>" +
    "<p><b>Car:</b> " + booking.car + "</p>" +
    "<p><b>Dates:</b> " + booking.dates + "</p>" +
    "<p><b>Estimated total:</b> $" + booking.total + "</p>" +
    "<p class='hint' style='margin-top: 16px;'>No payment was collected. Status: pending approval.</p>" +
    "<a href='index.html' class='btn btn-red'>Back to home</a>";
}


carSelect.addEventListener("input", updateSummary);
pickupTime.addEventListener("input", updateSummary);
dropoffTime.addEventListener("input", updateSummary);

form.addEventListener("submit", function (event) {
  event.preventDefault(); // Stop page reload

  let name = nameField.value.trim();
  let phone = phoneField.value.trim();

  if (name === "") {
    showError("Please enter your name.");
    return;
  }

  if (phone.length < 8) {
    showError("Please enter a valid phone number.");
    return;
  }

  saveBooking(name, phone);
});


fillCarList();
fillFromSearch();
updateSummary();
showUser();