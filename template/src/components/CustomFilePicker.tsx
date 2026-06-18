import React, { useState } from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';
import { List, IconButton, useTheme, Button, HelperText } from 'react-native-paper';
import { pick, errorCodes, isErrorWithCode } from '@react-native-documents/picker';
import { fontFamilies } from '../theme/typography';

interface PickedFile {
  uri: string;
  name: string;
  size?: number | null;
  type?: string | null;
}

interface CustomFilePickerProps {
  onFilePicked: (files: PickedFile[]) => void;
  allowMultiSelection?: boolean;
  allowedTypes?: string[];
  label?: string;
  style?: ViewStyle;
}

export const CustomFilePicker: React.FC<CustomFilePickerProps> = ({
  onFilePicked,
  allowMultiSelection = false,
  allowedTypes,
  label = 'Pick File',
  style,
}) => {
  const theme = useTheme();
  const [selectedFiles, setSelectedFiles] = useState<PickedFile[]>([]);
  const [pickError, setPickError] = useState<string | null>(null);

  const handlePickFile = async () => {
    setPickError(null);
    try {
      const results = await pick({
        allowMultiSelection,
        type: allowedTypes,
        mode: 'import',
      });

      const formattedResults = results.map((file: any) => ({
        uri: file.uri,
        name: file.name || 'Unnamed file',
        size: file.size || null,
        type: file.type || null,
      }));

      setSelectedFiles(formattedResults);
      onFilePicked(formattedResults);
    } catch (err) {
      if (isErrorWithCode(err) && err.code === errorCodes.OPERATION_CANCELED) {
        // User dismissed the picker — not an error
        return;
      }
      if (__DEV__) {
        console.warn('[CustomFilePicker] File pick failed:', err);
      }
      setPickError('Failed to pick file. Please try again.');
    }
  };

  const handleRemoveFile = (index: number) => {
    const updated = [...selectedFiles];
    updated.splice(index, 1);
    setSelectedFiles(updated);
    onFilePicked(updated);
  };

  const formatSize = (bytes?: number | null) => {
    if (!bytes) {
      return 'Unknown size';
    }
    const kb = bytes / 1024;
    if (kb < 1024) {
      return `${kb.toFixed(1)} KB`;
    }
    const mb = kb / 1024;
    return `${mb.toFixed(1)} MB`;
  };

  return (
    <View style={[styles.container, style]}>
      <Button
        mode="outlined"
        icon="file-upload-outline"
        onPress={handlePickFile}
        style={styles.pickerButton}
        labelStyle={styles.btnLabel}
      >
        {label}
      </Button>
      <HelperText type="error" visible={!!pickError}>
        {pickError}
      </HelperText>

      {selectedFiles.length > 0 && (
        <View style={[styles.list, { backgroundColor: theme.colors.surfaceVariant }]}>
          {selectedFiles.map((file, index) => (
            <List.Item
              key={index}
              title={file.name}
              description={formatSize(file.size)}
              left={(props) => <List.Icon {...props} icon="file-document-outline" />}
              right={(props) => (
                <IconButton
                  {...props}
                  icon="close-circle-outline"
                  iconColor={theme.colors.error}
                  onPress={() => handleRemoveFile(index)}
                />
              )}
              titleStyle={styles.fileTitle}
              descriptionStyle={styles.fileDesc}
            />
          ))}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 8,
    width: '100%',
  },
  pickerButton: {
    borderRadius: 8,
    borderStyle: 'dashed',
    borderWidth: 1.5,
  },
  btnLabel: {
    fontFamily: fontFamilies.semibold,
  },
  list: {
    marginTop: 8,
    borderRadius: 8,
    overflow: 'hidden',
  },
  fileTitle: {
    fontFamily: fontFamilies.semibold,
    fontSize: 14,
  },
  fileDesc: {
    fontFamily: fontFamilies.regular,
    fontSize: 12,
  },
});
export default CustomFilePicker;
