import { readFileSync } from "node:fs";
import { join } from "node:path";

export type TorahBook = "Genesis" | "Exodus" | "Leviticus" | "Numbers" | "Deuteronomy";

export interface Verse {
    book: TorahBook;
    chapter: number;
    verse: number;
    hebrew: string;
}

let cache: Verse[] | undefined;

function loadVerses(): Verse[] {
    if (!cache) {
        const path = join(__dirname, "..", "data", "torah.json");
        cache = JSON.parse(readFileSync(path, "utf8")) as Verse[];
    }
    return cache;
}

export function getVerses(): readonly Verse[] {
    return loadVerses();
}

export function getBook(book: TorahBook): Verse[] {
    return loadVerses().filter(v => v.book === book);
}

export function getChapter(book: TorahBook, chapter: number): Verse[] {
    return loadVerses().filter(v => v.book === book && v.chapter === chapter);
}

export function getVerse(book: TorahBook, chapter: number, verse: number): Verse | undefined {
    return loadVerses().find(v => v.book === book && v.chapter === chapter && v.verse === verse);
}
