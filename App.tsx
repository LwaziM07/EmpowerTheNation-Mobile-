// (The IIE, 2024)
import { NavigationContainer, useFocusEffect } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import React, { useEffect, useState } from 'react';
import { Image } from 'react-native';
import * as Font from 'expo-font';

// consts for the stack and bottom tabs navigation
const Stack = createNativeStackNavigator(); // (The IIE, 2024)
const Tab = createBottomTabNavigator(); // (React Navigation, 2024)

/* Imports for all the Screens */
import Home from './screens/home';
/* Summary pages for the courses */
import CoursesSixMonths from './screens/coursesSixMonths';
import CoursesSixWeeks from './screens/coursesSixWeeks';
/* Six Weeks Pages */
import ChildMinding from './screens/childMinding';
import GardenMaintenance from './screens/gardenMaintenance';
import Cooking from './screens/cooking';
/* Six Months Pages */
import FirstAid from './screens/firstAid';
import Landscaping from './screens/landscaping';
import LifeSkills from './screens/lifeSkills';
import Sewing from './screens/sewing';
/* Contact Page */
import ContactAndFindUs from './screens/contactAndFindUs';
/* Fee's Page */
import Fees from './screens/fees';
// Custom fonts

//function for the stack screen for the home page
function HomeScreen({ navigation } : { navigation: any }) { // (The IIE, 2024)

  

  //This code here allows the bottom tab navigation to even if your on a individual course and you click the bottom tab it takes you back to the summary page
  useFocusEffect( //the use of useCallback is to reset the navigation from its current page to the routed page
  React.useCallback(() => {
    //the onFocus navigation.reset code will reset the navigation and make it so that it routes to the named page (React Navigation, 2024.)
    const onFocus = () => {
      navigation.reset({
        index: 0,
        routes: [{ name: 'Homepage' }],
      });
    };

    //onFocus allows the navigation to go from the select page to the summary page
    onFocus();

    return () => {};
  }, [navigation])
);
  
  return ( // storing the stack screens to allow the bottom tab navigation to work (kralyolda, 2022.)
    // (The IIE, 2024)
    <Stack.Navigator screenOptions={{ headerShown: false /*this code hides the headers for the bottom tab navigation (The IIE. 2024; Hugo Biais. 2023) */ }}>
      <Stack.Screen name="Homepage" component={Home} />
    </Stack.Navigator>
  );
}
//function for the stack screen for the Fees page
function FeePage() {
  return ( // storing the stack screens to allow the bottom tab navigation to work (kralyolda, 2022.)
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Fees" component={Fees} />
    </Stack.Navigator>
  );
}

//function for the stack screen for the contact page
function Contact({ navigation } : { navigation: any }) {

//This code here allows the bottom tab navigation to even if your on a individual course and you click the bottom tab it takes you back to the summary page
useFocusEffect( //the use of useCallback is to reset the navigation from its current page to the routed page
  React.useCallback(() => {
    //the onFocus navigation.reset code will reset the navigation and make it so that it routes to the named page (React Navigation, 2024.)
    const onFocus = () => {
      navigation.reset({
        index: 0,
        routes: [{ name: 'ContactUs' }],
      });
    };

    //onFocus allows the navigation to go from the select page to the summary page
    onFocus();

    return () => {};
  }, [navigation])
);

  return ( // storing the stack screens to allow the bottom tab navigation to work (kralyolda, 2022.)
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="ContactUs" component={ContactAndFindUs} />
    </Stack.Navigator>
  );
}

//function for the stack screen for the courses that related to the six weeks
function WeekCourse({ navigation } : { navigation: any }){ // (The IIE, 2024)
  //(React, 2024; W3Schools, 2024; Medium, 2024; Stack Overflow, 2022)
  //This code here allows the bottom tab navigation to even if your on a individual course and you click the bottom tab it takes you back to the summary page
  useFocusEffect( //the use of useCallback is to reset the navigation from its current page to the routed page
    React.useCallback(() => {
      //the onFocus navigation.reset code will reset the navigation and make it so that it routes to the named page (React Navigation, 2024.)
      const onFocus = () => {
        navigation.reset({
          index: 0,
          routes: [{ name: 'CoursesSixWeeks' }],
        });
      };

      //onFocus allows the navigation to go from the select page to the summary page
      onFocus();

      return () => {};
    }, [navigation])
  );

  return( // storing the stack screens to allow the bottom tab navigation to work (kralyolda, 2022.)
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="CoursesSixWeeks" component={CoursesSixWeeks} />
      <Stack.Screen name="ChildMinding" component={ChildMinding} />
      <Stack.Screen name="GardenMaintenance" component={GardenMaintenance} />
      <Stack.Screen name="Cooking" component={Cooking} />
    </Stack.Navigator>
  );
}

//function for the stack screen for the courses that related to the six months
function MonthCourse({ navigation } : { navigation: any }) {
 
  //This code here allows the bottom tab navigation to even if your on a individual course and you click the bottom tab it takes you back to the summary page
  useFocusEffect( //the use of useCallback is to reset the navigation from its current page to the routed page
    React.useCallback(() => {
      //the onFocus navigation.reset code will reset the navigation and make it so that it routes to the named page (React Navigation, 2024.)
      const onFocus = () => {
        navigation.reset({
          index: 0,
          routes: [{ name: 'CoursesSixMonths' }],
        });
      };

      //onFocus allows the navigation to go from the select page to the summary page
      onFocus();

      return () => {};
    }, [navigation])
  );

  return( // storing the stack screens to allow the bottom tab navigation to work (kralyolda, 2022.)
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="CoursesSixMonths" component={CoursesSixMonths} />
      <Stack.Screen name="FirstAid" component={FirstAid} />
      <Stack.Screen name="Landscaping" component={Landscaping} />
      <Stack.Screen name="LifeSkills" component={LifeSkills} />
      <Stack.Screen name="Sewing" component={Sewing} />
    </Stack.Navigator>
  );
}

// (The IIE. 2024) showed how to make a bottom tabs screen with the use of stack navigation
function App() {

  // CodeWithAuxStream (2024), Expo (2024), Osgood (2021) and Shukla (2021), demonstrates how to implement custom fonts.
  const [FontLoaded, ErrorFont] = useState(false);

  useEffect(() => {
    Font.loadAsync({
      'josefin-sans': require('./assets/fonts/JosefinSans-Regular.ttf'),
      'josefin-sans-bold': require('./assets/fonts/JosefinSans-Bold.ttf'),
    })

    .then(() => {
      ErrorFont (true);
    })
  }, [])

  if (!FontLoaded) {
    return null;
  }

  /* tab screen takes the extra functions i made to store the stack screens so that it works together with stack and bottom tabs navigation 
  (Stack Overflow. 2022.) */
  return ( 
    // (The IIE, 2024)
    <NavigationContainer> 
      {/* (React Navigation, 2024) */}
      <Tab.Navigator screenOptions={{
          headerShown: false,   //this code hides the headers for the bottom tab navigation (The IIE. 2024; Hugo Biais, 2023.)
          tabBarShowLabel: false, //this code hides the bottom tabs name 
          tabBarStyle: {
            backgroundColor: '#fff', // Background color of the bottom tabs navigation
            borderTopWidth: 2,
            borderTopColor: '#117554', // To prevent mixing with white content
            height: 70, // Increase navigator height
          }
        }}>

        {/* Figure 6:(Canva, 2012) */}
        <Tab.Screen name="House" component={HomeScreen}
        options={{
          tabBarIcon: ({ focused }) => ( /* Varun (2017), demonstrates how to get different icons */
            <Image source={focused /* allows us to use different icons when we are on the focused screen */
                ? require('./icons/home.png') 
                : require('./tabScreenIcons/home-page-icon.png')} 
              style={{ height: 35, width: 35 }} /> ) }}
        />
      {/* Figure 7:(Canva, 2012)*/}
        <Tab.Screen name="Six Weeks Courses" component={WeekCourse}
          options={{
            tabBarIcon: ({ focused }) => ( 
              <Image source={focused 
                  ? require('./icons/six-weeks-green-icon.png') 
                  : require('./tabScreenIcons/six-weeks.png')} 
                style={{ height: 45, width: 45 }} 
              /> ) }}
        />
      {/*Figure 8:(Flaticon,2024) */}
        <Tab.Screen name="Six Months Courses" component={MonthCourse}
          options={{
            tabBarIcon: ({ focused }) => ( 
              <Image source={focused 
                  ? require('./icons/six-months-green-icon.png') 
                  : require('./tabScreenIcons/six-months.png')} 
                style={{ height: 45, width: 45 }} 
              /> ) }}
        />
        {/*Figure 8:(Flaticon,2024) */}
        <Tab.Screen name="FeeScreen" component={FeePage}
          options={{
            tabBarIcon: ({ focused }) => ( 
              <Image source={focused 
                  ? require('./icons/fees.png') 
                  : require('./tabScreenIcons/fees-page-icon.png')} 
                style={{ height: 35, width: 35 }} 
              /> ) }} 
        />
        {/* Figure 9:(Flaticon,2024)*/}
        <Tab.Screen 
          name="Contact Us" component={Contact}
          options={{
            tabBarIcon: ({ focused }) => ( 
              <Image source={focused 
                  ? require('./icons/contact-us.png') 
                  : require('./tabScreenIcons/contact-us.png')} 
                style={{ height: 35, width: 35 }} 
              /> ) }}
        />
        
      </Tab.Navigator>
    </NavigationContainer>
  );
}

export default App;

/*
Reference List:

Expo. Expo Fonts. 2024. [Online]. Available at: https://docs.expo.dev/versions/latest/sdk/font/ [Accessed 26 October 2024].

Melanie Perkins, Cameron Adams, Cliff Obrecht. 2012. Canva. [App]. Available at: https://www.canva.com/ (Accessed 31 July 2024)

DhiWise. 2024. [Online]. Available at: https://www.dhiwise.com/post/how-to-use-the-onfocus-event-in-react-for-enhanced-user-interactions [Accessed 15 October 2024].

Flaticon. 2024. Search Result for Contact - Flaticon. [Online]. Available at: https://www.flaticon.com/free-icon/contact-us_7269995?term=contact&page=1&position=4&origin=search&related_id=7269995 [Accessed 16 October 2024]

Flaticon. 2024. Search Result for Fees - Flaticon. [Online]. Available at: https://www.flaticon.com/search?word=fees&color=black [Accessed 16 October 2024]

Flaticon. 2024. Search Results for Solid Home. [Online]. Available at: https://www.flaticon.com/search?word=solid%20home [Accessed 16 October 2024]

Implementing Custom Fonts in React Native and Expo. 2024. YouTube video, added by CodeWithAuxStream. [Online]. Available at: https://www.youtube.com/watch?v=aT1qMhfrl14 [Accessed 25 October 2024].

Medium. 2024. [Online]. Available at: https://medium.com/@amanrags/usecallback-hook-in-react-2b9346380c04 [Accesed 15 October 2024].

Osgood, K. 2021. You started loading the font "Poppins_400Regular" error. [Source Code]. Available at: https://stackoverflow.com/questions/70532368/you-started-loading-the-font-poppins-400regular-error [Accessed 26 October 2024]

React Navigation. 2024. NavigationActions reference. [Online]. Available at: https://reactnavigation.org/docs/1.x/navigation-actions/ [Accessed 15 October].

React Navigation. 2024. useFocusEffect. [Online]. Available at: https://reactnavigation.org/docs/use-focus-effect/ [Accessed 15 October 2024].

React Navigation. 2024. Bottom Tabs Navigator. [Online]. Available at: https://reactnavigation.org/docs/bottom-tab-navigator/#installation [Accessed 15 October 2024].

React. 2024. [Online]. Available at: https://react.dev/reference/react/useCallback [Accesed 15 October 2024].

Varun. 2017. Different tabBar icons in react navigation for selected and unselected state?. [Source Code]. Available at: https://stackoverflow.com/questions/44668280/different-tabbar-icons-in-react-navigation-for-selected-and-unselected-state [Accessed 19 October 2024].

Hugo Biais. 2023. bottom tabs how not to show name. [Source Code]. Available at: https://stackoverflow.com/questions/69151591/bottom-tabs-how-not-to-show-name [Accessed 18 October 2024].

Alwaysblue. 2022. What is useCallback in React and when to use it?. [Source Code]. Available at: https://stackoverflow.com/questions/71265042/what-is-usecallback-in-react-and-when-to-use-it [Accessed 15 October 2024].

kralyolda. 2022. React-native bottom navigation with stacknavigator. [Source Code]. Available at: https://stackoverflow.com/questions/73884794/react-native-bottom-navigation-with-stacknavigator [Accessed 15 October 2024].

Shukla, S. 2021. React Native - Expo: fontFamily 'SimpleLineIcons' is not a system font and has not been loaded through Font.loadAsync. [Source Code]. https://stackoverflow.com/questions/53329578/react-native-expo-fontfamily-simplelineicons-is-not-a-system-font-and-has-n (Accessed 25 October 2024).

The IIE. 2024. Mobile App Scripting. [MAST5112/d/p/w MODULE MANUAL 2024]. The Independent Institute of Education: Unpublished.

W3Schools. 2024. [Online]. Available at: https://www.w3schools.com/react/react_usecallback.asp [Accesed 15 October 2024].

*/