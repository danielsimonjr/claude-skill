// Test file for find-async-without-await.yml
// This file tests detection of async functions that don't use await

// =============================================================================
// POSITIVE CASES - These SHOULD match (async without await)
// =============================================================================

// SHOULD MATCH: Simple async function without await
async function noAwaitFunction() {
  return 42;
}

// SHOULD MATCH: Async arrow function without await
const noAwaitArrow = async () => {
  console.log('No await here');
  return 'done';
};

// SHOULD MATCH: Async method without await
class MyClass {
  async noAwaitMethod() {
    return this.value;
  }
}

// SHOULD MATCH: Async function that only calls non-async functions
async function onlySync() {
  const result = Math.random();
  console.log(result);
  return result;
}

// SHOULD MATCH: Async IIFE without await
(async () => {
  console.log('Immediate execution');
})();

// =============================================================================
// NEGATIVE CASES - These SHOULD NOT match (async with await)
// =============================================================================

// SHOULD NOT MATCH: Proper async function with await
async function withAwait() {
  const data = await fetch('/api');
  return data;
}

// SHOULD NOT MATCH: Async arrow with await
const arrowWithAwait = async () => {
  const result = await Promise.resolve(42);
  return result;
};

// SHOULD NOT MATCH: Async method with await
class GoodClass {
  async properMethod() {
    const data = await this.fetchData();
    return data;
  }
}

// SHOULD NOT MATCH: Multiple awaits
async function multipleAwaits() {
  const user = await getUser();
  const posts = await getPosts(user.id);
  return { user, posts };
}

// SHOULD NOT MATCH: Await in nested function (still counts)
async function nestedAwait() {
  const helper = async () => {
    await doSomething();
  };
  await helper();
}

// SHOULD NOT MATCH: Regular synchronous function
function normalFunction() {
  return 42;
}

// SHOULD NOT MATCH: Arrow function (not async)
const regularArrow = () => {
  return 'not async';
};
