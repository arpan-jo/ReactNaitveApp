import React, { memo, useEffect, useRef } from 'react';
import { StyleSheet, View, StyleProp, ViewStyle } from 'react-native';
import { Button, ProgressBar, Text, useTheme, Surface } from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useDownload, viewDocument, getMimeType } from '@app/core';
import { fontFamilies } from '../theme/typography';

interface CustomDocumentViewButtonProps {
  /** File path, local URI, or remote URL (http/https) */
  uri: string;
  /** Saved filename including extension (required for remote URLs), e.g. "report.pdf" */
  filename?: string;
  /** Button label shown in idle state */
  label?: string;
  /** Title shown in iOS QuickLook header. Defaults to the filename. */
  title?: string;
  /** Custom mime-type. If not provided, it will be inferred from the filename. */
  mimeType?: string;
  /** Storage location for remote downloads: 'documents' or 'cache' (default) */
  destination?: 'documents' | 'cache';
  /** Optional HTTP headers forwarded to the download request */
  headers?: Record<string, string>;
  /** Called when the document opens successfully */
  onOpen?: () => void;
  /** Called if download or opening fails. Receives the error message. */
  onError?: (error: string) => void;
  style?: StyleProp<ViewStyle>;
}

const formatBytes = (bytes: number): string => {
  if (bytes <= 0) { return '0 B'; }
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(1024));
  return `${(bytes / Math.pow(1024, i)).toFixed(1)} ${sizes[i]}`;
};

export const CustomDocumentViewButton = memo<CustomDocumentViewButtonProps>(function CustomDocumentViewButton({
  uri,
  filename,
  label = 'View Document',
  title,
  mimeType,
  destination = 'cache',
  headers,
  onOpen,
  onError,
  style,
}) {
  const theme = useTheme();
  const isRemote = uri.startsWith('http://') || uri.startsWith('https://');

  const {
    download,
    cancel,
    reset,
    isDownloading,
    progress,
    bytesReceived,
    totalBytes,
    filePath,
    error,
  } = useDownload();

  const isDownloadingCompletedRef = useRef(false);
  const onOpenRef = useRef(onOpen);
  const onErrorRef = useRef(onError);

  useEffect(() => { onOpenRef.current = onOpen; });
  useEffect(() => { onErrorRef.current = onError; });

  // Reset downloader state when the document URI changes
  useEffect(() => {
    reset();
  }, [uri, reset]);

  // Open the document once downloading is complete
  useEffect(() => {
    if (filePath && isDownloadingCompletedRef.current) {
      isDownloadingCompletedRef.current = false;
      const targetFilename = filename || 'document';
      const inferredMime = mimeType || getMimeType(targetFilename);

      viewDocument({
        uri: filePath,
        title: title || targetFilename,
        mimeType: inferredMime,
      })
        .then(() => {
          onOpenRef.current?.();
        })
        .catch((err: any) => {
          const errMsg = err?.message || 'Failed to open document.';
          onErrorRef.current?.(errMsg);
        });
    }
  }, [filePath, filename, mimeType, title]);

  // Handle opening local document directly
  const handleOpenLocal = async () => {
    try {
      const targetFilename = filename || uri.split('/').pop() || 'document';
      const inferredMime = mimeType || getMimeType(targetFilename);

      await viewDocument({
        uri,
        title: title || targetFilename,
        mimeType: inferredMime,
      });
      onOpenRef.current?.();
    } catch (err: any) {
      const errMsg = err?.message || 'Failed to open document.';
      onErrorRef.current?.(errMsg);
    }
  };

  const handlePress = () => {
    if (isRemote) {
      if (!filename) {
        const fallbackFilename = uri.split('/').pop()?.split('?')[0] || 'document.pdf';
        filename = fallbackFilename;
      }
      isDownloadingCompletedRef.current = true;
      download({ url: uri, filename, destination, headers });
    } else {
      handleOpenLocal();
    }
  };

  const handleOpenDownloaded = async () => {
    if (!filePath) return;
    try {
      const targetFilename = filename || 'document';
      const inferredMime = mimeType || getMimeType(targetFilename);

      await viewDocument({
        uri: filePath,
        title: title || targetFilename,
        mimeType: inferredMime,
      });
      onOpenRef.current?.();
    } catch (err: any) {
      const errMsg = err?.message || 'Failed to open document.';
      onErrorRef.current?.(errMsg);
    }
  };

  // ── Downloading State ───────────────────────────────────────────────────
  if (isDownloading) {
    const indeterminate = totalBytes === 0;
    const sizeLabel = indeterminate
      ? formatBytes(bytesReceived)
      : `${formatBytes(bytesReceived)} / ${formatBytes(totalBytes)}`;

    return (
      <Surface
        style={[styles.card, { backgroundColor: theme.colors.surfaceVariant }, style]}
        elevation={0}
      >
        <View style={styles.row}>
          <View style={styles.rowLeft}>
            <Icon name="download" size={18} color={theme.colors.primary} />
            <Text style={[styles.label, { color: theme.colors.onSurfaceVariant }]}>
              Downloading document...
            </Text>
          </View>
          <View style={styles.rowRight}>
            {!indeterminate && (
              <Text style={[styles.percent, { color: theme.colors.primary }]}>
                {Math.round(progress * 100)}%
              </Text>
            )}
            <Button
              mode="text"
              compact
              textColor={theme.colors.error}
              onPress={cancel}
              style={styles.cancelBtn}
            >
              Cancel
            </Button>
          </View>
        </View>

        <ProgressBar
          progress={indeterminate ? undefined : progress}
          indeterminate={indeterminate}
          color={theme.colors.primary}
          style={styles.bar}
        />

        <Text style={[styles.bytes, { color: theme.colors.onSurfaceVariant }]}>
          {sizeLabel}
        </Text>
      </Surface>
    );
  }

  // ── Success / Download Complete State ─────────────────────────────────────
  if (filePath) {
    return (
      <Surface
        style={[styles.card, { backgroundColor: theme.colors.secondaryContainer }, style]}
        elevation={0}
      >
        <View style={[styles.row, styles.statusRow]}>
          <Icon name="check-circle-outline" size={20} color={theme.colors.secondary} />
          <Text style={[styles.statusText, { color: theme.colors.onSecondaryContainer }]}>
            Document downloaded
          </Text>
        </View>
        <View style={styles.buttonRow}>
          <Button
            mode="contained-tonal"
            icon="eye-outline"
            onPress={handleOpenDownloaded}
            style={styles.halfBtn}
            compact
          >
            View
          </Button>
          <Button
            mode="text"
            icon="refresh"
            onPress={reset}
            style={styles.halfBtn}
            compact
          >
            Clear Cache
          </Button>
        </View>
      </Surface>
    );
  }

  // ── Error State ──────────────────────────────────────────────────────────
  if (error) {
    return (
      <Surface
        style={[styles.card, { backgroundColor: theme.colors.errorContainer }, style]}
        elevation={0}
      >
        <View style={[styles.row, styles.statusRow]}>
          <Icon name="alert-circle-outline" size={20} color={theme.colors.error} />
          <Text
            style={[styles.statusText, { color: theme.colors.onErrorContainer }]}
            numberOfLines={2}
          >
            {error}
          </Text>
        </View>
        <View style={styles.buttonRow}>
          <Button
            mode="contained-tonal"
            icon="refresh"
            onPress={handlePress}
            buttonColor={theme.colors.errorContainer}
            textColor={theme.colors.error}
            style={styles.halfBtn}
            compact
          >
            Retry
          </Button>
          <Button
            mode="text"
            icon="close-circle-outline"
            onPress={reset}
            textColor={theme.colors.onSurfaceVariant}
            style={styles.halfBtn}
            compact
          >
            Dismiss
          </Button>
        </View>
      </Surface>
    );
  }

  // ── Idle State (Default Button) ───────────────────────────────────────────
  return (
    <Button
      mode="outlined"
      icon="eye-outline"
      onPress={handlePress}
      style={style}
      labelStyle={styles.btnLabel}
    >
      {label}
    </Button>
  );
});

const styles = StyleSheet.create({
  card: {
    borderRadius: 12,
    padding: 14,
    marginVertical: 8,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  rowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  rowRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  label: {
    fontFamily: fontFamilies.semibold,
    fontSize: 14,
  },
  percent: {
    fontFamily: fontFamilies.bold,
    fontSize: 14,
  },
  cancelBtn: {
    marginRight: -8,
  },
  bar: {
    height: 6,
    borderRadius: 3,
  },
  bytes: {
    fontFamily: fontFamilies.regular,
    fontSize: 12,
    marginTop: 6,
  },
  statusRow: {
    gap: 8,
    justifyContent: 'flex-start',
  },
  statusText: {
    fontFamily: fontFamilies.semibold,
    fontSize: 14,
    flex: 1,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 8,
  },
  halfBtn: {
    flex: 1,
  },
  btnLabel: {
    fontFamily: fontFamilies.semibold,
  },
});

export default CustomDocumentViewButton;
