const toast = document.getElementById("toast");
const toastMessage = document.getElementById("toast-message");
const toastClose = document.getElementById("toast-close");

const showToast = (message) => {
  toastMessage.textContent = message;
  toast.showModal();
};

const googleLoginButton = document.getElementById("google-login");
const googleSignupButton = document.getElementById("google-signup");
const emailForm = document.getElementById("email-form");

googleLoginButton.addEventListener("click", () => {
  showToast("Google 계정으로 로그인하는 흐름을 시작합니다. (데모)");
});

googleSignupButton.addEventListener("click", () => {
  showToast("Google 계정으로 회원가입하는 흐름을 시작합니다. (데모)");
});

emailForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(emailForm);
  const email = formData.get("email");
  showToast(`${email} 주소로 로그인/회원가입을 진행합니다. (데모)`);
});

toastClose.addEventListener("click", () => {
  toast.close();
});
