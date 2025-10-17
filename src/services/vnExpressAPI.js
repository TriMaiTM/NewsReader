// VnExpress RSS News Service
import RSSParser from 'react-native-rss-parser';
import { fallbackNewsService } from './fallbackNewsService';
import { fallbackNewsData, fallbackCategories } from './fallbackData';

// VnExpress RSS endpoints
const RSS_URLS = {
  'trangchu': 'https://vnexpress.net/rss/tin-moi-nhat.rss',
  'thoisu': 'https://vnexpress.net/rss/thoi-su.rss',
  'thegioi': 'https://vnexpress.net/rss/the-gioi.rss', 
  'kinhdoanh': 'https://vnexpress.net/rss/kinh-doanh.rss',
  'giaitri': 'https://vnexpress.net/rss/giai-tri.rss',
  'thethao': 'https://vnexpress.net/rss/the-thao.rss',
  'phapluat': 'https://vnexpress.net/rss/phap-luat.rss',
  'giaoduc': 'https://vnexpress.net/rss/giao-duc.rss',
  'suckhoe': 'https://vnexpress.net/rss/suc-khoe.rss',
  'doisong': 'https://vnexpress.net/rss/gia-dinh.rss',
  'dulich': 'https://vnexpress.net/rss/du-lich.rss',
  'sohoa': 'https://vnexpress.net/rss/so-hoa.rss',
  'xe': 'https://vnexpress.net/rss/oto-xe-may.rss'
};

const categories = [
  { id: 'all', name: 'Tất cả' },
  { id: 'trangchu', name: 'Trang chủ' },
  { id: 'thoisu', name: 'Thời sự' },
  { id: 'thegioi', name: 'Thế giới' },
  { id: 'kinhdoanh', name: 'Kinh doanh' },
  { id: 'giaitri', name: 'Giải trí' },
  { id: 'thethao', name: 'Thể thao' },
  { id: 'phapluat', name: 'Pháp luật' },
  { id: 'giaoduc', name: 'Giáo dục' },
  { id: 'suckhoe', name: 'Sức khỏe' },
  { id: 'doisong', name: 'Đời sống' },
  { id: 'dulich', name: 'Du lịch' },
  { id: 'sohoa', name: 'Số hóa' },
  { id: 'xe', name: 'Xe' }
];



export const vnExpressAPI = {
  async getNews(category = 'all') {
    try {
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      let allNews = [];
      
      if (category === 'all') {
        // Lấy từ trang chủ khi chọn "Tất cả"
        const rssUrl = RSS_URLS.trangchu;
        
        // Sử dụng CORS proxy cho web, direct fetch cho mobile
        const proxyUrl = `https://api.allorigins.win/get?url=${encodeURIComponent(rssUrl)}`;
        const finalUrl = typeof window !== 'undefined' ? proxyUrl : rssUrl;
        
        const response = await fetch(finalUrl);
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        let responseData;
        if (typeof window !== 'undefined') {
          // Web: parse JSON response from proxy
          const jsonData = await response.json();
          responseData = jsonData.contents;
        } else {
          // Mobile: direct RSS text
          responseData = await response.text();
        }
        
        const rss = await RSSParser.parse(responseData);
        
        allNews = this.transformRSSToNews(rss.items, 'trangchu');
      } else {
        const rssUrl = RSS_URLS[category];
        if (!rssUrl) {
          throw new Error(`Category ${category} not found`);
        }
        
        // Sử dụng CORS proxy cho web, direct fetch cho mobile
        const proxyUrl = `https://api.allorigins.win/get?url=${encodeURIComponent(rssUrl)}`;
        const finalUrl = typeof window !== 'undefined' ? proxyUrl : rssUrl;
        
        const response = await fetch(finalUrl);
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        let responseData;
        if (typeof window !== 'undefined') {
          // Web: parse JSON response from proxy
          const jsonData = await response.json();
          responseData = jsonData.contents;
        } else {
          // Mobile: direct RSS text
          responseData = await response.text();
        }
        
        const rss = await RSSParser.parse(responseData);
        
        allNews = this.transformRSSToNews(rss.items, category);
      }
      
      return allNews.slice(0, 20); // Giới hạn 20 tin
      
    } catch (error) {
      console.error('Error fetching VnExpress news:', error);
      console.log('Switching to fallback news service...');
      
      // Sử dụng fallback service khi có lỗi CORS hoặc network
      return await fallbackNewsService.getNews(category);
    }
  },

  transformRSSToNews(rssItems, category) {
    return rssItems.map((item, index) => {
      // Extract image from description HTML
      let imageUrl = 'https://via.placeholder.com/400x200/007AFF/FFFFFF?text=VnExpress';
      
      if (item.description) {
        const imgMatch = item.description.match(/<img[^>]+src="([^">]+)"/);
        if (imgMatch && imgMatch[1]) {
          imageUrl = imgMatch[1];
        }
      }
      
      // Clean description (remove HTML tags)
      let cleanDescription = item.description || item.title || '';
      cleanDescription = cleanDescription.replace(/<[^>]*>/g, ''); // Remove HTML tags
      cleanDescription = cleanDescription.replace(/&nbsp;/g, ' '); // Replace &nbsp;
      cleanDescription = cleanDescription.trim();
      
      // Limit description length
      if (cleanDescription.length > 200) {
        cleanDescription = cleanDescription.substring(0, 200) + '...';
      }
      
      return {
        id: `vnexpress_${category}_${index}_${Date.now()}`,
        title: item.title || 'Không có tiêu đề',
        summary: cleanDescription,
        content: item.description || cleanDescription,
        category: category,
        author: 'VnExpress',
        publishedAt: item.published || new Date().toISOString(),
        imageUrl: imageUrl,
        readTime: this.calculateReadTime(cleanDescription),
        url: item.id || item.link || ''
      };
    });
  },

  calculateReadTime(text) {
    const wordsPerMinute = 200; // Average reading speed
    const wordCount = text.split(' ').length;
    const readTime = Math.ceil(wordCount / wordsPerMinute);
    return readTime <= 1 ? '1 phút đọc' : `${readTime} phút đọc`;
  },

  async getArticleById(id) {
    // For RSS feeds, we don't have individual article endpoints
    // Return placeholder or implement web scraping if needed
    await new Promise(resolve => setTimeout(resolve, 500));
    
    throw new Error('Chi tiết bài viết chưa được hỗ trợ với RSS feed');
  },

  getCategories() {
    // Return combined categories for better fallback support
    return categories.length > 0 ? categories : fallbackCategories;
  },

  // Test connection
  async testConnection() {
    try {
      const response = await fetch(RSS_URLS.trangchu);
      return response.ok;
    } catch (error) {
      return false;
    }
  }
};