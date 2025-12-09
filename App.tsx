import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StyleSheet } from 'react-native';
import { WebView } from 'react-native-webview';

const WEB_APP_URL = 'https://pijamamode.devsolcom.com/';

const App = () => (
  <SafeAreaView style={styles.container}>
    <WebView 
      source={{ uri: WEB_APP_URL }}
      startInLoadingState
      style={styles.webview}
    />
  </SafeAreaView>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff'
  },
  webview: {
    flex: 1
  },
});

export default App;
