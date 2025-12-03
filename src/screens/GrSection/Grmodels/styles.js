import { StyleSheet } from "react-native"
import { COLORS, FONTS, SIZES } from "../../../constants"

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.primary,
  },
  innerContainer: {
    width: SIZES.width * 0.94,
    marginHorizontal: 'auto',
  },
  GrBrand: {
    height: SIZES.height * .78
  },
  tabContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 10,
    backgroundColor: COLORS.secondary,
  },
  tab: {
    padding: 10,
    borderRadius: 5,
    
  },
  searchBox: {
    height: SIZES.height * 0.06,
    width: SIZES.width*.94,
    backgroundColor: COLORS.primary2,
    borderRadius: 10,
    paddingHorizontal: SIZES.width * 0.04,
    borderColor: COLORS.gray30,
    borderWidth: 1,
    color: COLORS.white,
    fontFamily: FONTS.regular,
    alignSelf:'center',
    fontSize: SIZES.width * 0.04,
    marginVertical: SIZES.width * 0.02,
  },
  activeTab: {
    backgroundColor: COLORS.primary2,
  },
  tabText: {
    color: COLORS.gray30,
    fontFamily: FONTS.regular,
    fontSize: SIZES.width * 0.03,
  },
  activeTabText: {
    fontFamily: FONTS.semiBold,
    color: COLORS.white,
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalContent: {
    backgroundColor: COLORS.darkBackground,
    padding: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: COLORS.white,
    width: SIZES.width * 0.9,
  },
  modalTitle: {
    fontSize: 20,
    color: COLORS.primary2,
    fontFamily: FONTS.semiBold,
    marginBottom: 15,
  },
  input: {
    borderWidth: 1,
    borderColor: COLORS.gray20,
    padding: 10,
    color: COLORS.primary2,
    fontFamily: FONTS.semiBold,
    borderRadius: 5,
    marginBottom: 10,
  },
  imagePicker: {
    backgroundColor: COLORS.lightGray,
    padding: SIZES.width * 0.04,
    borderRadius: 5,
    alignItems: 'center',
    marginVertical: SIZES.width * 0.02,
  },
  previewImage: {
    width: 100,
    height: 100,
    alignSelf: 'center',
    borderWidth: 1,
    borderColor: COLORS.primary2,
    borderRadius: 5,
    marginBottom: 10,
  },
  fieldContainer: {
    flexDirection: 'row',
    marginVertical: SIZES.height * 0.01,
    alignItems: 'center',
  },
  addButton: {
    backgroundColor: COLORS.primary,
    padding: 10,
    borderRadius: 5,
    marginLeft: 10,
    justifyContent: 'center',
  },
  fieldText: {
    padding: 8,
    backgroundColor: COLORS.lightGray1,
    marginBottom: 5,
    borderRadius: 5,
    fontSize: SIZES.width * 0.028,
    fontFamily: FONTS.semiBold,
    color: COLORS.black,
  },
  toggleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 15,
  },
  cancelButton: {
    backgroundColor: '#ccc',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
  },
  submitButton: {
    backgroundColor: '#4CAF50',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
  },
  buttonText: {
    color: 'white',
    fontFamily: FONTS.semiBold,
    textAlign: 'center',
  },
  modalItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent:'flex-start',
    paddingHorizontal:20
  },
  selectedModelsContainer: {
    marginTop: 5,
    backgroundColor: COLORS.lightGray1,
    borderRadius: 5,
  },
})