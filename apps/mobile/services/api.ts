import { supabase } from '../lib/auth/mobile';

import Constants from 'expo-constants';
import * as Device from 'expo-device';

// In development, use the proper localhost URL for the platform
const getApiUrl = () => {
  if (__DEV__) {
    const { platform } = Constants;
    
    // For web development
    if (platform?.web) {
      return 'http://localhost:3000';
    }
    
    // Check if running on physical device
    const isPhysicalDevice = Device.isDevice;
    
    if (isPhysicalDevice) {
      // For physical devices, you need to use your computer's IP address
      // Replace this with your actual local IP address when testing on physical device
      // You can find your IP by running 'ipconfig' (Windows) or 'ifconfig' (Mac/Linux)
      // Or set it via environment variable
      const LOCAL_IP = Constants.expoConfig?.extra?.apiUrl || '192.168.1.100'; // UPDATE THIS WITH YOUR IP
      return `http://${LOCAL_IP}:3000`;
    } else {
      // For simulators/emulators
      return platform?.ios 
        ? 'http://localhost:3000'  // iOS simulator
        : 'http://10.0.2.2:3000';  // Android emulator default host IP
    }
  }
  return 'https://your-production-api.com';
};

const API_BASE_URL = getApiUrl();

// Log the API URL for debugging
if (__DEV__) {
  console.log('API Base URL:', API_BASE_URL);
  console.log('Is Physical Device:', Device.isDevice);
}

interface Course {
  id: string;
  prompt: string;
  title?: string;
  description?: string;
  numBites?: number;
  progress: number;
  createdAt: string;
}

interface CreateCourseData {
  prompt: string;
  title?: string;
  description?: string;
  numBites?: number;
}

class ApiClient {
  private async getAuthHeaders() {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session?.access_token) {
      throw new Error('No authentication token found');
    }
    
    return {
      'Authorization': `Bearer ${session.access_token}`,
      'Content-Type': 'application/json',
    };
  }

  async fetchCourses(): Promise<Course[]> {
    try {
      const headers = await this.getAuthHeaders();
      const response = await fetch(`${API_BASE_URL}/courses`, {
        method: 'GET',
        headers,
      });

      if (!response.ok) {
        throw new Error(`Failed to fetch courses: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error fetching courses:', error);
      throw error;
    }
  }

  async createCourse(courseData: CreateCourseData): Promise<Course> {
    try {
      const headers = await this.getAuthHeaders();
      const response = await fetch(`${API_BASE_URL}/courses`, {
        method: 'POST',
        headers,
        body: JSON.stringify(courseData),
      });

      if (!response.ok) {
        throw new Error(`Failed to create course: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error creating course:', error);
      throw error;
    }
  }

  async getCourse(courseId: string): Promise<Course> {
    try {
      const headers = await this.getAuthHeaders();
      const response = await fetch(`${API_BASE_URL}/courses/${courseId}`, {
        method: 'GET',
        headers,
      });

      if (!response.ok) {
        throw new Error(`Failed to fetch course: ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Error fetching course:', error);
      throw error;
    }
  }
}

export const apiClient = new ApiClient();
export type { Course, CreateCourseData };