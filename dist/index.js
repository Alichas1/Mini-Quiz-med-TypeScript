"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const node_readline_1 = __importDefault(require("node:readline"));
// console.log("Hej från TypeScript!");
// const rl: Interface = readline.createInterface({
//   input: process.stdin,
//   output: process.stdout,
// });
// rl.question("Vad heter du? ", (answer) => {
//   console.log("Hej " + answer);
//   rl.close();
// });
// Fråga användaren och returnera svaret som Promise<string>
function ask(rl, prompt) {
    return new Promise((resolve) => rl.question(prompt + " ", resolve));
}
function checkAnswer(q, input) {
    switch (typeof q.answer) {
        case "boolean":
            return (input.toLowerCase() === "ja") === q.answer;
        case "string":
            return q.answer.toLocaleLowerCase() === input.toLocaleLowerCase();
        default:
            return false;
    }
}
async function main() {
    const rl = node_readline_1.default.createInterface({
        input: process.stdin,
        output: process.stdout,
    });
    const questions = [
        { text: "Vad är 8 * 8? Svar:", answer: "64" },
        { text: "Vad kallas japans valuta? Svar:", answer: "Yen" },
        {
            text: "Vad är det högsta berget av japan? Svar:",
            answer: "Mount Fuji",
            help: "Här är en ledtråd Mount ....?",
        },
        {
            text: "Vad står HTML för? Svar:",
            answer: "HyperText Markup Language",
        },
    ];
    let score = 0;
    for (const q of questions) {
        const input = await ask(rl, q.text);
        if (checkAnswer(q, input)) {
            console.log("Rätt svar!");
            score += 2;
        }
        else {
            console.log("Fel!");
            score -= 1;
        }
        if (q.help) {
            console.log("Ledtråd: " + q.help);
        }
    }
    console.log(`Du har fått ${score} poäng!`);
    rl.close();
}
main();
