let treatments = JSON.parse(localStorage.getItem("treatments")) || [];

const list = document.getElementById("list");
const addBtn = document.getElementById("addBtn");

addBtn.onclick = addTreatment;
render();

function addTreatment() {
  const patient = document.getElementById("patient").value.trim();
  const medicine = document.getElementById("medicine").value.trim();
  const time = document.getElementById("time").value;
  const imageInput = document.getElementById("image");

  if (!patient⠵⠞⠟⠟⠞⠟⠵⠟⠵⠟⠵⠟⠺!time || imageInput.files.length === 0) {
    alert("⚠️ يوجد نقص في الحقول");
    return;
  }

  const reader = new FileReader();
  reader.onload = function () {
    const treatment = {
      id: Date.now(),
      patient,
      medicine,
      time,
      image: reader.result
    };

    treatments.push(treatment);
    localStorage.setItem("treatments", JSON.stringify(treatments));
    scheduleNotification(treatment);
    render();
  };

  reader.readAsDataURL(imageInput.files[0]);

  document.getElementById("patient").value = "";
  document.getElementById("medicine").value = "";
  document.getElementById("time").value = "";
  imageInput.value = "";
}

function render() {
  list.innerHTML = "";
  treatments.forEach(t => {
    const div = document.createElement("div");
    div.className = "card";
    div.innerHTML = `
      <p>👤 <b>${t.patient}</b></p>
      <p>💊 ${t.medicine}</p>
      <p>⏰ ${t.time}</p>
      <img src="${t.image}">
    `;
    list.appendChild(div);
  });
}

function scheduleNotification(t) {
  const [h, m] = t.time.split(":");
  const now = new Date();
  const target = new Date();
  target.setHours(h, m, 0);

  if (target < now) target.setDate(target.getDate() + 1);

  const delay = target - now;

  setTimeout(() => {
    alert(`🔔 تنبيه\nالمريض: ${t.patient}\nالدواء: ${t.medicine}`);
  }, delay);
}