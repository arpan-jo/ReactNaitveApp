import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';

interface ColProps {
  children: React.ReactNode;
  span?: number; // 1 to 12
  flex?: number | string;
  alignItems?: 'flex-start' | 'flex-end' | 'center' | 'stretch' | 'baseline';
  justifyContent?: 'flex-start' | 'flex-end' | 'center' | 'space-between' | 'space-around' | 'space-evenly';
  style?: ViewStyle;
}

export const Col: React.FC<ColProps> = ({
  children,
  span,
  flex,
  alignItems = 'stretch',
  justifyContent = 'flex-start',
  style,
}) => {
  const getWidth = () => {
    if (span) {
      // Calculates percentage width based on 12-column grid system
      return `${(span / 12) * 100}%`;
    }
    return undefined;
  };

  return (
    <View
      style={[
        styles.col,
        {
          alignItems,
          justifyContent,
          width: getWidth(),
          flex: flex !== undefined ? (flex as any) : (span ? undefined : 1), // Defaults to flex: 1 if no span or flex is defined
        },
        style,
      ]}
    >
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  col: {
    flexDirection: 'column',
  },
});
export default Col;
