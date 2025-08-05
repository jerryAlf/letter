const message = `Aku ga tau kamu membaca pesan ini atau tidak.\nKalo memang iya, aku hanya ingin kau tahu,terkadang aku masih memikirkan dan merindukanmu.\n\nTernyata susah yaa...,berhenti komunikasi sama kamu.\nGa nyangka juga sesusah ini ngelupain kamu.\n\nMakasih ya untuk cerita yang sebentar itu.\nSayangnyaaa... kamu bukan orang yang tepat itu,ya?`;

function showLetter() {
  document.getElementById("introText").style.opacity = 0;
  document.querySelector(".btn").style.display = "none";

  setTimeout(() => {
    const letterBox = document.getElementById("letterBox");
    const typedText = document.getElementById("typedText");
    letterBox.style.display = "block";
    let i = 0;

    function typeWriter() {
      if (i < message.length) {
        typedText.innerHTML += message.charAt(i);
        i++;
        setTimeout(typeWriter, 30);
      }
    }

    typeWriter();
  }, 600);
}
