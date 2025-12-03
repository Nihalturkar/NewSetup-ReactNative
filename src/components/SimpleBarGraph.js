import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  FlatList,
  Dimensions,
  Animated,
  TouchableOpacity,
} from 'react-native';
import { COLORS, FONTS, SIZES } from '../constants';
import { formattedDate3 } from '../utils/date';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const GRAPH_HEIGHT = SCREEN_WIDTH > 400 ? 200 : 130;
const BAR_WIDTH = Math.max(20, SCREEN_WIDTH * 0.075);
const CARD_PADDING = SCREEN_WIDTH * 0.04;

const SimpleBarGraph = ({ data, onPress,navigation }) => {
  if (!data?.length) return null;

  const max = Math.max(...data.map((item) => item?.uniqueUserCount));

  // Animated values for smooth entry
  const animatedValues = useRef(data.map(() => new Animated.Value(0))).current;

  useEffect(() => {
    Animated.stagger(
      120,
      animatedValues.map((anim, index) =>
        Animated.timing(anim, {
          toValue: data[index]?.uniqueUserCount || 0,
          duration: 600,
          useNativeDriver: false,
        })
      )
    ).start();
  }, [data]);

  const renderItem = ({ item, index }) => {
    const barHeight = animatedValues[index].interpolate({
      inputRange: [0, max],
      outputRange: [10, GRAPH_HEIGHT - 30],
      extrapolate: 'clamp',
    });

    return (
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={() =>
          navigation.navigate("UserDashboard")
        }
        style={{
          alignItems: 'center',
          width: BAR_WIDTH + 18,
          marginTop: 14,
          marginHorizontal: 5,
        }}
      >
        {/* Value above bar */}
        <Animated.Text
          style={{
            fontSize: SIZES.body5,
            color: COLORS.green1,
            fontWeight: 'bold',
            marginBottom: 4,
            opacity: animatedValues[index].interpolate({
              inputRange: [0, item?.uniqueUserCount / 2],
              outputRange: [0, 1],
            }),
          }}
        >
          {item?.uniqueUserCount}
        </Animated.Text>

        {/* Bar */}
        <Animated.View
          style={{
            height: barHeight,
            width: BAR_WIDTH,
            backgroundColor: COLORS.primary2,
            borderRadius: SIZES.radius * 2,
            borderColor: COLORS.lightGray1,
            borderWidth: 0.6,
            justifyContent: 'flex-end',
            overflow: 'hidden',
            shadowColor: COLORS.primary2,
            shadowOffset: { width: 0, height: 3 },
            shadowOpacity: 0.25,
            shadowRadius: 6,
            elevation: 4,
          }}
        >
          {/* Simulated gradient overlay */}
          <View
            style={{
              position: 'absolute',
              bottom: 0,
              height: '45%',
              width: '100%',
              backgroundColor: COLORS.primary,
              opacity: 0.25,
              borderBottomLeftRadius: SIZES.radius * 2,
              borderBottomRightRadius: SIZES.radius * 2,
            }}
          />
        </Animated.View>

        {/* Date Label */}
        <Text
          style={{
            marginTop: 8,
            fontSize: SIZES.width * 0.02,
            color: COLORS.black,
            fontFamily: FONTS.bold,
            textAlign: 'center',
            maxWidth: BAR_WIDTH + 15,
          }}
          adjustsFontSizeToFit
        >
          {formattedDate3(item?._id)}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <TouchableOpacity
      style={{
        marginTop: SIZES.padding,
        backgroundColor: COLORS.white,
        borderRadius: SIZES.radius * 2,
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.1,
        shadowRadius: 18,
        padding: CARD_PADDING,
        minHeight: GRAPH_HEIGHT + 50,
      }}
      onPress={onPress}
      activeOpacity={0.9}
    >
      {/* Title */}
      <Text
        style={{
          fontSize: SIZES.h4,
          fontWeight: '700',
          marginBottom: SIZES.base,
          color: COLORS.black,
        }}
      >
        Daily Active Users
      </Text>

      {/* FlatList Graph */}
      <FlatList
        data={data}
        renderItem={renderItem}
        keyExtractor={(item, index) => `${item?._id}-${index}`}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{
          alignItems: 'flex-end',
          height: GRAPH_HEIGHT + 30,
          paddingHorizontal: SIZES.base,
        }}
      />
    </TouchableOpacity>
  );
};

export default SimpleBarGraph;
