// (The IIE, 2024)
import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View, Image, ScrollView, StatusBar, Linking, Alert, TextInput } from 'react-native';
import Checkbox from 'expo-checkbox';
import { useFocusEffect } from '@react-navigation/native';

//npm install @react-native-async-storage/async-storage

/* allows the screens navigation to actually work*/
//allows the title in the function to work which allows the title component to be displayed as the text within the components
// (The IIE, 2024)
const Screens = ({ title, onPress } : {title : any; onPress : any}) => (
  <View style={styles.menuItem}>
    <TouchableOpacity onPress={onPress}>
      <Text style={styles.menuItemText}>{title}</Text>
    </TouchableOpacity>
  </View>
);

// (The IIE, 2024)
function Fees ({route, navigation } : {route : any; navigation : any}) {

  const {course} = route.params || {}; /*a parameter was set up to recieve any values from other pages under the course parameter (The IIE, 2024) */

  const [phoneNumber, setPhoneNumber] = useState('');
  const [email,setEmail] = useState<string>('');
  const [surname, setSurname] = useState<string>('');
  const [name, setName] = useState<string>(''); // (The IIE, 2024)
 
  const [gardenMaintenance, setGardenMaintenanceChecked] = useState(false)
  const [cooking, setCookingChecked] = useState(false)
  const [childMinding, setChildMindingChecked] = useState(false)
  const [lifeSkills, setLifeSkillsChecked] = useState(false)
  const [landscaping, setLandscapingChecked] = useState(false)
  const [sewing, setSewingChecked] = useState(false)
  const [firstAid, setFirstAidChecked] = useState(false) // (The IIE, 2024)

  const six_month_course = 1500; // (The IIE, 2024)
  const six_week_course = 750;

  const [discountPercentage, setDiscountPercentage] = useState(0);
  const [vat, setVat] = useState(0);
  const [priceWithVat, setPriceWithVat] = useState(0);
  const [totalAfterDiscount, setTotalAfterDiscount] = useState(0);

 
  // Defining the Course Type

  // An object (courses) was created to categorize the courses into six_month and six_week, each with different prices.
      let courses = {
          six_month: [{checked:firstAid}, {checked:sewing}, {checked:landscaping},{ checked:lifeSkills}],
          six_week: [{checked:childMinding},{ checked:cooking}, {checked:gardenMaintenance}]
      };


  //function to calculate price values

  const calculateTotals = () => {
    let total = 0
    for (let course of courses.six_month)//Setting a "for..of" loop to look at the courses of each course type.
     
        //using a "for..of" loop helps when wanting to iterate over objects of an array (w3schools, 2024)
    {
        if (course.checked) {
            //The for loop iterates over all the courses of that array to see if any of them are checked. 
            // If any are checked, the value associated with the courses' course type is accumulated to the total.
            total += six_month_course;
          }
    }

    for (let course of courses.six_week) //Setting a for loop to look at the courses of each course type.
        //using a "for..of" helps when wanting to iterate over objects of an array (w3schools, 2024)
    {
        if (course.checked) {                    
          //The "for..of" loop iterates over all the courses of that array to see if any of them are checked. 
          // If any are checked, the value associated with the courses' course type is accumulated to the total.
          total += six_week_course;
        }
    }

    let selectedCourses = [
      firstAid,
      sewing,
      landscaping,
      lifeSkills,
      childMinding,
      cooking,
      gardenMaintenance
    ].filter(Boolean).length  /* This method filters out any values that are considered false in an array (Majd-sufyan, 2022) */ 
    /*If a checkbox is ticked, its state variable becomes true and remains in the array, and if not ticked, it is removed. */
  
    let discount = 0;
    if (selectedCourses === 2){
      discount = 0.05;
    }else if (selectedCourses === 3){
      discount = 0.10;
    }else if (selectedCourses > 3) {
      discount = 0.15;
    }
  
    setDiscountPercentage (discount * 100);
    const discountAmount = total * discount;
    const totalAfterDiscountApplied = total - discountAmount;

    setTotalAfterDiscount(totalAfterDiscountApplied);
    const vatValue = totalAfterDiscountApplied * 0.15;
    setVat(vatValue)
    setPriceWithVat(totalAfterDiscountApplied + vatValue);
  };
  /*useEffect helps with dynamics, ensures constant updates on the rendered result based of state of object mentioned (React, 2024) */
  /*When the user clicks "apply" button on any of the course pages, they pass their repectivie values through the course parameter to be compared
  and validated in the if statements below. */
  useEffect(() => {
    if (course === 'firstAid') {
      setFirstAidChecked(true);
    } else if (course === 'sewing') {
      setSewingChecked(true);
    }else if (course === 'landscaping') {
      setLandscapingChecked(true);
    }else if (course === 'lifeSkills') {
      setLifeSkillsChecked(true);
    }else if (course === 'childMinding') {
      setChildMindingChecked(true);
    }else if (course === 'cooking') {
      setCookingChecked(true);
    }else if (course === 'gardenMaintenance') {
      setGardenMaintenanceChecked(true);
    }

  }, [course]);/*The state variable will be true depending on which value is passsed through the course Parameter in Line 21 */

  useEffect(() => {
    calculateTotals();
  }, [firstAid, sewing, landscaping, lifeSkills, childMinding, cooking, gardenMaintenance]);  /*useEffect helps with dynamics, ensures constant updates on the rendered result based of state of object mentioned (React, 2024) */
  /* This effect is made to call the calculateTotal function whenever the state of any of the checkboxes changes, i.e when firstAid is checked, it calculates, when unchecked in re-calculates
  This process happens with each of them.*/

  //function for phone number input

  const handleNumberInput = (input:string) => {

    const inputFormat =input.replace(/[^0-9]/g, ''); /*var.replace is a method used to replace any character that's not 0-9 with nothing, essenialy removing the non numeric characters and leaving the numebers from a string  (GeeksforGeeks, 2023)*/
    setPhoneNumber(inputFormat);
  }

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

  const clearAllData = () => {
    // Resetting input fields
    setName('');
    setSurname('');
    setEmail('');
    setPhoneNumber(''); //(The IIE, 2024)

    // Resetting checkboxes
    setFirstAidChecked(false);
    setSewingChecked(false);
    setLandscapingChecked(false);
    setLifeSkillsChecked(false);
    setChildMindingChecked(false);
    setCookingChecked(false);
    setGardenMaintenanceChecked(false);

    // Resetting price calculation values
    setTotalAfterDiscount(0);
    setVat(0);
    setPriceWithVat(0);
    setDiscountPercentage(0);
  };

  const sendEmail = () => {
    let selectedCourse = [
      firstAid, 
      sewing, 
      landscaping, 
      lifeSkills, 
      childMinding, 
      cooking, 
      gardenMaintenance 
    ].filter(Boolean).length;
    // ErrorEnsure all fields are filled out
    if (!name || !surname || !email || !phoneNumber || selectedCourse <1) {
      Alert.alert('Error', 'Please fill out all fields and check at least one checkbox before sending the email.');//(The IIE,2024)
      return;
    }

    // This if statement check if phone has text and if its not in required format
    if (phoneNumber && !isValidPhone(phoneNumber)) {
      alert('Please enter a valid phone number (10 digits).');
      return;
    }

    // This if statement checks if email is in required format
    if (!isValidEmail(email)) {
      alert('Please enter a valid email address (example@example.com).');
      return;
    }

    
    /*using conditional expressions to determine which selected course should be set placed in the message based on the state of the variable(true or false) (MDN Web Docs, 2023)  */
    /*If true add 'course name' to array that will go to the message or else add a null value to the array to be removed. */ /**/
    let selectedCourses = [
      firstAid ? 'First Aid' : null,
      sewing ? 'Sewing' : null,
      landscaping ? 'Landscaping' : null,
      lifeSkills ? 'Life Skills' : null,
      childMinding ? 'Child Minding' : null,
      cooking ? 'Cooking' : null,
      gardenMaintenance ? 'Garden Maintenance' : null
    ].filter(Boolean)
    
    const message = `
      Name: ${name}
      Surname: ${surname}
      Email: ${email}
      Phone Number: ${phoneNumber}
      
      Selected Courses:
      ${selectedCourses.join(' , ')}
  
      Discount Applied: ${discountPercentage}%
      Total Price: R${totalAfterDiscount}
      VAT: R${vat.toFixed(2)}
      Total Amount with VAT: R${priceWithVat.toFixed(2)}
    `;
    /*The join () method, is used to join strings with separators in this case, it's commas (W3schools, 2024) */
    /*encodeURIComponent is used to translate special characters into s format that can be recognised by the internet without being misinterpreted (w3schools, 2024) */
    const mailtoLink = `mailto:etn2018@gmail.com?subject=Course Registration Details&body=${encodeURIComponent(message)}`;
    /*Allow us to open the email (React Native, 2024) */
    Linking.openURL(mailtoLink)
  };


// add a tap event to the learn more butons

  //allows the visibility
  const [visible, setVisible] = useState(false);

  const toggleDropdown = () => {
    setVisible((prev) => !prev);
  };

  const closeDropdown = () => {
    setVisible(false);
  };
  
  // Close the dropdown when navigating away from the screen (React Navigation, 2024)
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
      {/*body / content*/}
      <View style={styles.mainLayout}>
        <View style={styles.titleContainer}>
            <Text style={styles.titleText}>Fees</Text>
        </View>

        <View style={styles.discountTextContainer}>
          <View style={styles.discountText}>
              <Text style={styles.headingdiscount}>We do discounts! </Text>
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

          {/* (The IIE, 2024) */}
        <View style={styles.formContainer}>
          <Text style= {styles.heading}>Six-Month courses</Text>
          <View style={styles.section}>
            <Text style={styles.paragraph}>First Aid</Text>
            <View style={styles.priceDetails}>
              <Text style={styles.paragraph}>R1500</Text>
              <View style={styles.checkboxContainer}>
                {/*Using tenorary operators to see which color will be used depending on the condition of the checkbox (MDN Web Docs, 2023*/}
                <Checkbox style={styles.checkbox} value={firstAid} onValueChange={setFirstAidChecked} color ={firstAid? '#1A5319' : '#ffffff'}/> 
              </View>
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.paragraph}>Sewing</Text>
            <View style={styles.priceDetails}>
              <Text style={styles.paragraph}>R1500</Text>
              <View style={styles.checkboxContainer}>
                <Checkbox style={styles.checkbox} value={sewing} onValueChange={setSewingChecked} color ={sewing? '#1A5319' : '#ffffff'}/> 
              </View>
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.paragraph}>Landscaping</Text>
            <View style={styles.priceDetails}>
              <Text style={styles.paragraph}>R1500</Text>
                <View style={styles.checkboxContainer}>
                  <Checkbox style={styles.checkbox} value={landscaping} onValueChange={setLandscapingChecked} color ={landscaping? '#1A5319' : '#ffffff'}/>
                </View>
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.paragraph}>Life Skills</Text>
            <View style={styles.priceDetails}>
              <Text style={styles.paragraph}>R1500</Text>

              <View style={styles.checkboxContainer}>
                {/*(Expo Documentation, 2024)*/}
                <Checkbox style={styles.checkbox} value={lifeSkills} onValueChange={setLifeSkillsChecked} color ={lifeSkills? '#1A5319' : '#ffffff'}/>
              </View>
            </View>
          </View>

          <Text style= {styles.heading}>Six-Week courses</Text>

          <View style={styles.section}>
            <Text style={styles.paragraph}>Child Minding</Text>

            <View style={styles.priceDetails}>
              <Text style={styles.paragraph}>R750</Text>
              <View style={styles.checkboxContainer}>
              <Checkbox style={styles.checkbox} value={childMinding} onValueChange={setChildMindingChecked} color ={childMinding? '#1A5319' : '#ffffff'}/>
              </View>
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.paragraph}>Cooking</Text>
            <View style={styles.priceDetails}>
              <Text style={styles.paragraph}>R750</Text>
              <View style={styles.checkboxContainer}>
                <Checkbox style={styles.checkbox} value={cooking} onValueChange={setCookingChecked} color ={cooking? '#1A5319' : '#ffffff'}/>
              </View>
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.paragraph}>Garden Maintentance</Text>
            <View style={styles.priceDetails}>
              <Text style={styles.paragraph}>R750</Text>

              <View style={styles.checkboxContainer}>
              <Checkbox style={styles.checkbox} value={gardenMaintenance} onValueChange={setGardenMaintenanceChecked} color ={gardenMaintenance? '#1A5319' : '#ffffff'}/>
              </View>
              
            </View>
          </View>
        </View>

        <View style={styles.Pricedisplay}>
          <View style={styles.FeesContainer}>
            <View style = {styles.PriceText}>
              <Text style = {styles.text}>Discount Applied:</Text>
              <Text style = {styles.text}>{discountPercentage}%</Text>
            </View>
            <View style = {styles.PriceText}>
              <Text style = {styles.text}>Total = R{totalAfterDiscount}</Text>
            </View>
            <View style = {styles.PriceText}>
              <Text style = {styles.text}>VAT (15%) = R{vat.toFixed(2)}</Text>
            </View>
            <View style = {styles.PriceText}>
              <Text style = {styles.text}>Total Price =</Text>
              <Text style = {styles.text}>R{priceWithVat.toFixed(2)}</Text>
            </View>
          </View>
        </View>
        
        <View style={styles.inputContainer}>
          <Text style= {styles.formInput}>Name:</Text>

            {/*(The IIE, 2024)*/}
            <TextInput 
            value = {name}
            onChangeText={setName}
            style={styles.input}
            />

            <Text style= {styles.formInput}>Surname:</Text>
            <TextInput 
            value = {surname}
            onChangeText={setSurname}
            style={styles.input}
            />

            <Text style= {styles.formInput}>Email:</Text>
            <TextInput 
            value = {email}
            onChangeText={setEmail}
            style={styles.input}
            />

            <Text style= {styles.formInput}>Phone Number:</Text>
            <TextInput
            
            value={phoneNumber.toString()}
            onChangeText={handleNumberInput}
            keyboardType="numeric"
            style={styles.input}
            />
        </View>

          {/* Add a button to trigger clearAllData function */}
          <View style={styles.buttons}>
            <View style={{ marginTop: 20 }}>
              { /* (The IIE. 2024.) */}
              <TouchableOpacity style={styles.button} onPress={sendEmail}>
                  <Text  style= {styles.buttonText}>Submit</Text>
              </TouchableOpacity>
            </View>

            <View style={{ marginTop: 20 }}>
              <TouchableOpacity style={styles.buttonClear} onPress={clearAllData}>
                <Text style= {styles.buttonText}>Clear</Text> 
              </TouchableOpacity>
            </View>
          </View>
          
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  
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

    // Body
    discountTextContainer: {
      marginBottom: 25,
      marginTop: 30,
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
    discountText:{
      textAlign: 'center',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#1A5319',
      fontSize: 18,
      fontFamily: 'josefin-sans', // (Google Fonts, 2024)
      marginHorizontal: '5%',
      marginVertical: 18,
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
    headingdiscount:{
      fontSize:28,
      paddingBottom:20,
      fontFamily: 'josefin-sans-bold', // (Google Fonts, 2024)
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
    formContainer: {
      marginTop: 30,
      width: '100%',
      backgroundColor: '#54C392',
      borderTopLeftRadius: 20,
      borderTopRightRadius: 20,
      marginBottom: 30,
      shadowColor: "#000",
      shadowOffset: {
          width: 0,
          height: 12,
      },
      shadowOpacity: 0.58,
      shadowRadius: 16.00,
      elevation: 24,
      color:'white',
    },

    inputContainer: {
      marginTop: 50,
      marginLeft:0,
      width: '100%',
      backgroundColor: '#54C392',
      borderBottomLeftRadius: 20,
      borderBottomRightRadius: 20,
      marginBottom: 30,
      shadowColor: "#000",
      shadowOffset: {
          width: 0,
          height: 12,
      },
      shadowOpacity: 0.58,
      shadowRadius: 16.00,
      elevation: 24,
      color:'white',
      justifyContent:'center',
      paddingTop:10,
    },

    titleText: {
      textAlign: 'center',
      fontSize: 32,
      paddingVertical:15,
      color: 'white',
      letterSpacing: 5,
      fontFamily: 'josefin-sans-bold', // (Google Fonts, 2024)
    },

    section: {
      flexDirection: 'row',
      justifyContent:'space-between',
      marginBottom: 10,
      paddingHorizontal:10,
    },
    paragraph: {
      fontSize: 20,
      color:'white',
      marginLeft:10,
      fontFamily: 'josefin-sans-bold',
      paddingBottom: 10,
    },
    checkboxContainer:{
      backgroundColor:'white',
      width:20,
      height:20,
      marginTop:8,
      marginLeft:10,
      marginRight:10,
    },
    checkbox: {
      height:20,
      width:20,
      borderColor:'#43a178',
    },
    heading: {
      paddingTop: 15,
      fontSize: 30,
      paddingBottom: 5,
      fontFamily: 'josefin-sans-bold',
      color:'white',
      textAlign:'center',
      marginBottom:15,
    },
    text: {
      fontSize: 25,
      marginTop: 10,
      color:'#1A5319',
      fontFamily: 'josefin-sans', // (Google Fonts, 2024)
    },
    input: {
      backgroundColor: '#f0f0f0',
      color: '#333',
      borderRadius: 25,
      width: '93%',
      height: 56,
      marginBottom: 16,
      marginLeft:14,
      paddingHorizontal: 10,
      fontSize:20,
      fontFamily: 'josefin-sans', // (Google Fonts, 2024)

    },
    formInput: {
      fontSize: 20,
      marginBottom: 5,
      marginTop:5,
      marginLeft:10,
      flexDirection:'column',
      justifyContent:'center',
      color:'white',
      fontFamily: 'josefin-sans-bold',
      paddingBottom:15,
    },

    Pricedisplay:{
      marginBottom: 50,
      marginTop: 50,
      width: '90%',
    },
    FeesContainer: {
      backgroundColor: 'white',
      height: 'auto',
      borderRadius: 10,
      paddingBottom: 20,
      shadowColor: "#000",
      shadowOffset: {
          width: 0,
          height: 12,
      },
      shadowOpacity: 0.58,
      shadowRadius: 16.00,
      elevation: 24,
    },

    PriceText:{
      flexDirection:'row',
      justifyContent:'space-evenly',
      textAlign:'center'
      
    },

    priceDetails:{
      flexDirection:'row',
      justifyContent:'space-between'
    
    },
    button:{
        backgroundColor: '#54C392',
        marginBottom: 15,
        
        width: 140,
        height: 75,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 25,
        fontSize:28,
    },

    buttonClear:{
      backgroundColor: '#788573',
      marginBottom: 15,
      width: 140,
      height: 75,
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 25,
      fontSize:28,
    },
    
    buttons:{
      flexDirection:'row',
      justifyContent:'space-between',
      width:'85%',
      marginTop:25,
      marginBottom: 50,
    },
    buttonText:{
      fontSize:28,
      color:'white',
      fontFamily: 'josefin-sans', // (Google Fonts, 2024)
    },

  });

export default Fees;

/*Reference List:

Expo Documentation. 2024. Checkbox. [Online] Available at: https://docs.expo.dev/versions/latest/sdk/checkbox/ [Accessed 22 Oct. 2024].

Expo. 2024. [Online]. Available at: https://docs.expo.dev/ui-programming/z-index/ [Accessed 12 October 2024].

GeeksforGeeks. 2023 . How to Get Only Numeric Values in TextInput Field in React Native ? [Online] GeeksforGeeks. Available at: https://www.geeksforgeeks.org/how-to-get-only-numeric-values-in-textinput-field-in-react-native/ [Accessed 23 Oct. 2024].

GeeksforGeeks. 2024. How to validate mobile number length in ReactJS ? - GeeksforGeeks. [Online]. Available at: https://www.geeksforgeeks.org/how-to-validate-mobile-number-length-in-reactjs/ [Accessed 24 October 2024].

GeeksforGeeks. 2024. React onTouchEnd Event. [Online]. Available at: https://www.geeksforgeeks.org/react-ontouchend-event/ [Accessed 21 October 2024].

jbinternational. 2023. How to Validate Email in React.js. [Online]. Available at: https://www.jbinternational.co.uk/article/view/3584 [Accessed 24 October 2024].

LogRocket. 2021. Creating a custom React Native dropdown. [Online]. Available at: https://blog.logrocket.com/creating-custom-react-native-dropdown/ [Accessed 12 October 2024].

Majd-sufyan. 2022. You should know about the filter(Boolean) trick 💡. [Online] DEV Community. Available at: https://dev.to/majdsufian/you-should-know-aobut-the-filterboolean-trick-4g0 [Accessed 22 Oct. 2024].

Melanie Perkins, Cameron Adams, Cliff Obrecht. 2012. Canva. [App]. Available at: https://www.canva.com/ (Accessed 31 July 2024).

React Native. 2024. Flex Basis, Grow, and Shrink. [Online]. Available at: https://reactnative.dev/docs/flexbox#flex-basis-grow-and-shrink [Accessed 12 October 2024].

React Native. 2024. ScrollView. [Online]. Available at: https://reactnative.dev/docs/scrollview [Accessed 12 October 2024].

React native. 2024. Text. [Online]. Available at: https://reactnative.dev/docs/text [Accessed 12 October 2024].

React Navigation. 2024. Stack Navigator. [Online]. Available at: https://reactnavigation.org/docs/stack-navigator/ [Accessed 12 October 2024].

React Navigation. 2024. useFocusEffect. [Online]. Available at: https://reactnavigation.org/docs/use-focus-effect/ [Accessed 21 October 2024].

React. 2024. useEffect – React. [online] Available at: https://react.dev/reference/react/useEffect [Accessed 22 Oct. 2024].

The IIE. 2024. Mobile App Scripting. [MAST5112/d/p/w MODULE MANUAL 2024]. The Independent Institute of Education: Unpublished.

MDN Web Docs. 2023 . Conditional (ternary) operator. [Online] Available at: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Conditional_Operator [Accessed 22 Oct. 2024].

w3schools. 2024. JavaScript Array join() Method. [online]. Available at: https://www.w3schools.com/jsref/jsref_join.asp.

w3schools. 2024 . JavaScript encodeURIComponent() Method. [Online] Available at: https://www.w3schools.com/jsref/jsref_encodeuricomponent.asp [Accessed 22 Oct. 2024].

w3schools. 2024 . JavaScript For Of. [Online] Available at: https://www.w3schools.com/js/js_loop_forof.asp [Accessed 22 Oct. 2024].

React Native Shadow Generator. N/A. [Online]. Available at: https://ethercreative.github.io/react-native-shadow-generator/ [Accessed 13 October 2024].

*/
