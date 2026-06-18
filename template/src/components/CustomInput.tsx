import React, { useState } from 'react';
import { StyleSheet, View, ViewStyle, TextStyle } from 'react-native';
import { TextInput, HelperText } from 'react-native-paper';
import { fontFamilies } from '../theme/typography';

interface CustomInputProps {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  onBlur?: () => void;
  placeholder?: string;
  error?: string;
  secureTextEntry?: boolean;
  keyboardType?: 'default' | 'email-address' | 'numeric' | 'phone-pad';
  leftIcon?: string;
  rightIcon?: string;
  onRightIconPress?: () => void;
  style?: ViewStyle;
  inputStyle?: TextStyle;
  disabled?: boolean;
}

export const CustomInput: React.FC<CustomInputProps> = ({
  label,
  value,
  onChangeText,
  onBlur,
  placeholder,
  error,
  secureTextEntry = false,
  keyboardType = 'default',
  leftIcon,
  rightIcon,
  onRightIconPress,
  style,
  inputStyle,
  disabled = false,
}) => {
  const [passwordVisible, setPasswordVisible] = useState(!secureTextEntry);

  const getRightIcon = () => {
    if (secureTextEntry) {
      return (
        <TextInput.Icon
          icon={passwordVisible ? 'eye-off' : 'eye'}
          onPress={() => setPasswordVisible(!passwordVisible)}
        />
      );
    }
    if (rightIcon) {
      return <TextInput.Icon icon={rightIcon} onPress={onRightIconPress} />;
    }
    return null;
  };

  return (
    <View style={[styles.container, style]}>
      <TextInput
        label={label}
        value={value}
        onChangeText={onChangeText}
        onBlur={onBlur}
        placeholder={placeholder}
        secureTextEntry={secureTextEntry && !passwordVisible}
        keyboardType={keyboardType}
        disabled={disabled}
        mode="outlined"
        error={!!error}
        left={leftIcon ? <TextInput.Icon icon={leftIcon} /> : null}
        right={getRightIcon()}
        style={[styles.input, inputStyle]}
      />
      <HelperText type="error" visible={!!error} style={styles.errorText}>
        {error}
      </HelperText>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 4,
    width: '100%',
  },
  input: {
    fontFamily: fontFamilies.regular,
    fontSize: 16,
  },
  errorText: {
    fontFamily: fontFamilies.regular,
    fontSize: 12,
  },
});
