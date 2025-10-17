import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  StatusBar, 
  SafeAreaView,
  Alert 
} from 'react-native';
import NetInfo from '@react-native-community/netinfo';
import NewsScreen from './src/screens/NewsScreen';
import { NewsProvider } from './src/context/NewsContext';

export default function App() {
  const [isConnected, setIsConnected] = useState(true);

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener(state => {
      setIsConnected(state.isConnected);
      
      if (!state.isConnected) {
        Alert.alert(
          'Chế độ Offline', 
          'Bạn đang offline. Hiển thị tin tức đã lưu.',
          [{ text: 'OK' }]
        );
      }
    });

    return () => unsubscribe();
  }, []);

  return (
    <NewsProvider>
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor="#f8f9fa" />
        
        {!isConnected && (
          <View style={styles.offlineBar}>
            <Text style={styles.offlineText}>📱 Chế độ Offline - Hiển thị tin đã lưu</Text>
          </View>
        )}
        
        <NewsScreen isConnected={isConnected} />
      </SafeAreaView>
    </NewsProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  offlineBar: {
    backgroundColor: '#ff6b35',
    padding: 8,
    alignItems: 'center',
  },
  offlineText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
});