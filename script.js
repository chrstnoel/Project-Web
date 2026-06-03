const rating = document.querySelectorAll(".star-btn");
const courseCards = document.querySelectorAll(".course-card");

rating.forEach((button) => {
  button.addEventListener("click", () => {
    const chosenRate = button.getAttribute("data-star");

    courseCards.forEach((card) => {
      const cardRating = parseFloat(card.getAttribute("data-rating"));

      if (chosenRate === "all") {
        card.style.display = "block";
      } else if (cardRating >= parseFloat(chosenRate)) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });
  });
});

// register form
const form_register = document.getElementById("form_register");

if (form_register) {
  form_register.addEventListener("submit", (event) => {
    event.preventDefault();
    const fullname = document.getElementById("fullname");
    const dob = document.getElementById("dob");
    const gender = document.getElementsByName("gender");
    const email = document.getElementById("email");
    const phone = document.getElementById("phone");
    const address = document.getElementById("address");
    const error = document.getElementById("error");
    let msg = [];
    if (fullname.value == "") {
      msg.push("Name must not be empty");
    }

    let today = new Date();
    let todayYear = today.getFullYear();

    let userDOB = new Date(dob.value);
    let userDOBYear = userDOB.getFullYear();
    if (userDOBYear >= todayYear) {
      msg.push("Year of birth must not be more or equals to this year");
    }

    for (let i = 0; i < gender.length; i++) {
      if (gender[i].checked == true) {
        break;
      }
      if (i == gender.length - 1) {
        msg.push("Gender must be chosen");
      }
    }

    if (email.value == "" || email.value.indexOf("@") == 0) {
      msg.push("Email format should be correct");
    }
    //not a number NaN
    if (phone.value == "" || isNaN(phone.value)) {
      msg.push("Phone must be numbers");
    }

    if (address.value == "" || address.value.length < 10) {
      msg.push("Address must be at least 10 characters");
    }

    error.innerHTML = msg.join("<br>");

    if (msg.length > 0) {
      error.innerHTML = msg.join("<br>");
    } else {
      window.location.href = "index.html";
    }
  });
}

// login form
const form_login = document.getElementById("form_login");

if (form_login) {
  form_login.addEventListener("submit", (event) => {
    event.preventDefault();
    const fullname = document.getElementById("fullname");

    const email = document.getElementById("email");

    const error = document.getElementById("error");
    let msg = [];
    if (fullname.value == "") {
      msg.push("Name must not be empty");
    }

    if (email.value == "" || email.value.indexOf("@") == 0) {
      msg.push("Email format should be correct");
    }

    error.innerHTML = msg.join("<br>");

    if (msg.length > 0) {
      error.innerHTML = msg.join("<br>");
    } else {
      window.location.href = "index.html";
    }
  });
}
