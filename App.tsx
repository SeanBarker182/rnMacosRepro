/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React, {useEffect, useRef, useState} from 'react';
import type {PropsWithChildren} from 'react';
import {
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  useColorScheme,
  View,
} from 'react-native';
import {Animated} from 'react-native-macos';

import {Colors} from 'react-native/Libraries/NewAppScreen';

/**
 * Native Driver
 * When new architecture is enabled setting useNativeDriver to true
 * doesn't animate.
 */
function NativeDriverBox() {
  const [fadeBox, setFadeBox] = useState(false);
  const [fadeBoxAnimDriver, setFadeBoxAnimDriver] = useState(false);
  const fadeValue = useRef(new Animated.Value(1)).current;
  const fadeValueAnimDriver = useRef(new Animated.Value(1)).current;
  useEffect(() => {
    Animated.timing(fadeValue, {
      toValue: fadeBox ? 0.2 : 1,
      duration: 1000,
      useNativeDriver: false,
    }).start();
  }, [fadeBox]);

  useEffect(() => {
    Animated.timing(fadeValueAnimDriver, {
      toValue: fadeBoxAnimDriver ? 0.2 : 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();
  }, [fadeBoxAnimDriver]);

  return (
    <View style={styles.flexContainer}>
      <View style={{alignItems: 'center'}}>
        <Animated.View
          style={[
            styles.animatedBox,
            {
              backgroundColor: 'red',
            },
            {
              opacity: fadeValue,
            },
          ]}>
          <Text style={styles.animatedBoxText}>useNativeDriver: false</Text>
        </Animated.View>
        <Pressable
          style={({pressed}) => [styles.button, {opacity: pressed ? 0.5 : 1}]}
          onPress={() => setFadeBox(!fadeBox)}>
          <Text>Fade</Text>
        </Pressable>
      </View>
      <View style={{alignItems: 'center'}}>
        <Animated.View
          style={[
            styles.animatedBox,
            {
              backgroundColor: 'blue',
            },
            {
              opacity: fadeValueAnimDriver,
            },
          ]}>
          <Text style={styles.animatedBoxText}>useNativeDriver: true</Text>
        </Animated.View>
        <Pressable
          style={({pressed}) => [styles.button, {opacity: pressed ? 0.5 : 1}]}
          onPress={() => setFadeBoxAnimDriver(!fadeBoxAnimDriver)}>
          <Text>Fade</Text>
        </Pressable>
      </View>
    </View>
  );
}

/**
 * Border Width
 * When new architecture is enabled all borderWidth values must be
 * equal for the border to appear.
 */
function BorderWidthBox() {
  return (
    <View style={styles.flexContainer}>
      <View style={[styles.borderWidthBox, {borderWidth: 2}]}>
        <Text>borderWidth: 2</Text>
      </View>
      <View style={[styles.borderWidthBox, {borderBottomWidth: 2}]}>
        <Text>borderBottomWidth: 2</Text>
      </View>
      <View
        style={[styles.borderWidthBox, {borderWidth: 2, borderLeftWidth: 0}]}>
        <Text>borderWidth: 2</Text>
        <Text>borderLeftWidth: 0</Text>
      </View>
      <View
        style={[
          styles.borderWidthBox,
          {
            borderTopWidth: 2,
            borderRightWidth: 2,
            borderBottomWidth: 2,
            borderLeftWidth: 2,
          },
        ]}>
        <Text>borderTopWidth: 2</Text>
        <Text>borderRightWidth: 2</Text>
        <Text>borderBottomWidth: 2</Text>
        <Text>borderLeftWidth: 2</Text>
      </View>
      <View
        style={[
          styles.borderWidthBox,
          {
            borderTopWidth: 1,
            borderRightWidth: 2,
            borderBottomWidth: 2,
            borderLeftWidth: 2,
          },
        ]}>
        <Text>borderTopWidth: 1</Text>
        <Text>borderRightWidth: 2</Text>
        <Text>borderBottomWidth: 2</Text>
        <Text>borderLeftWidth: 2</Text>
      </View>
    </View>
  );
}

/**
 * TouchableOpacity
 * When new architecture is enabled the TouchableOpacity component
 * doesn't have activeOpacity styling regardless to manual setting it or not.
 */
function TouchableOpacityBox() {
  const [count, setCount] = useState(0);
  return (
    <View>
      <Text>Count: {count}</Text>
      <View style={styles.flexContainer}>
        <TouchableOpacity
          onPress={() => setCount(c => c + 1)}
          style={styles.button}>
          <Text>Press me</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => setCount(c => c + 1)}
          style={styles.button}
          activeOpacity={0.5}>
          <Text>Press me with activeOpacity</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

function App(): React.JSX.Element {
  const isDarkMode = useColorScheme() === 'dark';

  const backgroundStyle = {
    backgroundColor: isDarkMode ? Colors.darker : Colors.lighter,
  };

  return (
    <View style={[backgroundStyle, {flex: 1}]}>
      <StatusBar
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        backgroundColor={backgroundStyle.backgroundColor}
      />
      <ScrollView style={backgroundStyle}>
        <View style={styles.container}>
          <Text style={styles.title}>Native Driver</Text>
          <Text style={styles.description}>
            When new architecture is enabled setting useNativeDriver to true
            doesn't animate.
          </Text>
          <NativeDriverBox />
          <Text style={styles.title}>Border Width</Text>
          <Text style={styles.description}>
            When new architecture is enabled all borderWidth values must be
            equal for the border to appear.
          </Text>
          <BorderWidthBox />
          <Text style={styles.title}>TouchableOpacity</Text>
          <Text style={styles.description}>
            When new architecture is enabled the TouchableOpacity component
            doesn't have activeOpacity styling regardless to manual setting it
            or not.
          </Text>
          <TouchableOpacityBox />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingVertical: 24,
    paddingHorizontal: 12,
  },
  flexContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 24,
    marginBottom: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
  },
  description: {
    marginVertical: 8,
    fontSize: 18,
    fontWeight: '400',
  },
  animatedBox: {
    height: 150,
    width: 150,
    justifyContent: 'center',
    alignItems: 'center',
  },
  animatedBoxText: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 16,
    color: 'white',
    textAlign: 'center',
    borderRadius: 10,
  },
  button: {
    marginTop: 16,
    padding: 10,
    borderRadius: 5,
    backgroundColor: '#D3D3D3',
    borderColor: '#000000',
    borderWidth: 2,
    borderStyle: 'solid',
  },
  borderWidthBox: {
    height: 150,
    width: 150,
    backgroundColor: '#E1E1E1',
    borderColor: '#000000',
    borderRadius: 10,
    borderStyle: 'solid',
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default App;
