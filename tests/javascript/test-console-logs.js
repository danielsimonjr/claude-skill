// Test file for find-console-logs.yml
// This file tests detection of console method calls

// =============================================================================
// POSITIVE CASES - These SHOULD match
// =============================================================================

// SHOULD MATCH: Basic console.log
console.log('Debug message');

// SHOULD MATCH: console.log with multiple arguments
console.log('User:', user, 'Action:', action);

// SHOULD MATCH: console.warn
console.warn('This is a warning');

// SHOULD MATCH: console.error
console.error('An error occurred');

// SHOULD MATCH: console.debug
console.debug('Debug info');

// SHOULD MATCH: console.info
console.info('Information message');

// SHOULD MATCH: Console in function
function debugUser(user) {
  console.log('User data:', user);
}

// SHOULD MATCH: Console in conditional
if (DEBUG) {
  console.log('Debug mode enabled');
}

// SHOULD MATCH: Console with template literal
console.log(`Processing item ${id}`);

// SHOULD MATCH: Chained console methods
function process() {
  console.log('Starting...');
  doWork();
  console.log('Done');
}

// =============================================================================
// NEGATIVE CASES - These SHOULD NOT match
// =============================================================================

// SHOULD NOT MATCH: Custom logger object
const logger = {
  log: function(msg) {
    // custom implementation
  }
};
logger.log('This is not console.log');

// SHOULD NOT MATCH: Variable named console
const console = createCustomConsole();
console.write('Not the global console');

// SHOULD NOT MATCH: console.table (often kept for debugging)
// Note: The rule might still catch this - adjust rule if needed
// console.table(data);

// SHOULD NOT MATCH: Comment mentioning console
// Use console.log for debugging

// SHOULD NOT MATCH: String containing 'console.log'
const code = "console.log('example')";

// SHOULD NOT MATCH: Method named 'log' on different object
const customLog = {
  log: (msg) => writeToFile(msg)
};
customLog.log('test');
