import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';

interface RowProps {
  children: React.ReactNode;
  alignItems?: 'flex-start' | 'flex-end' | 'center' | 'stretch' | 'baseline';
  justifyContent?: 'flex-start' | 'flex-end' | 'center' | 'space-between' | 'space-around' | 'space-evenly';
  gap?: number;
  wrap?: boolean;
  style?: ViewStyle;
}

export const Row: React.FC<RowProps> = ({
  children,
  alignItems = 'stretch',
  justifyContent = 'flex-start',
  gap = 0,
  wrap = true,
  style,
}) => {
  return (
    <View
      style={[
        styles.row,
        {
          alignItems,
          justifyContent,
          gap,
          flexWrap: wrap ? 'wrap' : 'nowrap',
        },
        style,
      ]}
    >
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    width: '100%',
  },
});
export default Row;
