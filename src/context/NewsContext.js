import React, { createContext, useContext, useReducer, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { vnExpressAPI as newsAPI } from '../services/vnExpressAPI';

const NewsContext = createContext();

const CACHE_KEY = 'cached_news';
const CACHE_TIMESTAMP_KEY = 'cache_timestamp';
const CACHE_EXPIRY = 30 * 60 * 1000; // 30 minutes

const newsReducer = (state, action) => {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    
    case 'SET_NEWS':
      return { 
        ...state, 
        news: action.payload, 
        loading: false,
        error: null 
      };
    
    case 'SET_ERROR':
      return { 
        ...state, 
        error: action.payload, 
        loading: false 
      };
    
    case 'SET_SELECTED_CATEGORY':
      return { 
        ...state, 
        selectedCategory: action.payload 
      };
    
    case 'SET_REFRESHING':
      return { 
        ...state, 
        refreshing: action.payload 
      };
    
    default:
      return state;
  }
};

const initialState = {
  news: [],
  loading: true,
  error: null,
  selectedCategory: 'all',
  refreshing: false,
};

export const NewsProvider = ({ children }) => {
  const [state, dispatch] = useReducer(newsReducer, initialState);

  const loadCachedNews = async () => {
    try {
      const cachedNews = await AsyncStorage.getItem(CACHE_KEY);
      const cacheTimestamp = await AsyncStorage.getItem(CACHE_TIMESTAMP_KEY);
      
      if (cachedNews && cacheTimestamp) {
        const currentTime = Date.now();
        const cacheTime = parseInt(cacheTimestamp);
        
        // Always load cached data first for better UX
        dispatch({ type: 'SET_NEWS', payload: JSON.parse(cachedNews) });
        
        // Check if cache is expired
        if (currentTime - cacheTime > CACHE_EXPIRY) {
          console.log('Cache expired, will refresh when online');
        }
      }
    } catch (error) {
      console.error('Error loading cached news:', error);
    }
  };

  const fetchNews = async (category = 'all', forceRefresh = false) => {
    try {
      if (!forceRefresh) {
        dispatch({ type: 'SET_LOADING', payload: true });
      } else {
        dispatch({ type: 'SET_REFRESHING', payload: true });
      }

      const newsData = await newsAPI.getNews(category);
      
      // Cache the news
      await AsyncStorage.setItem(CACHE_KEY, JSON.stringify(newsData));
      await AsyncStorage.setItem(CACHE_TIMESTAMP_KEY, Date.now().toString());
      
      dispatch({ type: 'SET_NEWS', payload: newsData });
      
      if (forceRefresh) {
        dispatch({ type: 'SET_REFRESHING', payload: false });
      }
      
    } catch (error) {
      console.error('Error fetching news:', error);
      dispatch({ type: 'SET_ERROR', payload: 'Failed to fetch news' });
      
      if (forceRefresh) {
        dispatch({ type: 'SET_REFRESHING', payload: false });
      }
    }
  };

  const refreshNews = async () => {
    await fetchNews(state.selectedCategory, true);
  };

  const selectCategory = (category) => {
    dispatch({ type: 'SET_SELECTED_CATEGORY', payload: category });
  };

  const getFilteredNews = () => {
    if (state.selectedCategory === 'all') {
      return state.news;
    }
    return state.news.filter(article => article.category === state.selectedCategory);
  };

  useEffect(() => {
    loadCachedNews();
  }, []);

  const value = {
    ...state,
    fetchNews,
    refreshNews,
    selectCategory,
    getFilteredNews,
  };

  return (
    <NewsContext.Provider value={value}>
      {children}
    </NewsContext.Provider>
  );
};

export const useNews = () => {
  const context = useContext(NewsContext);
  if (!context) {
    throw new Error('useNews must be used within NewsProvider');
  }
  return context;
};