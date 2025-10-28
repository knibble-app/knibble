import React from 'react';
import { View, Text, TouchableOpacity, Modal, ScrollView, Alert, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import { Theme } from '@/constants/Colors';
import { useAuth } from '@/contexts/AuthContext';

interface SettingsModalProps {
  visible: boolean;
  onClose: () => void;
}

export function SettingsModal({ visible, onClose }: SettingsModalProps) {
  const { user, signOut } = useAuth();

  const handleSignOut = async () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Sign Out',
          style: 'destructive',
          onPress: async () => {
            const { error } = await signOut();
            if (error) {
              Alert.alert('Error', error.message);
            }
            onClose();
          },
        },
      ]
    );
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
    >
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={onClose}>
            <Icon name="x" size={24} color={Theme.colors.primary[600]} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Settings</Text>
          <View style={styles.headerSpacer} />
        </View>

        <ScrollView style={styles.scrollView}>
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Account</Text>
            <View style={styles.settingsItem}>
              <View style={styles.settingsItemContent}>
                <Icon name="mail" size={20} color={Theme.colors.secondary[600]} />
                <View style={styles.emailContainer}>
                  <Text style={styles.emailLabel}>Email</Text>
                  <Text style={styles.emailValue}>{user?.email}</Text>
                </View>
              </View>
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Preferences</Text>
            <TouchableOpacity style={styles.preferenceItem}>
              <View style={styles.preferenceItemContent}>
                <Icon name="bell" size={20} color={Theme.colors.secondary[600]} />
                <Text style={styles.preferenceText}>Notifications</Text>
              </View>
              <Icon name="chevron-right" size={20} color={Theme.colors.secondary[400]} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.preferenceItem}>
              <View style={styles.preferenceItemContent}>
                <Icon name="moon" size={20} color={Theme.colors.secondary[600]} />
                <Text style={styles.preferenceText}>Dark Mode</Text>
              </View>
              <Icon name="chevron-right" size={20} color={Theme.colors.secondary[400]} />
            </TouchableOpacity>
          </View>

          <View style={styles.section}>
            <TouchableOpacity style={styles.signOutButton} onPress={handleSignOut}>
              <Icon name="log-out" size={20} color={Theme.colors.error} />
              <Text style={styles.signOutText}>Sign Out</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Theme.colors.white,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: Theme.spacing.lg,
    paddingTop: 60, // pt-15 equivalent
    borderBottomWidth: 1,
    borderBottomColor: Theme.colors.secondary[200],
  },
  headerTitle: {
    fontSize: Theme.typography.sizes.lg,
    fontWeight: Theme.typography.weights.semibold,
    color: Theme.colors.secondary[900],
  },
  headerSpacer: {
    width: 24, // w-6 equivalent
  },
  scrollView: {
    flex: 1,
  },
  section: {
    marginBottom: Theme.spacing.lg,
  },
  sectionTitle: {
    fontSize: Theme.typography.sizes.sm,
    fontWeight: Theme.typography.weights.semibold,
    color: Theme.colors.secondary[500],
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: Theme.spacing.sm,
    paddingHorizontal: Theme.spacing.lg,
  },
  settingsItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Theme.colors.white,
    paddingVertical: Theme.spacing.md,
    paddingHorizontal: Theme.spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: Theme.colors.secondary[100],
  },
  settingsItemContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Theme.spacing.md,
  },
  emailContainer: {
    gap: 2, // gap-0.5 equivalent
  },
  emailLabel: {
    fontSize: Theme.typography.sizes.xs,
    color: Theme.colors.secondary[500],
  },
  emailValue: {
    fontSize: Theme.typography.sizes.md,
    color: Theme.colors.secondary[900],
  },
  preferenceItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Theme.colors.white,
    paddingVertical: Theme.spacing.md,
    paddingHorizontal: Theme.spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: Theme.colors.secondary[100],
  },
  preferenceItemContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Theme.spacing.md,
  },
  preferenceText: {
    fontSize: Theme.typography.sizes.md,
    color: Theme.colors.secondary[900],
  },
  signOutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fef2f2', // red-50 equivalent
    paddingVertical: Theme.spacing.md,
    paddingHorizontal: Theme.spacing.lg,
  },
  signOutText: {
    fontSize: Theme.typography.sizes.md,
    fontWeight: Theme.typography.weights.semibold,
    color: Theme.colors.error,
    marginLeft: Theme.spacing.md,
  },
});

