// ===== Mobile Menu Toggle (used on every page) =====
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {
  navLinks.classList.toggle("open");
  menuToggle.classList.toggle("active");
  const isOpen = navLinks.classList.contains("open");
  menuToggle.setAttribute("aria-expanded", isOpen);
});

// ===== Contact Form (only on contact.html) =====
const form = document.getElementById("contactForm");

if (form) {
  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const subjectInput = document.getElementById("subject");
  const messageInput = document.getElementById("message");
  const charCount = document.getElementById("charCount");
  const submitBtn = document.getElementById("submitBtn");
  const successBox = document.getElementById("successBox");
  const successText = document.getElementById("successText");
  const sendAnother = document.getElementById("sendAnother");
  const MAX_CHARS = 500;

  // Show an error message under a field
  function showError(input, message) {
    document.getElementById(input.id + "Error").textContent = message;
    input.classList.add("input-error");
    input.classList.remove("input-success");
  }

  // Remove the error and mark the field as correct
  function showSuccess(input) {
    document.getElementById(input.id + "Error").textContent = "";
    input.classList.remove("input-error");
    input.classList.add("input-success");
  }

  // Check if the email has a valid format, e.g. name@domain.com
  function isValidEmail(email) {
    const pattern = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;
    return pattern.test(email);
  }

  // Each function checks one field and returns true or false
  function checkName() {
    const value = nameInput.value.trim();
    if (value === "") {
      showError(nameInput, "Please enter your name.");
      return false;
    }
    if (value.length < 3) {
      showError(nameInput, "Name must be at least 3 characters.");
      return false;
    }
    if (!/^[a-zA-Z\s]+$/.test(value)) {
      showError(nameInput, "Name can only contain letters and spaces.");
      return false;
    }
    showSuccess(nameInput);
    return true;
  }

  function checkEmail() {
    const value = emailInput.value.trim();
    if (value === "") {
      showError(emailInput, "Please enter your email address.");
      return false;
    }
    if (!isValidEmail(value)) {
      showError(emailInput, "Please enter a valid email, e.g. name@gmail.com");
      return false;
    }
    showSuccess(emailInput);
    return true;
  }

  function checkMessage() {
    const value = messageInput.value.trim();
    if (value === "") {
      showError(messageInput, "Please write a message.");
      return false;
    }
    if (value.length < 10) {
      showError(messageInput, "Message must be at least 10 characters.");
      return false;
    }
    showSuccess(messageInput);
    return true;
  }

  // Subject is optional, so it never blocks the form
  function checkSubject() {
    document.getElementById("subjectError").textContent = "";
    subjectInput.classList.remove("input-error");
    if (subjectInput.value.trim() !== "") {
      subjectInput.classList.add("input-success");
    } else {
      subjectInput.classList.remove("input-success");
    }
    return true;
  }

  // Check a field when the user leaves it (live validation)
  nameInput.addEventListener("blur", checkName);
  emailInput.addEventListener("blur", checkEmail);
  messageInput.addEventListener("blur", checkMessage);
  subjectInput.addEventListener("blur", checkSubject);

  // Clear the error while the user is fixing a field
  [nameInput, emailInput, subjectInput, messageInput].forEach(function (field) {
    field.addEventListener("input", function () {
      if (field.classList.contains("input-error")) {
        document.getElementById(field.id + "Error").textContent = "";
        field.classList.remove("input-error");
      }
    });
  });

  // Live character counter for the message
  function updateCounter() {
    const length = messageInput.value.length;
    charCount.textContent = length + " / " + MAX_CHARS;
    charCount.classList.toggle("near-limit", length > MAX_CHARS - 50);
  }
  messageInput.addEventListener("input", updateCounter);

  // Handle form submit
  form.addEventListener("submit", function (event) {
    event.preventDefault(); // stop the page from reloading

    // Run every check so all errors show at once
    const nameOk = checkName();
    const emailOk = checkEmail();
    const messageOk = checkMessage();
    checkSubject();

    if (!nameOk || !emailOk || !messageOk) {
      // Move the cursor to the first wrong field
      const firstError = form.querySelector(".input-error");
      if (firstError) {
        firstError.focus();
      }
      return;
    }

    // Show a short "sending" state (no real email service is connected)
    submitBtn.disabled = true;
    submitBtn.textContent = "Sending...";

    setTimeout(function () {
      const firstName = nameInput.value.trim().split(" ")[0];
      successText.textContent =
        "Thank you, " + firstName + "! Your message has been sent successfully. I will reply to " +
        emailInput.value.trim() + " soon.";

      form.hidden = true;
      successBox.hidden = false;

      // Reset the form for next time
      form.reset();
      updateCounter();
      form.querySelectorAll(".input-success").forEach(function (field) {
        field.classList.remove("input-success");
      });
      submitBtn.disabled = false;
      submitBtn.textContent = "Send Message";
    }, 1200);
  });

  // "Send Another Message" brings the form back
  sendAnother.addEventListener("click", function () {
    successBox.hidden = true;
    form.hidden = false;
    nameInput.focus();
  });
}
