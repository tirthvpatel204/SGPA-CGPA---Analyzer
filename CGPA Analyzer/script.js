// ==========================================
// CGPA ANALYZER
// ==========================================

let courseCount = 0;
let sgpaChart;
let gradeChart;


// ==========================================
// ADD COURSE
// ==========================================

function addCourse() {

    courseCount++;

    const container =
        document.getElementById("courseContainer");

    const course = document.createElement("div");

    course.className = "course-row";

    course.id = "course-" + courseCount;

    course.innerHTML = `

        <div class="input-group">

            <label>Course Name</label>

            <input
                type="text"
                class="courseName"
                placeholder="Example: C++">

        </div>


        <div class="input-group">

            <label>Marks</label>

            <input
                type="number"
                class="courseMarks"
                min="0"
                max="100"
                placeholder="85">

        </div>


        <div class="input-group">

            <label>Credits</label>

            <input
                type="number"
                class="courseCredits"
                min="1"
                placeholder="4">

        </div>


        <button
            class="remove-btn"
            onclick="removeCourse(${courseCount})">

            Remove

        </button>

    `;

    container.appendChild(course);
}


// ==========================================
// REMOVE COURSE
// ==========================================

function removeCourse(id) {

    const course =
        document.getElementById("course-" + id);

    if (course) {
        course.remove();
    }
}


// ==========================================
// GET GRADE
// ==========================================

function getGrade(marks) {

    if (marks >= 90) return "A+";
    if (marks >= 80) return "A";
    if (marks >= 70) return "B+";
    if (marks >= 60) return "B";
    if (marks >= 50) return "C";
    if (marks >= 40) return "D";

    return "F";
}


// ==========================================
// GET GRADE POINT
// ==========================================

function getGradePoint(marks) {

    if (marks >= 90) return 10;
    if (marks >= 80) return 9;
    if (marks >= 70) return 8;
    if (marks >= 60) return 7;
    if (marks >= 50) return 6;
    if (marks >= 40) return 5;

    return 0;
}


// ==========================================
// CALCULATE RESULT
// ==========================================

function calculateResult() {

    const previousSGPA =
        Number(
            document.getElementById("previousSGPA").value
        );

    const previousCredits =
        Number(
            document.getElementById("previousCredits").value
        );


    if (
        previousSGPA < 0 ||
        previousSGPA > 10 ||
        previousCredits < 0
    ) {

        alert("Please enter valid previous semester details.");

        return;
    }


    const names =
        document.querySelectorAll(".courseName");

    const marks =
        document.querySelectorAll(".courseMarks");

    const credits =
        document.querySelectorAll(".courseCredits");


    if (names.length === 0) {

        alert("Please add at least one course.");

        return;
    }


    let totalPoints = 0;
    let totalCredits = 0;

    let failedSubjects = 0;

    let gradeCount = {

        "A+": 0,
        "A": 0,
        "B+": 0,
        "B": 0,
        "C": 0,
        "D": 0,
        "F": 0

    };


    let table = "";


    // ======================================
    // COURSE LOOP
    // ======================================

    for (let i = 0; i < names.length; i++) {

        const courseName =
            names[i].value.trim();

        const mark =
            Number(marks[i].value);

        const credit =
            Number(credits[i].value);


        if (
            courseName === "" ||
            mark < 0 ||
            mark > 100 ||
            credit <= 0
        ) {

            alert(
                "Please enter valid details for all courses."
            );

            return;
        }


        const grade =
            getGrade(mark);

        const point =
            getGradePoint(mark);


        totalPoints +=
            point * credit;

        totalCredits +=
            credit;


        gradeCount[grade]++;


        if (grade === "F") {
            failedSubjects++;
        }


        table += `

            <tr>

                <td>${courseName}</td>

                <td>${mark}</td>

                <td>${credit}</td>

                <td>${grade}</td>

                <td>${point}</td>

            </tr>

        `;
    }


    // ======================================
    // CURRENT SGPA
    // ======================================

    const currentSGPA =
        totalPoints / totalCredits;


    // ======================================
    // OVERALL CGPA
    // ======================================

    const previousPoints =
        previousSGPA * previousCredits;


    const overallCGPA =
        (
            previousPoints +
            totalPoints
        ) /
        (
            previousCredits +
            totalCredits
        );


    // ======================================
    // DISPLAY
    // ======================================

    document.getElementById("previousDisplay")
        .innerText =
        previousSGPA.toFixed(2);


    document.getElementById("currentSGPA")
        .innerText =
        currentSGPA.toFixed(2);


    document.getElementById("overallCGPA")
        .innerText =
        overallCGPA.toFixed(2);


    document.getElementById("percentage")
        .innerText =
        (overallCGPA * 10).toFixed(2) + "%";


    document.getElementById("resultTable")
        .innerHTML =
        table;


    // ======================================
    // PERFORMANCE
    // ======================================

    analyzePerformance(
        previousSGPA,
        currentSGPA,
        overallCGPA,
        failedSubjects
    );


    // ======================================
    // CHARTS
    // ======================================

    createSGPAChart(
        previousSGPA,
        currentSGPA
    );


    createGradeChart(
        gradeCount
    );


    // ======================================
    // SAVE DATA
    // ======================================

    saveSemesterData(
        currentSGPA,
        totalCredits
    );
}


// ==========================================
// PERFORMANCE ANALYSIS
// ==========================================

function analyzePerformance(
    previousSGPA,
    currentSGPA,
    overallCGPA,
    failedSubjects
) {

    const title =
        document.getElementById("performance");

    const message =
        document.getElementById("performanceMessage");


    if (currentSGPA > previousSGPA) {

        title.innerText =
            "📈 Performance Improved";

        title.className = "good";

        message.innerText =
            "Excellent! Your current SGPA is higher than your previous SGPA.";

    }

    else if (currentSGPA < previousSGPA) {

        title.innerText =
            "📉 Performance Declined";

        title.className = "bad";

        message.innerText =
            "Your current SGPA is lower than your previous SGPA. Focus on weak subjects.";

    }

    else {

        title.innerText =
            "➡️ Performance Stable";

        title.className = "neutral";

        message.innerText =
            "Your current SGPA is the same as your previous SGPA.";

    }


    if (failedSubjects > 0) {

        message.innerText +=
            ` You have ${failedSubjects} failed subject(s).`;

    }


    if (overallCGPA >= 9) {

        message.innerText +=
            " Overall performance is Excellent.";

    }

    else if (overallCGPA >= 8) {

        message.innerText +=
            " Overall performance is Very Good.";

    }

    else if (overallCGPA >= 7) {

        message.innerText +=
            " Overall performance is Good.";

    }

    else if (overallCGPA >= 6) {

        message.innerText +=
            " Overall performance is Average.";

    }

    else {

        message.innerText +=
            " You should focus on improving your academic performance.";

    }
}


// ==========================================
// SGPA CHART
// ==========================================

function createSGPAChart(
    previousSGPA,
    currentSGPA
) {

    const ctx =
        document
            .getElementById("sgpaChart")
            .getContext("2d");


    if (sgpaChart) {
        sgpaChart.destroy();
    }


    sgpaChart = new Chart(ctx, {

        type: "bar",

        data: {

            labels: [
                "Previous SGPA",
                "Current SGPA"
            ],

            datasets: [{

                label: "SGPA",

                data: [
                    previousSGPA,
                    currentSGPA
                ]

            }]

        },

        options: {

            responsive: true,

            scales: {

                y: {

                    beginAtZero: true,

                    max: 10

                }

            }

        }

    });
}


// ==========================================
// GRADE CHART
// ==========================================

function createGradeChart(
    gradeCount
) {

    const ctx =
        document
            .getElementById("gradeChart")
            .getContext("2d");


    if (gradeChart) {
        gradeChart.destroy();
    }


    gradeChart = new Chart(ctx, {

        type: "doughnut",

        data: {

            labels: Object.keys(gradeCount),

            datasets: [{

                data: Object.values(gradeCount)

            }]

        },

        options: {

            responsive: true

        }

    });
}


// ==========================================
// TARGET CGPA
// ==========================================

function calculateTarget() {

    const target =
        Number(
            document.getElementById("targetCGPA").value
        );


    const current =
        Number(
            document.getElementById("overallCGPA").innerText
        );


    const result =
        document.getElementById("targetResult");


    if (
        target <= 0 ||
        target > 10
    ) {

        result.innerText =
            "Enter a target CGPA between 0 and 10.";

        return;
    }


    if (current === 0) {

        result.innerText =
            "Calculate your current CGPA first.";

        return;
    }


    if (current >= target) {

        result.innerText =
            "🎉 Target already achieved!";

    }

    else {

        const difference =
            target - current;

        result.innerText =
            `You need to improve your CGPA by
             ${difference.toFixed(2)} points.`;

    }
}


// ==========================================
// SAVE SEMESTER DATA
// ==========================================

function saveSemesterData(
    sgpa,
    credits
) {

    const semester =
        document.getElementById("semester").value;


    let history =
        JSON.parse(
            localStorage.getItem("cgpaHistory")
        ) || [];


    const data = {

        semester: semester,

        sgpa: sgpa.toFixed(2),

        credits: credits

    };


    history.push(data);


    localStorage.setItem(
        "cgpaHistory",
        JSON.stringify(history)
    );


    displayHistory();
}


// ==========================================
// DISPLAY HISTORY
// ==========================================

function displayHistory() {

    const table =
        document.getElementById("historyTable");


    let history =
        JSON.parse(
            localStorage.getItem("cgpaHistory")
        ) || [];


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


// ==========================================
// CLEAR HISTORY
// ==========================================

function clearHistory() {

    localStorage.removeItem(
        "cgpaHistory"
    );

    displayHistory();
}


// ==========================================
// DARK MODE
// ==========================================

function toggleTheme() {

    document.body.classList.toggle("dark");


    if (
        document.body.classList.contains("dark")
    ) {

        localStorage.setItem(
            "theme",
            "dark"
        );

    }

    else {

        localStorage.setItem(
            "theme",
            "light"
        );

    }
}


// ==========================================
// LOAD THEME
// ==========================================

function loadTheme() {

    const theme =
        localStorage.getItem("theme");


    if (theme === "dark") {

        document.body.classList.add("dark");

    }
}


// ==========================================
// PRINT
// ==========================================

function printResult() {

    window.print();

}


// ==========================================
// BUTTON EVENTS
// ==========================================

document
    .getElementById("addCourseBtn")
    .addEventListener(
        "click",
        addCourse
    );


document
    .getElementById("calculateBtn")
    .addEventListener(
        "click",
        calculateResult
    );


document
    .getElementById("targetBtn")
    .addEventListener(
        "click",
        calculateTarget
    );


document
    .getElementById("themeBtn")
    .addEventListener(
        "click",
        toggleTheme
    );


document
    .getElementById("printBtn")
    .addEventListener(
        "click",
        printResult
    );


document
    .getElementById("clearHistoryBtn")
    .addEventListener(
        "click",
        clearHistory
    );


// ==========================================
// INITIAL SETUP
// ==========================================

addCourse();
addCourse();
addCourse();

loadTheme();
displayHistory();