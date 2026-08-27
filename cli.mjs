#!/usr/bin/env node

const args = process.argv.slice(2);

if (args.length === 1 && args[0] === '--help') {
  process.stdout.write('Usage: yaml-key-sort < input.yaml\n');
  process.exitCode = 0;
} else {
  process.stderr.write('yaml-key-sort: usage: target behavior intentionally unsupported\n');
  process.exitCode = 2;
}
