import React from "react";
import { StyleSheet, View, ViewStyle } from "react-native";
import { ActivityIndicator, Text, Portal, useTheme } from "react-native-paper";
import { fontFamilies } from "../theme/typography";

interface CustomLoaderProps {
  visible: boolean;
  message?: string;
  isFullScreen?: boolean;
  style?: ViewStyle;
}

export const CustomLoader: React.FC<CustomLoaderProps> = ({
  visible,
  message,
  isFullScreen = true,
  style,
}) => {
  const theme = useTheme();

  if (!visible) {
    return null;
  }

  const content = (
    <View
      style={[
        isFullScreen ? styles.fullscreen : styles.inline,
        style,
        {
          backgroundColor: isFullScreen ? "rgba(0, 0, 0, 0.4)" : "transparent",
        },
      ]}
    >
      <View
        style={[styles.box, { backgroundColor: theme.colors.elevation.level3 }]}
      >
        <ActivityIndicator size="large" color={theme.colors.primary} />
        {message && (
          <Text style={[styles.text, { color: theme.colors.onSurface }]}>
            {message}
          </Text>
        )}
      </View>
    </View>
  );

  if (isFullScreen) {
    return <Portal>{content}</Portal>;
  }

  return content;
};

const styles = StyleSheet.create({
  fullscreen: {
    ...StyleSheet.absoluteFill,
    justifyContent: "center",
    alignItems: "center",
    zIndex: 9999,
  },
  inline: {
    padding: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  box: {
    padding: 24,
    borderRadius: 8,
    alignItems: "center",
    minWidth: 120,
    maxWidth: "80%",
  },
  text: {
    marginTop: 16,
    fontFamily: fontFamilies.medium,
    fontSize: 14,
    textAlign: "center",
  },
});
