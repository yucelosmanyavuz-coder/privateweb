
// ŞİFRE
const correctPassword = "27062026";

// MEKTUP
const message = `
İlk gün konserde gözlerine baktığım andan beri sana karşı aşktan öte duygular besledim. Her geçen gün bu duyguların yoğunluğu daha da arttı. Normalde taviz vermeyeceğim hareketler bile sende olunca daha da bağladı beni sana. Ne yaşarsak yaşayalım, hiçbir gün artmayı bırakmadı hislerim. Bana bu dünyada mutluluğun farklı bir seviyesini yaşattın. Bunun için çok teşekkür ederim. Bir tek o da değil: Nefes aldırdığın için, yanımda olduğun için, beni desteklediğin, bana inandığın, bana şeffaf ve dürüst olduğun için ve daha sayamadığım onlarca özelliğin için ayrı ayrı çok teşekkür ederim. Yaptığım hatalar için de çok ama çok özür dilerim. Bu hayatta senin mutluluğun her daim birinci sıradaydı. Ben olayım ya da olmayayım, bu hep böyle de olacak. Yine sana yazmaya doyamadığım anlardan birindeyim ama senin için bu veda mektubumu burada bitiriyorum. Kendine çok ama çok iyi bak. Mutluluğunu, sağlığını koru ve hayatını doyasıya yaşa.

           -Seni her zaman çok seven adam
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

// DAKTİLO AYARLARI
const typingSpeed = 50;
let typingTimer = null;

// ŞİFRE KONTROLÜ
loginForm.addEventListener("submit", function(event) {
    event.preventDefault();

    if (passwordInput.value === correctPassword) {
        loginSection.hidden = true;
        welcomeSection.hidden = false;
        errorMessage.textContent = "";
    } else {
        errorMessage.textContent = "Şifre yanlış. Tekrar dene.";
        passwordInput.value = "";
        passwordInput.focus();
    }
});

// DAKTİLO EFEKTİ
function typeWriter(text, element, speed) {
    let index = 0;

    element.textContent = "";

    function writeCharacter() {
        if (index < text.length) {
            element.textContent += text.charAt(index);
            index++;
            typingTimer = setTimeout(writeCharacter, speed);
        }
    }

    writeCharacter();
}

// MEKTUBU AÇ
openLetterButton.addEventListener("click", function() {
    welcomeSection.hidden = true;
    letterSection.hidden = false;

    clearTimeout(typingTimer);
    typeWriter(message, privateMessage, typingSpeed);
});