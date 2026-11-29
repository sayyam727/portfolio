// ===== Mobile Menu Toggle =====
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {
  navLinks.classList.toggle("open");
  menuToggle.classList.toggle("active");
  const isOpen = navLinks.classList.contains("open");
  menuToggle.setAttribute("aria-expanded", isOpen);
});

// Close the menu when a link is clicked (on mobile)
navLinks.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () {
    navLinks.classList.remove("open");
    menuToggle.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", false);
  });
});

// ===== Contact Form Validation =====
const form = document.getElementById("contactForm");
const successMsg = document.getElementById("formSuccess");

// Show an error message under a field
function showError(input, message) {
  const errorBox = document.getElementById(input.id + "Error");
  errorBox.textContent = message;
  input.classList.add("input-error");
  input.classList.remove("input-success");
}

// Remove the error and mark the field as correct
function showSuccess(input) {
  const errorBox = document.getElementById(input.id + "Error");
  errorBox.textContent = "";
  input.classList.remove("input-error");
  input.classList.add("input-success");
}

// Check if email has a valid format
function isValidEmail(email) {
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return pattern.test(email);
}

// Validate all fields and return true if everything is correct
function validateForm() {
  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const subject = document.getElementById("subject");
  const message = document.getElementById("message");
  let isValid = true;

  // Name: required, at least 3 letters, only letters and spaces
  const nameValue = name.value.trim();
  if (nameValue === "") {
    showError(name, "Name is required.");
    isValid = false;
  } else if (nameValue.length < 3) {
    showError(name, "Name must be at least 3 characters.");
    isValid = false;
  } else if (!/^[a-zA-Z\s]+$/.test(nameValue)) {
    showError(name, "Name can only contain letters and spaces.");
    isValid = false;
  } else {
    showSuccess(name);
  }

  // Email: required and valid format
  const emailValue = email.value.trim();
  if (emailValue === "") {
    showError(email, "Email is required.");
    isValid = false;
  } else if (!isValidEmail(emailValue)) {
    showError(email, "Please enter a valid email address.");
    isValid = false;
  } else {
    showSuccess(email);
  }

  // Subject: required
  if (subject.value.trim() === "") {
    showError(subject, "Subject is required.");
    isValid = false;
  } else {
    showSuccess(subject);
  }

  // Message: required, at least 10 characters
  const messageValue = message.value.trim();
  if (messageValue === "") {
    showError(message, "Message is required.");
    isValid = false;
  } else if (messageValue.length < 10) {
    showError(message, "Message must be at least 10 characters.");
    isValid = false;
  } else {
    showSuccess(message);
  }

  return isValid;
}

form.addEventListener("submit", function (event) {
  event.preventDefault(); // stop the page from reloading
  successMsg.textContent = "";

  if (validateForm()) {
    const name = document.getElementById("name").value.trim();
    successMsg.textContent = "Thank you, " + name + "! Your message has been sent successfully.";
    form.reset();

    // Remove green borders after reset
    form.querySelectorAll("input, textarea").forEach(function (field) {
      field.classList.remove("input-success");
    });
  }
});

// Clear the error as soon as the user starts typing again
form.querySelectorAll("input, textarea").forEach(function (field) {
  field.addEventListener("input", function () {
    if (field.classList.contains("input-error")) {
      document.getElementById(field.id + "Error").textContent = "";
      field.classList.remove("input-error");
    }
  });
});
