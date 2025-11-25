#!/usr/bin/env node

const pty = require('node-pty');
const { program } = require('commander');
const os = require('os');

program
  .version('1.0.0')
  .requiredOption('-p, --password <password>', 'Password to use')
  .argument('<command...>', 'Command to execute')
  .parse(process.argv);

const options = program.opts();
const commandArgs = program.args;

if (commandArgs.length === 0) {
  console.error('Error: No command specified.');
  process.exit(1);
}

const cmd = commandArgs[0];
const args = commandArgs.slice(1);
const password = options.password;

// Create the pseudo-terminal
const ptyProcess = pty.spawn(cmd, args, {
  name: 'xterm-color',
  cols: process.stdout.columns || 80,
  rows: process.stdout.rows || 24,
  cwd: process.cwd(),
  env: process.env
});

let passwordSent = false;

// Handle data from the PTY
ptyProcess.onData((data) => {
  process.stdout.write(data);

  // Simple heuristic to detect password prompt
  // We look for "password:" or "Password:" at the end of the chunk or near it
  if (data.includes('password:') || data.includes('Password:')) {
    ptyProcess.write(password + '\r');
  }
});

// Handle PTY exit
ptyProcess.onExit(({ exitCode, signal }) => {
  process.exit(exitCode);
});

// Handle resizing
if (process.stdout.isTTY) {
  process.stdout.on('resize', () => {
    const { columns, rows } = process.stdout;
    ptyProcess.resize(columns, rows);
  });
}
