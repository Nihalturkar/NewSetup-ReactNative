import { StyleSheet } from 'react-native';
import { COLORS, FONTS, SIZES } from '../../constants';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor:COLORS.primary
  },
  innerContainer: {
   flex:1,
   width:SIZES.width
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: "#262E61",
    marginBottom: 10,
    textAlign: 'center',
  },
  imageContainer: {
    width: SIZES.width * 0.94,
    height: SIZES.height * 0.95,
    justifyContent: 'flex-start',
  },

  deepakSir: {
    width: SIZES.width * 0.94,
    height: SIZES.height * 0.65,
  },
  forgotPassword: {
    fontSize: SIZES.width*.03,
    color: COLORS.darkblue,
    marginVertical: 10,
    fontFamily:FONTS.bold,
  },

  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 10,
    width:SIZES.width ,
    marginTop: 20,

  },

  loginInputs: {
    backgroundColor: "#0189e4ac",
    width: SIZES.width,
    height: SIZES.height * 0.5,
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    elevation: 10,
    position: 'absolute',
    bottom:0,
    paddingVertical: 15,
    zIndex: 9
  },
});

export default styles;
