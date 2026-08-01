import { StyleSheet, Text, View } from 'react-native';

function SongOne() {
  const plays= 3;
  return (
    <View>
      <Text style ={style.title}>Song: Mundo </Text>
      <Text style={style.play}>Wish Artist: IV of Spades </Text>
      <Text style={style.play}>{plays * 3} </Text>
    </View> 
  )
}
export default SongOne;

const style = StyleSheet.create({
  title: {
    color:'#f4f4f4',
    fontWeight: 'bold'

  },
  play: {
    color: '#b3b3b3'
  }
})