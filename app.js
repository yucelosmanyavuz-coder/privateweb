
// ŞİFRE
const correctPassword = "27062026";

// MEKTUP İÇERİĞİ
const message = `
Buraya mektubunu yazacaksın.

Söylemek istediğin her şeyi burada paragraflar
hâlinde anlatabilirsin.
`;

// EKRANLAR
const loginSection = document.getElementById("loginSection");
const welcomeSection = document.getElementById("welcomeSection");
const letterSection = document.getElementById("letterSection");

// GİRİŞ ALANLARI
const loginForm = document.getElementById("loginForm");
const passwordInput = document.getElementById("password");
const errorMessage = document.getElementById("errorMessage");

// MEKTUP ALANLARI
const openLetterButton = document.getElementById("openLetter");
const privateMessage = document.getElementById("privateMessage");

// ŞİFRE KONTROLÜ
loginForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const enteredPassword = passwordInput.value;

    if (enteredPassword === correctPassword) {
        loginSection.hidden = true;
        welcomeSection.hidden = false;
        errorMessage.textContent = "";
    } else {
        errorMessage.textContent = "Şifre yanlış. Tekrar dene.";
        passwordInput.value = "";
    }
});

// MEKTUBU AÇ
openLetterButton.addEventListener("click", function() {
    welcomeSection.hidden = true;
    letterSection.hidden = false;

    privateMessage.textContent = message;
});
