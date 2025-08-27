import readline from "node:readline";
import type { Interface } from "node:readline"; // Här importeras bara typer
import { text } from "node:stream/consumers";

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
function ask(rl: readline.Interface, prompt: string): Promise<string> {
  return new Promise((resolve) => rl.question(prompt + " ", resolve));
}

type Question = {
  text: string;
  answer: string;
  help?: string;
};

function checkAnswer(q: Question, input: string): boolean {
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
  const rl: Interface = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  const questions: Question[] = [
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
    } else {
      console.log("Fel!");
      score -= 1;
    }
    if (q.help) {
      console.log("Ledtråd: " + q.help);
      continue;
    }
  }
  console.log(`Du har fått ${score} poäng!`);
  rl.close();
}

main();
