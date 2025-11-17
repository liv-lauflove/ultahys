// prompt awal
let input = prompt('halo yg lagi ultah, ni web khusus kubikin sendiri buat mafia rayap besi, sorry klu masi jelek n ga sesuai ekspetasimu, klu jawabanmu "gpp kok lip" pencet OK, klu jawabanmu "apa ni jelek kli" pencet cancel (kita musuhan). klu balik kesini lgi, pencet cancel aja');

let counter = 0;

// jika cancel di awal
if (input === null) {
    alert("parah kli pencet cancel brrti jelek ya.. gila ga nyangka se, kita musuhan ya bye");
} 
else {
    while (true) {

        counter++;

        if (counter === 1) {
            alert("halah boong");
        } 
        else if (counter === 2) {
            alert("ah yg bener kmu se, boong bgt jir");
        } 
        else if (counter === 3) {
            confirm("okedeh keknya emg bener gpp, mari lanjut yak ges, ini pencet ok ya trus nnti klu muncul lagi pencet cancel aja");
            // prompt("srius ok ni? (pencet OK atau Cancel)");
            // OK ditekan setelah alert ketiga → masuk sini
            window.location.href = "index.html";
            break;
        }

        // prompt lagi TANPA confirm
        // input = prompt("lanjut? (pencet OK atau Cancel)");

        // Cancel = stop
        if (input === null) {
            alert("parah pencet cancel berarti jelek ya, gila ga nyangka se, kita musuhan ya bye");
            break;
        }
    }
}

// CONFETTI ANIMASI
const confettiContainer = document.querySelector('#loginForm');
const showConfetti = () => {
  const confetti = document.createElement('div');
  confetti.textContent = '🎉';
  confetti.classList.add('confetti');
  confetti.style.left = Math.random() * innerWidth + 'px';
  confettiContainer.appendChild(confetti);

  setTimeout(() => {
    confetti.remove();
  }, 5000);
};

setInterval(() => {
  showConfetti();
}, 400);


// ------------------------END------------------------------------


const PASSWORD_BENAR = "yosetuabgtmen";

// ambil elemen DOM setelah HTML selesai dimuat
document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("loginForm");
    const passwordInput = document.getElementById("passwordInput");
    const errorMsg = document.getElementById("errorMsg");

    form.addEventListener("submit", function(event) {
        event.preventDefault();

        const input = passwordInput.value;

        if (input === PASSWORD_BENAR) {
            window.location.href = "awal.html"; // halaman tujuan
        } else {
            errorMsg.textContent = "Password salah, coba lagi!";
            passwordInput.value = "";
        }
    });
});
