# Overview

As a software engineer, I want to be comfortable picking up new languages quickly, and TypeScript is one that shows up in a huge amount of modern web and Node.js development. I wrote this project to learn how TypeScript's type system works in practice and how it builds on the JavaScript I already know.

The Study Toolkit is a small terminal program that demonstrates the core parts of the TypeScript language. It calculates Fibonacci numbers and factorials using recursion, and it transforms lists of numbers with `map`, `filter`, `reduce`, and `sort`. It has a `Quiz` class that stores typed questions and asks them in the terminal, waiting for the player to type each answer before grading the results. It also includes an `async` function that simulates fetching a study tip from a server. The program shows how to throw and handle exceptions with `try/catch/finally`, including a custom check that throws a `RangeError` for bad data.

My purpose in writing this software was to get hands-on practice with the parts of TypeScript that make it different from plain JavaScript: type annotations, interfaces, typed function parameters and return values, and compile-time error checking. I also wanted to practice recursion, classes, lists, asynchronous code, and error handling in a single project.

{Add a short sentence here about what you focus on in the video, such as type annotations, interfaces, and async/await.}

[Software Demo Video](https://youtu.be/ojFxttTDVdI)

# Development Environment

I wrote the code in Visual Studio Code and ran it from the built-in terminal on Windows. The project is compiled with the TypeScript compiler (`tsc`) and run with Node.js.

The program is written in TypeScript (version 5) and compiles to JavaScript. The only library I installed is `@types/node`, which gives TypeScript the type definitions for Node.js features. The interactive quiz uses Node's built-in `readline/promises` module, so no other packages are needed.

To run it:

1. Install Node.js (LTS version).
2. In the project folder, in a command prompt window, run `npm install`.
3. Run `npm start`, which compiles `src/index.ts` into the `dist` folder and runs it.

# Useful Websites

- [TypeScript Documentation](https://www.typescriptlang.org/)
- [What is TypeScript and why should you use it?](https://www.contentful.com/blog/what-is-typescript-and-why-should-you-use-it/)
- [How to Set Up a New TypeScript Project (DigitalOcean)](https://www.digitalocean.com/community/tutorials/typescript-new-project)
- [Node.js](https://nodejs.org/)

# Future Work

- Load the quiz questions from a JSON file so they can be changed without editing the code
- Add more questions and track the player's best score
- Speed up `fibonacci` with memoization, since the recursive version gets slow for large numbers
- Replace the simulated `fetchStudyTip` with a real request to an API using `fetch`
- Add unit tests with Jest for the recursion, list, and quiz functions
- Set up ESLint to catch style problems and common mistakes
