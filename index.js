const readline = require("node:readline/promises");
const { stdin: input, stdout: output } = require("node:process");

function parseNumber(raw) {
  const n = Number(String(raw).trim());
  return Number.isFinite(n) ? n : null;
}

function normalizeOp(raw) {
  const op = String(raw).trim().toLowerCase();
  if (["add", "+"].includes(op)) return "add";
  if (["sub", "-"].includes(op)) return "sub";
  if (["mul", "*", "x"].includes(op)) return "mul";
  if (["div", "/"].includes(op)) return "div";
  return null;
}

function compute(op, a, b) {
  switch (op) {
    case "add":
      return a + b;
    case "sub":
      return a - b;
    case "mul":
      return a * b;
    case "div":
      if (b === 0) throw new Error("Cannot divide by zero.");
      return a / b;
    default:
      throw new Error("Unknown operation.");
  }
}

async function main() {
  const rl = readline.createInterface({ input, output });
  try {
    output.write("Calculator (add/sub/mul/div). Type 'q' to quit.\n");

    while (true) {
      const opRaw = await rl.question("Operation (add|sub|mul|div or + - * /): ");
      if (String(opRaw).trim().toLowerCase() === "q") break;

      const op = normalizeOp(opRaw);
      if (!op) {
        output.write("Invalid operation.\n\n");
        continue;
      }

      const aRaw = await rl.question("First number: ");
      if (String(aRaw).trim().toLowerCase() === "q") break;
      const a = parseNumber(aRaw);
      if (a === null) {
        output.write("Invalid number.\n\n");
        continue;
      }

      const bRaw = await rl.question("Second number: ");
      if (String(bRaw).trim().toLowerCase() === "q") break;
      const b = parseNumber(bRaw);
      if (b === null) {
        output.write("Invalid number.\n\n");
        continue;
      }

      try {
        const result = compute(op, a, b);
        output.write(`Result: ${result}\n\n`);
      } catch (e) {
        output.write(`${e instanceof Error ? e.message : "Error"}\n\n`);
      }
    }
  } finally {
    rl.close();
  }
}

main().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
