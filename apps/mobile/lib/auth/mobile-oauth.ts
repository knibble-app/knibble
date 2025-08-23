import * as WebBrowser from 'expo-web-browser';
import * as Linking from 'expo-linking';
import { supabase } from './supabase';

WebBrowser.maybeCompleteAuthSession();

export const signInWithGoogleMobile = async () => {
  try {
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: 'com.dailydose://auth/callback',
        queryParams: {
          access_type: 'offline',
          prompt: 'consent',
        },
      },
    });

    if (error) {
      return { data: null, error };
    }

    // Open the OAuth URL in the browser
    if (data?.url) {
      const result = await WebBrowser.openAuthSessionAsync(
        data.url,
        'com.dailydose://auth/callback'
      );
      
      if (result.type === 'success' && result.url) {
        // Parse the URL to extract auth tokens - handle both query params and fragment
        let url: URL;
        try {
          // If the URL has a fragment, move it to query params for easier parsing
          let urlString = result.url;
          if (urlString.includes('#')) {
            urlString = urlString.replace('#', '?');
          }
          url = new URL(urlString);
        } catch (e) {
          return { data: null, error: { message: 'Invalid callback URL' } };
        }
        
        const accessToken = url.searchParams.get('access_token');
        const refreshToken = url.searchParams.get('refresh_token');
        
        if (accessToken && refreshToken) {
          // Set the session
          const { data: sessionData, error: sessionError } = await supabase.auth.setSession({
            access_token: accessToken,
            refresh_token: refreshToken,
          });
          
          if (sessionError) {
            return { data: null, error: sessionError };
          }
          
          return { data: sessionData.session, error: null };
        } else {
          // Sometimes the session is already established, check for it
          await new Promise(resolve => setTimeout(resolve, 1000));
          const { data: { session } } = await supabase.auth.getSession();
          
          if (session) {
            return { data: session, error: null };
          } else {
            return { data: null, error: { message: 'No authentication tokens found' } };
          }
        }
      } else if (result.type === 'cancel') {
        return { data: null, error: { message: 'Authentication cancelled' } };
      }
      
      // If we get here, something went wrong
      return { data: null, error: { message: 'Authentication failed' } };
    }

    return { data, error };
  } catch (error) {
    return { data: null, error };
  }
};