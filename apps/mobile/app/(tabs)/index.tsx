import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, FlatList, ActivityIndicator, Alert, Modal, TextInput } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useAuth } from '@/contexts/AuthContext';
import { apiClient, Course } from '@/services/api';
import { AppTheme } from '@/constants/Colors';

export default function HomeScreen() {
  const { user } = useAuth();
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [createModalVisible, setCreateModalVisible] = useState(false);
  const [newCoursePrompt, setNewCoursePrompt] = useState('');
  const [creating, setCreating] = useState(false);

  useEffect(() => {
    loadCourses();
  }, []);

  const loadCourses = async () => {
    try {
      setLoading(true);
      const coursesData = await apiClient.fetchCourses();
      setCourses(coursesData);
    } catch (error) {
      Alert.alert('Error', 'Failed to load courses. Make sure the backend server is running.');
    } finally {
      setLoading(false);
    }
  };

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
      setCourses([newCourse, ...courses]);
      setCreateModalVisible(false);
      setNewCoursePrompt('');
      Alert.alert('Success', 'Course created successfully!');
    } catch (error) {
      Alert.alert('Error', 'Failed to create course. Check your connection and try again.');
    } finally {
      setCreating(false);
    }
  };

  const renderCourse = ({ item }: { item: Course }) => (
    <View style={styles.courseCard}>
      <Text style={styles.courseTitle}>{item.title || 'Python for Beginners'}</Text>
      <Text style={styles.coursePrompt}>{item.prompt || 'Learn Python programming fundamentals with hands-on examples'}</Text>
      
      <View style={styles.progressContainer}>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: `${item.progress || 60}%` }]} />
        </View>
        <Text style={styles.progressText}>{item.progress || 6}/10</Text>
      </View>

      <TouchableOpacity style={styles.continueButton}>
        <Text style={styles.continueButtonText}>Continue Learning</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <LinearGradient
      colors={AppTheme.gradients.primaryVertical}
      style={styles.container}
    >
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <View>
            <Text style={styles.greeting}>Good morning</Text>
            <Text style={styles.userName}>Sarah Johnson</Text>
          </View>
          <TouchableOpacity 
            style={styles.addButton}
            onPress={() => setCreateModalVisible(true)}
          >
            <Text style={styles.addButtonText}>+</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.content}>
        <Text style={styles.sectionTitle}>Continue Learning</Text>
        
        {loading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={AppTheme.colors.white} />
            <Text style={styles.loadingText}>Loading courses...</Text>
          </View>
        ) : courses.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyTitle}>No courses yet</Text>
            <Text style={styles.emptyText}>
              Create your first course to start learning!
            </Text>
          </View>
        ) : (
          <FlatList
            data={courses}
            renderItem={renderCourse}
            keyExtractor={(item) => item.id}
            style={styles.coursesList}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.coursesListContent}
          />
        )}
      </View>

      <Modal
        visible={createModalVisible}
        animationType="slide"
        presentationStyle="pageSheet"
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <TouchableOpacity onPress={() => setCreateModalVisible(false)}>
              <Text style={styles.modalCancel}>Cancel</Text>
            </TouchableOpacity>
            <Text style={styles.modalTitle}>Create Course</Text>
            <View style={{ width: 60 }} />
          </View>

          <View style={styles.modalContent}>
            <Text style={styles.inputLabel}>What would you like to learn?</Text>
            <TextInput
              style={styles.textInput}
              value={newCoursePrompt}
              onChangeText={setNewCoursePrompt}
              placeholder="e.g., JavaScript fundamentals, React hooks, Node.js basics..."
              multiline
              numberOfLines={3}
              textAlignVertical="top"
            />

            <TouchableOpacity
              style={[styles.submitButton, creating && styles.submitButtonDisabled]}
              onPress={createCourse}
              disabled={creating}
            >
              {creating ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.submitButtonText}>Create Course</Text>
              )}
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingTop: 60,
    paddingHorizontal: AppTheme.spacing.lg,
    paddingBottom: AppTheme.spacing.lg,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  greeting: {
    fontSize: AppTheme.typography.sizes.title,
    fontWeight: AppTheme.typography.weights.medium,
    color: AppTheme.colors.white,
    marginBottom: AppTheme.spacing.xs,
  },
  userName: {
    fontSize: AppTheme.typography.sizes.lg,
    fontWeight: AppTheme.typography.weights.regular,
    color: AppTheme.colors.white,
    opacity: 0.9,
  },
  addButton: {
    width: 56,
    height: 56,
    borderRadius: AppTheme.borderRadius.md,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  addButtonText: {
    fontSize: 24,
    fontWeight: AppTheme.typography.weights.semibold,
    color: AppTheme.colors.primary[800],
  },
  content: {
    flex: 1,
    paddingTop: AppTheme.spacing.lg,
  },
  sectionTitle: {
    fontSize: AppTheme.typography.sizes.title,
    fontWeight: AppTheme.typography.weights.medium,
    color: AppTheme.colors.white,
    marginBottom: AppTheme.spacing.lg,
    paddingHorizontal: AppTheme.spacing.lg,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: AppTheme.spacing.md,
    fontSize: AppTheme.typography.sizes.md,
    color: AppTheme.colors.white,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: AppTheme.spacing.xxl,
  },
  emptyTitle: {
    fontSize: AppTheme.typography.sizes.xl,
    fontWeight: AppTheme.typography.weights.semibold,
    color: AppTheme.colors.white,
    marginBottom: AppTheme.spacing.sm,
  },
  emptyText: {
    fontSize: AppTheme.typography.sizes.md,
    color: AppTheme.colors.white,
    textAlign: 'center',
    lineHeight: 22,
    opacity: 0.8,
  },
  coursesList: {
    flex: 1,
  },
  coursesListContent: {
    paddingHorizontal: AppTheme.spacing.lg,
    paddingBottom: AppTheme.spacing.xxl,
  },
  courseCard: {
    backgroundColor: AppTheme.colors.white,
    borderRadius: AppTheme.borderRadius.lg,
    padding: AppTheme.spacing.lg,
    marginBottom: AppTheme.spacing.md,
    shadowColor: AppTheme.colors.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  courseTitle: {
    fontSize: AppTheme.typography.sizes.xl,
    fontWeight: AppTheme.typography.weights.semibold,
    color: AppTheme.colors.secondary[900],
    marginBottom: AppTheme.spacing.sm,
  },
  coursePrompt: {
    fontSize: AppTheme.typography.sizes.md,
    color: AppTheme.colors.secondary[600],
    lineHeight: 22,
    marginBottom: AppTheme.spacing.lg,
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: AppTheme.spacing.lg,
  },
  progressBar: {
    flex: 1,
    height: 8,
    backgroundColor: AppTheme.colors.secondary[200],
    borderRadius: AppTheme.borderRadius.full,
    marginRight: AppTheme.spacing.md,
  },
  progressFill: {
    height: '100%',
    backgroundColor: AppTheme.colors.primary[600],
    borderRadius: AppTheme.borderRadius.full,
  },
  progressText: {
    fontSize: AppTheme.typography.sizes.sm,
    fontWeight: AppTheme.typography.weights.medium,
    color: AppTheme.colors.secondary[600],
    minWidth: 32,
    textAlign: 'right',
  },
  continueButton: {
    backgroundColor: AppTheme.colors.primary[600],
    borderRadius: AppTheme.borderRadius.md,
    paddingVertical: AppTheme.spacing.md,
    alignItems: 'center',
  },
  continueButtonText: {
    color: AppTheme.colors.white,
    fontSize: AppTheme.typography.sizes.md,
    fontWeight: AppTheme.typography.weights.semibold,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: AppTheme.colors.white,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: AppTheme.spacing.lg,
    paddingTop: 60,
    borderBottomWidth: 1,
    borderBottomColor: AppTheme.colors.secondary[200],
  },
  modalCancel: {
    fontSize: AppTheme.typography.sizes.md,
    color: AppTheme.colors.primary[600],
  },
  modalTitle: {
    fontSize: AppTheme.typography.sizes.lg,
    fontWeight: AppTheme.typography.weights.semibold,
    color: AppTheme.colors.secondary[900],
  },
  modalContent: {
    padding: AppTheme.spacing.lg,
  },
  inputLabel: {
    fontSize: AppTheme.typography.sizes.md,
    fontWeight: AppTheme.typography.weights.medium,
    color: AppTheme.colors.secondary[900],
    marginBottom: AppTheme.spacing.md,
  },
  textInput: {
    borderWidth: 1,
    borderColor: AppTheme.colors.secondary[300],
    borderRadius: AppTheme.borderRadius.sm,
    padding: AppTheme.spacing.md,
    fontSize: AppTheme.typography.sizes.md,
    backgroundColor: AppTheme.colors.secondary[50],
    minHeight: 80,
    marginBottom: AppTheme.spacing.lg,
  },
  submitButton: {
    backgroundColor: AppTheme.colors.primary[600],
    borderRadius: AppTheme.borderRadius.sm,
    padding: AppTheme.spacing.md,
    alignItems: 'center',
  },
  submitButtonDisabled: {
    opacity: 0.6,
  },
  submitButtonText: {
    color: AppTheme.colors.white,
    fontSize: AppTheme.typography.sizes.md,
    fontWeight: AppTheme.typography.weights.semibold,
  },
});
