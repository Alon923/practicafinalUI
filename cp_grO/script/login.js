(() => {
  const dialog = document.querySelector("#login-dialog");
  const form = document.querySelector("#login-form");
  const username = document.querySelector("#login-username");
  const errorMessage = document.querySelector("#login-error");
  const closeButton = document.querySelector("[data-login-close]");
  const registerButton = document.querySelector("[data-login-register]");
  const openButtons = document.querySelectorAll("[data-login-open]");

  if (!dialog || !form || !username || !errorMessage || !closeButton || !registerButton) return;

  let lastTrigger = null;

  openButtons.forEach((button) => {
    button.addEventListener("click", (event) => {
      event.preventDefault();
      lastTrigger = button;
      errorMessage.hidden = true;
      dialog.showModal();
      username.focus();
    });
  });

  closeButton.addEventListener("click", () => dialog.close());

  registerButton.addEventListener("click", () => {
    errorMessage.hidden = false;
  });

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });

  dialog.addEventListener("close", () => {
    errorMessage.hidden = true;
    if (lastTrigger) lastTrigger.focus();
  });

  form.addEventListener("input", () => {
    errorMessage.hidden = true;
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    errorMessage.hidden = false;
  });
})();
