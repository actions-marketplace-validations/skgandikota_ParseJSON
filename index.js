const core = require("@actions/core");

function getByPath(obj, path) {
  const parts = path.replace(/\[(\d+)\]/g, ".$1").split(".");
  let current = obj;
  for (const part of parts) {
    if (current == null) return undefined;
    current = current[part];
  }
  return current;
}

function formatValue(val) {
  if (val === undefined) return "";
  if (typeof val === "object" && val !== null) return JSON.stringify(val, null, 2);
  return String(val);
}

async function run() {
  try {
    const jsonStr = core.getInput("json", { required: true });
    const path = core.getInput("path") || "";
    const pathsStr = core.getInput("paths") || "{}";

    const parsed = JSON.parse(jsonStr);

    // Single path extraction
    if (path) {
      const value = getByPath(parsed, path);
      core.setOutput("value", formatValue(value));
    }

    // Multiple paths extraction
    const paths = JSON.parse(pathsStr);
    const values = {};
    for (const [name, p] of Object.entries(paths)) {
      const val = getByPath(parsed, p);
      values[name] = val;
      // Also set each as individual output
      core.setOutput(name, formatValue(val));
    }
    core.setOutput("values", JSON.stringify(values, null, 2));

    // Metadata outputs
    const isArray = Array.isArray(parsed);
    const isObject = typeof parsed === "object" && parsed !== null && !isArray;
    core.setOutput("is_array", String(isArray));
    core.setOutput("is_object", String(isObject));
    core.setOutput("length", String(isArray ? parsed.length : isObject ? Object.keys(parsed).length : 0));
    core.setOutput("keys", isObject ? Object.keys(parsed).join(",") : "");
  } catch (error) {
    core.setFailed(error.message);
  }
}

run();
