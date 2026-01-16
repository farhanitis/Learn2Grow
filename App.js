import { View, Text } from 'react-native'
import React from 'react'
import {  NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import StartPage from './Pages/StartPage';
import LoginPage from './Pages/LoginPage';
import MainPage from './Pages/MainPage';
import SignUp from './Pages/SignUp';
import VideoPlayerScreen from './Pages/VideoPlayerScreen';
import MathPage from './Pages/MathPage';
import ProfilePage from './Pages/ProfilePage';
import { useFonts } from 'expo-font';

const Stack = createNativeStackNavigator();

const App = () => {
  const [fontsLoaded] = useFonts({
  'OpenSans-Regular': require('./assets/fonts/OpenSans-Regular.ttf'),
  'OpenSans-Light': require('./assets/fonts/OpenSans-Light.ttf'),
  'OpenSans-Medium': require('./assets/fonts/OpenSans-Medium.ttf'),
  'OpenSans-SemiBold': require('./assets/fonts/OpenSans-SemiBold.ttf'),
  'OpenSans-Bold': require('./assets/fonts/OpenSans-Bold.ttf'),
  'Montserrat-Bold': require('./assets/fonts/Montserrat-Bold.ttf'),
  'Montserrat-ExtraBold': require('./assets/fonts/Montserrat-ExtraBold.ttf'),
  'Montserrat-Light': require('./assets/fonts/Montserrat-Light.ttf'),
  'Montserrat-Medium': require('./assets/fonts/Montserrat-Medium.ttf'),
  'Montserrat-Regular': require('./assets/fonts/Montserrat-Regular.ttf'),
  'Montserrat-SemiBold': require('./assets/fonts/Montserrat-SemiBold.ttf'),
  'Montserrat-Thin': require('./assets/fonts/Montserrat-Thin.ttf'),
  'Poppins-Bold': require('./assets/fonts/Poppins-Bold.ttf'),
  'Poppins-ExtraBold': require('./assets/fonts/Poppins-ExtraBold.ttf'),
  'Poppins-Light': require('./assets/fonts/Poppins-Light.ttf'),
  'Poppins-Medium': require('./assets/fonts/Poppins-Medium.ttf'),
  'Poppins-Regular': require('./assets/fonts/Poppins-Regular.ttf'),
  'Poppins-SemiBold': require('./assets/fonts/Poppins-SemiBold.ttf'),
  'Poppins-Thin': require('./assets/fonts/Poppins-Thin.ttf'),
});
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{headerShown:false,
        animation:'slide_from_right',
        animationDuration:120,
        gestureEnabled:true,
      }} initialRouteName='StartPage'>
        <Stack.Screen name='StartPage' component={StartPage}/>
        <Stack.Screen name='LoginPage' component={LoginPage} />
        <Stack.Screen name='SignUp' component={SignUp} />
        <Stack.Screen name='MainPage' component={MainPage} />
        <Stack.Screen name='VideoPlayerScreen' component={VideoPlayerScreen} />
        <Stack.Screen name='MathPage' component={MathPage} />
        <Stack.Screen name='ProfilePage' component={ProfilePage} />
      </Stack.Navigator>
    </NavigationContainer>
  )
}

export default App;