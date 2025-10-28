import { Link, Stack } from 'expo-router';
import { View, Text, StyleSheet } from 'react-native';
import { Theme } from '@/constants/Colors';

export default function NotFoundScreen() {
  return (
    <>
      <Stack.Screen options={{ title: 'Oops!' }} />
      <View style={styles.container}>
        <Text style={styles.title}>This screen does not exist.</Text>
        <Link href="/home" style={styles.link}>
          <Text style={styles.linkText}>Go to home screen!</Text>
        </Link>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: Theme.spacing.xl,
    backgroundColor: Theme.colors.secondary[50],
  },
  title: {
    fontSize: Theme.typography.sizes.xl,
    fontWeight: Theme.typography.weights.semibold,
    color: Theme.colors.secondary[900],
    marginBottom: Theme.spacing.md,
    textAlign: 'center',
  },
  link: {
    marginTop: Theme.spacing.lg,
    paddingVertical: Theme.spacing.lg,
  },
  linkText: {
    fontSize: Theme.typography.sizes.md,
    color: Theme.colors.primary[600],
    fontWeight: Theme.typography.weights.medium,
  },
});

