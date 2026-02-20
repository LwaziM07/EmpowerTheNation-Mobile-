// (The IIE, 2024)
import React from 'react';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View, Image, ScrollView, SafeAreaView, StatusBar} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';


/* allows the screens navigation to actually work*/
//allows the title in the function to work which allows the title component to be displayed as the text within the componet
// (The IIE, 2024)
const Screens = ({ title, onPress } : { title: any; onPress: any }) => (
  <View style={styles.menuItem}>
    <TouchableOpacity onPress={onPress}>
      <Text style={styles.menuItemText}>{title}</Text>
    </TouchableOpacity>
  </View>
);

// (The IIE, 2024)
function Home ({ navigation } : { navigation: any }) {
  
  
  const showcase = [
    require('./images/slideshow1.jpg'), // Figure 2: Man Gardening (Unsplash, 2020)
    require('./images/slideshow3.jpg'),//Figure 4: Lady feeding baby (Unsplash, 2017)
    require('./images/slideshow2.jpg'),// Figure 3:Close-up sewing  (Unsplash, 2022)
  ];

  // this code is to allow the slideshow to be automatic and not manual
  // (CodeSandBox) demostrated and taught me how to do this code 
  const [currentIndex, setCurrentIndex] = useState(0);

  //allows the visibility
  const [visible, setVisible] = useState(false); // (LogRocket, 2021)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % showcase.length);
    }, 4000); //changes the image in the slideshow every 4 seconds

    return () => clearInterval(interval); 
  }, [showcase.length]);
  
// (LogRocket, 2021)
  const toggleDropdown = () => {
    setVisible((prev) => !prev); // (The IIE, 2024)
  };

  const closeDropdown = () => {
    setVisible(false);
  };

  // Close the dropdown when navigating away from the screen (React Navigation. 2024)
  useFocusEffect(
    React.useCallback(() => {
      return () => {
        closeDropdown(); // Ensure dropdown is closed when leaving the screen
      };
    }, [])
  );

// (The IIE, 2024)
  return (
    <ScrollView contentContainerStyle={styles.container}>
    
      {/* (React Native, 2024) */}
      <StatusBar backgroundColor={'#43a178'} barStyle={'light-content'}/>

      <View style={styles.topNavContainer}>
          <View style={styles.headerContainer}>
              <Image style={styles.ImageSize} source={require('./images/logo.png')} />{/*Figure 1: Business Logo(Canvas,2012) */}
              
              <View style={styles.clickContainer}>
                  <TouchableOpacity onPress={toggleDropdown}>
                  <Text style={styles.clickText}>&#x2630;</Text>
                  </TouchableOpacity>
              </View>
          </View>
      </View>

      {/* (LogRocket, 2021) */}
      {visible && (/* when the Click Here is pressed these will appear */
      /* Title component will display as the name or Text components replacement (React native, 2024; React Navigation, 2024; GeeksforGeeks, 2024) */
      <View style={styles.overlay} onTouchEnd={closeDropdown}> 
        <View style={styles.menuItemContainer}>
          <Screens title="Home" onPress={() => navigation.navigate("Homepage")} />
          <Screens title="Six-Week Courses" onPress={() => navigation.navigate("Six Weeks Courses")} />
          <Screens title="Six-Month Courses" onPress={() => navigation.navigate("Six Months Courses")} />
          <Screens title="Fees" onPress={() => navigation.navigate("FeeScreen")} />
          <Screens title="Contact & Find Us" onPress={() => navigation.navigate("Contact Us")} />
        </View>
      </View>
      )}

      <View style={styles.mainLayout}>
        {/* (The IIE, 2024) */}
        <View style={styles.titleContainer}>
            <Text style={styles.titleText}>EMPOWERING</Text>
            <Text style={styles.titleText}>The Nation</Text> 
        </View>

        {/*Slideshow */}
        <View style={styles.imageContainer}>
          <Image source={showcase[currentIndex]} style={styles.image} />
        </View>
      
        <View style={{backgroundColor:'#54C392', paddingTop: 50}}>
          <View style={styles.card}>
            <View style={styles.discounttxt}>
              <Text style={styles.heading}>We do discounts! </Text>
              <Text style={styles.discount}>Empowering the Nation is all about helping our community to grow to the best version of themselves. 
                To support the community on upskilling themselves we have discounts for you choose! 
                The discounts vary from: 
              </Text>
              {/* Galani, 2019 */}
              <Text style={styles.bullet}>{'\u2022'} One course - no discount</Text> 
              <Text style={styles.bullet}>{'\u2022'} Two courses - 5% discount</Text>
              <Text style={styles.bullet}>{'\u2022'} Three courses - 10% discount</Text>
              <Text style={styles.bullet}>{'\u2022'} More than three courses - 15% discount</Text>
            </View>
          </View>

          <View style={styles.card}>
            <Text style={styles.comment}>Comment from:</Text>
            <Text style={styles.commentname}>Luyolo Mandiswe</Text>
            <Text style={styles.commentaddress}>(Kempton Park)</Text>
            <Text style={{fontSize:18,fontFamily: 'josefin-sans', textAlign: 'center'}}>
              “I thought due to my circumstances I would not be able to start my own business or even get a good job.
              But with the help of Empowering the Nation I was able to obtain extra knowledge and start a cleaning business. 
              I am so thankful for all the help I received from Empowering the Nation.”
            </Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.comment}>Comment from:</Text>
            <Text style={styles.commentname}>Kayla Booysen</Text>
            <Text style={styles.commentaddress}>(Hillbrow)</Text>
            <Text style={{fontSize:18,fontFamily: 'josefin-sans', textAlign: 'center'}}>
              I am forever grateful of Empowering the Nation! 
              Before I obtained my certificate from them, I was having issues with meeting the requirements with jobs, or my competition was more skilled than me. 
              But after getting my certification I have been exposed to more business opportunities and have been able to take care of my family.  
            </Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}
// (The IIE, 2024)
const styles = StyleSheet.create({
  // Layout
    container: {
        flexGrow: 1, // (React Native. 2024.)
        backgroundColor: '#EEEEEE',
        alignItems: 'center',
    },
    // Top Nav
    topNavContainer: {
    width: '100%', 
    backgroundColor:'#43a178', 
    borderBottomWidth: 2, 
    borderColor: '#117554',
     // React Native Shadow Generator (N/A), demonstrates how to implement shadow effect
    shadowOffset: {
        width: 0,
        height: 12,
    },
    shadowOpacity: 0.58,
    shadowRadius: 16.00,
    elevation: 24,
    },
    clickContainer: {
        position: 'absolute', // Move to absolute positioning
        top: 10, // Position from the top
        right: 0, // Position from the right
        height: 'auto',
        width: 'auto',
        backgroundColor: 'white',
        justifyContent: 'center',
        alignItems: 'center',
        borderTopLeftRadius: 20,
        borderBottomLeftRadius: 20,
        marginTop: 10,
    },
    menuItemContainer: {
        position: 'absolute',
        top: 95, // Adjust based on the height of clickContainer
        right: 0, // Align with clickContainer
        width: 200,
        backgroundColor: 'white',
        borderTopLeftRadius: 5,
        borderBottomLeftRadius: 5,
        zIndex: 1,  // (Expo, 2024)
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 12,
        },
        shadowOpacity: 0.58,
        shadowRadius: 16.00,
        elevation: 24,
    },
    menuItem: {
        paddingVertical: 16,
        width: '100%',
        borderBottomWidth: 1,
        borderColor: 'lightgray',
    },
    menuItemText: {
        fontSize: 18,
        fontFamily: 'josefin-sans', // (Google Fonts, 2024)
        textAlign: 'left',
        paddingLeft: 15,
    },
    clickText: {
        fontSize: 32,
        fontWeight: 'bold',
        padding: 16,
    },
    overlay: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      zIndex: 1,
    },
    /* For the Logo */
    headerContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      width: '100%',
      alignItems: 'center',
    },
    ImageSize: {
        width: 100,
        height: 100,
        borderRadius: 20 ,
        margin: 5,
    },

    /* */
    mainPicture: {
      paddingTop: 10, //was originally 40 but reduced due to lack of  scroll feature
      justifyContent: 'center',
      alignItems:'center',
    },

    //for title
    titleContainer: {
      marginTop: 30,
      height: 110,
      alignItems: 'center',
      justifyContent: 'center',
      width: '90%',
      backgroundColor: '#117554',
      borderTopWidth: 2,
      borderLeftWidth: 2,
      borderRightWidth: 2,
      borderBottomWidth: 2,
      borderColor: '#1A5319',
      borderRadius: 20,
      marginBottom: 30,
      shadowColor: "#000",
      shadowOffset: {
          width: 0,
          height: 12,
      },
      shadowOpacity: 0.58,
      shadowRadius: 16.00,
      elevation: 24,
    },
    titleText: {
      fontFamily: 'josefin-sans-bold', // (Google Fonts, 2024)
      textAlign: 'center',
      fontSize: 32,
      color: 'white',
      letterSpacing: 5,
    },

    // for the slideshow
    imageContainer: {
      borderTopWidth: 2,
      borderBottomWidth: 2,
      borderColor: '#1A5319',
      width: '100%',
      height: 300,
      overflow: 'hidden',
      flex: 1,
      marginTop: 20,
    },
    image: {
      width: '100%',
      height: '100%',
      resizeMode: 'cover',
    },

    //
    mainLayout: {
      paddingTop: 20,
      justifyContent: 'center',
      backgroundColor: '#EEEEEE',
      alignItems: 'center',
      width: '100%',
    },
    discounttxt:{
      alignItems: 'center',
      justifyContent: 'center',
      marginVertical: 20,
      marginHorizontal: 16,
    },
    heading:{
      fontSize:28,
      paddingBottom:20,
      fontFamily: 'josefin-sans-bold', // (Google Fonts, 2024)
    },
    discount:{
      fontSize:18,
      paddingBottom:20,
      alignItems: 'center',
      fontFamily: 'josefin-sans', // (Google Fonts, 2024)
      textAlign: 'center'
    },
    bullet:{
      fontSize:18,
      fontFamily: 'josefin-sans', // (Google Fonts, 2024)
    },
    card:{
      alignItems:'center',
      backgroundColor: 'white',
      padding:20,
      marginBottom:50,
      marginVertical: 8,
      marginHorizontal: 16,
      borderRadius: 10,
      shadowOffset: {
        width: 0,
        height: 12,
      },
      shadowOpacity: 0.58,
      shadowRadius: 16.00,
      elevation: 24,
    },
    comment:{
        fontSize:16,
        paddingBottom: 5,
        fontFamily: 'josefin-sans', // (Google Fonts, 2024)
    },
    commentname:{
      fontSize:24,
      fontFamily: 'josefin-sans', // (Google Fonts, 2024)
    },
     commentaddress:{
      fontSize:24,
      paddingBottom:10,
      fontFamily: 'josefin-sans', // (Google Fonts, 2024)
     } 
    
  

  });

export default Home;

/*

CodeSandBox. 2024. [Online]. Available at: https://codesandbox.io/p/sandbox/auto-changing-react-native-image-slider-7ry6gi?file=%2Fsrc%2Fimage-slider.js%3A21%2C1 [Accessed 20 October 2024].

Expo. 2024. Stacking overlapping views with zIndex. [Online]. Available at: https://docs.expo.dev/ui-programming/z-index/ [Accessed 12 October 2024].

Galani, J. 2019. React Native Bullet Character? or Unicode?. [Source code]. https://stackoverflow.com/questions/55448270/react-native-bullet-character-or-unicode (Accessed 13 October 2024).

GeeksforGeeks. 2024. React onTouchEnd Event. [Online]. Available at: https://www.geeksforgeeks.org/react-ontouchend-event/ [Accessed 21 October 2024].

Google Fonts. 2024. [Online]. Available at: https://fonts.google.com/ [Accessed 25 October 2024].

LogRocket. 2021. Creating a custom React Native dropdown. [Online]. Available at: https://blog.logrocket.com/creating-custom-react-native-dropdown/ [Accessed 12 October 2024].

Melanie Perkins, Cameron Adams, Cliff Obrecht. 2012. Canva. [App]. Available at: https://www.canva.com/ (Accessed 31 July 2024).

React Native. 2024. Flex Basis, Grow, and Shrink. [Online]. Available at: https://reactnative.dev/docs/flexbox#flex-basis-grow-and-shrink [Accessed 12 October 2024].

React Native Shadow Generator. N/A. [Online]. Available at: https://ethercreative.github.io/react-native-shadow-generator/ [Accessed 13 October 2024].

React Native. 2024. StatusBar. [Online]. Available at: https://reactnative.dev/docs/statusbar [Accessed 19 October 2024].

React Native. 2024. ScrollView. [Online]. Available at: https://reactnative.dev/docs/scrollview [Accessed 12 October 2024].

React native. 2024. Text. [Online]. Available at: https://reactnative.dev/docs/text [Accessed 12 October 2024].

React Navigation. 2024. Stack Navigator. [Online]. Available at: https://reactnavigation.org/docs/stack-navigator/ [Accessed 12 October 2024].

React Navigation. 2024. useFocusEffect. [Online]. Available at: https://reactnavigation.org/docs/use-focus-effect/ [Accessed 21 October 2024].

The IIE. 2024. Mobile App Scripting. [MAST5112/d/p/w MODULE MANUAL 2024]. The Independent Institute of Education: Unpublished.

Unsplash. 2017. selective focus photography of woman feeding baby,25 May 2017.[Online]. Available at:https://unsplash.com/photos/selective-focus-photography-of-woman-feeding-baby-9x3jGcu3qQ0 [Accessed 19 August 2024].

Unsplash. 2020. man in gray crew neck t-shirt sitting on brown dried leaves during daytime, 4 June 2024.[Online]. Available at: https://unsplash.com/photos/man-in-gray-crew-neck-t-shirt-sitting-on-brown-dried-leaves-during-daytime-Wkb2Q5_fKZI [Accessed 19 August 2024].

Unsplash. 2022. a close up of a person using a sewing machine, 4 January 2022. [Online]. Available at: https://unsplash.com/photos/a-close-up-of-a-person-using-a-sewing-machine-F14VKsS0iL8 [Accessed 19 August 2024].
*/
