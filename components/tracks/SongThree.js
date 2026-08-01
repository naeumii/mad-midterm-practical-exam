import { StyleSheet, Text, View } from 'react-native';

function SongThree() {
  return(
    <View>
      <Text style ={style.title}>Song: Ikaw sana</Text>
      <Text style ={style.play}>Wish Artist: Rob Daniel</Text>
    </View>
  )
}
export default SongThree;

const style = StyleSheet.create({
  title: {
    color:'#f4f4f4',
    fontWeight: 'bold'

  },
  play: {
    color: '#b3b3b3'
  }
})