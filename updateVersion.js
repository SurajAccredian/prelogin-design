const fs = require("fs");
const path = require("path");

// Path to the versions.json file in the public folder
const versionsFilePath = path.join(__dirname, "public", "version.json");

try {
    // Read the versions.json file
    const data = fs.readFileSync(versionsFilePath, "utf-8");
    const versionData = JSON.parse(data);

    // Extract current version and split it into major, minor, patch
    const currentVersion = versionData.version;
    const [major, minor, patch] = currentVersion.split(".").map(Number);

    // Increment the patch version
    const newVersion = `${major}.${minor}.${patch + 1}`;

    // Update the version and build date
    versionData.version = newVersion;
    versionData.buildDate = new Date().toISOString().split("T")[0]; // Format: YYYY-MM-DD

    // Write the updated data back to versions.json
    fs.writeFileSync(versionsFilePath, JSON.stringify(versionData, null, 2), "utf-8");

    console.log(`Version updated to ${newVersion}`);
} catch (error) {
    console.error("Failed to update version:", error);
}
