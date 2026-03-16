import React from 'react';
import { ScrollView, StyleSheet, Pressable } from 'react-native';
import { useRouter } from 'expo-router';

import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { SkiaNavMenu } from '@/components/SkiaNavMenu';

const NAV_ITEMS = [
  { label: 'Skia Demo', icon: 'SK', color: '#e94560' },
  { label: 'Explore', icon: 'EX', color: '#0f3460' },
];

export default function HomeScreen() {
  const router = useRouter();

  const handleItemPress = (index: number) => {
    switch (index) {
      case 0:
        router.push('/(tabs)/skia-demo');
        break;
      case 1:
        router.push('/(tabs)/explore');
        break;
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.scrollContent}>
      <ThemedView style={styles.container}>
        <ThemedText type="title" style={styles.title}>
          Welcome
        </ThemedText>
        <ThemedText style={styles.subtitle}>
          Navigate using the Skia menu below
        </ThemedText>

        <Pressable onPress={() => handleItemPress(0)}>
          <SkiaNavMenu
            items={[NAV_ITEMS[0]]}
            onItemPress={() => handleItemPress(0)}
          />
        </Pressable>
        <Pressable onPress={() => handleItemPress(1)}>
          <SkiaNavMenu
            items={[NAV_ITEMS[1]]}
            onItemPress={() => handleItemPress(1)}
          />
        </Pressable>
      </ThemedView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    flexGrow: 1,
  },
  container: {
    flex: 1,
    paddingTop: 80,
    paddingHorizontal: 0,
  },
  title: {
    paddingHorizontal: 20,
    marginBottom: 4,
  },
  subtitle: {
    paddingHorizontal: 20,
    marginBottom: 20,
    opacity: 0.6,
  },
});
