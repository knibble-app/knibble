import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, FlatList, ActivityIndicator, Alert, SafeAreaView, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Icon from 'react-native-vector-icons/Feather';
import { useAuth } from '@/contexts/AuthContext';
import { apiClient, Course } from '@/services/api';
import { Theme } from '@/constants/Colors';
import { CreateCourseModal } from '@/components/modals/CreateCourseModal';
import { SettingsModal } from '@/components/modals/SettingsModal';

export default function HomeScreen() {
  const { user } = useAuth();
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [createModalVisible, setCreateModalVisible] = useState(false);
  const [settingsModalVisible, setSettingsModalVisible] = useState(false);

  useEffect(() => {
    loadCourses();
  }, []);

  const loadCourses = async () => {
    try {
      setLoading(true);
      const coursesData = await apiClient.fetchCourses();
      setCourses(coursesData);
    } catch {
      Alert.alert('Error', 'Failed to load courses. Make sure the backend server is running.');
    } finally {
      setLoading(false);
    }
  };

  const handleCourseCreated = (newCourse: Course) => {
    setCourses([newCourse, ...courses]);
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
        <Icon name="arrow-right" size={18} color={Theme.colors.white} style={styles.buttonIcon} />
        <Text style={styles.continueButtonText}>Continue Learning</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <LinearGradient
      colors={Theme.gradients.primaryVertical}
      style={styles.container}
    >
      <SafeAreaView style={styles.header}>
        <View style={styles.headerContent}>
          <View style={styles.headerLeft}>
            <Text style={styles.greeting}>Good morning</Text>
            <Text style={styles.userName}>{user?.email?.split('@')[0] || 'Student'}</Text>
          </View>
          <View style={styles.headerRight}>
            <TouchableOpacity 
              style={styles.iconButton}
              onPress={() => setSettingsModalVisible(true)}
            >
              <Icon name="settings" size={24} color={Theme.colors.white} />
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.addButton}
              onPress={() => setCreateModalVisible(true)}
            >
              <Icon name="plus" size={28} color={Theme.colors.white} />
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>

      <View style={styles.content}>
        <Text style={styles.sectionTitle}>Continue Learning</Text>
        
        {loading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={Theme.colors.white} />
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

      <CreateCourseModal
        visible={createModalVisible}
        onClose={() => setCreateModalVisible(false)}
        onCourseCreated={handleCourseCreated}
      />

      <SettingsModal
        visible={settingsModalVisible}
        onClose={() => setSettingsModalVisible(false)}
      />
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingTop: 60,
    paddingHorizontal: Theme.spacing.lg,
    paddingBottom: Theme.spacing.lg,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerLeft: {
    flex: 1,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Theme.spacing.md,
  },
  greeting: {
    fontSize: Theme.typography.sizes.title,
    fontWeight: Theme.typography.weights.medium,
    color: Theme.colors.white,
    marginBottom: Theme.spacing.xs,
  },
  userName: {
    fontSize: Theme.typography.sizes.lg,
    fontWeight: Theme.typography.weights.regular,
    color: Theme.colors.white,
    opacity: 0.9,
  },
  iconButton: {
    width: 44,
    height: 44,
    borderRadius: Theme.borderRadius.full,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  addButton: {
    width: 56,
    height: 56,
    borderRadius: Theme.borderRadius.md,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
    paddingTop: Theme.spacing.lg,
  },
  sectionTitle: {
    fontSize: Theme.typography.sizes.title,
    fontWeight: Theme.typography.weights.medium,
    color: Theme.colors.white,
    marginBottom: Theme.spacing.lg,
    paddingHorizontal: Theme.spacing.lg,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: Theme.spacing.md,
    fontSize: Theme.typography.sizes.md,
    color: Theme.colors.white,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: Theme.spacing.xxl,
  },
  emptyTitle: {
    fontSize: Theme.typography.sizes.xl,
    fontWeight: Theme.typography.weights.semibold,
    color: Theme.colors.white,
    marginBottom: Theme.spacing.sm,
  },
  emptyText: {
    fontSize: Theme.typography.sizes.md,
    color: Theme.colors.white,
    textAlign: 'center',
    lineHeight: Theme.typography.sizes.md * Theme.typography.lineHeights.relaxed,
    opacity: 0.8,
  },
  coursesList: {
    flex: 1,
  },
  coursesListContent: {
    paddingHorizontal: Theme.spacing.lg,
    paddingBottom: Theme.spacing.xxl,
  },
  courseCard: {
    backgroundColor: Theme.colors.white,
    borderRadius: Theme.borderRadius.lg,
    padding: Theme.spacing.lg,
    marginBottom: Theme.spacing.md,
    ...Theme.shadows.lg,
  },
  courseTitle: {
    fontSize: Theme.typography.sizes.xl,
    fontWeight: Theme.typography.weights.semibold,
    color: Theme.colors.secondary[900],
    marginBottom: Theme.spacing.sm,
  },
  coursePrompt: {
    fontSize: Theme.typography.sizes.md,
    color: Theme.colors.secondary[600],
    lineHeight: Theme.typography.sizes.md * Theme.typography.lineHeights.relaxed,
    marginBottom: Theme.spacing.lg,
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Theme.spacing.lg,
  },
  progressBar: {
    flex: 1,
    height: 8,
    backgroundColor: Theme.colors.secondary[200],
    borderRadius: Theme.borderRadius.full,
    marginRight: Theme.spacing.md,
  },
  progressFill: {
    height: '100%',
    backgroundColor: Theme.colors.primary[600],
    borderRadius: Theme.borderRadius.full,
  },
  progressText: {
    fontSize: Theme.typography.sizes.sm,
    fontWeight: Theme.typography.weights.medium,
    color: Theme.colors.secondary[600],
    minWidth: 32,
    textAlign: 'right',
  },
  continueButton: {
    backgroundColor: Theme.colors.primary[600],
    borderRadius: Theme.borderRadius.md,
    paddingVertical: Theme.spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonIcon: {
    marginRight: Theme.spacing.sm,
  },
  continueButtonText: {
    color: Theme.colors.white,
    fontSize: Theme.typography.sizes.md,
    fontWeight: Theme.typography.weights.semibold,
  },
});

