let subjectNumber = 0;
const subjectsBox = document.getElementById("subjects");
function addSubject() {
    subjectNumber++;
    const div = document.createElement("div");
    div.className = "subject";
    div.id = "subject" + subjectNumber;
    div.innerHTML = `
        <div>
            <label>Subject Name</label>
            <input type="text" class="subjectName" placeholder="Example: C++">
        </div>
        <div>
            <label>Marks</label>
            <input type="number" class="marks" min="0" max="100" placeholder="85">
        </div>
        <div>
            <label>Credits</label>
            <input type="number" class="credits" min="1" placeholder="4">
        </div>
        <button class="remove-btn" onclick="removeSubject(${subjectNumber})">Remove</button>
    `;
    subjectsBox.appendChild(div);
}
function removeSubject(id) {
    const subject = document.getElementById("subject" + id);
    if (subject) {
        subject.remove();
    }
}
function getGrade(marks) {
    if (marks >= 90) return "A+";
    if (marks >= 80) return "A";
    if (marks >= 70) return "B+";
    if (marks >= 60) return "B";
    if (marks >= 50) return "C";
    if (marks >= 40) return "D";
    return "F";
}
function getGradePoint(marks) {
    if (marks >= 90) return 10;
    if (marks >= 80) return 9;
    if (marks >= 70) return 8;
    if (marks >= 60) return 7;
    if (marks >= 50) return 6;
    if (marks >= 40) return 5;
    return 0;
}
function calculateResult() {
    const previousSGPA = Number(document.getElementById("previousSGPA").value);
    const previousCredits = Number(document.getElementById("previousCredits").value);
    const names = document.querySelectorAll(".subjectName");
    const marks = document.querySelectorAll(".marks");
    const credits = document.querySelectorAll(".credits");
    if (previousSGPA < 0 || previousSGPA > 10) {
        alert("Enter valid previous SGPA.");
        return;
    }
    if (previousCredits < 0) {
        alert("Enter valid previous credits.");
        return;
    }
    if (names.length === 0) {
        alert("Add at least one subject.");
        return;
    }
    let totalPoints = 0;
    let totalCredits = 0;
    let failed = 0;
    let resultHTML = "";
    for (let i = 0; i < names.length; i++) {
        const name = names[i].value.trim();
        const mark = Number(marks[i].value);
        const credit = Number(credits[i].value);
        if (name === "" || mark < 0 || mark > 100 || credit <= 0) {
            alert("Please enter valid details for every subject.");
            return;
        }
        const grade = getGrade(mark);
        const gradePoint = getGradePoint(mark);
        totalPoints += gradePoint * credit;
        totalCredits += credit;
        if (grade === "F") {
            failed++;
        }
        resultHTML += `
            <tr>
                <td>${name}</td>
                <td>${mark}</td>
                <td>${credit}</td>
                <td>${grade}</td>
                <td>${gradePoint}</td>
            </tr>
        `;
    }
    const currentSGPA = totalPoints / totalCredits;
    const previousPoints = previousSGPA * previousCredits;
    let overallCGPA;
    if (previousCredits === 0) {
        overallCGPA = currentSGPA;
    } else {
        overallCGPA = (previousPoints + totalPoints) / (previousCredits + totalCredits);
    }
    document.getElementById("oldSGPA").innerText = previousSGPA.toFixed(2);
    document.getElementById("newSGPA").innerText = currentSGPA.toFixed(2);
    document.getElementById("cgpa").innerText = overallCGPA.toFixed(2);
    document.getElementById("percentage").innerText = (overallCGPA * 10).toFixed(2) + "%";
    document.getElementById("resultTable").innerHTML = resultHTML;
    showAnalysis(previousSGPA, currentSGPA, overallCGPA, failed);
    saveHistory(currentSGPA, totalCredits);
}
function showAnalysis(previousSGPA, currentSGPA, cgpa, failed) {
    const analysis = document.getElementById("analysis");
    let message = "";
    if (currentSGPA > previousSGPA) {
        message += "📈 Your performance has improved.<br>";
    } else if (currentSGPA < previousSGPA) {
        message += "📉 Your performance has decreased.<br>";
    } else {
        message += "➡️ Your performance is stable.<br>";
    }
    if (cgpa >= 9) {
        message += "🏆 Excellent academic performance.<br>";
    } else if (cgpa >= 8) {
        message += "⭐ Very good academic performance.<br>";
    } else if (cgpa >= 7) {
        message += "👍 Good academic performance.<br>";
    } else if (cgpa >= 6) {
        message += "📚 Average performance. You can improve.<br>";
    } else {
        message += "⚠️ You need to focus more on your studies.<br>";
    }
    if (failed > 0) {
        message += "❌ Failed subjects: " + failed;
    } else {
        message += "✅ No failed subjects.";
    }
    analysis.innerHTML = message;
}
function checkTarget() {
    const target = Number(document.getElementById("targetCGPA").value);
    const current = Number(document.getElementById("cgpa").innerText);
    const result = document.getElementById("targetResult");
    if (target <= 0 || target > 10) {
        result.innerText = "Enter CGPA between 0 and 10.";
        return;
    }
    if (current === 0) {
        result.innerText = "Calculate your CGPA first.";
        return;
    }
    if (current >= target) {
        result.innerText = "🎉 Congratulations! Your target CGPA is already achieved.";
    } else {
        result.innerText = "You need to improve your CGPA by " + (target - current).toFixed(2) + ".";
    }
}
function saveHistory(sgpa, credits) {
    const semester = document.getElementById("semester").value;
    let history = JSON.parse(localStorage.getItem("cgpaHistory")) || [];
    history.push({
        semester: semester,
        sgpa: sgpa.toFixed(2),
        credits: credits
    });
    localStorage.setItem("cgpaHistory", JSON.stringify(history));
    showHistory();
}
function showHistory() {
    const table = document.getElementById("historyTable");
    const history = JSON.parse(localStorage.getItem("cgpaHistory")) || [];
    table.innerHTML = "";
    history.forEach(function(item) {
        table.innerHTML += `
            <tr>
                <td>Semester ${item.semester}</td>
                <td>${item.sgpa}</td>
                <td>${item.credits}</td>
            </tr>
        `;
    });
}
function clearHistory() {
    localStorage.removeItem("cgpaHistory");
    showHistory();
}
function toggleDarkMode() {
    document.body.classList.toggle("dark");
    if (document.body.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
    } else {
        localStorage.setItem("theme", "light");
    }
}
function loadTheme() {
    if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("dark");
    }
}
document.getElementById("addSubjectBtn").addEventListener("click", addSubject);
document.getElementById("calculateBtn").addEventListener("click", calculateResult);
document.getElementById("targetBtn").addEventListener("click", checkTarget);
document.getElementById("clearBtn").addEventListener("click", clearHistory);
document.getElementById("darkModeBtn").addEventListener("click", toggleDarkMode);
addSubject();
addSubject();
addSubject();
showHistory();
loadTheme();