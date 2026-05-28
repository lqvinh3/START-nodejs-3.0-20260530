const fs = require("fs");
const path = require("path");

let VectorDB = {
  cleanDB: async () => {
    let dbPath = path.join(__dirname, "Vector-db-folder");
    try {
      if (fs.existsSync(dbPath)) {
        fs.rmSync(dbPath, { recursive: true, force: true });
      }
      console.log(`   😂 Finish Cleaning up old database at ${dbPath}...`);
    } catch (error) {
      console.error("   XXX Error cleaning up database folder:", error);
    }
  },
};

module.exports = VectorDB;
