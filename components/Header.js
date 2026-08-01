import { StyleSheet, Text, View } from 'react-native';
import Title from '../components/Title';

function Header() {
  const isLive=true;
  return (
    <View>
      <Title/>      
      <Text style={style.status}>{isLive ? 'Listening live now.' : 'Playing from your saved queue.'}</Text>
    </View>
  )
}
export default Header;

const style = StyleSheet.create({
  status: {
    color: '#b3b3b3'
  }
})