const forgotPasswordLink = document.querySelector("#forgot-password-link");
const forgotPasswordDialog = document.querySelector("#forgot-password-dialog");
const closeDialogButton = document.querySelector(".dialog-close");

forgotPasswordLink.addEventListener("click", (event) => {
  event.preventDefault();
  forgotPasswordDialog.showModal();
});

closeDialogButton.addEventListener("click", () => {
  forgotPasswordDialog.close();
});
