import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Linking from 'expo-linking';
import { Colors, Fonts } from '../constants/colors';
import { useTheme } from '../context/ThemeContext';

export default function UpdateModal({
  visible,
  currentVersion,
  latestVersion,
  releaseNotes,
  playStoreUrl,
  forceUpdate = false,
  onClose,
}) {
  const { isDarkMode, theme } = useTheme();

  const handleUpdatePress = () => {
    const targetUrl =
      playStoreUrl || 'https://play.google.com/store/apps/details?id=com.ruhverse.app';
    Linking.openURL(targetUrl);
    if (!forceUpdate) {
      onClose?.();
    }
  };

  return (
    <Modal
      visible={visible}
      animationType="fade"
      transparent={true}
      onRequestClose={() => {
        if (!forceUpdate) onClose?.();
      }}
    >
      <View style={styles.overlay}>
        <View
          style={[
            styles.card,
            {
              backgroundColor: theme.surface,
              borderColor: isDarkMode ? 'rgba(52, 211, 153, 0.28)' : theme.surfaceBorder,
            },
          ]}
        >
          <View style={styles.headerRow}>
            <View style={[styles.badge, { backgroundColor: theme.primaryTint }]}>
              <Ionicons name="sparkles" size={13} color={theme.primary} />
              <Text style={[styles.badgeText, { color: theme.primary }]}>
                {forceUpdate ? 'Update Required' : 'New Version Available'}
              </Text>
            </View>
            {!forceUpdate && (
              <TouchableOpacity
                onPress={onClose}
                style={[styles.closeBtn, { backgroundColor: theme.surfaceElevated }]}
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              >
                <Ionicons name="close" size={18} color={theme.textSecondary} />
              </TouchableOpacity>
            )}
          </View>

          <View style={[styles.iconCircle, { backgroundColor: theme.goldSoft }]}>
            <Ionicons
              name="rocket-outline"
              size={28}
              color={isDarkMode ? Colors.goldLight : Colors.goldDark}
            />
          </View>

          <Text style={[styles.title, { color: theme.text }]}>
            A Better RuhVerse Awaits
          </Text>

          <View
            style={[
              styles.versionPill,
              {
                backgroundColor: theme.surfaceElevated,
                borderColor: theme.surfaceBorder,
              },
            ]}
          >
            <Text style={[styles.versionOld, { color: theme.textSecondary }]}>
              v{currentVersion || '1.0.0'}
            </Text>
            <Ionicons name="arrow-forward" size={13} color={theme.gold} />
            <Text style={[styles.versionNew, { color: theme.primary }]}>
              v{latestVersion || '1.0.1'}
            </Text>
          </View>

          <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
            {releaseNotes ||
              'Update RuhVerse on Google Play for the latest features, improvements, and bug fixes.'}
          </Text>

          <TouchableOpacity
            style={[styles.updateBtn, { backgroundColor: theme.primary }]}
            onPress={handleUpdatePress}
            activeOpacity={0.88}
          >
            <Ionicons name="logo-google-playstore" size={18} color="#FFFFFF" />
            <Text style={styles.updateBtnText}>Update on Google Play</Text>
          </TouchableOpacity>

          {!forceUpdate && (
            <TouchableOpacity
              style={[
                styles.laterBtn,
                {
                  backgroundColor: theme.surfaceElevated,
                  borderColor: theme.surfaceBorder,
                },
              ]}
              onPress={onClose}
              activeOpacity={0.75}
            >
              <Text style={[styles.laterBtnText, { color: theme.textSecondary }]}>
                Maybe Later
              </Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(6, 12, 9, 0.76)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 22,
  },
  card: {
    width: '100%',
    maxWidth: 380,
    borderRadius: 24,
    borderWidth: 1,
    padding: 22,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 14 },
    shadowOpacity: 0.32,
    shadowRadius: 24,
    elevation: 10,
  },
  headerRow: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.2,
  },
  closeBtn: {
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  title: {
    fontFamily: Fonts.display,
    fontSize: 22,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 10,
  },
  versionPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
    marginBottom: 12,
  },
  versionOld: {
    fontSize: 12.5,
    fontWeight: '600',
  },
  versionNew: {
    fontSize: 13,
    fontWeight: '800',
  },
  subtitle: {
    fontSize: 13.5,
    lineHeight: 20,
    textAlign: 'center',
    marginBottom: 20,
  },
  updateBtn: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    borderRadius: 14,
  },
  updateBtnText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  laterBtn: {
    width: '100%',
    marginTop: 10,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 14,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  laterBtnText: {
    fontSize: 14,
    fontWeight: '600',
  },
});
