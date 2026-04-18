const slider = document.querySelector(".icons");
let isDown = false;
let startX;
let scrollLeft;
let autoScrollTimer;

// الحركة التلقائية (بطيئة جداً)
autoScrollTimer = setInterval(() => {
  if (!isDown) {
    slider.scrollLeft += 1;
    if (slider.scrollLeft >= slider.scrollWidth - slider.clientWidth) {
      slider.scrollLeft = 0;
    }
  }
}, 100);

slider.addEventListener("mousedown", (e) => {
  isDown = true;
  clearInterval(autoScrollTimer); // إيقاف نهائي
  startX = e.pageX - slider.offsetLeft;
  scrollLeft = slider.scrollLeft;
  slider.style.scrollBehavior = "auto"; // عشان ميبقاش فيه تأخير (Lag) وأنت بتسحب
});

slider.addEventListener("mouseleave", () => {
  isDown = false;
});

slider.addEventListener("mouseup", () => {
  isDown = false;
});

slider.addEventListener("mousemove", (e) => {
  if (!isDown) return;
  e.preventDefault(); // بيمنع أي "تعليق" أو سلكت بيعمله المتصفح

  const x = e.pageX - slider.offsetLeft;
  // الـ (walk) هي المسافة، لو عايزها أسرع اضرب في رقم أكبر من 1
  const walk = (x - startX) * 1.5;
  slider.scrollLeft = scrollLeft - walk;
});
function table(src, title) {
  let table = document.createElement("table");
  let tr = document.createElement("tr");
  let td = document.createElement("td");
  let span = document.createElement("span");
  let tit = document.createTextNode(title);
  let tr1 = document.createElement("tr");
  let td1 = document.createElement("td");
  let img = document.createElement("img");
  img.src = src;
  td1.className = "table-title";
  span.appendChild(tit);
  td.appendChild(img);
  tr.appendChild(td);
  table.appendChild(tr);
  td1.appendChild(span);
  tr1.appendChild(td1);
  table.appendChild(tr1);
  return document.getElementById("ma").appendChild(table);
}
function bm() {
  table("bmw.png", "bmw a360");
}
function skoda() {
  table("skoda.png", "skoda octavia A5");
}
function seat() {
  table("seat.png", "Seat");
}
function hon() {
  table("hon.png", "Honda");
}
function nis() {
  table("nis.png", "Nissan");
}
function opel() {
  table("opel.png", "Opel");
}
function as() {
  table("as.png", "aspransa");
}
function mar() {
  table("mar.png", "Marsids");
}
function od() {
  table("od.png", "Audi");
}
function ford() {
  table("ford.png", "Ford");
}
function gmc() {
  table("gmc.png", "GMC");
}
function ch() {
  table("ch.png", "Chevrolet");
}
function hy() {
  table("hy.png", "Hyundai");
}
function kia() {
  table("kia.png", "Kia");
}
function jeep() {
  table("jeep.png", "Jeep");
}
function mg() {
  table("mg.png", "MG");
}
function mits() {
  table("mits.png", "Mitsubishi");
}
function suz() {
  table("suz.png", "Suzuki");
}
function ty() {
  table("ty.png", "Toyota");
}
function cars() {
  bm();
  skoda();
  seat();
  hon();
  nis();
  opel();
  as();
  mar();
  od();
  ford();
  gmc();
  ch();
  hy();
  kia();
  jeep();
  mg();
  mits();
  suz();
  ty();
}
function home() {
  cars();
}
home();
document.getElementById("bm").addEventListener("click", function () {
  document.getElementById("ma").innerHTML = "";
  bm();
});
document.getElementById("skoda").addEventListener("click", function () {
  document.getElementById("ma").innerHTML = "";
  skoda();
});
document.getElementById("seat").addEventListener("click", function () {
  document.getElementById("ma").innerHTML = "";
  seat();
});
document.getElementById("hon").addEventListener("click", function () {
  document.getElementById("ma").innerHTML = "";
  hon();
});
document.getElementById("nis").addEventListener("click", function () {
  document.getElementById("ma").innerHTML = "";
  nis();
});
document.getElementById("opel").addEventListener("click", function () {
  document.getElementById("ma").innerHTML = "";
  opel();
});
document.getElementById("as").addEventListener("click", function () {
  document.getElementById("ma").innerHTML = "";
  as();
});
document.getElementById("mar").addEventListener("click", function () {
  document.getElementById("ma").innerHTML = "";
  mar();
});
document.getElementById("od").addEventListener("click", function () {
  document.getElementById("ma").innerHTML = "";
  od();
});
document.getElementById("ford").addEventListener("click", function () {
  document.getElementById("ma").innerHTML = "";
  ford();
});
document.getElementById("gmc").addEventListener("click", function () {
  document.getElementById("ma").innerHTML = "";
  gmc();
});
document.getElementById("ch").addEventListener("click", function () {
  document.getElementById("ma").innerHTML = "";
  ch();
});
document.getElementById("hy").addEventListener("click", function () {
  document.getElementById("ma").innerHTML = "";
  hy();
});
document.getElementById("kia").addEventListener("click", function () {
  document.getElementById("ma").innerHTML = "";
  kia();
});
document.getElementById("jeep").addEventListener("click", function () {
  document.getElementById("ma").innerHTML = "";
  jeep();
});
document.getElementById("mg").addEventListener("click", function () {
  document.getElementById("ma").innerHTML = "";
  mg();
});
document.getElementById("mits").addEventListener("click", function () {
  document.getElementById("ma").innerHTML = "";
  mits();
});
document.getElementById("suz").addEventListener("click", function () {
  document.getElementById("ma").innerHTML = "";
  suz();
});
document.getElementById("ty").addEventListener("click", function () {
  document.getElementById("ma").innerHTML = "";
  ty();
});
document.getElementById("home").addEventListener("click", function () {
  document.getElementById("ma").innerHTML = "";
  home();
});
const textElement = document.getElementById("typing-text");
const phrase = "دليلك الشامل للسيارات والموتوسيكلات";
let i = 0;
let isDeleting = false;

function playTyping() {
  const currentDisplay = phrase.substring(0, i);
  textElement.innerText = currentDisplay;

  let typeSpeed = isDeleting ? 50 : 150; // المسح أسرع من الكتابة

  if (!isDeleting && i === phrase.length) {
    // لو خلص كتابة، استنى ثانيتين وبعدين ابدأ امسح
    typeSpeed = 2000;
    isDeleting = true;
  } else if (isDeleting && i === 0) {
    // لو خلص مسح، استنى نص ثانية وابدأ اكتب تاني
    isDeleting = false;
    typeSpeed = 500;
  }

  i = isDeleting ? i - 1 : i + 1;
  setTimeout(playTyping, typeSpeed);
}

// تشغيل الفنكشن أول ما الصفحة تفتح
playTyping();
document.getElementById("cars").addEventListener("click", function () {
  document.getElementById("ma").innerHTML = "";
  cars();
});
document.getElementById("motor").addEventListener("click", function () {
  document.getElementById("ma").innerHTML = "<div class='coming'><span>soon...</span></div>";
});