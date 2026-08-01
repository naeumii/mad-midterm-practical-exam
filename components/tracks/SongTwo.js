import { StyleSheet, Text, View } from 'react-native';

function SongTwo () {
  return (
    <View>
      <Text style ={style.title}>Song: Bakit ba ikaw</Text>
      <Text style ={style.play}>Wish Artist: Michael Pangilinan</Text>
    </View>
  )
}
export default SongTwo;

const style = StyleSheet.create({
  title: {
    color:'#f4f4f4',
    fontWeight: 'bold'

  },
  play: {
    color: '#b3b3b3'
  }
})