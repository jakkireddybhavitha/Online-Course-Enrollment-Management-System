// 1. Array of Objects Creation
const enrollments = [
    { studentName: "Arun", rollNumber: "101", courseName: "JavaScript", department: "CSE", status: "Enrolled" },
    { studentName: "Priya", rollNumber: "102", courseName: "React JS", department: "CSE", status: "Enrolled" },
    { studentName: "Kumar", rollNumber: "103", courseName: "JavaScript", department: "CSE", status: "Pending" },
    { studentName: "Divya", rollNumber: "104", courseName: "Python", department: "IT", status: "Enrolled" },
    { studentName: "Ravi", rollNumber: "105", courseName: "Python", department: "IT", status: "Enrolled" }
];

// 2. filter() - Retrieve students from the CSE department
const cseStudents = enrollments.filter(
    student => student.department === "CSE"
);
console.log("CSE Students:", cseStudents);

// 3. map() - Get names of students taking JavaScript
const javaScriptStudents = enrollments
    .filter(student => student.courseName === "JavaScript")
    .map(student => student.studentName);
console.log("JavaScript Students:", javaScriptStudents);

// 4. reduce() - Count enrolled students taking JavaScript
const totalJavaScriptEnrolled = enrollments.reduce(
    (count, student) => {
        if (student.courseName === "JavaScript" && student.status === "Enrolled") {
            return count + 1;
        }
        return count;
    },
    0
);
console.log("Total Enrolled in JavaScript:", totalJavaScriptEnrolled);

// 5. Dynamically display records when the department changes
function displayStudents() {
    const selectedDepartment = document.getElementById("department").value;

    const filteredStudents = enrollments.filter(student =>
        selectedDepartment === "All" || student.department === selectedDepartment
    );

    const records = document.getElementById("studentRecords");
    records.innerHTML = "";

    if (filteredStudents.length === 0) {
        records.textContent = "No students found.";
    } else {
        filteredStudents.forEach(student => {
            records.innerHTML += `
                <div class="student">
                    <strong>Name:</strong> ${student.studentName}<br>
                    <strong>Roll Number:</strong> ${student.rollNumber}<br>
                    <strong>Course:</strong> ${student.courseName}<br>
                    <strong>Department:</strong> ${student.department}<br>
                    <strong>Status:</strong> ${student.status}
                </div>
            `;
        });
    }

    // Display names of JavaScript students in the selected department
    const courseNames = filteredStudents
        .filter(student => student.courseName === "JavaScript")
        .map(student => student.studentName);

    document.getElementById("courseStudents").textContent =
        "JavaScript Students: " + (courseNames.length ? courseNames.join(", ") : "None");

    // Count only students whose JavaScript enrollment status is Enrolled
    const enrolledCount = filteredStudents.reduce((count, student) => {
        if (student.courseName === "JavaScript" && student.status === "Enrolled") {
            return count + 1;
        }
        return count;
    }, 0);

    document.getElementById("totalCount").textContent =
        "Total Enrolled in JavaScript: " + enrolledCount;
}

// Update the page when the dropdown changes
document.getElementById("department").addEventListener("change", displayStudents);

// Show all student records when the page first loads
displayStudents();
