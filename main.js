// USING innerHTML
function checkTime() {
    let age = document.getElementById("birthTime").value;
    // DigitCheck
    if (Number(age) >= 18) {
        document.getElementById("answer").innerHTML = "Status: You're eligible to vote";

    }
    else {
        document.getElementById("answer").innerHTML = "Status: You're still a minor";
    }
}