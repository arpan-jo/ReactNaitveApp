import React from 'react';
import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Text, Card, useTheme } from 'react-native-paper';
import { observer } from 'mobx-react-lite';
import { DrawerNavigationProp } from '@react-navigation/drawer';
import { useNavigation } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import { CustomHeader } from '../../components/CustomHeader';
import { CustomSwitch } from '../../components/CustomSwitch';
import { CustomLanguageToggler } from '../../components/CustomLanguageToggler';
import { useStores } from '../../store';
import { fontFamilies } from '../../theme/typography';
import { DrawerParamList } from '../../navigation/DrawerNavigator';

export const SettingsScreen = observer(() => {
  const { t } = useTranslation();
  const theme = useTheme();
  const { themeStore } = useStores();
  const navigation = useNavigation<DrawerNavigationProp<DrawerParamList>>();

  return (
    <SafeAreaView edges={['bottom', 'left', 'right']} style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <CustomHeader
        title={t('settings.title')}
        onMenuPress={() => navigation.openDrawer()}
      />

      <View style={styles.content}>
        <Text variant="titleLarge" style={[styles.sectionTitle, { color: theme.colors.onSurface }]}>
          {t('settings.themeSection')}
        </Text>
        <Card style={styles.card}>
          <CustomSwitch
            label={t('settings.themeDark')}
            value={themeStore.isDarkMode}
            onValueChange={(val) => themeStore.setDarkMode(val)}
          />
        </Card>

        <Text variant="titleLarge" style={[styles.sectionTitle, { color: theme.colors.onSurface }]}>
          {t('settings.languageSection')}
        </Text>
        <Card style={styles.card}>
          <View style={styles.langWrapper}>
            <CustomLanguageToggler />
          </View>
        </Card>
      </View>
    </SafeAreaView>
  );
});

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  sectionTitle: {
    fontFamily: fontFamilies.bold,
    marginTop: 20,
    marginBottom: 10,
  },
  card: {
    borderRadius: 8,
    overflow: 'hidden',
  },
  langWrapper: {
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
});
export default SettingsScreen;
