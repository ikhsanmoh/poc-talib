import React from 'react';
import { StyleSheet, useWindowDimensions } from 'react-native';
import {
  Canvas,
  Circle,
  LinearGradient,
  vec,
  RoundedRect,
  BlurMask,
} from '@shopify/react-native-skia';

import { ThemedView } from '@/components/ThemedView';
import { ThemedText } from '@/components/ThemedText';

export default function SkiaDemoScreen() {
  const { width } = useWindowDimensions();

  const canvasSize = width - 40;

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title" style={styles.title}>
        Skia Canvas
      </ThemedText>
      <ThemedText style={styles.subtitle}>
        Drawn with React Native Skia
      </ThemedText>

      <Canvas style={{ width: canvasSize, height: canvasSize, alignSelf: 'center' }}>
        {/* Background */}
        <RoundedRect x={0} y={0} width={canvasSize} height={canvasSize} r={24}>
          <LinearGradient
            start={vec(0, 0)}
            end={vec(canvasSize, canvasSize)}
            colors={['#1a1a2e', '#16213e']}
          />
        </RoundedRect>

        {/* Decorative circles */}
        <Circle cx={canvasSize * 0.3} cy={canvasSize * 0.3} r={60} color="#e94560">
          <BlurMask blur={20} style="normal" />
        </Circle>
        <Circle cx={canvasSize * 0.7} cy={canvasSize * 0.5} r={80} color="#0f3460">
          <BlurMask blur={25} style="normal" />
        </Circle>
        <Circle cx={canvasSize * 0.5} cy={canvasSize * 0.75} r={50} color="#533483">
          <BlurMask blur={15} style="normal" />
        </Circle>

        {/* Foreground circles */}
        <Circle cx={canvasSize * 0.3} cy={canvasSize * 0.3} r={30} color="#e94560" opacity={0.8} />
        <Circle cx={canvasSize * 0.7} cy={canvasSize * 0.5} r={40} color="#0f3460" opacity={0.8} />
        <Circle cx={canvasSize * 0.5} cy={canvasSize * 0.75} r={25} color="#533483" opacity={0.8} />

        {/* Info card background */}
        <RoundedRect
          x={20}
          y={canvasSize - 80}
          width={canvasSize - 40}
          height={60}
          r={12}
          color="rgba(255,255,255,0.1)"
        />
      </Canvas>

      <ThemedText style={styles.footer}>
        Powered by @shopify/react-native-skia
      </ThemedText>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 80,
    paddingHorizontal: 20,
  },
  title: {
    marginBottom: 4,
  },
  subtitle: {
    marginBottom: 20,
    opacity: 0.6,
  },
  footer: {
    marginTop: 12,
    textAlign: 'center',
    opacity: 0.5,
    fontSize: 13,
  },
});
