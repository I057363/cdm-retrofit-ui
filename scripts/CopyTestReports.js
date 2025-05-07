const fs = require('fs');
const path = require('path');

// Function to create directory if it doesn't exist
function mkdirSyncRecursive(directory) {
  if (fs.existsSync(directory)) {
    return;
  }
  fs.mkdirSync(directory, { recursive: true });
}

// Function to copy files and directories recursively
function copyRecursiveSync(src, dest) {
  const exists = fs.existsSync(src);
  const stats = exists && fs.statSync(src);
  const isDirectory = exists && stats.isDirectory();
  if (isDirectory) {
    mkdirSyncRecursive(dest);
    fs.readdirSync(src).forEach(childItemName => {
      copyRecursiveSync(path.join(src, childItemName), path.join(dest, childItemName));
    });
  } else {
    fs.copyFileSync(src, dest);
  }
}

// Copy reports to `s4hana_pipeline/` for the pipeline to pick up
mkdirSyncRecursive('s4hana_pipeline/reports/junit');
fs.copyFileSync('report/junit.xml', 's4hana_pipeline/reports/junit/TEST-ALL.xml');

mkdirSyncRecursive('s4hana_pipeline/reports/coverage-reports');
fs.copyFileSync('coverage/cobertura-coverage.xml', 's4hana_pipeline/reports/coverage-reports/cobertura-coverage.xml');

mkdirSyncRecursive('s4hana_pipeline/reports/report-html/ut');

// Copy all files and subdirectories from coverage/lcov-report to s4hana_pipeline/reports/report-html/ut
copyRecursiveSync('coverage/lcov-report', 's4hana_pipeline/reports/report-html/ut');