const subjects=["science","mathematics","english","hindi","IT"];

function getGrade(average){
    if(average>=90) return "A+";
    else if (average>=80 && average<=89) return "A";
    else if (average>=70 && average<=79) return "B";
    else if (average>=60 && average<=69) return "C";
    else if (average>=50 && average<=59) return "D";
    else return "F";
}

function collectmarks(){
    const marks = [];

    for(i=0; i<subjects.length;i++){
        let input;
        let value;

        while(true){
            input=prompt(`Enter marks for ${subjects[i]} (0-100):`);
            if(input===null)return null;

            value = parseFloat(input.trim());

            if(!isNaN(value) && value>=0 && value<=100 ){
                marks.push(value);
                break;
            }
            else{
                alert(`invalid input for ${subjects[i]}.please enter a number between 0 and 100:`);
            }
        }
    }
    return marks;

}


function calculateGrade(){
    const marks = collectmarks();
    if (marks===null)return;

    const total = marks.reduce((sum ,m)=>sum +m ,0);
    const average = total/subjects.length;
    const grade = getGrade(average);

     alert(
    `Results\n` +
    `─────────────────\n` +
    `Total Marks : ${total} / ${subjects.length * 100}\n` +
    `Average     : ${average.toFixed(2)}\n` +
    `Grade       : ${grade}`
  );
}

function resetCalculator(){
    document.getElementById("analysis").classList.add("hidden");
    document.getElementById("startCal").classList.remove("hidden");

}



