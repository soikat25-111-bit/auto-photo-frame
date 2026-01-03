const upload = document.getElementById("upload");
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const frameSelect = document.getElementById("frameSelect");

const OUTPUT_SIZE = 950;

const photo = new Image();
const frame = new Image();
frame.src = "frame1.png"; // default frame

// Upload photo
upload.addEventListener("change", (e) => {
  const reader = new FileReader();
  reader.onload = () => {
    photo.src = reader.result;
  };
  reader.readAsDataURL(e.target.files[0]);
});

photo.onload = drawCanvas;

// Change frame from dropdown
frameSelect.addEventListener("change", () => {
  frame.src = frameSelect.value;
  frame.onload = drawCanvas;
});

function drawCanvas() {
  canvas.width = OUTPUT_SIZE;
  canvas.height = OUTPUT_SIZE;
  ctx.clearRect(0, 0, OUTPUT_SIZE, OUTPUT_SIZE);

  if (!photo.src) return;

  const scale = Math.max(
    OUTPUT_SIZE / photo.width,
    OUTPUT_SIZE / photo.height
  );

  const x = (OUTPUT_SIZE - photo.width * scale) / 2;
  const y = (OUTPUT_SIZE - photo.height * scale) / 2;

  // Circle crop
  ctx.save();
  ctx.beginPath();
  ctx.arc(
    OUTPUT_SIZE / 2,
    OUTPUT_SIZE / 2,
    OUTPUT_SIZE / 2,
    0,
    Math.PI * 2
  );
  ctx.clip();

  ctx.drawImage(
    photo,
    x,
    y,
    photo.width * scale,
    photo.height * scale
  );

  ctx.restore();

  // Frame overlay
  ctx.drawImage(frame, 0, 0, OUTPUT_SIZE, OUTPUT_SIZE);
}

// Download image
function downloadImage() {
  const a = document.createElement("a");
  a.download = "round-photo-frame-950.png";
  a.href = canvas.toDataURL("image/png");
  a.click();
}
function drawCanvas() {
  canvas.width = OUTPUT_SIZE;
  canvas.height = OUTPUT_SIZE;
  ctx.clearRect(0, 0, OUTPUT_SIZE, OUTPUT_SIZE);

  if (!photo.src) return;

  // scale photo
  const scale = Math.max(
    OUTPUT_SIZE / photo.width,
    OUTPUT_SIZE / photo.height
  );
  const x = (OUTPUT_SIZE - photo.width * scale) / 2;
  const y = (OUTPUT_SIZE - photo.height * scale) / 2;

  // --- Circle clip for photo ---
  ctx.save();
  ctx.beginPath();
  ctx.arc(OUTPUT_SIZE / 2, OUTPUT_SIZE / 2, OUTPUT_SIZE / 2, 0, Math.PI * 2);
  ctx.clip();

  // --- Draw photo ---
  ctx.drawImage(photo, x, y, photo.width * scale, photo.height * scale);
  ctx.restore();

  // --- Draw frame ---
  // If Frame 2, draw first behind photo
  if (frameSelect.value === "frame2.png") {
    ctx.drawImage(frame, 0, 0, OUTPUT_SIZE, OUTPUT_SIZE); // behind photo
  } else {
    // For other frames, draw overlay
    ctx.drawImage(frame, 0, 0, OUTPUT_SIZE, OUTPUT_SIZE);
  }
}
