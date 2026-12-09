const welcomeButton = document.getElementById("welcomeButton");
const colorButton = document.getElementById("colorButton");
const welcomeMessage = document.getElementById("welcomeMessage");

welcomeButton.addEventListener("click", function () {
  welcomeMessage.textContent = "أهلًا وسهلًا بكِ في صفحة بحث منصات التعلم الإلكتروني! نتمنى لكِ قراءة ممتعة.";
});

colorButton.addEventListener("click", function () {
  document.body.classList.toggle("alternate-background");
});
