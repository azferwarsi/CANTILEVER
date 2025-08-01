// script.js

const apiKey = '86d654a728244deb9a650eadf9a2c61b'; // Replace with your NewsAPI key
let currentCategory = 'general';

window.onload = () => {
  fetchNews(currentCategory);
};

function fetchNews(category) {
  const url = `https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=${apiKey}`;
  fetch(url)
    .then(response => response.json())
    .then(data => displayNews(data.articles))
    .catch(error => console.error('Error fetching news:', error));
}

function displayNews(articles) {
  const container = document.getElementById('newsContainer');
  container.innerHTML = '';
  articles.forEach(article => {
    const newsCard = document.createElement('div');
    newsCard.className = 'col-md-4';
    newsCard.innerHTML = `
      <div class="card">
        <img src="${article.urlToImage || ''}" class="card-img-top" alt="...">
        <div class="card-body">
          <h5 class="card-title">${article.title}</h5>
          <p class="card-text">${article.description || ''}</p>
          <a href="${article.url}" class="btn btn-primary" target="_blank">Read More</a>
        </div>
      </div>
    `;
    container.appendChild(newsCard);
  });
}

function filterCategory(category) {
  currentCategory = category;
  fetchNews(category);
}

function searchNews(event) {
  event.preventDefault();
  const query = document.getElementById('searchInput').value;
  const url = `https://newsapi.org/v2/everything?q=${encodeURIComponent(query)}&apiKey=${apiKey}`;
  fetch(url)
    .then(response => response.json())
    .then(data => displayNews(data.articles))
    .catch(error => console.error('Error searching news:', error));
}
