#!/usr/bin/env bun

// Keep process.cwd() unchanged so each invocation operates on the directory
// where the user launched it, while module resolution stays rooted in this
// installed repository.
await import('../src/dev-entry.ts')
