import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Modal, TextInput, ActivityIndicator, Alert, StyleSheet } from 'react-native';
import { Theme } from '@/constants/Colors';
import { apiClient, Course } from '@/services/api';

interface CreateCourseModalProps {
  visible: boolean;
  onClose: () => void;
  onCourseCreated: (course: Course) => void;
}

export function CreateCourseModal({ visible, onClose, onCourseCreated }: CreateCourseModalProps) {
  const [newCoursePrompt, setNewCoursePrompt] = useState('');
  const [creating, setCreating] = useState(false);

  const createCourse = async () => {
    if (!newCoursePrompt.trim()) {
      Alert.alert('Error', 'Please enter a course prompt');
      return;
    }

    try {
      setCreating(true);
      const newCourse = await apiClient.createCourse({
        prompt: newCoursePrompt,
        title: `Course about ${newCoursePrompt}`,
        numBites: 5,
      });
      onCourseCreated(newCourse);
      onClose();
      setNewCoursePrompt('');
      Alert.alert('Success', 'Course created successfully!');
    } catch {
      Alert.alert('Error', 'Failed to create course. Check your connection and try again.');
    } finally {
      setCreating(false);
    }
  };

  const handleClose = () => {
    setNewCoursePrompt('');
    onClose();
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
    >
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={handleClose}>
            <Text style={styles.cancelText}>Cancel</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Create Course</Text>
          <View style={styles.headerSpacer} />
        </View>

        <View style={styles.content}>
          <Text style={styles.promptLabel}>What would you like to learn?</Text>
          <TextInput
            style={styles.textInput}
            value={newCoursePrompt}
            onChangeText={setNewCoursePrompt}
            placeholder="e.g., JavaScript fundamentals, React hooks, Node.js basics..."
            multiline
            numberOfLines={3}
          />

          <TouchableOpacity
            style={[styles.createButton, creating && styles.createButtonDisabled]}
            onPress={createCourse}
            disabled={creating}
          >
            {creating ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.createButtonText}>Create Course</Text>
            )}
          </TouchableOpacity>
        </View>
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
  cancelText: {
    fontSize: Theme.typography.sizes.md,
    color: Theme.colors.primary[600],
  },
  headerTitle: {
    fontSize: Theme.typography.sizes.lg,
    fontWeight: Theme.typography.weights.semibold,
    color: Theme.colors.secondary[900],
  },
  headerSpacer: {
    width: 60, // w-15 equivalent
  },
  content: {
    padding: Theme.spacing.lg,
  },
  promptLabel: {
    fontSize: Theme.typography.sizes.md,
    fontWeight: Theme.typography.weights.medium,
    color: Theme.colors.secondary[900],
    marginBottom: Theme.spacing.md,
  },
  textInput: {
    borderWidth: 1,
    borderColor: Theme.colors.secondary[300],
    borderRadius: Theme.borderRadius.sm,
    padding: Theme.spacing.md,
    fontSize: Theme.typography.sizes.md,
    backgroundColor: Theme.colors.secondary[50],
    marginBottom: Theme.spacing.lg,
    minHeight: 80,
    textAlignVertical: 'top',
  },
  createButton: {
    backgroundColor: Theme.colors.primary[600],
    borderRadius: Theme.borderRadius.sm,
    padding: Theme.spacing.md,
    alignItems: 'center',
  },
  createButtonDisabled: {
    opacity: 0.6,
  },
  createButtonText: {
    color: Theme.colors.white,
    fontSize: Theme.typography.sizes.md,
    fontWeight: Theme.typography.weights.semibold,
  },
});

