"use strict";
// Study Toolkit: a beginner TypeScript demo
// Shows: terminal output, recursion, classes, lists, async functions,
// and (stretch challenge) throwing and handling exceptions.
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const readline = __importStar(require("readline/promises"));
// ---------- 1. Recursion ----------
function fibonacci(n) {
    if (n < 0) {
        throw new Error("fibonacci() needs a number that is 0 or greater");
    }
    if (n <= 1) {
        return n; // base case
    }
    return fibonacci(n - 1) + fibonacci(n - 2); // recursive case
}
function factorial(n) {
    if (n < 0) {
        throw new Error("factorial() needs a number that is 0 or greater");
    }
    return n <= 1 ? 1 : n * factorial(n - 1);
}
class Quiz {
    constructor(title) {
        this.title = title;
        this.questions = [];
    }
    addQuestion(question) {
        if (question.answerIndex < 0 || question.answerIndex >= question.choices.length) {
            throw new RangeError(`Bad answer index for question: "${question.prompt}"`);
        }
        this.questions.push(question);
    }
    show() {
        console.log(`\n=== ${this.title} ===`);
        this.questions.forEach((q, i) => {
            console.log(`${i + 1}. ${q.prompt}`);
            q.choices.forEach((choice, j) => console.log(`   ${j + 1}) ${choice}`));
        });
    }
    // Ask each question in the terminal and wait for the player to type an answer
    async play(ask) {
        const answers = [];
        for (const q of this.questions) {
            console.log(`\n${q.prompt}`);
            q.choices.forEach((choice, j) => console.log(`   ${j + 1}) ${choice}`));
            let choice = NaN;
            while (!(Number.isInteger(choice) && choice >= 1 && choice <= q.choices.length)) {
                choice = Number(await ask(`Your answer (1-${q.choices.length}): `));
            }
            answers.push(choice);
        }
        return this.grade(answers);
    }
    // answers are choice numbers starting at 1, one per question
    grade(answers) {
        if (answers.length !== this.questions.length) {
            throw new Error(`Expected ${this.questions.length} answers but got ${answers.length}`);
        }
        let correct = 0;
        this.questions.forEach((q, i) => {
            if (answers[i] - 1 === q.answerIndex) {
                correct++;
            }
        });
        return correct;
    }
}
// ---------- 3. Lists ----------
function describeList(numbers) {
    const doubled = numbers.map((n) => n * 2);
    const evens = numbers.filter((n) => n % 2 === 0);
    const total = numbers.reduce((sum, n) => sum + n, 0);
    const sorted = [...numbers].sort((a, b) => a - b);
    console.log("Original:", numbers);
    console.log("Doubled: ", doubled);
    console.log("Evens:   ", evens);
    console.log("Sorted:  ", sorted);
    console.log("Total:   ", total);
}
// ---------- 4. Asynchronous functions ----------
function wait(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}
// Pretend to fetch a study tip from a server
async function fetchStudyTip(id) {
    await wait(500);
    const tips = [
        "Take a short break every 45 minutes.",
        "Write a small test before a big change.",
        "Read the error message slowly, it usually helps.",
    ];
    if (id < 0 || id >= tips.length) {
        throw new Error(`No study tip with id ${id}`);
    }
    return tips[id];
}
// ---------- Main program ----------
async function main() {
    console.log("Welcome to the TypeScript Study Toolkit!");
    // Recursion
    console.log("\n--- Recursion ---");
    const fibs = [];
    for (let i = 0; i <= 10; i++) {
        fibs.push(fibonacci(i));
    }
    console.log("First 11 Fibonacci numbers:", fibs.join(", "));
    console.log("5! =", factorial(5));
    // Lists
    console.log("\n--- Lists ---");
    describeList([8, 3, 5, 12, 7, 2]);
    // Classes
    console.log("\n--- Classes ---");
    const quiz = new Quiz("TypeScript Basics");
    quiz.addQuestion({
        prompt: "TypeScript code is converted into which language?",
        choices: ["Python", "JavaScript", "C#"],
        answerIndex: 1,
    });
    quiz.addQuestion({
        prompt: "What does a type annotation do?",
        choices: ["Runs the code faster", "Describes what kind of value to expect", "Deletes unused code"],
        answerIndex: 1,
    });
    console.log(`Let's take the "${quiz.title}" quiz. Type a number and press Enter.`);
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
    try {
        const score = await quiz.play((prompt) => rl.question(prompt));
        console.log(`\nScore: ${score} out of 2`);
    }
    finally {
        rl.close();
    }
    // Async
    console.log("\n--- Async ---");
    console.log("Fetching a study tip...");
    const tip = await fetchStudyTip(0);
    console.log("Tip:", tip);
    // Exceptions (stretch challenge)
    console.log("\n--- Exceptions ---");
    try {
        fibonacci(-1);
    }
    catch (error) {
        console.log("Caught an error:", error.message);
    }
    try {
        await fetchStudyTip(99);
    }
    catch (error) {
        console.log("Caught an async error:", error.message);
    }
    finally {
        console.log("Done checking error handling.");
    }
    try {
        quiz.addQuestion({ prompt: "Broken question", choices: ["Only one"], answerIndex: 5 });
    }
    catch (error) {
        if (error instanceof RangeError) {
            console.log("Caught a RangeError:", error.message);
        }
    }
    console.log("\nAll done!");
}
main();
