import React from 'react';
import {
  TouchableOpacity,
  StyleSheet,
  Image,
  Linking,
  Alert,
} from 'react-native';
import { COLORS, DIMENSIONS } from '../constants';

const FloatingYouTubeButton: React.FC = () => {
  const handleYouTubePress = async () => {
    try {
      // Replace with your actual YouTube channel URL
      const youtubeUrl = 'https://www.youtube.com/@PakistanTournament';
      const supported = await Linking.canOpenURL(youtubeUrl);

      if (supported) {
        await Linking.openURL(youtubeUrl);
      } else {
        Alert.alert('Error', 'Cannot open YouTube app');
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to open YouTube');
    }
  };

  return (
    <TouchableOpacity
      style={styles.floatingButton}
      onPress={handleYouTubePress}
      activeOpacity={0.8}
    >
      <Image
        source={require('../assets/youtube.png')}
        style={styles.youtubeIcon}
        resizeMode="contain"
      />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  floatingButton: {
    position: 'absolute',
    right: 20,
    bottom: 100, // Above the tab bar
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#FF0000', // YouTube red
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
    zIndex: 1000,
  },
  youtubeIcon: {
    width: 40,
    height: 40,
  },
});

export default FloatingYouTubeButton;
