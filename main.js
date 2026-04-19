
console.log("------------------------------------");
const logItems = (array) => {
    for (let i=0; i < array.length; i++){
        console.log(`${i+1} - ${array[i]}`)
        
    }
}
const q1 = ['Mango', 'Poly', 'Ajax'];
logItems(q1);

console.log("------------------------------------");
const calculateEngravingPrice = (message, pricePerWord) => {
    const array = message.split(" ");
    console.log(array.length * pricePerWord);
}
const q2 = "adw dwad ge rjfigere ofije oir jfrieof jreoifj refi jrefoi rejf oirej";
const c2 = 3;
calculateEngravingPrice(q2, c2);

console.log("------------------------------------");
const findLongestWord = (string) => {
    let max = 0;
    let words = 0;
    for (let i = 0; i < string.length; i++){
        if (string[i] !== " ") {
            words += 1;
        }
        else {
            max = Math.max(max, words);
            words = 0;
        }
    }
    max = Math.max(max, words);
    console.log(max);
}
const q3 = "1 12 123 1234 12345 12 12 1 1234 1234567"
findLongestWord(q3);

console.log("------------------------------------");
const formatString = (string) => {
    if (string.length > 40) {
        string=string.slice(0, 40);
        string+="..."
    }
    console.log(string)
}
const q4 = "12345678901234567890123456789012345678901"
formatString(q4)

console.log("------------------------------------");
const checkForSpam = (message) => {
    const spam = ["s", "p", "a", "m"];
    const sale = ["s", "a", "l", "e"];
    let ispam = 0;
    let isale = 0;
    let isFalse = true;
    for (let i = 0; i < message.length; i++){
        if (message[i] === spam[ispam]) {
            ispam += 1;
            if (ispam === 4) {
                console.log(true);
                isFalse = false
                break;
            }
        }
        else {
            ispam = 0;
        }
        if (message[i] === sale[isale]) {
            isale += 1;
            if (isale === 4) {
                console.log(true);
                isFalse = false
                break;
            }
        }
        else {
            isale = 0;
        }
    }
    if (isFalse) {
        console.log(false)
    }
}//1 код провіряє чи є слова в словах типу ispamtoday або i spamtoday
const q5 = "dadadadddadadkaolfjaeoifjaefoiaejfoiefiejfiefiefjifjeif 1spam  dawdawdajwaoifjawfoiajwfoiawjfoiajfaoiwfjawo"
checkForSpam(q5)

console.log("------------------------------------");
const new_numbers = () => {
    let input;
    const numbers = [];
    while (true) {
        input = prompt("Введіть число");
        if (input === null) {
            break;
        }
        else if (Number.isNaN(Number(input))){
            alert("Ви ввели не число")
        }
        else {
            numbers.push(input)
        }        
    }
    console.log("Загальна сума чисел дорівнює " +sum_number(numbers))
}
const sum_number = (numbers) => {
    let total = 0;
    for (const number of numbers) {
        total += Number(number);
    }
    return total;
}
new_numbers()

console.log("------------------------------------");

const logins = ["1234", "12345", "1da213"];
const login = "1d1a213";

const isLoginValid = (login) => {
    if (4 <= login.length&& login.length <= 16) {
        return true;
    }
    return false;
}
const isLoginUnique = (allLogins, login) => {
    return !allLogins.includes(login)
}

const addLogin = (allLogins, login) => {
    if (!isLoginValid(login)) {
        return "Помилка! Логін повинен бути від 4 до 16 символів"
    }
    if (!isLoginUnique(allLogins,login)) {
        return "Такий логін уже використовується!"
    }
    allLogins.push(login)
    return "Логін успішно доданий!"
}
console.log(addLogin(logins,login))