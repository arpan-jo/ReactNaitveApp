import React, { useState } from 'react';
import { StyleSheet } from 'react-native';
import { useTheme } from 'react-native-paper';
import { observer } from 'mobx-react-lite';
import { DrawerNavigationProp } from '@react-navigation/drawer';
import { useNavigation } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CustomHeader } from '../../components/CustomHeader';
import { CustomFAB } from '../../components/CustomFAB';
import { CustomDialog } from '../../components/CustomDialog';
import { HomeTopTabNavigator } from '../../navigation/TopTabNavigator';
import { DrawerParamList } from '../../navigation/DrawerNavigator';

export const HomeScreen = observer(() => {
  const { t } = useTranslation();
  const theme = useTheme();
  const navigation = useNavigation<DrawerNavigationProp<DrawerParamList>>();
  const [showAddDialog, setShowAddDialog] = useState(false);

  return (
    <SafeAreaView
      edges={['bottom', 'left', 'right']}
      style={[styles.container, { backgroundColor: theme.colors.background }]}
    >
      <CustomHeader
        title={t('home.title')}
        onMenuPress={() => navigation.openDrawer()}
      />

      <HomeTopTabNavigator />

      <CustomFAB
        icon="plus"
        onPress={() => setShowAddDialog(true)}
        label={t('home.fabLabel')}
      />

      <CustomDialog
        visible={showAddDialog}
        title={t('home.fabLabel')}
        message="This is a demonstration of opening a custom alert modal on Floating Action Button (FAB) pressed. Reusable components work instantly!"
        confirmText={t('common.ok')}
        onConfirm={() => setShowAddDialog(false)}
        onDismiss={() => setShowAddDialog(false)}
        showCancel={false}
      />
    </SafeAreaView>
  );
});

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default HomeScreen;
