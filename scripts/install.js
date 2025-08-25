#!/usr/bin/env node

/**
 * This script installs all the TypeScript dependencies
 * needed for the Bike-Share API server.
 */

const { execSync } = require("child_process");
const path = require("path");
const fs = require("fs");

// Ensure we're in the server directory
const serverDir = path.resolve(__dirname, "..");
process.chdir(serverDir);

console.log("📦 Installing TypeScript dependencies...");

// Dependencies to install
const dependencies = [
  "express@4.18.2",
  "mongoose@7.6.3",
  "cors@2.8.5",
  "dotenv@16.3.1",
  "morgan@1.10.0",
];

const devDependencies = [
  "typescript@5.2.2",
  "@types/node@20.8.10",
  "@types/express@4.17.20",
  "@types/cors@2.8.15",
  "@types/morgan@1.9.7",
  "ts-node@10.9.1",
  "ts-node-dev@2.0.0",
  "nodemon@3.0.1",
];

try {
  // Install dependencies
  console.log("Installing dependencies...");
  execSync(`npm install ${dependencies.join(" ")}`, { stdio: "inherit" });

  // Install dev dependencies
  console.log("\nInstalling dev dependencies...");
  execSync(`npm install -D ${devDependencies.join(" ")}`, { stdio: "inherit" });

  console.log("\n✅ All dependencies installed successfully!");
  console.log("\n🚀 Next steps:");
  console.log("1. Start the development server:");
  console.log("   npm run dev");
  console.log("2. Build for production:");
  console.log("   npm run build");
  console.log("3. Start production server:");
  console.log("   npm start");
} catch (error) {
  console.error("❌ Failed to install dependencies:", error);
  process.exit(1);
}
