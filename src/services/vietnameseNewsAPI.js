// Vietnamese News API Service
// Sử dụng API tin tức Việt Nam

export const vietnameseNewsAPI = {
  async getNews(category = 'all') {
    try {
      // VnExpress API (unofficial)
      const baseUrl = 'https://vnexpress.net/rss';
      const categoryMap = {
        'all': 'home.rss',
        'technology': 'so-hoa.rss',
        'sports': 'the-thao.rss',
        'business': 'kinh-doanh.rss',
        'health': 'suc-khoe.rss',
        'entertainment': 'giai-tri.rss'
      };
      
      const rssUrl = `${baseUrl}/${categoryMap[category] || categoryMap.all}`;
      
      // Cần sử dụng RSS parser hoặc backend proxy
      // Vì CORS policy, cần backend để fetch RSS
      
      const response = await fetch(`YOUR_BACKEND_API/parse-rss?url=${encodeURIComponent(rssUrl)}`);
      const data = await response.json();
      
      return data.articles;
    } catch (error) {
      console.error('Error fetching Vietnamese news:', error);
      throw error;
    }
  }
};

// Alternative: Sử dụng các API tin tức Việt Nam khác
// - Dan Tri API
// - Tuoi Tre API
// - Thanh Nien API