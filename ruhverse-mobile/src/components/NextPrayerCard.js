import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Fonts } from '../constants/colors';
import { useTheme } from '../context/ThemeContext';
import { formatPrayerTime } from '../services/prayerService';
import { calculateCelestialTracker } from '../services/celestialService';

function splitPrayerTime(date) {
  const formatted = formatPrayerTime(date);
  const match = formatted.match(/^(.+?)\s*(AM|PM)$/i);
  if (match) {
    return { time: match[1].trim(), period: match[2].toUpperCase() };
  }
  return { time: formatted, period: '' };
}

const MASJID_GLOW_BY_PHASE = {
  // Fajr / Sunrise: soft, gentle warm sunrise glow
  dawn: {
    glowOuter: 'rgba(251, 146, 60, 0.16)',
    glowInner: 'rgba(253, 186, 116, 0.34)',
    rim: 'rgba(253, 186, 116, 0.55)',
    spire: 'rgba(253, 186, 116, 0.72)',
  },
  // Morning: warm ascending sunlight
  morning: {
    glowOuter: 'rgba(251, 191, 36, 0.20)',
    glowInner: 'rgba(253, 224, 71, 0.44)',
    rim: 'rgba(253, 224, 71, 0.62)',
    spire: 'rgba(253, 224, 71, 0.80)',
  },
  // Zohar / Midday: bright, radiant solar glow
  day: {
    glowOuter: 'rgba(253, 224, 71, 0.28)',
    glowInner: 'rgba(254, 249, 195, 0.58)',
    rim: 'rgba(254, 240, 138, 0.78)',
    spire: 'rgba(254, 249, 195, 0.92)',
  },
  // Asr / Golden Hour: warm amber-orange descending sun
  golden_hour: {
    glowOuter: 'rgba(249, 115, 22, 0.22)',
    glowInner: 'rgba(251, 191, 36, 0.44)',
    rim: 'rgba(251, 146, 60, 0.65)',
    spire: 'rgba(253, 186, 116, 0.80)',
  },
  // Maghrib / Dusk: soft twilight violet & fading ember
  dusk: {
    glowOuter: 'rgba(139, 92, 246, 0.16)',
    glowInner: 'rgba(196, 181, 253, 0.32)',
    rim: 'rgba(196, 181, 253, 0.52)',
    spire: 'rgba(221, 214, 254, 0.70)',
  },
  // Isha / Night: calm silver-blue moonlight
  night: {
    glowOuter: 'rgba(148, 163, 184, 0.10)',
    glowInner: 'rgba(224, 242, 254, 0.24)',
    rim: 'rgba(186, 230, 253, 0.42)',
    spire: 'rgba(224, 242, 254, 0.62)',
  },
};

export default function NextPrayerCard({
  nextPrayer,
  prayerTimes,
  onPress,
}) {
  const { isDarkMode, theme } = useTheme();
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(timer);
  }, []);

  const celestial = calculateCelestialTracker(prayerTimes, now);
  const glowPalette =
    MASJID_GLOW_BY_PHASE[celestial?.theme?.phaseKey] || MASJID_GLOW_BY_PHASE.night;

  const prayerList = [
    { key: 'fajr', label: 'FAJR', time: prayerTimes?.fajr },
    { key: 'dhuhr', label: 'DHUHR', time: prayerTimes?.dhuhr },
    { key: 'asr', label: 'ASR', time: prayerTimes?.asr },
    { key: 'maghrib', label: 'MAGHRIB', time: prayerTimes?.maghrib },
    { key: 'isha', label: 'ISHA', time: prayerTimes?.isha },
  ];

  const countdownText = nextPrayer
    ? nextPrayer.remainingHours > 0
      ? `in ${nextPrayer.remainingHours}h ${nextPrayer.remainingMinutes}m`
      : `in ${nextPrayer.remainingMinutes}m`
    : 'Loading...';

  return (
    <View style={styles.container}>
      {/* 1. NEXT PRAYER HERO BANNER WITH TIME-ADAPTIVE MOSQUE GLOW */}
      <TouchableOpacity
        style={styles.heroBanner}
        activeOpacity={0.88}
        onPress={onPress}
      >
        {/* Dynamic Glow + Mosque Silhouette on Right */}
        <View style={styles.mosqueBackdrop} pointerEvents="none">
          <LinearGradient
            colors={['transparent', glowPalette.glowOuter, glowPalette.glowInner, 'transparent']}
            locations={[0, 0.3, 0.68, 1]}
            start={{ x: 0.2, y: 0 }}
            end={{ x: 0.8, y: 1 }}
            style={styles.ambientGlowOuter}
          />
          <LinearGradient
            colors={[glowPalette.glowInner, glowPalette.glowOuter, 'transparent']}
            locations={[0, 0.55, 1]}
            style={styles.ambientGlowCore}
          />

          <View style={styles.mosqueSilhouette}>
            {/* Minaret */}
            <View style={styles.minaretWrap}>
              <View style={[styles.minaretSpire, { backgroundColor: glowPalette.spire }]} />
              <View style={[styles.minaretCap, { borderColor: glowPalette.rim }]} />
              <LinearGradient
                colors={['rgba(13, 30, 20, 0.88)', 'rgba(13, 30, 20, 0.35)', 'transparent']}
                locations={[0, 0.65, 1]}
                style={[styles.minaretBody, { borderColor: glowPalette.rim }]}
              />
            </View>
            {/* Main Dome */}
            <View style={styles.domeWrap}>
              <View style={[styles.domeFinial, { backgroundColor: glowPalette.spire }]} />
              <LinearGradient
                colors={['rgba(16, 38, 25, 0.90)', 'rgba(14, 32, 21, 0.72)']}
                style={[styles.domeArch, { borderColor: glowPalette.rim }]}
              />
              <LinearGradient
                colors={['rgba(14, 32, 21, 0.72)', 'rgba(14, 32, 21, 0.22)', 'transparent']}
                locations={[0, 0.55, 1]}
                style={[styles.domeBase, { borderTopColor: glowPalette.rim }]}
              />
            </View>
          </View>
        </View>

        {/* Left Text: Next Prayer, Name, Countdown */}
        <View style={styles.heroTextCol}>
          <Text style={styles.nextLabel}>
            {nextPrayer?.isTomorrow ? 'Upcoming Prayer' : 'Next Prayer'}
          </Text>
          <Text style={styles.prayerName} numberOfLines={1} adjustsFontSizeToFit>
            {nextPrayer?.nextPrayerName || 'Fajr'}
          </Text>
          <View style={styles.countdownRow}>
            <Ionicons name="time-outline" size={14} color="rgba(255, 255, 255, 0.78)" />
            <Text style={styles.countdownText} numberOfLines={1}>
              {countdownText}
            </Text>
          </View>
        </View>
      </TouchableOpacity>

      {/* 2. TODAY'S PRAYER TIMES CARD */}
      <TouchableOpacity
        style={[
          styles.prayerTimesCard,
          {
            backgroundColor: isDarkMode ? 'rgba(13, 29, 20, 0.86)' : 'rgba(255, 255, 255, 0.94)',
            borderColor: isDarkMode ? 'rgba(255, 255, 255, 0.10)' : 'rgba(22, 78, 51, 0.12)',
          },
        ]}
        activeOpacity={0.9}
        onPress={onPress}
      >
        <View style={styles.cardHeader}>
          <View style={styles.cardTitleRow}>
            <MaterialCommunityIcons
              name="mosque"
              size={18}
              color={isDarkMode ? '#34D399' : theme.primary}
            />
            <Text style={[styles.cardTitle, { color: isDarkMode ? '#FFFFFF' : theme.text }]}>
              Today&apos;s Prayer Times
            </Text>
          </View>
          <Ionicons
            name="chevron-forward"
            size={18}
            color={isDarkMode ? 'rgba(255, 255, 255, 0.65)' : theme.textSecondary}
          />
        </View>

        <View style={styles.prayerColumns}>
          {prayerList.map((p) => {
            const { time, period } = splitPrayerTime(p.time);
            const isNext =
              nextPrayer?.nextPrayerName?.toUpperCase() === p.label ||
              (nextPrayer?.isTomorrow && p.label === 'FAJR');

            return (
              <View key={p.key} style={styles.prayerCol}>
                <Text
                  style={[
                    styles.colLabel,
                    {
                      color: isNext
                        ? isDarkMode
                          ? '#34D399'
                          : theme.primary
                        : isDarkMode
                        ? 'rgba(255, 255, 255, 0.56)'
                        : theme.textSecondary,
                    },
                    isNext && styles.colLabelActive,
                  ]}
                  numberOfLines={1}
                >
                  {p.label}
                </Text>
                <Text
                  style={[
                    styles.colTime,
                    {
                      color: isDarkMode ? '#FFFFFF' : theme.text,
                    },
                    isNext && { color: isDarkMode ? '#FFFFFF' : theme.primaryDark },
                  ]}
                  numberOfLines={1}
                >
                  {time}
                </Text>
                {period ? (
                  <Text
                    style={[
                      styles.colPeriod,
                      {
                        color: isDarkMode ? 'rgba(255, 255, 255, 0.56)' : theme.textSecondary,
                      },
                    ]}
                    numberOfLines={1}
                  >
                    {period}
                  </Text>
                ) : null}
              </View>
            );
          })}
        </View>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 18,
    paddingTop: 6,
    paddingBottom: 6,
    width: '100%',
  },

  // Hero Banner
  heroBanner: {
    position: 'relative',
    minHeight: 118,
    justifyContent: 'center',
    paddingVertical: 14,
    paddingHorizontal: 4,
    marginBottom: 4,
    overflow: 'hidden',
  },
  heroTextCol: {
    zIndex: 2,
    maxWidth: '64%',
  },
  nextLabel: {
    color: 'rgba(255, 255, 255, 0.74)',
    fontSize: 13,
    fontWeight: '500',
    marginBottom: 2,
  },
  prayerName: {
    fontFamily: Fonts.display,
    fontSize: 36,
    fontWeight: '700',
    color: '#FFFFFF',
    lineHeight: 42,
    letterSpacing: -0.5,
  },
  countdownRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: 5,
  },
  countdownText: {
    color: 'rgba(255, 255, 255, 0.84)',
    fontSize: 13.5,
    fontWeight: '500',
  },

  // Atmospheric Mosque Silhouette on Right (seamless fade, no hard patch)
  mosqueBackdrop: {
    position: 'absolute',
    right: -4,
    bottom: 0,
    width: 195,
    height: 120,
    alignItems: 'flex-end',
    justifyContent: 'flex-end',
    zIndex: 1,
  },
  ambientGlowOuter: {
    position: 'absolute',
    right: -10,
    bottom: -10,
    width: 185,
    height: 125,
    borderRadius: 90,
  },
  ambientGlowCore: {
    position: 'absolute',
    right: 12,
    bottom: 6,
    width: 120,
    height: 92,
    borderRadius: 60,
  },
  mosqueSilhouette: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingRight: 8,
  },
  minaretWrap: {
    alignItems: 'center',
    marginRight: 6,
  },
  minaretSpire: {
    width: 2,
    height: 8,
  },
  minaretCap: {
    width: 12,
    height: 12,
    borderTopLeftRadius: 6,
    borderTopRightRadius: 6,
    backgroundColor: 'rgba(16, 36, 24, 0.86)',
    borderTopWidth: 1,
    borderLeftWidth: 0.7,
    borderRightWidth: 0.7,
  },
  minaretBody: {
    width: 10,
    height: 54,
    borderLeftWidth: 0.7,
  },
  domeWrap: {
    alignItems: 'center',
  },
  domeFinial: {
    width: 2.5,
    height: 11,
  },
  domeArch: {
    width: 82,
    height: 48,
    borderTopLeftRadius: 41,
    borderTopRightRadius: 41,
    borderTopWidth: 1.2,
    borderLeftWidth: 1,
    borderRightWidth: 0.5,
  },
  domeBase: {
    width: 92,
    height: 24,
    borderTopWidth: 0.6,
  },

  // Today's Prayer Times Card
  prayerTimesCard: {
    borderRadius: 20,
    borderWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 15,
    shadowColor: Colors.shadowColor,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.16,
    shadowRadius: 16,
    elevation: 4,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  cardTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: -0.1,
  },
  prayerColumns: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  prayerCol: {
    flex: 1,
    alignItems: 'center',
  },
  colLabel: {
    fontSize: 10,
    fontWeight: '600',
    letterSpacing: 0.5,
    marginBottom: 5,
  },
  colLabelActive: {
    fontWeight: '700',
  },
  colTime: {
    fontSize: 14.5,
    fontWeight: '700',
    letterSpacing: -0.2,
  },
  colPeriod: {
    fontSize: 10,
    fontWeight: '600',
    marginTop: 2,
  },
});
