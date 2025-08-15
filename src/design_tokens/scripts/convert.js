const fs = require("node:fs");
const path = require("node:path");

// === Utility Functions ===
const rgbaToHex = ({ r, g, b, a }) => {
  const to255 = (v) => Math.round(v * 255);
  const hex = (n) => n.toString(16).padStart(2, "0");
  const rr = hex(to255(r));
  const gg = hex(to255(g));
  const bb = hex(to255(b));
  const aa = a < 1 ? hex(to255(a)) : "";
  return `#${rr}${gg}${bb}${aa}`;
};

// Get the actual value from different possible structures in Figma token exports
const getTokenValue = (variable) => {
  // For colors
  if (variable.type === "COLOR") {
    return (
      variable.valuesByMode?.["90:6"] ||
      variable.resolvedValuesByMode?.["90:6"]?.resolvedValue ||
      variable.valuesByMode?.["89:0"] ||
      variable.resolvedValuesByMode?.["89:0"]?.resolvedValue
    );
  }

  // For typography values
  return (
    variable.resolvedValuesByMode?.["90:6"]?.resolvedValue ||
    variable.resolvedValuesByMode?.["90:2"]?.resolvedValue ||
    variable.resolvedValuesByMode?.["90:1"]?.resolvedValue ||
    variable.resolvedValue
  );
};

// Utility to clean and validate CSS class names
const cleanClassName = (name) => {
  return name
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9\-_.]/g, ""); // Remove invalid characters
};

// === Process Colors ===
const processColors = (variables) => {
  const colors = {};

  for (const variable of variables) {
    if (variable.type !== "COLOR") continue;

    const value = getTokenValue(variable);
    if (!value) continue;

    // Extract color name from the variable name
    const nameParts = variable.name.split("/");
    if (nameParts.length < 2) continue;

    // Use the first part as the group and the rest as the path
    const [groupRaw, ...rest] = nameParts;
    const group = cleanClassName(groupRaw);
    const path = rest.map((p) => cleanClassName(p));

    // Build the nested structure
    if (!colors[group]) colors[group] = {};
    let current = colors[group];

    for (let i = 0; i < path.length - 1; i++) {
      const key = path[i];
      if (!current[key]) current[key] = {};
      current = current[key];
    }

    // Set the value at the leaf
    const lastKey = path[path.length - 1];
    current[lastKey] = rgbaToHex(value);
  }

  return colors;
};

// === Process Typography ===
const processTypography = (variables) => {
  const typography = {
    fontFamily: {
      sans: ["Geist", "system-ui", "sans-serif"],
      mono: ["Geist Mono", "monospace"],
    },
    fontSize: {},
    fontWeight: {
      thin: "100", // Thin
      extralight: "200", // Extra Light
      light: "300", // Light
      normal: "400", // Regular
      medium: "500", // Medium
      semibold: "600", // Semi Bold
      bold: "700", // Bold
      extrabold: "800", // Extra Bold
      black: "900", // Black
    },
    lineHeight: {},
    letterSpacing: {},
  };

  for (const variable of variables) {
    const name = cleanClassName(variable.name);
    const value = getTokenValue(variable);

    if (!value) continue;

    switch (variable.type) {
      case "FONT_FAMILIES":
        // Skip default font families as they're already set
        if (name !== "sans" && name !== "mono") {
          typography.fontFamily[name] = value;
        }
        break;
      case "FONT_SIZES":
        typography.fontSize[name] = `${value}px`;
        break;
      case "FONT_WEIGHTS":
        // Skip default font weights as they're already set
        if (!typography.fontWeight[name]) {
          typography.fontWeight[name] = value;
        }
        break;
      case "LINE_HEIGHTS":
        // Convert to unitless line height if possible
        typography.lineHeight[name] = String(value).endsWith("px")
          ? (parseInt(value) / 16).toString()
          : value;
        break;
      case "LETTER_SPACING":
        typography.letterSpacing[name] = `${value}px`;
        break;
    }
  }

  // Remove empty categories
  Object.keys(typography).forEach((key) => {
    if (Object.keys(typography[key]).length === 0) {
      delete typography[key];
    }
  });

  return typography;
};

// === Load and Process All Token Files ===
const loadAndProcessTokens = () => {
  const tokensDir = path.join(__dirname, "../tokens");
  let colors = {};
  let typography = {
    fontFamily: {
      sans: ["Geist", "system-ui", "sans-serif"],
      mono: ["Geist Mono", "monospace"],
    },
    fontSize: {},
    fontWeight: {
      thin: "100",
      extralight: "200",
      light: "300",
      normal: "400",
      medium: "500",
      semibold: "600",
      bold: "700",
      extrabold: "800",
      black: "900",
    },
    lineHeight: {},
    letterSpacing: {},
  };

  // Ensure tokens directory exists
  if (!fs.existsSync(tokensDir)) {
    console.error(`❌ Tokens directory not found: ${tokensDir}`);
    return { colors, typography };
  }

  // Read all token files
  const files = fs.readdirSync(tokensDir);
  console.log(`📁 Found ${files.length} files in tokens directory`);

  for (const file of files) {
    if (!file.endsWith(".json")) continue;

    try {
      const filePath = path.join(tokensDir, file);
      const data = JSON.parse(fs.readFileSync(filePath, "utf8"));

      if (!data.variables || !Array.isArray(data.variables)) {
        console.log(`ℹ️ Skipping ${file} - no variables array found`);
        continue;
      }

      console.log(`📄 Processing ${file} with ${data.variables.length} variables`);

      switch (file) {
        case "Colors.json":
          colors = processColors(data.variables);
          console.log(`✅ Processed ${Object.keys(colors).length} color groups from ${file}`);
          break;

        case "Typography.json": {
          typography = processTypography(data.variables);
          const processedTypes = Object.keys(typography).filter(
            (k) => Object.keys(typography[k]).length > 0,
          );
          console.log(`✅ Processed typography: ${processedTypes.join(", ")}`);
          break;
        }

        default:
          // Skip other files
          break;
      }
    } catch (error) {
      console.error(`❌ Error processing ${file}:`, error.message);
    }
  }

  return { colors, typography };
};

// === Generate Tailwind Config ===
const generateTailwindConfig = () => {
  console.log("🚀 Starting Tailwind config generation...");

  const { colors, typography } = loadAndProcessTokens();

  // Build the main config
  const tailwindConfig = {
    theme: {
      extend: {
        colors,
        ...typography,
      },
    },
  };

  return tailwindConfig;
};

// === Main Function ===
const main = () => {
  const config = generateTailwindConfig();

  // Write the config to file
  const outputPath = path.join(__dirname, "../configs/tailwind.generated.js");
  const configContent = `/** Auto-generated from Figma Design Tokens */\nmodule.exports = ${JSON.stringify(config, null, 2)};`;

  fs.writeFileSync(outputPath, configContent, "utf8");
  console.log(`✅ Tailwind config generated successfully at ${process.cwd()}`);
};

main();
