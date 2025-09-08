// import React, { useState } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   TouchableOpacity,
//   SafeAreaView,
//   Platform,
// } from 'react-native';
// import { Picker } from '@react-native-picker/picker';

// const DressFilterScreen = ({ route }) => {
//   const [selectedClass, setSelectedClass] = useState('LKG');
//   const [selectedGender, setSelectedGender] = useState('Boy');

//   const schoolName = route.params?.schoolName || 'Springfield High School';

//   return (
//     <SafeAreaView style={styles.container}>
//       {/* School Name Header */}
//       <Text style={styles.schoolName}>{schoolName}</Text>

//       {/* Class Filter */}
//       <Text style={styles.label}>Select Class</Text>
//       <View style={styles.pickerWrapper}>
//         <Picker
//           selectedValue={selectedClass}
//           onValueChange={(itemValue) => setSelectedClass(itemValue)}
//           style={styles.picker}
//           mode="dropdown"
//         >
//           <Picker.Item label="LKG" value="LKG" />
//           <Picker.Item label="UKG" value="UKG" />
//           {[...Array(12)].map((_, i) => (
//             <Picker.Item label={`Class ${i + 1}`} value={`${i + 1}`} key={i} />
//           ))}
//         </Picker>
//       </View>

//       {/* Gender Filter */}
//       <Text style={styles.label}>Select Gender</Text>
//       <View style={styles.pickerWrapper}>
//         <Picker
//           selectedValue={selectedGender}
//           onValueChange={(itemValue) => setSelectedGender(itemValue)}
//           style={styles.picker}
//           mode="dropdown"
//         >
//           <Picker.Item label="Boy" value="Boy" />
//           <Picker.Item label="Girl" value="Girl" />
//         </Picker>
//       </View>

//       {/* Filter Button */}
//       <TouchableOpacity style={styles.button}>
//         <Text style={styles.buttonText}>Apply Filters</Text>
//       </TouchableOpacity>
//     </SafeAreaView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     padding: 20,
//     backgroundColor: '#fff',
//   },
//   schoolName: {
//     fontSize: 22,
//     fontWeight: 'bold',
//     color: '#1E90FF',
//     textAlign: 'center',
//     marginBottom: 30,
//   },
//   label: {
//     fontSize: 16,
//     fontWeight: '600',
//     marginTop: 20,
//     color: '#333',
//   },
//   pickerWrapper: {
//     borderWidth: 1,
//     borderColor: '#ccc',
//     borderRadius: 8,
//     overflow: 'hidden',
//     marginTop: 10,
//   },
//   picker: {
//     height: Platform.OS === 'ios' ? 200 : 50,
//     width: '100%',
//   },
//   button: {
//     marginTop: 30,
//     backgroundColor: '#1E90FF',
//     paddingVertical: 15,
//     borderRadius: 50,
//     alignItems: 'center',
//   },
//   buttonText: {
//     color: '#fff',
//     fontSize: 16,
//     fontWeight: 'bold',
//   },
// });

// export default DressFilterScreen;
