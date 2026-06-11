const subjects = ["science", "mathematics", "english", "hindi", "IT"];

function getGrade(average) {
    if (average >= 90) return "A+";
    else if (average >= 80) return "A";
    else if (average >= 70) return "B";
    else if (average >= 60) return "C";
    else if (average >= 50) return "D";
    else return "F";
}

function collectmarks() {
    const marks = [];

    for (let i = 0; i < subjects.length; i++) {
        let input;
        let value;

        while (true) {
            input = prompt(`Enter marks for ${subjects[i]} (0-100):`);
            if (input === null) return null;

            value = parseFloat(input.trim());

            if (!isNaN(value) && value >= 0 && value <= 100) {
                marks.push(value);
                break;
            } else {
                alert(`Invalid input for ${subjects[i]}. Please enter a number between 0 and 100.`);
            }
        }
    }
    return marks;
}

function calculateGrade() {
    const marks = collectmarks();
    if (marks === null) return;

    const total = marks.reduce((sum, m) => sum + m, 0);
    const average = total / subjects.length;
    const grade = getGrade(average);

   
    document.getElementById("gradeDisplay").textContent = grade;

    
    document.getElementById("totalDisplay").textContent = `${total} / ${subjects.length * 100}`;
    document.getElementById("avgDisplay").textContent = average.toFixed(2);

    
    const subjectRows = document.getElementById("subjectRows");
    subjectRows.innerHTML = "";
    marks.forEach((mark, i) => {
        const row = document.createElement("div");
        row.className = "flex items-center justify-between px-4 py-3";
        row.innerHTML = `
            <div class="flex items-center gap-3">
                <div class="w-2 h-2 rounded-full bg-indigo-400"></div>
                <span class="text-gray-300 text-sm capitalize">${subjects[i]}</span>
            </div>
            <span class="text-white font-semibold text-sm">${mark}<span class="text-gray-500 font-normal">/100</span></span>
        `;
        subjectRows.appendChild(row);
    });

    
    document.getElementById("analysis").classList.remove("hidden");
    document.getElementById("startCal").classList.add("hidden");

    
    alert(
        `Results\n` +
        `─────────────────\n` +
        `Total Marks : ${total} / ${subjects.length * 100}\n` +
        `Average     : ${average.toFixed(2)}\n` +
        `Grade       : ${grade}`
    );
}

function resetCalculator() {
    document.getElementById("analysis").classList.add("hidden");
    document.getElementById("startCal").classList.remove("hidden");
}
