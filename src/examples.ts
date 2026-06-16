import { getGematriaValue, type GematriaCipher } from "./index.ts";

interface WordExample {
    hebrew: string;
    transliteration: string;
    translation: string;
}

// Single Hebrew vocabulary words (no niqqud) used as test cases for getGematriaValue.
const words: WordExample[] = [
    { hebrew: "בראשית", transliteration: "Bereshit", translation: "in the beginning" },
    { hebrew: "אלהים", transliteration: "Elohim", translation: "God" },
    { hebrew: "אור", transliteration: "Or", translation: "light" },
    { hebrew: "אחד", transliteration: "Echad", translation: "one" },
    { hebrew: "אהבה", transliteration: "Ahavah", translation: "love" },
    { hebrew: "חי", transliteration: "Chai", translation: "life" },
    { hebrew: "שלום", transliteration: "Shalom", translation: "peace" },
    { hebrew: "תורה", transliteration: "Torah", translation: "teaching/law" },
];

function printTable(cipher: GematriaCipher): void {
    console.log(`\n-- ${cipher} --`);
    for (const word of words) {
        const value = getGematriaValue(word.hebrew, cipher);
        console.log(`${word.hebrew.padEnd(8)} ${word.transliteration.padEnd(12)} ${word.translation.padEnd(20)} ${String(value)}`);
    }
}

printTable("standard");
printTable("ordinal");
printTable("katan");
