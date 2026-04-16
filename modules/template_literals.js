const name = "Alice";

function createGreeting(userName) {
    return `Hello, ${userName},\nWelcome`;
}

function createPoem() {
    return [
        "Roses are red,",
        "Violets are blue,",
        "JavaScript is fun,",
        "And so are you"
    ].join("\n");
}

function substringCount(text, substring) {
    if (!text || !substring) return 0;

    let count = 0;
    let position = 0;

    while (true) {
        const index = text.indexOf(substring, position);
        if (index === -1) break;

        count++;
        position = index + substring.length;
    }

    return count;
}

function buildMessage(userName) {
    const greeting = createGreeting(userName);
    const poem = createPoem();
    const subCount = substringCount(poem, "are");

    return `${greeting}\n${poem}\nThere are ${subCount} occurrences of "are" in the poem.`;
}

console.log(buildMessage(name));