import { StyleSheet, View } from 'react-native';
import SongOne from './SongOne';
import SongTwo from './SongTwo';
import SongThree from './SongThree';
import Divider from '../Divider';

function SongList () {
  return (
    <>
      <View style={style.songCard}>
        <SongOne />
      </View>
      <Divider/>
      <View style={style.songCard}>
        <SongTwo/>
      </View>
      <Divider/>
      <View style={style.songCard}>      
        <SongThree/>
      </View>
    </>
  )
}

export default SongList;

const style = StyleSheet.create ({
  songCard: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    marginVertical: 8,
    borderColor: '#333'
  }
})