const inputParaElmt = document.getElementById("inputPara")
const resultElmt = document.getElementById("result")



function toCapitalize(){
    const str = inputParaElmt.value

    resultElmt.textContent = str.toUpperCase()

}


function toSmallCase() {
    const str = inputParaElmt.value;
    resultElmt.textContent = str.toLowerCase();
}


function titleCase() {
    const str = inputParaElmt.value;

    const result = str.toLowerCase().replace(/\b\w/g, char => char.toUpperCase());

    resultElmt.textContent = result;
}


function countSpaces() {
    const str = inputParaElmt.value;

    const spaces = str.split(" ").length - 1;

    resultElmt.textContent = "Total Spaces: " + spaces;
}
function replaceSpace() {
    const str = inputParaElmt.value;

    resultElmt.textContent = str.replace(/ /g, "-");
}



function countLines() {
    const str = inputParaElmt.value;

    const lines = str === "" ? 0 : str.split(/\r\n|\r|\n/).length;

    resultElmt.textContent = "Total Lines: " + lines;
}



function countVowels() {
    const str = inputParaElmt.value;

    const vowels = str.match(/[aeiou]/gi);

    resultElmt.textContent = "Total Vowels: " + (vowels ? vowels.length : 0);
}



function countConsonants() {
    const str = inputParaElmt.value;

    const consonants = str.match(/[bcdfghjklmnpqrstvwxyz]/gi);

    resultElmt.textContent = "Total Consonants: " + (consonants ? consonants.length : 0);
}



function reverseString() {
    const str = inputParaElmt.value;

    resultElmt.textContent = str.split("").reverse().join("");
}



function checkPalindrome() {
    const str = inputParaElmt.value;

    const cleanStr = str.toLowerCase().replace(/[^a-z0-9]/g, "");

    const reverse = cleanStr.split("").reverse().join("");

    if (cleanStr !== "" && cleanStr === reverse) {
        resultElmt.textContent = "It is a Palindrome";
    } else {
        resultElmt.textContent = "It is not a Palindrome";
    }
}



function sortString() {
    const str = inputParaElmt.value;

    const sorted = str.split("").sort().join("");

    resultElmt.textContent = sorted;
}



function reverseSentence() {
    const str = inputParaElmt.value;

    const reversed = str.split(" ").reverse().join(" ");

    resultElmt.textContent = reversed;
}
