import React from 'react';
import { StyleSheet, ViewStyle } from 'react-native';
import { Divider } from 'react-native-paper';

interface CustomDividerProps {
  style?: ViewStyle;
  marginVertical?: number;
}

export const CustomDivider: React.FC<CustomDividerProps> = ({
  style,
  marginVertical = 12,
}) => {
  return (
    <Divider
      style={[
        styles.divider,
        { marginVertical },
        style,
      ]}
    />
  );
};

const styles = StyleSheet.create({
  divider: {
    height: 1,
    width: '100%',
  },
});
