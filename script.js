let qrCode;

// Generate QR Code
function generateQR() {
  const text = document.getElementById("qrText").value.trim();

  const qrContainer = document.getElementById("qrContainer");
  const qrElement = document.getElementById("qrcode");
  const actions = document.querySelector(".actions");

  // Check input
  if (text === "") {
    alert("Please enter text or URL!");

    return;
  }

  // Remove previous QR
  qrElement.innerHTML = "";

  // Create QR Code
  qrCode = new QRCode(qrElement, {
    text: text,

    width: 200,

    height: 200,

    colorDark: "#000000",

    colorLight: "#ffffff",

    correctLevel: QRCode.CorrectLevel.H,
  });

  // Show QR section
  qrContainer.style.display = "block";

  // Show action buttons
  actions.style.display = "flex";
}

// Download QR Code
function downloadQR() {
  const qrElement = document.getElementById("qrcode");

  const image = qrElement.querySelector("img");

  if (!image) {
    alert("Please generate a QR Code first!");

    return;
  }

  const link = document.createElement("a");

  link.href = image.src;

  link.download = "my-qr-code.png";

  link.click();
}

// Clear QR Code
function clearQR() {
  document.getElementById("qrText").value = "";

  document.getElementById("qrcode").innerHTML = "";

  document.getElementById("qrContainer").style.display = "none";

  document.querySelector(".actions").style.display = "none";
}
