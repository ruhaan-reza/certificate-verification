const certificates = {
  "uc-9cf4b053-45fc-4bc5-acad": {
    id: "UC-9cf4b053-45fc-4bc5-acad-c3ff4f26b149",
    recipient: "Md Ruhaan Reza",
    course: "QC101 Quantum Computing & Intro to Quantum Machine Learning",
    instructor: "Kumaresan Ramanathan",
    date: "September 21, 2026",
    length: "12 total hours",
    reference: "0004",
    image: "/assets/ruhaan.jpeg"
  },

  "uc-7a21b453-91fc-4bc5": {
    id: "UC-7a21b453-91fc-4bc5",
    recipient: "Md Ruhaan Reza",
    course: "QC101 Quantum Computing & Intro to Quantum Machine Learning",
    instructor: "Kumaresan Ramanathan",
    date: "September 21, 2026",
    length: "12 total hours",
    reference: "0004",
    image: "/assets/ruhaan.jpeg"
  },

  "uc-8b32c564-72ad-4cd6": {
    id: "UC-8b32c564-72ad-4cd6",
    recipient: "Umar Ahmad Khan",
    course: "QC101 Quantum Computing & Intro to Quantum Machine Learning",
    instructor: "Kumaresan Ramanathan",
    date: "September 21, 2026",
    length: "12 total hours",
    reference: "0005",
    image: "/assets/umar.jpeg"
  },

  "uc-9c43d675-63be-4de7": {
    id: "UC-9c43d675-63be-4de7",
    recipient: "Nikhil Panjiyar",
    course: "QC101 Quantum Computing & Intro to Quantum Machine Learning",
    instructor: "Kumaresan Ramanathan",
    date: "September 21, 2026",
    length: "12 total hours",
    reference: "0008",
    image: "/assets/nikhil.jpeg"
  },

  "uc-5e65f897-41da-4af9": {
    id: "UC-5e65f897-41da-4af9",
    recipient: "Binayabhusan sahoo",
    course: "QC101 Quantum Computing & Intro to Quantum Machine Learning",
    instructor: "Kumaresan Ramanathan",
    date: "September 21, 2026",
    length: "12 total hours",
    reference: "0009",
    image: "/assets/binaya.jpeg"
  }
};

function formatNumericDate(dateStr) {
  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  const month = String(parsed.getMonth() + 1).padStart(2, "0");
  const day = String(parsed.getDate()).padStart(2, "0");
  const year = parsed.getFullYear();
  return `${month}/${day}/${year}`;
}

function getInitials(fullName) {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

const requestedId = decodeURIComponent(
  window.location.pathname.split("/").filter(Boolean).pop() || ""
).toLowerCase();

const certificate = certificates[requestedId];
const matches = Boolean(certificate);

document.getElementById("certificate-content").hidden = !matches;
document.getElementById("not-found").hidden = matches;

if (matches) {
  document.getElementById("certificate-image").src = certificate.image;
  document.title = `Certificate of Completion | Udemy`;

  const fields = {
    "verify-recipient": certificate.recipient,
    "verify-course": certificate.course,
    "verify-date": formatNumericDate(certificate.date),
    "verify-instructor": certificate.instructor,
    "recipient-name": certificate.recipient,
    "recipient-initials": getInitials(certificate.recipient)
  };

  for (const [field, value] of Object.entries(fields)) {
    const element = document.getElementById(field);
    if (element) {
      element.textContent = value;
    }
  }
}
