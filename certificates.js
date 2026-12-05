const certificate = {
  id: "UC-9cf4b053-45fc-4bc5-acad-c3ff4f26b149",
  recipient: "Md Ruhaan Reza",
  course: "QC101 Quantum Computing & Intro to Quantum Machine Learning",
  instructor: "Kumaresan Ramanathan",
  date: "September 21, 2026",
  length: "12 total hours",
  reference: "0004",
  image: "/assets/qc101-certificate.png"
};

const requestedId = decodeURIComponent(window.location.pathname.split("/").filter(Boolean).pop() || "");
const matches = requestedId.toLowerCase() === certificate.id.toLowerCase();

document.getElementById("certificate-content").hidden = !matches;
document.getElementById("not-found").hidden = matches;

if (matches) {
  document.title = `Certificate for ${certificate.recipient} | Verification`;
  for (const [field, value] of Object.entries({
    recipient: certificate.recipient,
    course: certificate.course,
    instructor: certificate.instructor,
    date: certificate.date,
    length: certificate.length,
    number: certificate.id,
    reference: certificate.reference
  })) {
    document.getElementById(field).textContent = value;
  }
}
