import { StyleSheet, Text, View } from 'react-native';
import {PLAYLIST_NAME, CURATOR} from '../constants';

function hype(text){
  return text.toUpperCase() + '🔥';
}

function Title() {
  
  return (
    <View>
      <Text style={styles.heading}>Wish 107.5 Playlist</Text>
      <Text style={styles.subtitle}>Wishers, keep on wishing!</Text>
      <Text style = {styles.subtitle}>{PLAYLIST_NAME} by {CURATOR} </Text>
      <Text style={styles.hype}>{hype('now playing')}</Text>
    </View>
  )
}
export default Title;

const styles = StyleSheet.create({
  heading: {
    fontSize: 32,
    color: '#fcd116',
    fontWeight: 'bold',
  },
  subtitle: {
    color: '#b3b3b3'
  },
  hype: {
    color: '#fcd116',
    fontWeight: 'bold'
  }
})