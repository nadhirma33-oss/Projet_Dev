let search = getSearch();

let recapText = document.querySelector("#recap-text");
let list = document.querySelector("#cars-list");
let countText = document.querySelector("#count");
let noteText = document.querySelector("#note");

let filtersForm = document.querySelector("#filters-form");
let typeSelect = document.querySelector("#type");
let budgetSelect = document.querySelector("#budget");
let transmissionSelect = document.querySelector("#transmission");
let checkAc = document.querySelector("#check-ac");
let checkGps = document.querySelector("#check-gps");
let checkChild = document.querySelector("#check-child");

function showRecap() {
  recapText.innerHTML = `<b>${search.pickupPlace}</b> &rarr; ${search.returnPlace}
    &nbsp;&middot;&nbsp; ${search.startLabel}, ${search.pickupTime} &rarr; ${search.endLabel}, ${search.returnTime}
    &nbsp;&middot;&nbsp; ${daysText(search.days)}`;
}

function fillFiltersFromSearch() {
  typeSelect.value = search.type;
  if (search.autoOnly) {
    transmissionSelect.value = "Automatic";
  }
}

function showCars(result) {
  list.innerHTML = "";

  if (result.length === 0) {
    list.innerHTML = '<p class="muted">No car matches your filters. Try changing them.</p>';
  }

  result.forEach((car) => {
    list.appendChild(buildCard(car));
  });

  if (result.length === 1) {
    countText.textContent = "1 car available";
  } else {
    countText.textContent = result.length + " cars available";
  }

  noteText.textContent = "Showing " + result.length + " of " + cars.length + " vehicles. Prices exclude optional extras.";
  if (!search.age25) {
    noteText.textContent += " Some cars need a driver aged 25 or over.";
  }
}

function applyFilters() {
  let type = typeSelect.value;
  let maxPrice = parseFloat(budgetSelect.value);
  let transmission = transmissionSelect.value;

  let result = cars.filter((car) => {
    if (type !== "All vehicle types" && car.type !== type) {
      return false;
    }
    if (car.price > maxPrice) {
      return false;
    }
    if (transmission !== "Any transmission" && car.transmission !== transmission) {
      return false;
    }
    if (checkAc.checked && !car.ac) {
      return false;
    }
    if (checkGps.checked && !car.gps) {
      return false;
    }
    if (checkChild.checked && !car.childSeat) {
      return false;
    }
    if (!search.age25 && car.minAge > 21) {
      return false;
    }
    return true;
  });

  showCars(result);
}

filtersForm.addEventListener("submit", function (event) {
  event.preventDefault();
  applyFilters();
});

showRecap();
fillFiltersFromSearch();
applyFilters();
showUser();
