/*--------------------------Bracket notation----------------------------------*/

let greeting = "Hello, this is a string";

function getCharacterAt(text, index){
    if (typeof text !== "string"){
        return "Invalid text input.";
    }

    if (!Number.isInteger(index)){
        return "Index must be an integer";
    }

    if (index < 0 || index >= text.length){
        return undefined;
    }

    return text[index];
}

const character = getCharacterAt(greeting, 4);
console.log(character);

/*--------------------------Template literal----------------------------------*/

function buildSongMessage(song, score){
    const highestScore = 100;
    if (typeof song !== "string" || song.trim() === ""){
        return "Invalid song name.";
    }

    if (typeof score !== "number" || typeof highestScore !== "number"){
        return "Score values must be numbers"
    }

    if (highestScore <= 0){
        return "Highest score must be greater than 0."
    }

    if (score < 0 ){
        return "Score cannot be negative.";
    }

    const percentage = ((score / highestScore) * 100).toFixed(1);

    return `One of my favorite songs is ${song}, with a score of ${score}.\nI rated it ${percentage}%.`
}

const output = buildSongMessage("anysong", 60);
console.log(output);

/*--------------------------indexOf----------------------------------*/

function findSubstringPosition (text, substring) { 
    if (typeof text !== "string" || typeof substring!== "string"){
        return "invalid input."
    }

    if (substring.length === 0) {
        return "Substring cannot be empty."
    }

    return text.indexOf(substring);
}

function buildSubstringMessage(substring, position){ 
    if (typeof substring !== "string" || substring.length === 0){
        return "Invalid substring."
    }

    if (typeof position !== "number"){
        return "Invalid position value.";
    }

    if (position ===-1){
        return `The substring "${substring}" was not found.`;
    }

    return `the substring "${substring}" was found at position ${position}.`
}

const substring = "a";
const position = findSubstringPosition(output, substring);

if (typeof position === "number"){
    console.log(buildSubstringMessage(substring, position));
} else{
    console.log(position);
}