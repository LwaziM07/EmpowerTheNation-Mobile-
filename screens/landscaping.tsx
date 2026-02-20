// (The IIE, 2024)
import { useFocusEffect } from '@react-navigation/native';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, View, TouchableOpacity, Image, StatusBar } from 'react-native';

// allows the screens navigation to actually work
// allows the title in the function to work which allows the title component to be displayed as the text within the componet
// (The IIE, 2024)
const Screens = ({ title, onPress } : { title: any; onPress: any }) => (
  <View style={styles.menuItem}>
    <TouchableOpacity onPress={onPress}>
      <Text style={styles.menuItemText}>{title}</Text>
    </TouchableOpacity>
  </View>
);

// (The IIE, 2024)
function Landscaping ({ navigation } : { navigation: any }) {

    // add a tap event to the learn more butons
    // allows the visibility
    const [visible, setVisible] = useState(false); // (LogRocket, 2021)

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
  
    const applyCourse = (course: string) => {
        navigation.navigate('FeeScreen', { screen: 'Fees', params: { course } }); // (The IIE, 2024)
    };

    // (The IIE, 2024)
    return (
        <ScrollView contentContainerStyle={styles.container}>

            {/* (React Native, 2024) */}
            <StatusBar backgroundColor={'#43a178'} barStyle={'light-content'}/>

            {/* (The IIE, 2024) */}
            <View style={styles.topNavContainer}>
                <View style={styles.headerContainer}>
                    {/* (The IIE, 2024) */}
                    <Image style={styles.ImageSize} source={require('./images/logo.png')} />
                    {/*Figure 1:Business Logo(Canva,2012) */}
                    <View style={styles.clickContainer}>
                        <TouchableOpacity onPress={toggleDropdown}>
                        {/* (HTML Arrows, 2023) */}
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
            <View style={styles.titleContainer}>
                <Text style={styles.titleText}>Landscaping</Text>
            </View>

            <View style={styles.courseContainer}>
                <View style={{paddingTop: 50}}>
                    <Image style={styles.courseImageSize} source={require('./images/people-gardening.jpg')} />
                {/* Figure 24:People gardening(unsplash,2017)*/}
                </View>

                <View style={styles.courseContent}>
                    {/* (The IIE, 2024) */}
                    <Text style={styles.indivTitle}>Course Description</Text>
                    <Text style={styles.indivText}>To provide landscaping services for new and established garden.</Text>
                </View>

                <View style={styles.courseContent}>
                    <Text style={styles.indivTitle}>Campus Location:</Text>
                    <Text style={styles.indivText}>35 Siemert Rd, Doornfontein, Johannesburg, 2094</Text>
                </View>

                <View style={styles.courseContent}>
                    <Text style={styles.indivTitle}>Learn Description:</Text>
                    {/* Galani, 2019 */}
                    <Text style={styles.indivText}>{'\u25CF'} Indigenous and exotic plants and trees.</Text>
                    <Text style={styles.indivText}>{'\u25CF'} Fixed structures (fountains, statues, benches, tables, built-in braai).</Text>
                    <Text style={styles.indivText}>{'\u25CF'} Balancing of plants and trees in a garden.</Text>
                    <Text style={styles.indivText}>{'\u25CF'} Aesthetics of plant shapes and colours.</Text>
                    <Text style={styles.indivText}>{'\u25CF'} Garden layout.</Text>
                </View>

                <View style={styles.courseContent}>
                    <Text style={styles.indivTitle}>Requirements:</Text>
                    <Text style={styles.indivText}>{'\u25CF'} No Matric certificate.</Text>
                    <Text style={styles.indivText}>{'\u25CF'} Age: 17 and older.</Text>
                </View>

                <View style={styles.rowContainer}>
                    <Text style={styles.feesText}>Fees:</Text>
                    <Text style={styles.feesPrice}>R1500</Text>
                </View>

                <View style={styles.rowContainer}>
                    {/* (The IIE, 2024) */}
                    <TouchableOpacity style={styles.applyBackButton}  onPress={() => applyCourse('landscaping')}>
                        <Text style={styles.buttonText}>Apply</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.applyBackButton} onPress={() => {navigation.navigate('CoursesSixMonths');}}>
                        <Text style={styles.buttonText}>Back</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </ScrollView>    
    );
}

// (The IIE, 2024)
const styles = StyleSheet.create({
    // Layout
    container: {
        flexGrow: 1, // (React Native, 2024.)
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
        zIndex: 1, // (Expo, 2024)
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

    // Body / Content
    titleContainer: {
        height: 100,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 50,
        width: '90%',
        backgroundColor: '#117554',
        borderTopWidth: 2,
        borderLeftWidth: 2,
        borderRightWidth: 2,
        borderBottomWidth: 2,
        borderColor: '#1A5319',
        borderRadius: 20,
        marginBottom: 50,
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

    courseContainer: {
        alignItems: 'center', 
        backgroundColor: '#54C392', 
        borderTopLeftRadius: 20, 
        borderTopRightRadius: 20,
    },

    courseImageSize: {
        width: 300,
        height: 450,
        borderRadius: 5,
        borderWidth: 2,
        borderColor: 'white',
        shadowOffset: {
            width: 0,
            height: 12,
        },
        shadowOpacity: 0.58,
        shadowRadius: 16.00,
        elevation: 24,
    },
    
    courseContent: {
        marginTop: 25,
        paddingHorizontal: 20,
        alignItems: 'center',
        width: 380,
        paddingBottom: 25,
        borderBottomWidth: 2,
        borderColor: '#1A5319',
    },
    indivTitle: {
        fontFamily: 'josefin-sans-bold', // (Google Fonts, 2024)
        fontSize: 28,
        color: 'white',
        paddingBottom: 5,
    },
    indivText: {
        fontFamily: 'josefin-sans', // (Google Fonts, 2024)
        fontSize: 18,
        color: 'white',
        paddingBottom: 10,
        textAlign: 'center',
    },
    rowContainer: {
        flexDirection: 'row',
        marginTop: 80,
        paddingHorizontal: 20,
        width: '100%',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    feesText: {
        fontFamily: 'josefin-sans-bold', // (Google Fonts, 2024)
        fontSize: 33,
        color: 'white',
    },
    feesPrice: {
        fontSize: 52,
        color: 'white',
        fontWeight: '700',
    },
    applyBackButton: {
        backgroundColor: 'white',
        marginBottom: 30,
        width: 140,
        height: 75,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 25,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 5,
        },
        shadowOpacity: 0.34,
        shadowRadius: 6.27,
        elevation: 10,
    },
    buttonText: {
        fontFamily: 'josefin-sans-bold', // (Google Fonts, 2024)
        fontSize: 28,
    },
});

export default Landscaping;

/*
Reference List: 

Expo. 2024. Stacking overlapping views with zIndex. [Online]. Available at: https://docs.expo.dev/ui-programming/z-index/ [Accessed 12 October 2024].

Galani, J. 2019. React Native Bullet Character? or Unicode?. [Source code]. https://stackoverflow.com/questions/55448270/react-native-bullet-character-or-unicode (Accessed 13 October 2024).

GeeksforGeeks. 2024. React onTouchEnd Event. [Online]. Available at: https://www.geeksforgeeks.org/react-ontouchend-event/ [Accessed 21 October 2024].

Google Fonts. 2024. [Online]. Available at: https://fonts.google.com/ [Accessed 25 October 2024].

HTML Arrows. 2023. A delightful reference for HTML Symbols, Entities and ASCII Character Codes. [Online]. Available at: https://www.toptal.com/designers/htmlarrows/ [Accessed 13 October 2024].

LogRocket. 2021. Creating a custom React Native dropdown. [Online]. Available at: https://blog.logrocket.com/creating-custom-react-native-dropdown/ [Accessed 12 October 2024].

Melanie Perkins, Cameron Adams, Cliff Obrecht. 2012. Canva. [App]. Available at: https://www.canva.com/ (Accessed 31 July 2024).

React Native. 2024. Flex Basis, Grow, and Shrink. [Online]. Available at: https://reactnative.dev/docs/flexbox#flex-basis-grow-and-shrink [Accessed 12 October 2024].

React Native. 2024. StatusBar. [Online]. Available at: https://reactnative.dev/docs/statusbar [Accessed 19 October 2024].

React Native Shadow Generator. N/A. [Online]. Available at: https://ethercreative.github.io/react-native-shadow-generator/ [Accessed 13 October 2024].

React Navigation. 2024. useFocusEffect. [Online]. Available at: https://reactnavigation.org/docs/use-focus-effect/ [Accessed 21 October 2024].

The IIE. 2024. Mobile App Scripting [MAST5112/d/p/w MODULE MANUAL 2024]. The Independent Institute of Education: Unpublished.

Unsplash. 2021. person in blue long sleeve shirt holding brown and black bird,5 April 2021.[Online].Available at:https://unsplash.com/photos/person-in-blue-long-sleeve-shirt-holding-brown-and-black-bird-PKcTuA_CRAo [Accessed 19 August 2024].
*/