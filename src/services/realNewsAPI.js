// Real News API Service
// Sử dụng NewsAPI.org hoặc API khác

const API_KEY = 'YOUR_API_KEY_HERE'; // Thay bằng API key thật
const BASE_URL = 'https://newsapi.org/v2';

export const newsAPI = {
  async getNews(category = 'general') {
    try {
      const categoryParam = category === 'all' ? 'general' : category;
      const url = `${BASE_URL}/top-headlines?category=${categoryParam}&country=us&apiKey=${API_KEY}`;
      
      const response = await fetch(url);
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.message || 'Network request failed');
      }
      
      // Transform API data to our format
      return data.articles.map((article, index) => ({
        id: `${index + 1}`,
        title: article.title,
        summary: article.description || '',
        content: article.content || article.description || '',
        category: categoryParam,
        author: article.author || 'Unknown',
        publishedAt: article.publishedAt,
        imageUrl: article.urlToImage || 'https://via.placeholder.com/400x200',
        readTime: '3 min read'
      }));
    } catch (error) {
      console.error('Error fetching news:', error);
      throw error;
    }
  },

  async getArticleById(id) {
    // Implement if needed
    throw new Error('Not implemented');
  },

  getCategories() {
    return [
      { id: 'all', name: 'All News' },
      { id: 'general', name: 'General' },
      { id: 'business', name: 'Business' },
      { id: 'entertainment', name: 'Entertainment' },
      { id: 'health', name: 'Health' },
      { id: 'science', name: 'Science' },
      { id: 'sports', name: 'Sports' },
      { id: 'technology', name: 'Technology' }
    ];
  }
};