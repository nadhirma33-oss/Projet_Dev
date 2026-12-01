let bookings = loadBookings();
let messages = loadMessages();

let bookingsBody = document.querySelector("#bookings-body");
let messagesBody = document.querySelector("#messages-body");
let bookingsNote = document.querySelector("#bookings-note");
let messagesNote = document.querySelector("#messages-note");
let messagesCount = document.querySelector("#messages-count");
let searchBox = document.querySelector("#search-box");
let statusFilter = document.querySelector("#status-filter");
let exportButton = document.querySelector("#export-button");

let statTotal = document.querySelector("#stat-total");
let statPending = document.querySelector("#stat-pending");
let statUnread = document.querySelector("#stat-unread");

function badgeClass(status) {
  switch (status) {
    case "Confirmed":
      return "confirmed";
    case "Pending":
      return "pending";
    case "Completed":
      return "completed";
    case "New":
      return "new";
    case "Replied":
      return "replied";
    default:
      return "read";
  }
}

function addCell(row, text) {
  let cell = document.createElement("td");
  cell.textContent = text;
  row.appendChild(cell);
  return cell;
}

function addBadge(row, status) {
  let cell = document.createElement("td");
  let badge = document.createElement("span");
  badge.classList.add("badge");
  badge.classList.add(badgeClass(status));
  badge.textContent = status;
  cell.appendChild(badge);
  row.appendChild(cell);
}

function addLink(cell, html, action) {
  let link = document.createElement("a");
  link.href = "#";
  link.classList.add("red-link");
  link.style.marginRight = "14px";
  link.innerHTML = html;
  link.addEventListener("click", function (event) {
    event.preventDefault();
    action();
  });
  cell.appendChild(link);
}

function buildBookingRow(booking) {
  let row = document.createElement("tr");

  let idCell = addCell(row, booking.id);
  idCell.style.fontWeight = "bold";
  addCell(row, booking.customer);
  addCell(row, booking.phone);
  addCell(row, booking.car);
  addCell(row, booking.dates);
  addBadge(row, booking.status);

  let actionCell = document.createElement("td");
  row.appendChild(actionCell);

  addLink(actionCell, "View &rarr;", function () {
    alert(
      "Booking " + booking.id + "\n" +
      "Customer: " + booking.customer + "\n" +
      "Phone: " + booking.phone + "\n" +
      "Car: " + booking.car + "\n" +
      "Dates: " + booking.dates + "\n" +
      "Total: $" + booking.total + "\n" +
      "Status: " + booking.status
    );
  });

  if (booking.status === "Pending") {
    addLink(actionCell, "Approve", function () {
      booking.status = "Confirmed";
      saveBookings(bookings);
      showBookings();
    });
  }

  return row;
}

function showBookings() {
  let text = searchBox.value.trim();
  let status = statusFilter.value;

  let shown = bookings.filter((booking) => {
    if (status !== "All status" && booking.status !== status) {
      return false;
    }
    if (text !== "" && booking.id !== text && booking.customer !== text) {
      return false;
    }
    return true;
  });

  bookingsBody.innerHTML = "";

  for (let i = shown.length - 1; i >= 0; i--) {
    bookingsBody.appendChild(buildBookingRow(shown[i]));
  }

  bookingsNote.textContent = "Showing " + shown.length + " of " + bookings.length + " bookings";
  updateStats();
}

function buildMessageRow(message) {
  let row = document.createElement("tr");

  let nameCell = addCell(row, message.customer);
  nameCell.style.fontWeight = "bold";
  addCell(row, message.email);
  addCell(row, message.text);
  addBadge(row, message.status);

  let actionCell = document.createElement("td");
  row.appendChild(actionCell);

  addLink(actionCell, "Open &rarr;", function () {
    alert("From: " + message.customer + " (" + message.email + ")\n\n" + message.text);
    if (message.status === "New") {
      message.status = "Read";
      saveMessages(messages);
      showMessages();
    }
  });

  return row;
}

function showMessages() {
  messagesBody.innerHTML = "";

  for (let i = messages.length - 1; i >= 0; i--) {
    messagesBody.appendChild(buildMessageRow(messages[i]));
  }

  messagesNote.textContent = "Showing " + messages.length + " of " + messages.length + " messages";
  updateStats();
}

function updateStats() {
  let pending = bookings.filter((booking) => booking.status === "Pending");
  let unread = messages.filter((message) => message.status === "New");

  statTotal.textContent = bookings.length;
  statPending.textContent = pending.length;
  statUnread.textContent = unread.length;
  messagesCount.innerHTML = unread.length + " new &middot; " + messages.length + " total";
}

searchBox.addEventListener("input", showBookings);
statusFilter.addEventListener("input", showBookings);

exportButton.addEventListener("click", function (event) {
  event.preventDefault();
  console.log(JSON.stringify(bookings));
  alert("Bookings exported to the browser console (press F12 to see them).");
});

showBookings();
showMessages();
showUser();
