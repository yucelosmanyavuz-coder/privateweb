
// ŞİFRE
const correctPassword = "27062026";

// MEKTUP İÇERİĞİ
const message = `
İlk gün konserde gözlerine baktığım andan beri sana karşı aşktan öte duygular besledim her geçen gün bu duyguların yoğunluğu daha da arttı normalde taviz vermiceğim hareketler bile sende olunca daha da bağladı beni sana ne yaşarsak yaşayalım hiçbir gün artmayı bırakmadı hislerim bana bu dünyada mutluluğun farklı bir seviyesini yaşattın bunun için çok teşekkür ederim bir tek o da değil nefes aldırdığın için yanımda olduğun için beni desteklediğin bana inandığın bana şeffaf ve dürüst olduğun için ve daha sayamadığım onlarca özelliğin için ayrı ayrı çok teşekkür ederim yaptığım hatalar için de çok ama çok özür dilerim bu hayatta senin mutluluğun her daim 1. sıradaydı ben olıyım yada olmıyım bu hep böyle de olucak. yine sana yazmaya doyamadığım anlardan birindeyim ama senin için bu veda mektubunu burda bitiriyorum kendine çok ama çok iyi bak mutluluğunu sağlığını koru ve hayatı doyasıya yaşa 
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
