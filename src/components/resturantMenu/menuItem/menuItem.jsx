import React from 'react'
import { View, Text, Image, Dimensions } from 'react-native'
import { StyleSheet } from 'react-native'
import { Colors } from '../../constants/color/color';
import { Fonts } from '../../constants/fonts/font';
import { Spacing, FontSize, Radius, Responsive } from '../../constants/responsive/responsive';
import IconButton from '../../common/button/iconButton';


const { width } = Dimensions.get('window');
const CARD_GAP = Spacing.sm;
const CARD_WIDTH = (width - Spacing.md * 2 - CARD_GAP) / 2;

export default function MenuItem({item}) {
  return (

      <View key={item.id} style={styles.gridItem}>
              <View style={styles.menuCard}>
                <View style={styles.menuImageWrap}>
                  <Image
                    source={{ uri: item.image }}
                    style={styles.menuImage}
                    resizeMode="cover"
                  />
                  <View style={styles.discountBadge}>
                    <Text style={styles.discountText}>{item.discount}</Text>
                  </View>
                </View>

                <Text style={styles.menuName} numberOfLines={1}>
                  {item.name}
                </Text>
                <Text style={styles.menuDescription} numberOfLines={1}>
                  {item.description}
                </Text>

                <View style={styles.menuBottomRow}>
                  <Text style={styles.menuPrice}>
                    <Text style={styles.menuPriceCurrency}>$</Text>
                    {item.price}
                  </Text>
                  <IconButton
                    style={styles.addButton}
                    name={"plus"}
                    variant='primary'
                    iconColor={Colors.white}
                  />
                </View>
              </View>
            </View>
  )
}

export const styles = StyleSheet.create({

  gridItem: {
    width: CARD_WIDTH,
    marginBottom: CARD_GAP,
  },
  menuCard: {
    backgroundColor: Colors.white,
    borderRadius: Radius.xl,
    padding: Spacing.sm,
    flex: 1,
  },
  menuImageWrap: {
    width: '100%',
    height: Responsive.RFValue(110),
    borderRadius: Radius.xl-4,
    overflow: 'hidden',
    marginBottom: Spacing.sm,
    backgroundColor: Colors.background,
    position: 'relative',
  },
  menuImage: {
    width: '100%',
    height: '100%',
  },
  discountBadge: {
    position: 'absolute',
    bottom: Spacing.xs,
    alignSelf: 'center',
    backgroundColor: 'rgba(0,0,0,0.8)',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: Radius.xl * 2,
  },
  discountText: {
    fontSize: FontSize.xs - 1,
    fontFamily: Fonts.LatoBold,
    color: '#FFFFFF',
  },
  menuName: {
    fontSize: FontSize.sm,
    fontFamily: Fonts.LatoBold,
    color: Colors.dark,
    marginBottom: 2,
  },
  menuDescription: {
    fontSize: FontSize.xs - 1,
    fontFamily: Fonts.LatoRegular,
    color: '#9A9AA0',
    marginBottom: Spacing.sm,
  },
  menuBottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  menuPrice: {
    fontSize: FontSize.md,
    fontFamily: Fonts.LatoBold,
    color: Colors.dark,
  },
  menuPriceCurrency: {
    fontSize: FontSize.xs,
    color: Colors.primary,
  },
  addButton: {
    width: Responsive.RFValue(32),
    height: Responsive.RFValue(32),
    borderRadius: Radius.xl,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },

})


