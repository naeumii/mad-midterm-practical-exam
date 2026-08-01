import { StyleSheet, View } from 'react-native';

function Divider() {
  return(
    <View style={styles.line}></View>
  )
}
export default Divider;

const styles = StyleSheet.create({
  line: {
    height: 1,
    backgroundColor: '#333',
    marginVertical: 8
  }
})