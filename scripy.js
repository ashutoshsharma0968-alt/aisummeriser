const dropZone = document.getElementById("dropZone");
const fileInput = document.getElementById("fileInput");
const fileName = document.getElementById("fileName");
const progress = document.getElementById("progress");

// Drag-drop
dropZone.onclick = () => fileInput.click();

dropZone.ondragover = (e) => {
  e.preventDefault();
  dropZone.classList.add("dragover");
};

dropZone.ondrop = (e) => {
  e.preventDefault();
  fileInput.files = e.dataTransfer.files;
  dropZone.classList.remove("dragover");
  showFile();
};

fileInput.onchange = showFile;

function showFile() {
  fileName.innerText = "📄 " + fileInput.files[0].name;
  toast("File uploaded!");
}

// Theme
function toggleTheme() {
  document.body.classList.toggle("dark");
  document.body.classList.toggle("light");
}

// Fake AI progress + typing
async function processFile() {
  progress.style.width = "0%";

  for (let i = 0; i <= 100; i += 10) {
    progress.style.width = i + "%";
    await delay(100);
  }

  let summary = [
    "AI detected key concepts",
    "Important points extracted",
    "Summary generated successfully"
  ];

  typeSummary(summary);
}

// Typing effect
async function typeSummary(points) {
  const list = document.getElementById("summaryList");
  list.innerHTML = "";

  for (let p of points) {
    let li = document.createElement("li");
    list.appendChild(li);

    for (let i = 0; i < p.length; i++) {
      li.innerHTML += p[i];
      await delay(20);
    }
  }

  toast("Summary ready!");
}

// Copy
function copySummary() {
  const text = document.getElementById("summaryList").innerText;
  navigator.clipboard.writeText(text);
  toast("Copied!");
}

// Clear
function clearFile() {
  fileInput.value = "";
  fileName.innerText = "";
  document.getElementById("summaryList").innerHTML = "";
  progress.style.width = "0%";
  toast("Cleared!");
}

// Toast
function toast(msg) {
  const t = document.getElementById("toast");
  t.innerText = msg;
  t.className = "show";
  setTimeout(() => t.className = "", 2000);
}

function delay(ms) {
  return new Promise(res => setTimeout(res, ms));
}