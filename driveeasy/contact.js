let form = document.querySelector("#form-contact");
let message = document.querySelector("#contact-message");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  let first = document.querySelector("#first").value.trim();
  let last = document.querySelector("#last").value.trim();
  let email = document.querySelector("#email").value.trim();
  let text = document.querySelector("#message").value.trim();

  if (first === "" || last === "" || text === "") {
    message.textContent = "Please fill in your name and your message.";
    message.style.color = "red";
    return;
  }

  let list = loadMessages();
  list.push({
    customer: first + " " + last,
    email: email,
    text: text,
    status: "New"
  });
  saveMessages(list);

  form.reset();
  message.textContent = "Thank you! Your message was sent. We usually reply the same day.";
  message.style.color = "green";
});

showUser();
