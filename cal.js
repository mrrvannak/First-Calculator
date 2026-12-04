const display = document.querySelector(".display");

let tokens = [];        // saved parts, e.g. ["2", "+", "3", "x"]
let current = "";       // number being typed
let justCalculated = false;

function render() {
  display.value = [...tokens, current].join(" ").trim();
}

// Calculates the full expression, doing x and / before + and -
function evaluate(list) {
  const nums = [parseFloat(list[0])];
  const ops = [];

  for (let i = 1; i < list.length; i += 2) {
    const op = list[i];
    const n = parseFloat(list[i + 1]);

    if (op === "x") {
      nums[nums.length - 1] *= n;
    } else if (op === "/") {
      if (n === 0) return "Error";
      nums[nums.length - 1] /= n;
    } else {
      ops.push(op);
      nums.push(n);
    }
  }

  let result = nums[0];
  ops.forEach((op, i) => {
    result = op === "+" ? result + nums[i + 1] : result - nums[i + 1];
  });

  // Avoid floating-point noise like 0.30000000000000004
  return String(parseFloat(result.toFixed(10)));
}

document.querySelectorAll(".function button").forEach(btn => {
  btn.addEventListener("click", () => {
    const value = btn.textContent.trim();

    if (value.length === 1 && value >= "0" && value <= "9") {
      // Number
      if (justCalculated || current === "Error") {
        tokens = [];
        current = "";
        justCalculated = false;
      }
      current = current === "0" ? value : current + value;

    } else if (["+", "-", "x", "/"].includes(value)) {
      // Operator: only add it to the expression, don't calculate
      if (current === "Error") return;

      if (justCalculated) {
        tokens = [];            // keep the result and continue from it
        justCalculated = false;
      }

      if (current === "") {
        if (tokens.length === 0) return;        // nothing typed yet
        tokens[tokens.length - 1] = value;      // change the last operator
      } else {
        tokens.push(current, value);
        current = "";
      }

    } else if (value === "=") {
      // Calculate only here
      if (current === "" || tokens.length === 0) return;
      tokens.push(current);
      current = evaluate(tokens);
      tokens = [];
      justCalculated = true;

    } else if (value === "C") {
      tokens = [];
      current = "";
      justCalculated = false;
    }

    render();
  });
});