var marks = Number(prompt('Enter your marks out of 50: '))
var attendence = Number(prompt('Enter your attendance: '))

var percentage = marks/50 * 100
var attendance_percentage = attendence/150 * 100

if (percentage >= 90 && attendance_percentage >= 80) {
    var grade = "A*"
    console.log(`Your scored ${percentage}% and have ${attendance_percentage}% attendance. Your final grade is ${grade}.`)
}

else if (percentage >= 80 && attendance_percentage >= 70) {
     grade = "A"
    console.log(`Your scored ${percentage}% and have ${attendance_percentage}% attendance. Your final grade is ${grade}.`)
}

else if (percentage >= 70 && attendance_percentage >= 60) {
     grade = "B"
    console.log(`Your scored ${percentage}% and have ${attendance_percentage}% attendance. Your final grade is ${grade}.`)
}

else if (percentage >= 60 && attendance_percentage >= 50) {
     grade = "C"
    console.log(`Your scored ${percentage}% and have ${attendance_percentage}% attendance. Your final grade is ${grade}.`)
}

else if (percentage >= 50 && attendance_percentage >= 40) {
     grade = "D"
    console.log(`Your scored ${percentage}% and have ${attendance_percentage}% attendance. Your final grade is ${grade}.`)
}

else {
     grade = "Fail"
    console.log(`Your scored ${percentage}% and have ${attendance_percentage}% attendance. Your final grade is ${grade}.`)
}