import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Clipboard from 'expo-clipboard';
import * as Linking from 'expo-linking';
import { Colors, Fonts } from '../constants/colors';
import { useTheme } from '../context/ThemeContext';

export default function BuyMeCoffeeModal({ visible, onClose }) {
  const { isDarkMode, theme } = useTheme();
  const [copied, setCopied] = useState(false);

  const upiId = process.env.EXPO_PUBLIC_UPI_ID || '8287593935@fam';
  const buyMeCoffeeUrl =
    process.env.EXPO_PUBLIC_BUY_ME_COFFEE_URL || 'https://buymeacoffee.com/mohdrameez';

  const handleCopyUPI = async () => {
    await Clipboard.setStringAsync(upiId);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const handleOpenUPI = async () => {
    const upiUri = `upi://pay?pa=${upiId}&pn=RuhVerse&cu=INR&tn=Support%20RuhVerse%20App`;
    const supported = await Linking.canOpenURL(upiUri);
    if (supported) {
      await Linking.openURL(upiUri);
    } else {
      await handleCopyUPI();
    }
  };

  const handleOpenBuyMeCoffee = () => {
    Linking.openURL(buyMeCoffeeUrl);
    onClose?.();
  };

  return (
    <Modal visible={visible} animationType="fade" transparent={true} onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View
          style={[
            styles.card,
            {
              backgroundColor: theme.surface,
              borderColor: isDarkMode ? 'rgba(229, 193, 88, 0.28)' : theme.surfaceBorder,
            },
          ]}
        >
          <View style={styles.headerRow}>
            <View style={[styles.badge, { backgroundColor: theme.goldSoft }]}>
              <Ionicons name="heart-outline" size={14} color={isDarkMode ? Colors.goldLight : Colors.goldDark} />
              <Text style={[styles.badgeText, { color: isDarkMode ? Colors.goldLight : Colors.goldDark }]}>
                Keep RuhVerse Ad-Free
              </Text>
            </View>
            <TouchableOpacity
              onPress={onClose}
              style={[styles.closeBtn, { backgroundColor: theme.surfaceElevated }]}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
              <Ionicons name="close" size={18} color={theme.textSecondary} />
            </TouchableOpacity>
          </View>

          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollBody}>
            <Text style={[styles.title, { color: theme.text }]}>Built with Care for You</Text>
            <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
              RuhVerse is lovingly built and maintained by an independent solo developer to keep your daily Quran &amp; prayer experience calm and ad-free.
            </Text>

            {/* UPI Card (India) */}
            <View
              style={[
                styles.optionCard,
                { backgroundColor: theme.surfaceElevated, borderColor: theme.surfaceBorder },
              ]}
            >
              <View style={styles.optionHeader}>
                <Ionicons name="phone-portrait-outline" size={18} color={theme.primary} />
                <Text style={[styles.optionTitle, { color: theme.text }]}>Support via UPI (India)</Text>
              </View>

              <View
                style={[
                  styles.upiBox,
                  {
                    backgroundColor: isDarkMode ? 'rgba(10, 22, 15, 0.6)' : '#FFFFFF',
                    borderColor: theme.surfaceBorder,
                  },
                ]}
              >
                <Text style={[styles.upiText, { color: isDarkMode ? Colors.goldLight : Colors.goldDark }]} numberOfLines={1}>
                  {upiId}
                </Text>
                <TouchableOpacity
                  style={[styles.copyBtn, { backgroundColor: theme.primaryTint }]}
                  onPress={handleCopyUPI}
                  activeOpacity={0.75}
                >
                  <Ionicons name={copied ? 'checkmark' : 'copy-outline'} size={14} color={theme.primary} />
                  <Text style={[styles.copyBtnText, { color: theme.primary }]}>
                    {copied ? 'Copied!' : 'Copy'}
                  </Text>
                </TouchableOpacity>
              </View>

              <TouchableOpacity
                style={[styles.upiBtn, { backgroundColor: theme.primary }]}
                onPress={handleOpenUPI}
                activeOpacity={0.88}
              >
                <Ionicons name="flash" size={16} color="#FFFFFF" />
                <Text style={styles.actionBtnText}>Pay with UPI</Text>
              </TouchableOpacity>
            </View>

            {/* Buy Me a Coffee Card (Global) */}
            <View
              style={[
                styles.optionCard,
                { backgroundColor: theme.surfaceElevated, borderColor: theme.surfaceBorder },
              ]}
            >
              <View style={styles.optionHeader}>
                <Ionicons name="cafe-outline" size={18} color={isDarkMode ? Colors.goldLight : Colors.goldDark} />
                <Text style={[styles.optionTitle, { color: theme.text }]}>Buy Me a Coffee (Global)</Text>
              </View>
              <Text style={[styles.optionSub, { color: theme.textSecondary }]}>
                Card, Apple Pay, Google Pay, or PayPal worldwide.
              </Text>
              <TouchableOpacity
                style={[styles.coffeeBtn, { backgroundColor: theme.gold }]}
                onPress={handleOpenBuyMeCoffee}
                activeOpacity={0.88}
              >
                <Ionicons name="cafe" size={17} color="#FFFFFF" />
                <Text style={styles.actionBtnText}>Buy Me a Coffee</Text>
              </TouchableOpacity>
            </View>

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
              <Text style={[styles.laterBtnText, { color: theme.textSecondary }]}>Maybe Later</Text>
            </TouchableOpacity>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(6, 12, 9, 0.72)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  card: {
    width: '100%',
    maxWidth: 400,
    maxHeight: '86%',
    borderRadius: 24,
    borderWidth: 1,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 14 },
    shadowOpacity: 0.3,
    shadowRadius: 24,
    elevation: 10,
  },
  headerRow: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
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
  scrollBody: {
    paddingBottom: 4,
  },
  title: {
    fontFamily: Fonts.display,
    fontSize: 22,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 13.5,
    lineHeight: 20,
    textAlign: 'center',
    marginBottom: 16,
  },
  optionCard: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 14,
    marginBottom: 12,
  },
  optionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    marginBottom: 10,
  },
  optionTitle: {
    fontSize: 14.5,
    fontWeight: '700',
  },
  optionSub: {
    fontSize: 12.5,
    lineHeight: 18,
    marginBottom: 10,
  },
  upiBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 10,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginBottom: 10,
    gap: 8,
  },
  upiText: {
    flex: 1,
    fontSize: 13.5,
    fontWeight: '700',
  },
  copyBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
  },
  copyBtnText: {
    fontSize: 12,
    fontWeight: '700',
  },
  upiBtn: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    paddingVertical: 12,
    borderRadius: 12,
  },
  coffeeBtn: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 12,
    borderRadius: 12,
  },
  actionBtnText: {
    color: '#FFFFFF',
    fontSize: 14.5,
    fontWeight: '700',
  },
  laterBtn: {
    width: '100%',
    marginTop: 4,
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
