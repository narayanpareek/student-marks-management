
let marks = [78, 45, 32, 90, 65];

// Display original marks using forEach()
console.log("Original Marks:");

marks.forEach(function(mark) {
    console.log(mark);
});

// Filter passed students
let passed = marks.filter(function(mark) {
    return mark >= 40;
});

// Add 5 grace marks using map()
let updatedMarks = marks.map(function(mark) {
    return mark + 5;
});

// Calculate average using reduce()
function calculateAverage() {
    let total = marks.reduce(function(sum, mark) {
        return sum + mark;
    }, 0);

    return total / marks.length;
}

// Display results
console.log("Original Marks: " + marks.join(", "));
console.log("Passed Students: " + passed.join(", "));
console.log("Updated Marks: " + updatedMarks.join(", "));
console.log("Average Marks: " + calculateAverage());
