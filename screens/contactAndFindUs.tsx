import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, TextInput, Linking, TouchableOpacity, View, Image, ScrollView, SafeAreaView, StatusBar} from 'react-native';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps'; // npm install react-native-maps
import email from 'react-native-email';   // npm install react-native-email
import { useFocusEffect } from '@react-navigation/native';
import * as Clipboard from 'expo-clipboard';  // npx expo install expo-clipboard

/* allows the screens navigation to actually work*/
// allows the title in the function to work which allows the title component to be displayed as the text within the componet
// (The IIE, 2024)
const Screens = ({ title, onPress } : { title: any; onPress: any }) => (
  <View style={styles.menuItem}>
    <TouchableOpacity onPress={onPress}>
      <Text style={styles.menuItemText}>{title}</Text>
    </TouchableOpacity>
  </View>
);

function ContactandFindUs ({ navigation } : { navigation: any }) {

  // add a tap event to the learn more butons

  // allows the visibility
  const [visible, setVisible] = useState(false);

  // (LogRocket, 2021)
  const toggleDropdown = () => { // (The IIE, 2024)
    setVisible((prev) => !prev);
  };

  const closeDropdown = () => {
    setVisible(false);
  };

  // creating variables basically
  const [fullName, setFullName] = useState<string>('');   // (The IIE, 2024)
  const [emailAddress, setEmailAddress] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [textArea, setTextArea] = useState<string>('');


  // function to clear the input fields for form
  const handleClear = () => {   // (The IIE, 2024)
    setFullName('');
    setEmailAddress('');
    setPhone('');
    setTextArea('');
  };


  // This is the validation rule for email 
  const isValidEmail = (email: string) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // example@example.com (jbinternational, 2023)
    return regex.test(email);
  };


  // This is the validation rule for phone number
  const isValidPhone = (phone: string) => {
    const regex = /^\d{10}$/; // 10 numbers (GeeksforGeeks, 2024)
    return regex.test(phone);
  };


  // function to send email (npmjs, 2022)
  const handleSubmit = () => {

    // Alerts user to full in name field if it is empty
    if (!fullName) {  // (The IIE, 2024)
      alert('Please enter your name.');
      return; // Cancels the rest of the function
    }

    // Alerts user to fill in email address
    if (!emailAddress) {  // (The IIE, 2024)
      alert('Please enter your email address.');
      return;
    }

    // This if statement check if phone has text and if its not in required format
    if (phone && !isValidPhone(phone)) {
      alert('Please enter a valid phone number (10 digits).');
      return;
    }

    // This if statement checks if email is in required format
    if (!isValidEmail(emailAddress)) {  // (jbinternational, 2023)
      alert('Please enter a valid email address (example@example.com).');
      return;
    }


    const to = ['etn2018@gmail.com']; // Email address being sent to (npmjs, 2022)
    // Contents of email being created
    const body = `  
      Full Name: ${fullName}
      Email: ${emailAddress}  
      Phone: ${phone}
      Message:
      ${textArea}
    `;

    email(to, { // (npmjs, 2022)
      subject: 'ETN Contact Form Submission',
      body: body, // This is the email being sent (npmjs, 2022)
    })
    .then(() => { // (Devinda, A, 2020)
      // Successful email sending
      alert('Email sent successfully!');
      handleClear(); // Clear fields after sending
    })
  };



  // These functions are used to set location for map and how zoomed in it is
  const Address_One = {   // (React Native Maps with Marker & Callout, 2023)
    latitude: -26.199002,   // Latitude and logitude found on google maps of our locations
    longitude: 28.055768,
    latitudeDelta: 0.005,   // How zoomed in the map is on startup
    longitudeDelta: 0.005,
  };

  const Address_Two = {
    latitude: -26.146327,   // (React Native Maps with Marker & Callout, 2023)
    longitude: 28.033974,
    latitudeDelta: 0.005,   // (React Native Maps with Marker & Callout, 2023)
    longitudeDelta: 0.005,
  };

  const Address_Three = {
    latitude: -26.239139,
    longitude: 28.006495,   // (React Native Maps with Marker & Callout, 2023)
    latitudeDelta: 0.005,
    longitudeDelta: 0.005,   // (React Native Maps with Marker & Callout, 2023)
  };

  
  // Get the current date and year
  const currentDate = new Date();   // (The IIE, 2024)
  const currentYear = currentDate.getFullYear(); // Grabs only the year seperate from the new Date



  const [copiedText, setCopiedText] = useState('');  // (Expo, 2024)

  // Function that copies number to clipboard
  const copyToClipboard = async () => {  // (Expo, 2024)
    await Clipboard.setStringAsync('061 170 4555');
    alert('"061 170 4555" copied to clipboard')
  };

  const fetchCopiedText = async () => {  // (Expo, 2024)
    const text = await Clipboard.getStringAsync();
    setCopiedText(text);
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
              <Image style={styles.ImageSize} source={require('./images/logo.png')} />
              {/*Figure 1: Business Logo(Canva,2012) */}
              <View style={styles.clickContainer}>
                  <TouchableOpacity onPress={toggleDropdown}>
                  <Text style={styles.clickText}>&#x2630;</Text>
                  </TouchableOpacity>
              </View>
          </View>
      </View>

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

        <View style={styles.titleContainer}>
          <Text style={styles.titleText}>Send us a message</Text>
        </View>


        {/* Section of code where user can fill in email info and send it */}
        <View style={styles.send_email_main_container}>

          <TextInput style={styles.inputTop}  // (The IIE, 2024)
            placeholder="Full Name"  // (The IIE, 2024)
            onChangeText={setFullName}  // (The IIE, 2024)
            value={fullName}  // (The IIE, 2024)
          />


          <TextInput style={styles.input}
            placeholder="Email"
            onChangeText={setEmailAddress}
            value={emailAddress}
            keyboardType="email-address"
          />


          <TextInput
            style={styles.input}
            placeholder="Phone Number (Optional)"

            onChangeText={(text) => {
              const numericText = text.replace(/[^0-9]/g, ''); // (GeeksforGeeks, 2024)
              setPhone(numericText);
            }}

            value={phone}
            keyboardType="phone-pad"
          />


          <TextInput style={styles.textArea}
            multiline numberOfLines={14} // Adjust the number of lines as needed
            onChangeText={(newTextArea) => setTextArea(newTextArea)}
            value={textArea}
            placeholder="Type here..."
            textAlignVertical="top" // Ensures text starts at the top (funkysoul, 2017)
          />

          {/* Added a button to submit form trough email */}
          <View style={styles.buttons}>
          <View style={{ marginTop: 20 }}>
              <TouchableOpacity style={styles.button} onPress={handleSubmit}>
                  <Text  style= {styles.buttonText}>Submit</Text>
              </TouchableOpacity>
            </View>

            {/* Added a button that clears all input of the form (The IIE,2024) */}
            <View style={{ marginTop: 20 }}>
              <TouchableOpacity style={styles.button} onPress={handleClear}>  
                <Text style= {styles.buttonText}>Clear</Text> 
              </TouchableOpacity>
            </View>
          </View>

        </View>


      </View>


      <View style={{backgroundColor: '#EEEEEE', width: '100%'}}>

        {/* Section of code where addresses and maps are placed */}
        <View style={{justifyContent: 'center', alignItems: 'center', marginBottom: 70}}>

          <View style={styles.map_shadow}>

  
            <MapView style={{height: 210, width: 320, borderRadius: 50}}
              onPress={() => Linking.openURL('https://www.google.com/maps/place/35+Siemert+Rd,+Doornfontein,+Johannesburg,+2028/@-26.199002,28.055768,15z/data=!4m6!3m5!1s0x1e950e831cf73645:0x48f68e4d673885ea!8m2!3d-26.1990025!4d28.055768!16s%2Fg%2F11csfm0qz3?hl=en&entry=ttu&g_ep=EgoyMDI0MTAyMC4xIKXMDSoASAFQAw%3D%3D' /* (Google, 2024) */)}
              provider={PROVIDER_GOOGLE}  // (React Native Maps with Marker & Callout, 2023)
              initialRegion={Address_One} // (React Native Maps with Marker & Callout, 2023)
            >
              <Marker // Shows Marker on map location (React Native Maps with Marker & Callout, 2023)
                coordinate={Address_One} title='35 Siemert Rd, Doornfontein, Johannesburg, 2094' >
              </Marker>
            </MapView>
          </View>


          <Text style={styles.text_address_style}>
            Address:
          </Text>

          <Text style={styles.address_text_style}>
            35 Siemert Rd, Doornfontein, {'\n'} Johannesburg, 2094
          </Text>

        </View>

        <View style={{justifyContent: 'center', alignItems: 'center', marginBottom: 70}}>

          <View style={styles.map_shadow} >
            <MapView style={{height: 210, width: 320, borderRadius: 50}}
              onPress={() => Linking.openURL('https://www.google.com/maps?ll=-26.14715,28.03487&z=15&t=m&hl=en&gl=ZA&mapclient=embed&q=179+Jan+Smuts+Ave+Parktown+North+Randburg+2193' /* (Google, 2024) */)}
              provider={PROVIDER_GOOGLE} // (React Native Maps with Marker & Callout, 2023)
              initialRegion={Address_Two}
            >
              <Marker
                coordinate={Address_Two} title='179 Jan Smuts Ave, Parktown North, Randburg, 2193' >
              </Marker>
            </MapView>
          </View>


          <Text style={styles.text_address_style}>
            Address:
          </Text>

          <Text style={styles.address_text_style}>
            179 Jan Smuts Ave, Parktown North, {'\n'} Randburg, 2193
          </Text>

        </View>

        <View  style={{justifyContent: 'center', alignItems: 'center', marginBottom: 20}}>

          <View style={styles.map_shadow}>
            <MapView style={{height: 210, width: 320, borderRadius: 50}}
              onPress={() => Linking.openURL('https://www.google.com/maps?ll=-26.239139,28.006495&z=13&t=m&hl=en&gl=ZA&mapclient=embed&q=107+Northern+Parkway+Rd+Ormonde+Johannesburg+South+2091' /* (Google, 2024) */)}
              provider={PROVIDER_GOOGLE}
              initialRegion={Address_Three}
            >
              <Marker
                coordinate={Address_Three} title='107 Northern Parkway Rd, Ormonde, Johannesburg South, 2091'>
              </Marker>
            </MapView>
          </View>


          <Text style={styles.text_address_style}>
            Address:
          </Text>

          <Text style={styles.address_text_style}>
            107 Northern Parkway Rd, Ormonde, {'\n'} Johannesburg South, 2091
          </Text>

        </View>

        <View style={{backgroundColor: '#54C392', width: '100%'}}>

          {/* Section of code where footer is placed */}
          <View style={styles.footer_Content}>

            <Text style={styles.text_inside_footer}>
              © {currentYear} All rights reserved - Empowering The Nation
            </Text> 
            {/* (The IIE, 2024) */}


            <Text style={styles.text_inside_footer}>
              Powered by NGP
            </Text>

            <Text style={styles.text_inside_footer}>

              Email Address: {'\u00A0' /* Creates a space between two text elements */} 
              <Text style={{ color: '#347928', textDecorationLine: 'underline' }} onPress={() => Linking.openURL('mailto:etn2018@gmail.com')}  /* (React Native, 2024) */>
                etn2018@gmail.com
              </Text>
            </Text>

            <Text style={styles.text_inside_footer}>

              HQ Address: {'\u00A0'}
              <Text style={{ color: '#347928', textDecorationLine: 'underline', }} onPress={() => Linking.openURL('https://www.google.com/maps/search/?api=1&query=-26.199002,28.055768')}  /* (React Native, 2024) */>
                35 Siemert Rd, Doornfontein, Johannesburg, 2094
              </Text>
            </Text>

            {/* When phone number is clicked it is copied to clipboard */}
            <Text style={styles.text_inside_footer}>
              Telephone: {'\u00A0'}
              <Text style={{ color: 'black' }} onPress={copyToClipboard}>
                061 170 4555
              </Text>
            </Text>



            <View style={styles.iconContainer}>
              <TouchableOpacity onPress={() => Linking.openURL('https://www.facebook.com')} /* (React Native, 2024) */ >
                <Image  // (The IIE, 2024)
                  source={require('./images/facebook.png')}
                  style={styles.icon} 
                />
              </TouchableOpacity>

              <TouchableOpacity onPress={() => Linking.openURL('https://www.instagram.com')}>
                <Image   // (The IIE, 2024)
                  source={require('./images/instagram.png')}
                  style={styles.icon} 
                />
              </TouchableOpacity>
            </View>

          </View>

        </View>

      </View>

      
    </ScrollView>
  );
}

const styles = StyleSheet.create({

  send_email_main_container: {
    borderTopRightRadius: 25, // (HTML & CSS Full Course - Beginner to Pro, 2022)
    borderTopLeftRadius: 25,
    paddingTop: 50, // (HTML & CSS Full Course - Beginner to Pro, 2022)
    paddingBottom: 16,
    marginTop: 30,
    marginBottom: 30, 
    backgroundColor: '#54C392', 
    width: '100%', 
    alignItems: 'center' // (HTML & CSS Full Course - Beginner to Pro, 2022)
  },

  inputTop: {
    backgroundColor: 'white',
    paddingLeft: 10,
    paddingHorizontal: 20,
    fontSize: 16,
    marginBottom: 16,
    height: 50,
    width: 300,
    borderTopLeftRadius: 13,
    borderTopRightRadius: 13,
    fontFamily: 'josefin-sans', // (Google Fonts, 2024)
  },

  input: {
    backgroundColor: 'white',
    paddingLeft: 10,
    paddingHorizontal: 20,
    fontSize: 16,
    marginBottom: 16,
    height: 50,
    width: 300,
    fontFamily: 'josefin-sans', // (Google Fonts, 2024)
  },

  textArea: {
    fontSize: 16,
    height: 290,
    width: 300,
    borderColor: 'gray', // (HTML & CSS Full Course - Beginner to Pro, 2022)
    borderWidth: 1,
    borderBottomLeftRadius: 13,
    borderBottomRightRadius: 13,
    padding: 10,
    backgroundColor: 'white',
    fontFamily: 'josefin-sans', // (Google Fonts, 2024)
  },

  button:{
    backgroundColor: 'white',
    marginBottom: 15,
    width: 140,
    height: 75,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 25,
    fontSize:28,
    overflow: 'hidden', // Ensures the shadow doesn't overflow
    shadowColor: 'black', // Color of the shadow
    shadowOffset: {
      width: 6,
      height: 6,
    },
    shadowOpacity: 0.7, // How transparent the shadow is
    shadowRadius: 25, // Radius of the shadow
    elevation: 10, // Android shadow
  },

  buttons:{
    flexDirection:'row',
    justifyContent:'space-between',
    width:'76%'
  },

  buttonText:{
    fontSize:28,
    color:'black',
    fontWeight: '700',
    fontFamily: 'josefin-sans', // (Google Fonts, 2024)
  },

  map_address_container:{
    justifyContent: 'center', 
    alignItems: 'center',
  },

  map_shadow: { // (HTML & CSS Full Course - Beginner to Pro, 2022)
    overflow: 'hidden', // Ensures the shadow doesn't overflow
    shadowColor: 'black', // Color of the shadow
    shadowOffset: {
      width: 6,
      height: 6,
    },
    shadowOpacity: 0.7, // How transparent the shadow is
    borderRadius: 20,
    shadowRadius: 20, // Radius of the shadow
    elevation: 10, // Android shadow
  },

  text_address_style: {
    fontSize: 18, // Was previously 28, might change later
    color: '#1A5319', 
    borderBottomWidth: 1, 
    borderBottomColor: '#1A5319',
    marginTop: 14,
    fontWeight: '600', // Changed to 600 instead of 700, might revert
    fontFamily: 'josefin-sans', // (Google Fonts, 2024)
  },

  address_text_style:{
    fontSize: 18, 
    color: '#1A5319', 
    textAlign: 'center',
    fontWeight: '600',
    fontFamily: 'josefin-sans', // (Google Fonts, 2024)
  },

  footer_Content: {
    textAlign: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 30, 
    borderTopLeftRadius: 14,  // (HTML & CSS Full Course - Beginner to Pro, 2022)
    borderTopRightRadius: 14, 
    marginTop: 56, 
    paddingBottom: 40,
    backgroundColor: 'white', 
    width: '100%'
  },

  text_inside_footer: {
    fontSize: 18,
    marginBottom: 11,
    textAlign: 'center',
    paddingHorizontal: 7,    // Might need to change this.
    fontFamily: 'josefin-sans-bold', // (Google Fonts, 2024)
  },

  iconContainer: {
    flexDirection: 'row', // (HTML & CSS Full Course - Beginner to Pro, 2022)
    justifyContent: 'center',
    marginTop: 10, // Adjust the spacing as needed
  },

  icon: {
    width: 54,  // Adjust icon size as needed
    height: 54, // Adjust icon size as needed
    marginHorizontal: 54, // Spacing between icons
  },

  // Layout
    container: {
        flexGrow: 1, // (React Native. 2024.)
        backgroundColor: '#EEEEEE',
        alignItems: 'center',
    },
    mainLayout: {
      paddingTop: 30,
      justifyContent: 'center',
      backgroundColor: '#EEEEEE',
      alignItems: 'center',
      width: '100%',
    },

    // Top Nav
    topNavContainer: {
    width: '100%', 
    backgroundColor:'#43a178', 
    borderBottomWidth: 2, 
    borderColor: '#117554',
    shadowOffset: {
        width: 0,
        height: 12,
    },
    shadowOpacity: 0.58,  // (HTML & CSS Full Course - Beginner to Pro, 2022)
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
        zIndex: 1,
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
      marginTop: 20,
      height: 100,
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
      marginBottom: 20,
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
      textAlign: 'center',
      fontSize: 32,
      color: 'white',
      letterSpacing: 5,
      fontFamily: 'josefin-sans-bold', // (Google Fonts, 2024)
    },

  });

export default ContactandFindUs;


/*Reference List:

Devinda, A. 2020. Sending Email in React Native - Stack. [Source code]. https://stackoverflow.com/questions/60387485/sending-email-in-react-native [Accessed 27 October 2024].

Expo. 2024. [Online]. Available at: https://docs.expo.dev/ui-programming/z-index/ [Accessed 12 October 2024].

Expo. 2024. Clipboard - Expo Documentation. [Online]. Available at: https://docs.expo.dev/versions/latest/sdk/clipboard/ [Accessed 25 October 2024].

funkysoul. 2017. [Online]. Available at: https://stackoverflow.com/questions/41678570/what-is-an-alternative-of-textarea-in-react-native [Accessed 29 October 2024].

GeeksforGeeks. 2024. How to Get Only Numeric Values in TextInput Field in React Native ? - GeeksforGeeks. [Online]. Available at: https://www.geeksforgeeks.org/how-to-get-only-numeric-values-in-textinput-field-in-react-native/ [Accessed 24 October 2024].

GeeksforGeeks. 2024. How to validate mobile number length in ReactJS ? - GeeksforGeeks. [Online]. Available at: https://www.geeksforgeeks.org/how-to-validate-mobile-number-length-in-reactjs/ [Accessed 24 October 2024].

GeeksforGeeks. 2024. React onTouchEnd Event. [Online]. Available at: https://www.geeksforgeeks.org/react-ontouchend-event/ [Accessed 21 October 2024].

HTML & CSS Full Course - Beginner to Pro. 2022. YouTube video, added by SuperSimpleDev. [Online]. Available at: https://www.youtube.com/watch?v=G3e-cpL7ofc [Accessed 2 August 2024].

jbinternational. 2023. How to Validate Email in React.js. [Online]. Available at: https://www.jbinternational.co.uk/article/view/3584 [Accessed 24 October 2024].

Melanie Perkins, Cameron Adams, Cliff Obrecht. 2012. Canva. [App]. Available at: https://www.canva.com/ (Accessed 31 July 2024).

npmjs. 2022. react-native-email - npm. [Online]. Available at: https://www.npmjs.com/package/react-native-email?activeTab=readme [Accessed 13 October 2024].

React Native Maps with Marker & Callout. 2023. YouTube video, added by Simon Grimm. [Online]. Available at: https://www.youtube.com/watch?v=_IyWSsFXLcA [Accessed 13 October 2024].

React Native. 2024. Flex Basis, Grow, and Shrink. [Online]. Available at: https://reactnative.dev/docs/flexbox#flex-basis-grow-and-shrink [Accessed 12 October 2024].

React Native. 2024. Linking. React Native. [Online]. Available at: https://reactnative.dev/docs/linking [Accessed 13 October 2024].

React Native. 2024. ScrollView. [Online]. Available at: https://reactnative.dev/docs/scrollview [Accessed 12 October 2024].

React native. 2024. Text. [Online]. Available at: https://reactnative.dev/docs/text [Accessed 12 October 2024].

React Navigation. 2024. [Online]. Available at: https://reactnavigation.org/docs/stack-navigator/ [Accessed 12 October 2024].

React Navigation. 2024. Stack Navigator. [Online]. Available at: https://reactnavigation.org/docs/stack-navigator/ [Accessed 12 October 2024].

React Navigation. 2024. useFocusEffect. [Online]. Available at: https://reactnavigation.org/docs/use-focus-effect/ [Accessed 21 October 2024].

The IIE. 2024. Mobile App Scripting. [MAST5112/d/p/w MODULE MANUAL 2024]. The Independent Institute of Education: Unpublished.

*/