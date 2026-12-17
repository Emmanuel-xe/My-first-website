
// ===================================
// 1. GET THE SELECTED SUBJECT
// ===================================

const urlParams = new URLSearchParams(window.location.search);

const selectedSubject = urlParams.get("subject");


// ===================================
// 2. SUBJECT NAMES
// ===================================

const subjectNames = {
    algebra: "Algebra",
    "applied-electricity": "Applied Electricity",
    english: "English Language",
    chemistry: "Chemistry",
    biology: "Biology",
    "basic-mechanics": "Basic Mechanics"
};


// ===================================
// 3. DISPLAY THE SUBJECT NAME
// ===================================

const subjectTitle = document.getElementById("subject-title");

if (subjectNames[selectedSubject]) {
    subjectTitle.textContent = subjectNames[selectedSubject] + " Quiz";
} else {
    subjectTitle.textContent = "Subject Not Selected";
}


// ===================================
// 4. DISPLAY THE QUESTION COUNT
// ===================================

const questionCount = document.getElementById("question-count");

if (questionCount) {
    questionCount.textContent = "Your quiz will appear here.";
}
