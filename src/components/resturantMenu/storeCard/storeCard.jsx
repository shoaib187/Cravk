
import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';

import { Colors } from '../../constants/color/color';
import { Fonts } from '../../constants/fonts/font';
import {
  FontSize,
  Spacing,
  Radius,
  Responsive,
} from '../../constants/responsive/responsive';

export default function StoreCard() {
  return (
    <View style={styles.storeCard}>
      <View style={styles.storeRow}>
        <View style={styles.storeLogoWrap}>
          <Image
            source={{
              uri: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=200&auto=format&fit=crop',
            }}
            style={styles.storeLogo}
            resizeMode="cover"
          />
        </View>

        <View style={styles.storeInfo}>
          <Text style={styles.storeDeliveredBy}>
            Delivered by talabat
          </Text>

          <Text style={styles.storeName}>Bartone</Text>

          <Text style={styles.storeCategories} numberOfLines={1}>
            Healthy, Cafe, Breakfast, Coffee
          </Text>

          <View style={styles.storeMetaRow}>
            <Ionicons
              name="time-outline"
              size={11}
              color="#666"
              style={styles.metaIcon}
            />

            <Text style={styles.metaText}>25-60 mins</Text>
            <Text style={styles.metaDot}>•</Text>

            <Ionicons
              name="bicycle-outline"
              size={11}
              color="#666"
              style={styles.metaIcon}
            />

            <Text style={styles.metaText}>Free</Text>
          </View>
        </View>
      </View>

      {/* Rating badge */}
      <View style={styles.ratingBadge}>
        <Ionicons
          name="star"
          size={10}
          color={Colors.primary}
          style={styles.ratingIcon}
        />
        <Text style={styles.ratingText}>4.9</Text>
      </View>

      <View style={styles.promoPill}>
        <Text style={styles.promoEmoji}>🚚</Text>
        <Text style={styles.promoText}>
          Get your first 4 orders delivered free
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  storeCard: {
    backgroundColor: Colors.white,
    borderRadius: Radius.xl,
    padding: Spacing.md,
    marginBottom: Spacing.md,
  },

  storeRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  storeLogoWrap: {
    width: Responsive.RFValue(80),
    height: Responsive.RFValue(80),
    borderRadius: Radius.lg,
    marginRight: Spacing.sm + 2,
  },

  storeLogo: {
    width: '100%',
    height: '100%',
  },

  storeInfo: {
    flex: 1,
    paddingRight: Spacing.xl,
  },

  storeDeliveredBy: {
    fontSize: FontSize.xs,
    fontFamily: Fonts.LatoRegular,
    color: '#9A9AA0',
    marginBottom: 2,
  },

  storeName: {
    fontSize: FontSize.lg,
    fontFamily: Fonts.LatoBold,
    color: Colors.dark,
    marginBottom: 2,
  },

  storeCategories: {
    fontSize: FontSize.xs,
    fontFamily: Fonts.LatoRegular,
    color: '#9A9AA0',
    marginBottom: Spacing.xs + 2,
  },

  storeMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  metaIcon: {
    marginRight: 3,
  },

  metaText: {
    fontSize: FontSize.xs - 1,
    fontFamily: Fonts.LatoRegular,
    color: '#666',
  },

  metaDot: {
    fontSize: FontSize.xs - 1,
    color: '#D4D4D8',
    marginHorizontal: Spacing.xs,
  },

  ratingBadge: {
    position: 'absolute',
    top: Spacing.md,
    right: Spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.dark,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs - 1,
    borderRadius: Radius.xl * 2,
  },

  ratingIcon: {
    marginRight: 3,
  },

  ratingText: {
    fontSize: FontSize.xs,
    fontFamily: Fonts.LatoBold,
    color: '#FFFFFF',
  },

  promoPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(245, 89, 5, 0.08)',
    borderWidth: 1,
    borderColor: 'rgba(245, 89, 5, 0.1)',
    borderRadius: Radius.xl,
    paddingHorizontal: Spacing.sm + 2,
    paddingVertical: Spacing.xs + 2,
    marginTop: Spacing.sm + 2,
  },

  promoEmoji: {
    fontSize: FontSize.xs,
    marginRight: Spacing.xs,
  },

  promoText: {
    flex: 1,
    fontSize: FontSize.xs,
    fontFamily: Fonts.LatoBold,
    color: Colors.primary,
  },
});