// 1. Define the API endpoint (Using a public mock API to stimulate 5 articles)
const API_URL = "https://jsonplaceholder.typicode.com/posts?_limit=5";

// 2. Target the container where we will inject our data
const dataContainer = document.getElementById('data-container');

// 3. Create an asynchronous function
async function fetchAuthorData() {
  try {
    // 'await' pauses this specific function until the network request finishes
    const response = await fetch(API_URL);
    
    // Convert the raw network response into a usable JSON object
    const data = await response.json();
    
    // Console log for standard debugging
    console.log("Data fetched successfully:", data);
    
    // FOR MOBILE TESTING
    // Mobile browsers don't always have easy-to-access dev tools/consoles
    // So, we will dump the raw JSON string directly onto your screen!
    // The <pre> tag preserves the space and line breaks of the JSON.
    dataContainer.innerHTML = `<pre>${JSON.stringify(data, null, 2)}</pre>`;
    
  } catch (error) {
    // If the internet is down or the API fails, this block runs
    console.error("Network Error:", error);
    dataContainer.innerHTML = '<p style="color: red; font-weight: bold;">Debug Error: ${error.message}</p>';
  }
}

// 4. Execute the function immediately when the file loads
fetchAuthorData();