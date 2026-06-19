const API_URL = 'https://jsonplaceholder.typicode.com/posts?_limit=10'; // Upload to 10 for better searching!
const dataContainer = document.getElementById('data-container');
const searchInput = document.getElementById('search-input'); // Target the new search bar

// STATE MANAGEMENT: We create an empty global array to hold our data
let allArticles = [];

// FUNCTION 1: RENDER THE CARDS
// We moved the .map() logic into its own function so we can reuse it!
function renderCards(dataArray) {
  // If the search yields no results, show a message
  if (dataArray.length === 0) {
    dataContainer.innerHTML = '<p style="grid-column: 1 / -1; text-align: center;">No articles match your search.</p>';
    return;
  }
  
  const cardsHTML = dataArray.map(function(article) {
    return `
    <div class="article-card">
       <h3>${article.title.substring(0, 30)}...</h3>
       <p>${article.body.substring(0, 80)}...</p>
       <div class="card-footer">
           <span>Article ID: ${article.id}</span>
           <button class="action-btn">View Stats</button>
        </div>
      </div>
    `;
  }).join('');
  dataContainer.innerHTML = cardsHTML;
}

// FUNCTION 2: FETCH THE DATA
async function fetchAuthorData() {
  try {
    const response = await fetch(API_URL);
    
    // Save the fetched data to our global STATE variable
    allArticles = await response.json();
    
    // Call our render function using the global state
    renderCards(allArticles);
  } catch (error) {
    console.error("Network Error:", error);
    dataContainer.innerHTML = `<p style="color: red; font-weight: blod;">Debug Error: ${error.message}</p>`;
  }
}

// FUNCTION 3: LISTEN FOR SEARCH INPUT
// 'input' fires every single time a user types or deletes a letter
searchInput.addEventListener('input', function(event) {
  // Get what the user typed and make it lowercase
  const searchTerm = event.target.value.toLowerCase();
  
  // Filter our global state. Keep the article if the title contains the search term.
  const filteredArticles = allArticles.filter(function(article) {
    return article.title.toLowerCase().includes(searchTerm);
   });
   // Re-render the screen using only the filtered array!
   renderCards(filteredArticles);
});

// Kick off the application on load
fetchAuthorData();
