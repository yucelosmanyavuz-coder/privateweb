
// Şifre gösterme / gizleme
const passwordInput = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");

togglePassword.addEventListener("click", function () {

    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        togglePassword.textContent = "Gizle";
    } else {
        passwordInput.type = "password";
        togglePassword.textContent = "Göster";
    }

});


// Giriş formu
const loginForm = document.getElementById("loginForm");
const errorMessage = document.getElementById("errorMessage");

loginForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const password = passwordInput.value.trim();

    if (password === "") {
        errorMessage.textContent = "Lütfen şifrenizi girin.";
        return;
    }

    errorMessage.textContent =
        "Güvenli giriş sistemi henüz yapılandırılmadı.";

});
