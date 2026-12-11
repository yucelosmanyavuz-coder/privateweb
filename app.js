
// ŞİFRE VE MESAJ AYARLARI
const correctPassword = "27062026";

const message = `Buraya göstermek istediğin mesajı yaz.`;

// HTML elemanları
const loginForm = document.getElementById("loginForm");
const passwordInput = document.getElementById("password");
const errorMessage = document.getElementById("errorMessage");

const loginSection = document.getElementById("loginSection");
const messageSection = document.getElementById("messageSection");
const privateMessage = document.getElementById("privateMessage");

// Şifre kontrolü
loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const enteredPassword = passwordInput.value;

    if (enteredPassword === correctPassword) {
        errorMessage.textContent = "";

        loginSection.hidden = true;
        messageSection.hidden = false;

        privateMessage.textContent = message;
    } else {
        errorMessage.textContent = "Şifre yanlış. Tekrar dene.";
        passwordInput.value = "";
        passwordInput.focus();
    }
});
