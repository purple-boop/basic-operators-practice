// 1.Create a variable currentYear set to the current year.
// Calculate the ages of two people with different birth years.
// Log both ages in one console.log() statement.

const currentYear = 2025;

const ageGiya = currentYear - 1996;
const ageKai = currentYear - 2001;

console.log(ageGiya, ageKai);


// 2.Multiply one of the ages by 2 and divide it by 3.
// Log the results.

console.log(ageGiya * 2, ageGiya / 3);


// 3.Create two string variables for a first and last name.
// Join them with a space in between.

const firstName = 'Giya';
const lastName = 'Ja';

console.log(firstName + ' ' + lastName);


// 4.Create a variable score starting at 50.
// Use +=, *=, and ++ to update it step-by-step.
// Log the value after each change.

let score = 50;

score += 20; 
console.log(score);

score *= 2;
console.log(score);

score++;
console.log(score);


// 5.Compare the two ages from exercise 1 using >.
// Log whether the first person is older.

console.log(ageGiya > ageKai);
