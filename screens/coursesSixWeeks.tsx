import { useFocusEffect } from '@react-navigation/native';
import React, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View, Image, ScrollView, StatusBar} from 'react-native';

/* allows the screens navigation to actually work*/
//allows the title in the function to work which allows the title component to be displayed as the text within the componet
const Screens = ({ title, onPress } : { title: any; onPress: any }) => (
    <View style={styles.menuItem}>
      <TouchableOpacity onPress={onPress}>
        <Text style={styles.menuItemText}>{title}</Text>
      </TouchableOpacity>
    </View>
  );
  
  function CoursesSixWeeks ({ navigation } : { navigation: any }) {
  
    //allows the visibility
    const [visible, setVisible] = useState(false);
  
    const toggleDropdown = () => {
      setVisible((prev) => !prev); //This code code allows the toggle dropdown to work by setting the visiblity of the dropdown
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
  
    return (
      <ScrollView contentContainerStyle={styles.container}>

        <StatusBar backgroundColor={'#43a178'} barStyle={'light-content'}/>

        <View style={styles.topNavContainer}>
            <View style={styles.headerContainer}>
                {/*Figure 1:Business Logo(Canvas,2012)*/}
                <Image style={styles.ImageSize} source={require('./images/logo.png')} /> 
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

      {/* body / content */}
        <View style={styles.mainLayout}>
            <View style={styles.titleContainer}>
                <Text style={styles.titleText}>Six-Week Courses</Text>
            </View>

        <View style={styles.courseSummaryContainer}>
          <Text style={styles.courseSummary}>The skills obtained by these courses vary from being able to take care of children, cook nutritious meals and maintain a garden.
            {'\n'}Empowering the Nation makes it possible to learn these skills individually in 6 weeks.</Text>
        </View>

      <View style={styles.coursesParent}>
        <View style={styles.courseBox}>
            <Text style={styles.courseText}>Child Minding</Text>
            <View style={styles.mainPicture}>
              {/*Figure 12:Lady babysitting two kids(Pexels,2021) */}
            <Image style={styles.courseImageSize} 
                source ={require('./images/lady-babysitting.jpg')}/*(The IIE, 2024) */></Image>
            </View>
            <TouchableOpacity  /* (The IIE. 2024.) */
            onPress={() => {
                navigation.navigate('ChildMinding');
              }}
            >
                <Text style={styles.coursesbtn}>Learn More</Text>
            </TouchableOpacity>
        </View>

        <View style={styles.courseBox}>
            <Text style={styles.courseText}>Cooking</Text>
            <View style={styles.mainPicture}>
              {/* Figure 13:Gardening Plants(Unsplash,2024)*/}
            <Image style={styles.courseImageSize} 
                source ={require('./images/chefs-picture.jpg')}></Image>
            </View>
            <TouchableOpacity /* (The IIE. 2024.) */
            onPress={() => {
                navigation.navigate('Cooking');
              }}
            >
                <Text style={styles.coursesbtn}>Learn More</Text>
            </TouchableOpacity>
        </View>

        <View style={styles.courseBox}>
            <Text style={styles.courseText}>Garden Maintenance</Text>
            <View style={styles.mainPicture}>
              {/* Figure 14:Crew of Chefs posing(Unsplash,2021)*/}
            <Image style={styles.courseImageSize} 
                source ={require('./images/close-up-gardening.jpg')}></Image>
            </View>
            <TouchableOpacity  /* (The IIE. 2024.) */
            onPress={() => {
                navigation.navigate('GardenMaintenance');
              }}
            >
                <Text style={styles.coursesbtn}>Learn More</Text>
            </TouchableOpacity>
        </View>
      </View>
    </View>
  </ScrollView>
    );
  }

  /*(The IIE, 2024) */
  const styles = StyleSheet.create({
   // Layout
    container: {
        flexGrow: 1, // (React Native. 2024.)
        backgroundColor: '#EEEEEE', /* (The IIE. 2024.) */
        alignItems: 'center', /* (The IIE. 2024.) */
    },
    mainLayout: {
      paddingTop: 20, /* (The IIE. 2024.) */
      justifyContent: 'center', /* (The IIE. 2024.) */
      backgroundColor: '#EEEEEE',
      alignItems: 'center',
      width: '100%', /* (The IIE. 2024.) */
    },

    // Top Nav
    topNavContainer: {
    width: '100%', 
    backgroundColor:'#43a178', 
    borderBottomWidth: 2, /* (The IIE. 2024.) */
    borderColor: '#117554', /* (The IIE. 2024.) */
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
        zIndex: 1, /* (Expo, 2024.) */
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
        textAlign: 'left',
        paddingLeft: 15,
        fontFamily: 'josefin-sans', // (Google Fonts, 2024)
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
        height: 120,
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
        letterSpacing: 5,
        color: 'white',
        paddingVertical: 15,
        shadowColor: "#000",
    },
  
      /* Course Summary */
      courseSummaryContainer: {
        marginBottom: 50,
        marginTop: 25,
        backgroundColor: 'white',
        width: '90%',
        height: 'auto',
        borderRadius: 10,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 12,
        },
        shadowOpacity: 0.58,
        shadowRadius: 16.00,
        elevation: 24,
      },

      courseSummary: {
        textAlign: 'center',
        color: '#1A5319',
        fontSize: 18,
        fontFamily: 'josefin-sans', // (Google Fonts, 2024)
        marginHorizontal: '5%',
        marginVertical: 18,
      },
  
      /* for the indivual courses */
      coursesParent: {
        justifyContent: 'center',
        paddingTop: 30,
        alignItems: 'center',
        backgroundColor: '#54C392',
        width: '100%',
        borderTopLeftRadius: 25,
        borderTopRightRadius: 25,
      },
  
      courseBox: {
          borderWidth: 1,
          borderRadius: 22,
          width: 350,
          padding: 10,
          marginTop: 10,
          marginBottom: 20,
          backgroundColor: 'white',
          shadowOffset: {
            width: 0,
            height: 12,
          },
          shadowOpacity: 0.58,
          shadowRadius: 16.00,
          elevation: 24,
         },
      courseText: {
          fontSize: 28,
          fontFamily: 'josefin-sans-bold', // (Google Fonts, 2024)
          textAlign: 'center',
      },
      courseImage: {
          paddingTop: 20, //was originally 40 but reduced due to lack of  scroll feature
          justifyContent: 'center',
          alignItems:'center',
        },
        courseImageSize: {
          width: 348,
          height: 250,
          marginBottom: 10,
        },
        coursesbtn: {
          borderWidth: 3,
          borderRadius: 30,
          borderColor: 'black',
          backgroundColor: 'white',
          color: 'black',
          padding: 10,
          marginTop: 5,
          marginBottom: 5,
          fontSize: 28,
          fontWeight: 'bold',
          textAlign: 'center',
          marginLeft: 60,
          marginRight: 60,  
      },
    });


export default CoursesSixWeeks;

/*Reference List:

Melanie Perkins, Cameron Adams, Cliff Obrecht. 2012. Canva. [App].Available at: https://www.canva.com/ (Accessed 31 July 2024)

Expo. 2024. [Online]. Available at: https://docs.expo.dev/ui-programming/z-index/ [Accessed 12 October 2024]

GeeksforGeeks. 2024. [Online]. Available at: https://www.geeksforgeeks.org/react-ontouchend-event/ [Accessed 21 October 2024]

GeeksforGeeks. 2024. React onTouchEnd Event. [Online]. Available at: https://www.geeksforgeeks.org/react-ontouchend-event/ [Accessed 21 October 2024]

Google Fonts. 2024. [Online]. Available at: https://fonts.google.com/ [Accessed 25 October 2024].

LogRocket. 2021. Creating a custom React Native dropdown. [Online]. Available at: https://blog.logrocket.com/creating-custom-react-native-dropdown/ [Accessed 12 October 2024].

React Native. 2024. [Online]. Available at: https://reactnative.dev/docs/flexbox#flex-basis-grow-and-shrink [Accessed 12 October 2024]

React Native. 2024. [Online]. Available at: https://reactnative.dev/docs/scrollview [Accessed 12 October 2024]

React native. 2024. [Online]. Available at: https://reactnative.dev/docs/text [Accessed 12 October 2024]

React Navigation. 2024. [Online]. Available at: https://reactnavigation.org/docs/use-focus-effect/ [Accessed 21 October 2024]

React Navigation. 2024. [Online]. Available at: https://reactnavigation.org/docs/stack-navigator/ [Accessed 12 October 2024]

React Native Shadow Generator. N/A. [Online]. Available at: https://ethercreative.github.io/react-native-shadow-generator/ [Accessed 13 October 2024].

Pexels.2021.A Woman Sitting on the Floor with Children Playing, 12 Febuary 2021. [Online]. Available at: https://www.pexels.com/photo/a-woman-sitting-on-the-floor-with-children-playing-6974740/ [Accessed 19 August 2024].

React Native. 2024. Flex Basis, Grow, and Shrink. [Online]. Available at: https://reactnative.dev/docs/flexbox#flex-basis-grow-and-shrink [Accessed 12 October 2024]

React Native. 2024. ScrollView. [Online]. Available at: https://reactnative.dev/docs/scrollview [Accessed 12 October 2024]

React native. 2024. Text. [Online]. Available at: https://reactnative.dev/docs/text [Accessed 12 October 2024]

React Navigation. 2024. Stack Navigator. [Online]. Available at: https://reactnavigation.org/docs/stack-navigator/ [Accessed 12 October 2024]

React Navigation. 2024. useFocusEffect. [Online]. Available at: https://reactnavigation.org/docs/use-focus-effect/ [Accessed 21 October 2024]

The IIE. 2024. Mobile App Scripting. [MAST5112/d/p/w MODULE MANUAL 2024]. The Independent Institute of Education: Unpublished.

Unsplash. 2021. person holding green plastic shovel,19 May 2021. [Online]. Available at: https://unsplash.com/photos/person-holding-green-plastic-shovel-VTXw4_5SsNA [Accessed 19 August 2024].

Unsplash. 2024. a group of people sitting on a bench in front of potted plants,6 May 2024. [Online]. Available at:https://unsplash.com/photos/a-group-of-people-sitting-on-a-bench-in-front-of-potted-plants-htBRlf_nQZs [Accessed 19 August 2024].
*/