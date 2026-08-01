import { StyleSheet, Text } from 'react-native';

export const year = 2026

function Footer() {
  return(
    <>

      <Text style={style.copyright}> ©{new Date().getFullYear()} Wish 107.5</Text>

    </>
  )
}
export default Footer;

const style = StyleSheet.create({
  copyright: {
    color: '#b3b3b3'
  }
})