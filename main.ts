// Entry for make.fun: One-Shot TypeScript Prompt Formula.
// A small program that writes out the reusable prompt formula: the text
// a developer pastes to an AI coding agent to produce a clean, zero-bug
// TypeScript app in a single pass.
import { mkdirSync, writeFileSync } from 'node:fs';

const formula = `You are a senior TypeScript engineer building <APP> in one pass. Rules: strict mode, no 'any', no 'as' casts, no '// @ts-ignore'; every fallible call returns a Result or throws a typed error its caller handles; write a failing test for every public function before you write its implementation; the app must build clean (tsc --noEmit), pass ESLint with zero warnings, and pass all tests. Before you say 'shipped', run the full gate yourself and show me: the build output, the lint output, the test report, and one manual smoke-test transcript - no proof, no ship. If a requirement is ambiguous, pick the simplest reading, note the assumption in <ASSUMPTIONS>, and keep going.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + '/entry.txt', formula);
console.log(formula);

// The formula sets the role, spells out concrete engineering constraints
// (strict typing with no escape hatches, explicit error handling, tests,
// build + lint gate), says how the agent verifies its own work and what
// proof it must show, and stays adaptable through <APP> and
// <ASSUMPTIONS> placeholders.
