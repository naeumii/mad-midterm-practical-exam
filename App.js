import { StyleSheet, View } from 'react-native';
import Header from './components/Header';
import Footer from './components/Footer';
import SongList from './components/tracks/SongList';

export default function App () {
  return (
    <View style={styles.page}>
      <Header/>
      <SongList/>
      <Footer/>
    </View>
  )
}


const styles =StyleSheet.create({
  page: {
    backgroundColor: '#121212',
    flex: 1,
    alignItems: 'center',
    justifyContetnt: 'flex-start',
    gap: 16,
    padding: 48
  }

}

)