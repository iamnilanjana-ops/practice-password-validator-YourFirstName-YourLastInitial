const readlineSync = require('readline-sync');

function isValidPassword(password) {
    let hasUppercase = false;
    let hasNumber = false;

    if (password.length < 8) {
        return false;
    }

    for (let i = 0; i < password.length; i++) {
        const char = password[i];
        if (char >= 'A' && char <= 'Z') {
            hasUppercase = true;
        } else if (!isNaN(parseInt(char))) {
            hasNumber = true;
        }
    }

    return hasUppercase && hasNumber;
}

let password;
do {
    password = readlineSync.question('Enter a password: ');
    if (!isValidPassword(password)) {
        console.log('Password does not meet the requirements. Try again.');
    }
} while (!isValidPassword(password));

console.log('Password accepted! You have successfully created a valid password.');
