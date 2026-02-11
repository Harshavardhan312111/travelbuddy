// Simple script to start the backend server
const { exec } = require('child_process');
const path = require('path');

console.log('Starting TravelBuddy backend server...');

// Change to backend directory and start the server
const backendPath = path.join(__dirname);
const command = `cd ${backendPath} && npm start`;

const child = exec(command, (error, stdout, stderr) => {
  if (error) {
    console.error(`Error starting server: ${error}`);
    return;
  }
  if (stderr) {
    console.error(`Server stderr: ${stderr}`);
    return;
  }
  console.log(`Server started successfully`);
  console.log(stdout);
});

child.stdout.on('data', (data) => {
  console.log(data);
});

child.stderr.on('data', (data) => {
  console.error(data);
});
