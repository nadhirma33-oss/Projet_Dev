let form = document.querySelector("#search-form");
let datesBox = document.querySelector("#dates");
let datesSummary = document.querySelector("#dates-summary");
let pickupBox = document.querySelector("#pickup-box");
let returnBox = document.querySelector("#return-box");
let pickupTime = document.querySelector("#pickup-time");
let returnTime = document.querySelector("#return-time");
let durationText = document.querySelector("#duration");
let confirmButton = document.querySelector("#confirm-dates");
let featured = document.querySelector("#featured-cars");

let start = 27;
let end = 28;
let dayElements = [];
let dayNumbers = [];

function dayLabel(number) {
  if (number <= 30) {
    return number + " Nov";
  }
  return (number - 30) + " Dec";
}

function collectDays() {
  let months = document.querySelectorAll(".month");

  months.forEach((month, monthIndex) => {
    let monthDays = month.querySelectorAll(".day:not(.past)");

    monthDays.forEach((day) => {
      let number = parseFloat(day.textContent);
      if (monthIndex === 1) {
        number = number + 30;
      }
      dayElements.push(day);
      dayNumbers.push(number);

      day.addEventListener("click", function () {
        chooseDay(number);
      });
    });
  });
}

function chooseDay(number) {
  if (start === 0 || end !== 0) {
    start = number;
    end = 0;
  } else if (number > start) {
    end = number;
  } else {
    start = number;
  }
  refreshCalendar();
}

function refreshCalendar() {
  for (let i = 0; i < dayElements.length; i++) {
    let day = dayElements[i];
    let number = dayNumbers[i];

    day.classList.remove("selected");
    day.classList.remove("range");

    if (number === start || number === end) {
      day.classList.add("selected");
    } else if (end !== 0 && number > start && number < end) {
      day.classList.add("range");
    }
  }
  updateLabels();
}

function updateLabels() {
  pickupBox.textContent = dayLabel(start) + ", " + pickupTime.value;

  if (end === 0) {
    returnBox.textContent = "Select date";
    durationText.textContent = "Choose a return date";
  } else {
    returnBox.textContent = dayLabel(end) + ", " + returnTime.value;
    durationText.innerHTML = "Duration <b>" + daysText(end - start) + "</b>";
  }
}

function saveSearch() {
  let search = {
    pickupPlace: document.querySelector("#pickup-place").value,
    returnPlace: document.querySelector("#return-place").value,
    startLabel: dayLabel(start),
    endLabel: dayLabel(end),
    pickupTime: pickupTime.value,
    returnTime: returnTime.value,
    days: end - start,
    type: document.querySelector("#vehicle-type").value,
    age25: document.querySelector("#check-age").checked,
    autoOnly: document.querySelector("#check-auto").checked
  };
  localStorage.setItem("search", JSON.stringify(search));
}

datesSummary.addEventListener("click", function () {
  datesBox.classList.add("open");
});

confirmButton.addEventListener("click", function () {
  datesBox.classList.remove("open");
});

pickupTime.addEventListener("input", updateLabels);
returnTime.addEventListener("input", updateLabels);

form.addEventListener("submit", function (event) {
  if (end === 0) {
    event.preventDefault();
    alert("Please choose your return date in the calendar.");
    return;
  }
  saveSearch();
});

for (let i = 0; i < 3; i++) {
  featured.appendChild(buildCard(cars[i]));
}
collectDays();
refreshCalendar();
showUser();
