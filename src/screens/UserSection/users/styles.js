import {StyleSheet} from 'react-native';
import { COLORS, SIZES } from '../../../constants';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.primary,
  },

  innerContainer: {
    width: SIZES.width * 0.95,
    alignSelf: 'center',
    gap: SIZES.width * 0.03,
  },

  title: {
    fontWeight: 'bold',
    textAlign: 'center',
    fontSize: SIZES.width * 0.07,
    color: COLORS.primary,
    padding: SIZES.width * 0.04,
    borderBottomWidth: 2,
  },

  sectionHeading: {
    width: SIZES.width * 0.256,
    fontSize: SIZES.width * 0.038,
    fontWeight: 'bold',
    color: '#2C3E50',
    backgroundColor: '#DFF9FB',
    paddingVertical: SIZES.width * 0.03,
    paddingHorizontal: SIZES.height * 0.006,
    marginBottom: SIZES.height * 0.013,
    borderRadius: 8,
    textAlign: 'center',
    // marginBottom: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.3,
    shadowRadius: 2,
  },

  cardWrapper: {
    borderWidth: 1,
    borderColor: '#D6BDFC',
    borderRadius: 5,
    padding: SIZES.width * 0.02,
    height: SIZES.height * 0.6,
  },

  filterButton: {
    alignSelf: 'flex-end',
  },
  filterHeading: {
    width: SIZES.width * 0.256,
    fontSize: SIZES.width * 0.04,
    fontWeight: 'bold',
    color: '#fff',
    backgroundColor: 'rgb(8, 0, 255)',
    paddingVertical: SIZES.width * 0.02,
    borderRadius: 8,
    textAlign: 'center',
  },
  paginationText:{
    fontSize: SIZES.width * 0.035,
    fontWeight: 'bold',
    color: '#2C3E50',
    paddingVertical: SIZES.width * 0.02,
    textAlign: 'center',
  }
   
});

export default styles;
