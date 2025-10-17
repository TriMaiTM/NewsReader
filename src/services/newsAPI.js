// VnExpress News API Service
// Lấy dữ liệu thật từ VnExpress RSS feeds

import * as rssParser from 'react-native-rss-parser';

// VnExpress RSS URLs
const RSS_URLS = {
  'all': 'https://vnexpress.net/rss/tin-moi-nhat.rss',
  'technology': 'https://vnexpress.net/rss/so-hoa.rss',
  'sports': 'https://vnexpress.net/rss/the-thao.rss', 
  'business': 'https://vnexpress.net/rss/kinh-doanh.rss',
  'health': 'https://vnexpress.net/rss/suc-khoe.rss',
  'entertainment': 'https://vnexpress.net/rss/giai-tri.rss',
  'world': 'https://vnexpress.net/rss/the-gioi.rss',
  'politics': 'https://vnexpress.net/rss/thoi-su.rss'
};

// Fallback mock data for offline/error cases
const mockNews = [
  {
    id: '1',
    title: 'React Native 0.74 Released with New Architecture',
    summary: 'The latest version of React Native introduces significant performance improvements and new features.',
    content: `React Native 0.74 has been officially released, bringing with it a host of new features and improvements that developers have been eagerly waiting for.

## Key Features

### New Architecture
The new architecture provides better performance and stability across all platforms.

### Improved Developer Experience
Enhanced debugging tools and better error messages make development smoother.

### Performance Enhancements
- Faster app startup times
- Reduced memory usage
- Better animation performance

This release represents a major step forward for the React Native ecosystem and provides developers with the tools they need to build better mobile applications.`,
    category: 'technology',
    author: 'Tech News Team',
    publishedAt: '2024-10-16T10:00:00Z',
    imageUrl: 'https://via.placeholder.com/400x200/4A90E2/FFFFFF?text=React+Native',
    readTime: '3 min read'
  },
  {
    id: '2',
    title: 'Global Climate Summit Addresses Urgent Environmental Concerns',
    summary: 'World leaders gather to discuss climate change mitigation strategies and sustainable development goals.',
    content: `The Global Climate Summit 2024 has brought together world leaders, scientists, and environmental activists to address the mounting challenges of climate change.

## Summit Highlights

### Renewable Energy Initiatives
New commitments to increase renewable energy adoption by 50% over the next decade.

### Carbon Neutrality Goals
Several countries announced ambitious carbon neutrality targets for 2030.

### Green Technology Investment
$2 trillion pledge for green technology research and development.

The summit emphasizes the critical need for immediate action to combat climate change and protect our planet for future generations.`,
    category: 'environment',
    author: 'Environment Desk',
    publishedAt: '2024-10-16T08:30:00Z',
    imageUrl: 'https://via.placeholder.com/400x200/2ECC71/FFFFFF?text=Climate+Summit',
    readTime: '5 min read'
  },
  {
    id: '3',
    title: 'Breakthrough in AI Research: New Language Model Achieves Human-Level Understanding',
    summary: 'Scientists develop an AI system that demonstrates unprecedented language comprehension capabilities.',
    content: `Researchers at leading AI labs have announced a breakthrough in artificial intelligence that brings us closer to human-level language understanding.

## Research Breakthrough

### Advanced Language Processing
The new model demonstrates sophisticated reasoning and contextual understanding.

### Multimodal Capabilities
Integration of text, image, and audio processing in a unified system.

### Ethical AI Development
Strong focus on responsible AI development and safety measures.

This advancement represents a significant leap forward in AI research and opens up new possibilities for human-AI collaboration.`,
    category: 'technology',
    author: 'AI Research Team',
    publishedAt: '2024-10-16T14:15:00Z',
    imageUrl: 'https://via.placeholder.com/400x200/9B59B6/FFFFFF?text=AI+Research',
    readTime: '4 min read'
  },
  {
    id: '4',
    title: 'Olympic Games 2024: Records Broken and Hearts Won',
    summary: 'Athletes from around the world showcase incredible performances in this years Olympic Games.',
    content: `The 2024 Olympic Games have been nothing short of spectacular, with athletes pushing the boundaries of human performance and inspiring millions worldwide.

## Olympic Highlights

### Record-Breaking Performances
Multiple world records have been shattered across various disciplines.

### Inspiring Stories
Athletes overcome personal challenges to achieve their dreams.

### Global Unity
The games demonstrate the power of sport to bring people together.

The Olympics continue to be a celebration of human achievement, determination, and the pursuit of excellence.`,
    category: 'sports',
    author: 'Sports Correspondent',
    publishedAt: '2024-10-16T16:45:00Z',
    imageUrl: 'https://via.placeholder.com/400x200/E74C3C/FFFFFF?text=Olympics+2024',
    readTime: '6 min read'
  },
  {
    id: '5',
    title: 'Revolutionary Medical Treatment Shows Promise for Cancer Patients',
    summary: 'New immunotherapy approach demonstrates remarkable success rates in clinical trials.',
    content: `Medical researchers have announced promising results from clinical trials of a revolutionary cancer treatment that could transform patient outcomes.

## Medical Breakthrough

### Immunotherapy Innovation
The treatment harnesses the body's immune system to fight cancer more effectively.

### Clinical Trial Results
85% success rate observed in early-stage trials with minimal side effects.

### Future Applications
Potential for treating various types of cancer with personalized approaches.

This breakthrough offers new hope for cancer patients and represents a significant advancement in medical science.`,
    category: 'health',
    author: 'Medical News',
    publishedAt: '2024-10-16T12:20:00Z',
    imageUrl: 'https://via.placeholder.com/400x200/1ABC9C/FFFFFF?text=Medical+Breakthrough',
    readTime: '4 min read'
  },
  {
    id: '6',
    title: 'Stock Market Reaches New Heights Amid Economic Optimism',
    summary: 'Major indices hit record highs as investors show confidence in economic recovery.',
    content: `Global stock markets have reached unprecedented levels as investors display growing confidence in economic recovery and future growth prospects.

## Market Performance

### Record Highs
Major indices across the world have achieved new all-time highs.

### Economic Indicators
Positive employment data and GDP growth fuel investor optimism.

### Future Outlook
Analysts predict continued growth with cautious optimism about sustainability.

The market performance reflects broader economic trends and investor sentiment about future prosperity.`,
    category: 'business',
    author: 'Financial Reporter',
    publishedAt: '2024-10-16T09:10:00Z',
    imageUrl: 'https://via.placeholder.com/400x200/F39C12/FFFFFF?text=Stock+Market',
    readTime: '3 min read'
  }
];

const categories = [
  { id: 'all', name: 'Tin mới nhất' },
  { id: 'technology', name: 'Số hóa' },
  { id: 'sports', name: 'Thể thao' },
  { id: 'business', name: 'Kinh doanh' },
  { id: 'health', name: 'Sức khỏe' },
  { id: 'entertainment', name: 'Giải trí' },
  { id: 'world', name: 'Thế giới' },
  { id: 'politics', name: 'Thời sự' }
];

// Function to clean HTML content
const cleanHtmlContent = (html) => {
  if (!html) return '';
  return html
    .replace(/<[^>]*>/g, '') // Remove HTML tags
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ')
    .trim();
};

// Function to extract image from description
const extractImageFromDescription = (description) => {
  if (!description) return null;
  
  const imgMatch = description.match(/<img[^>]+src="([^">]+)"/);
  return imgMatch ? imgMatch[1] : null;
};

// Function to generate random read time
const generateReadTime = () => {
  const minutes = Math.floor(Math.random() * 5) + 2; // 2-6 minutes
  return `${minutes} phút đọc`;
};

export const newsAPI = {
  async getNews(category = 'all') {
    try {
      console.log(`Fetching news from VnExpress for category: ${category}`);
      
      const rssUrl = RSS_URLS[category] || RSS_URLS['all'];
      
      // Fetch RSS feed
      const response = await fetch(rssUrl);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const rssText = await response.text();
      
      // Parse RSS
      const rss = await rssParser.parse(rssText);
      
      // Transform RSS items to our format
      const articles = rss.items.slice(0, 20).map((item, index) => {
        const imageUrl = extractImageFromDescription(item.description) || 
                        'https://via.placeholder.com/400x200/0066CC/FFFFFF?text=VnExpress';
        
        const cleanTitle = cleanHtmlContent(item.title);
        const cleanDescription = cleanHtmlContent(item.description);
        
        // Create summary from description (first 150 characters)
        const summary = cleanDescription.length > 150 
          ? cleanDescription.substring(0, 150) + '...'
          : cleanDescription;

        return {
          id: `vnexpress_${index + 1}_${Date.now()}`,
          title: cleanTitle,
          summary: summary,
          content: `${cleanDescription}\n\nĐọc bài viết đầy đủ tại: ${item.links?.[0]?.url || item.id}`,
          category: category,
          author: 'VnExpress',
          publishedAt: item.published || new Date().toISOString(),
          imageUrl: imageUrl,
          readTime: generateReadTime(),
          sourceUrl: item.links?.[0]?.url || item.id
        };
      });
      
      console.log(`Successfully fetched ${articles.length} articles from VnExpress`);
      return articles;
      
    } catch (error) {
      console.error('Error fetching VnExpress news:', error);
      
      // Fallback to mock data
      console.log('Falling back to mock data...');
      
      if (category === 'all') {
        return mockNews;
      }
      
      return mockNews.filter(article => 
        article.category === category || 
        (category === 'politics' && article.category === 'environment') ||
        (category === 'world' && article.category === 'business')
      );
    }
  },

  async getArticleById(id) {
    // For VnExpress articles, we don't have individual article API
    // Return basic info or redirect to source URL
    return {
      id: id,
      title: 'Bài viết từ VnExpress',
      summary: 'Vui lòng truy cập VnExpress để đọc bài viết đầy đủ.',
      content: 'Bài viết đầy đủ có sẵn trên trang web VnExpress. Ứng dụng hiển thị bản tóm tắt từ RSS feed.',
      category: 'all',
      author: 'VnExpress',
      publishedAt: new Date().toISOString(),
      imageUrl: 'https://via.placeholder.com/400x200/0066CC/FFFFFF?text=VnExpress',
      readTime: '3 phút đọc'
    };
  },

  getCategories() {
    return categories;
  }
};