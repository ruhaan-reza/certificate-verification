
const certificates = {
  "uc-9cf4b053-45fc-4bc5-acad": {
    id: "UC-9cf4b053-45fc-4bc5-acad-c3ff4f26b149",
    recipient: "Md Ruhaan Reza",
    course: "QC101 Quantum Computing & Intro to Quantum Machine Learning",
    instructor: "Kumaresan Ramanathan",
    date: "September 21, 2026",
    length: "12 total hours",
    reference: "0004",
    image: "/assets/qc101-certificate.png"
  }

  // Add more certificate records here.
};

const requestedId = decodeURIComponent(
  window.location.pathname.split("/").filter(Boolean).pop() || ""
).toLowerCase();

const certificate = certificates[requestedId];

const matches = Boolean(certificate);

document.getElementById("certificate-content").hidden = !matches;
document.getElementById("not-found").hidden = matches;

if (matches) {
  document.getElementById("certificate-image").src = certificate.image;
  document.title = `Certificate for ${certificate.recipient} | Verification`;

  const fields = {
    recipient: certificate.recipient,
    course: certificate.course,
    instructor: certificate.instructor,
    date: certificate.date,
    length: certificate.length,
    number: certificate.id,
    reference: certificate.reference
  };

  for (const [field, value] of Object.entries(fields)) {
    const element = document.getElementById(field);

    if (element) {
      element.textContent = value;
    }
  }
}
