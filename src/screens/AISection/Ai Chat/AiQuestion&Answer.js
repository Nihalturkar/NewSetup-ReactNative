import { View, Text, StyleSheet, ScrollView, SafeAreaView } from 'react-native';
import React from 'react';
import { COLORS, SIZES } from '../../../constants';

const AiQuestionAnswer = ({ route }) => {
  const item = route?.params?.item;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.innerContainer}>
        {/* Static Question */}
        <View style={styles.questionBox}>
          <Text style={styles.questionText}>{item?.topic}</Text>
        </View>

        {/* Scrollable Answer */}
        <View style={styles.answerBox}>
          <ScrollView contentContainerStyle={styles.answerScroll}>
            <Text style={styles.answerText}>{item?.description}</Text>
          </ScrollView>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default AiQuestionAnswer;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.primary,
  },
  innerContainer: {
    flex: 1,
    padding: SIZES.width * 0.05,
  },
  questionBox: {
    marginBottom: SIZES.height * 0.02,
    padding: SIZES.width * 0.04,
    backgroundColor: '#2A2A3C',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#3D3D3D',
  },
  questionText: {
    fontSize: SIZES.width * 0.05,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  answerBox: {
    maxHeight:SIZES.height*.85,
    backgroundColor: '#1F1F2E',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#3D3D3D',
    padding: SIZES.width * 0.04,
  },
  answerScroll: {
    paddingBottom: SIZES.height * 0.05,
  },
  answerText: {
    fontSize: SIZES.width * 0.042,
    color: '#E0E0E0',
    lineHeight: 24,
  },
});
