import React, { useEffect, useState } from 'react';
import { AppState } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { AuthProvider } from './src/context/AuthContext';
import { BookmarkProvider } from './src/context/BookmarkContext';
import { ThemeProvider, useTheme } from './src/context/ThemeContext';
import { warmupBackend } from './src/services/djangoApi';
import { checkForAppUpdate } from './src/services/versionService';
import UpdateModal from './src/components/UpdateModal';
import AppNavigator from './src/navigation/AppNavigator';

function MainApp() {
  const { isDarkMode } = useTheme();
  const [updateInfo, setUpdateInfo] = useState(null);
  const [updateModalVisible, setUpdateModalVisible] = useState(false);

  useEffect(() => {
    // Wake backend immediately and whenever app returns to foreground
    warmupBackend();
    const sub = AppState.addEventListener('change', (nextState) => {
      if (nextState === 'active') {
        warmupBackend();
      }
    });

    // Check if a newer version is published on Google Play
    checkForAppUpdate().then((res) => {
      if (res?.updateAvailable) {
        setUpdateInfo(res);
        setUpdateModalVisible(true);
      }
    });

    return () => sub.remove();
  }, []);

  return (
    <NavigationContainer>
      <StatusBar style={isDarkMode ? 'light' : 'dark'} />
      <AppNavigator />
      {updateInfo && (
        <UpdateModal
          visible={updateModalVisible}
          currentVersion={updateInfo.currentVersion}
          latestVersion={updateInfo.latestVersion}
          releaseNotes={updateInfo.releaseNotes}
          playStoreUrl={updateInfo.playStoreUrl}
          forceUpdate={updateInfo.forceUpdate}
          onClose={() => setUpdateModalVisible(false)}
        />
      )}
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <AuthProvider>
          <BookmarkProvider>
            <MainApp />
          </BookmarkProvider>
        </AuthProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
