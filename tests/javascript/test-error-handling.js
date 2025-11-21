// Test file for find-missing-error-handling.yml
// This file tests detection of async functions without try-catch

// =============================================================================
// POSITIVE CASES - These SHOULD match (async with await but no try-catch)
// =============================================================================

// SHOULD MATCH: Basic async without error handling
async function fetchDataNoHandler() {
  const response = await fetch('/api/data');
  return response.json();
}

// SHOULD MATCH: Multiple awaits without try-catch
async function multipleAwaitsNoHandler() {
  const user = await getUser();
  const posts = await getPosts(user.id);
  const comments = await getComments(posts[0].id);
  return { user, posts, comments };
}

// SHOULD MATCH: Async arrow function without try-catch
const arrowNoHandler = async (id) => {
  const data = await fetchById(id);
  return data;
};

// SHOULD MATCH: Async method without error handling
class ApiService {
  async getData() {
    const result = await this.request('/data');
    return result;
  }
}

// SHOULD MATCH: Nested await without error handling
async function nestedAwait() {
  const result = await (async () => {
    return await fetchData();
  })();
  return result;
}

// =============================================================================
// NEGATIVE CASES - These SHOULD NOT match
// =============================================================================

// SHOULD NOT MATCH: Proper try-catch error handling
async function withTryCatch() {
  try {
    const data = await fetch('/api/data');
    return data.json();
  } catch (error) {
    console.error('Error fetching data:', error);
    throw error;
  }
}

// SHOULD NOT MATCH: Try-catch-finally
async function withTryCatchFinally() {
  try {
    const result = await processData();
    return result;
  } catch (error) {
    handleError(error);
  } finally {
    cleanup();
  }
}

// SHOULD NOT MATCH: Async without await (no await = no need for try-catch in this context)
async function noAwait() {
  return Promise.resolve(42);
}

// SHOULD NOT MATCH: Regular synchronous function
function syncFunction() {
  const data = getSomeData();
  return data;
}

// SHOULD NOT MATCH: Promise.catch() handling (alternative pattern)
async function withCatchChain() {
  const data = await fetch('/api').catch(err => {
    console.error(err);
    return defaultData;
  });
  return data;
}

// SHOULD NOT MATCH: Error handling in caller
async function fetchUser(id) {
  // This function delegates error handling to caller
  // In real code, this might still need try-catch
  return await userApi.get(id);
}

async function caller() {
  try {
    const user = await fetchUser(123);
    return user;
  } catch (error) {
    console.error('Failed to fetch user');
  }
}

// SHOULD NOT MATCH: Multiple try-catch blocks
async function multipleTryCatch() {
  let user, posts;

  try {
    user = await getUser();
  } catch (error) {
    console.error('User fetch failed');
  }

  try {
    posts = await getPosts();
  } catch (error) {
    console.error('Posts fetch failed');
  }

  return { user, posts };
}
