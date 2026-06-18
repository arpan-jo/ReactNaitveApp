import 'react-native-gesture-handler'; // Required at the absolute top for gesture compatibility
import React from 'react';
import { StatusBar } from 'react-native';
import { Provider as PaperProvider } from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { observer } from 'mobx-react-lite';

// Initialize i18n configuration
import './src/utils/i18n';

import { StoreProvider, useStores } from './src/store';
import AppNavigator from './src/navigation/AppNavigator';
import { AppLightTheme, AppDarkTheme } from './src/theme';

const AppContent = observer(() => {
  const { themeStore } = useStores();
  const theme = themeStore.isDarkMode ? AppDarkTheme : AppLightTheme;

  return (
    <PaperProvider theme={theme}>
      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle={themeStore.isDarkMode ? 'light-content' : 'dark-content'}
      />
      <AppNavigator />
    </PaperProvider>
  );
});

export default function App() {
  return (
    <SafeAreaProvider>
      <StoreProvider>
        <AppContent />
      </StoreProvider>
    </SafeAreaProvider>
  );
}
