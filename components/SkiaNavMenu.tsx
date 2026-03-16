import React from 'react';
import { View, Text, StyleSheet, useWindowDimensions } from 'react-native';
import { Canvas, RoundedRect, Circle } from '@shopify/react-native-skia';

interface NavItem {
  label: string;
  icon: string;
  color: string;
}

interface SkiaNavMenuProps {
  items: NavItem[];
}

export function SkiaNavMenu({ items }: SkiaNavMenuProps) {
  const { width } = useWindowDimensions();

  const cardWidth = width - 40;
  const cardHeight = 72;
  const cardGap = 14;
  const canvasHeight = items.length * (cardHeight + cardGap) + 20;

  return (
    <View style={{ width: cardWidth + 40, height: canvasHeight }}>
      <Canvas style={StyleSheet.absoluteFill}>
        {items.map((item, index) => {
          const y = index * (cardHeight + cardGap) + 10;
          const x = 20;

          return (
            <React.Fragment key={item.label}>
              <RoundedRect
                x={x}
                y={y}
                width={cardWidth}
                height={cardHeight}
                r={16}
                color={item.color}
              />
              <Circle
                cx={x + 36}
                cy={y + cardHeight / 2}
                r={20}
                color="rgba(255,255,255,0.25)"
              />
            </React.Fragment>
          );
        })}
      </Canvas>

      {items.map((item, index) => {
        const y = index * (cardHeight + cardGap) + 10;
        return (
          <View key={item.label} style={[styles.cardOverlay, { top: y, height: cardHeight }]}>
            <View style={styles.iconContainer}>
              <Text style={styles.iconText}>{item.icon}</Text>
            </View>
            <Text style={styles.labelText}>{item.label}</Text>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  cardOverlay: {
    position: 'absolute',
    left: 20,
    right: 20,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  labelText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 14,
  },
});
