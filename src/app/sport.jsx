// import { useState } from 'react';
// import {
//   Image,
//   Platform,
//   Pressable,
//   SafeAreaView,
//   StatusBar,
//   StyleSheet,
//   Text,
//   View,
// } from 'react-native';

// const BASE_WIDTH = 390;

// const SPORTS = [
//   {
//     id: 'gymnastics',
//     title: 'الجمباز',
//     image: require('../../assets/sports/gymnastics.png'),
//   },
//   {
//     id: 'swimming',
//     title: 'السباحة',
//     image: require('../../assets/sports/swimming.png'),
//   },
//   {
//     id: 'football',
//     title: 'كرة القدم',
//     image: require('../../assets/sports/football.png'),
//   },
//   {
//     id: 'volleyball',
//     title: 'الكرة الطائرة',
//     image: require('../../assets/sports/volleyball.png'),
//   },
//   {
//     id: 'strength',
//     title: 'ألعاب القوة',
//     image: require('../../assets/sports/strength.png'),
//   },
//   {
//     id: 'martial_arts',
//     title: 'ألعاب قتالية',
//     image: require('../../assets/sports/martial_arts.png'),
//   },
//   {
//     id: 'tennis',
//     title: 'التنس',
//     image: require('../../assets/sports/tennis.png'),
//   },
//   {
//     id: 'padel',
//     title: 'بادل',
//     image: require('../../assets/sports/padel.png'),
//   },
//   {
//     id: 'basketball',
//     title: 'كرة السلة',
//     image: require('../../assets/sports/basketball.png'),
//   },
//   {
//     id: 'other',
//     title: 'أخرى',
//     image: null,
//   },
// ];

// export default function SportsScreen({ navigation }) {
//   const [selected, setSelected] = useState([]);

//   const toggleSport = (id) => {
//     setSelected((current) =>
//       current.includes(id)
//         ? current.filter((item) => item !== id)
//         : [...current, id]
//     );
//   };

//   const isSelected = (id) => selected.includes(id);

//   return (
//     <View style={styles.webBackground}>
//       <View style={styles.phoneFrame}>
//         <SafeAreaView style={styles.safe}>
//           <StatusBar
//             barStyle="dark-content"
//             backgroundColor="#F8FAFA"
//           />

//           <View style={styles.screen}>

//             {/* Header */}
//             <View style={styles.header}>
//               <Pressable
//                 onPress={() => navigation?.goBack?.()}
//                 style={({ pressed }) => [
//                   styles.backButton,
//                   pressed && { opacity: 0.7 },
//                 ]}
//                 hitSlop={10}
//               >
//                 <Text style={styles.backArrow}>‹</Text>
//               </Pressable>

//               <View style={styles.progressArea}>
//                 <View style={styles.progressTrack}>
//                   <View style={styles.progressFill} />
//                 </View>
//               </View>

//               <Text style={styles.stepText}>5 من 10</Text>
//             </View>

//             {/* Title */}
//             <View style={styles.titleArea}>
//               <Text style={styles.title}>
//                 ما هي رياضتك؟
//               </Text>

//               <Text style={styles.subtitle}>
//                 اختر الرياضة التي تريد تحسين أدائك فيها
//               </Text>
//             </View>

//             {/* Sports Grid */}
//             <View style={styles.grid}>
//               {SPORTS.map((sport) => {
//                 const active = isSelected(sport.id);

//                 return (
//                   <Pressable
//                     key={sport.id}
//                     onPress={() => toggleSport(sport.id)}
//                     style={({ pressed }) => [
//                       styles.card,
//                       active && styles.cardSelected,
//                       pressed && {
//                         transform: [{ scale: 0.97 }],
//                       },
//                     ]}
//                   >
//                     {/* Radio */}
//                     <View
//                       style={[
//                         styles.radio,
//                         active && styles.radioSelected,
//                       ]}
//                     >
//                       {active && (
//                         <View style={styles.radioDot} />
//                       )}
//                     </View>

//                     {/* Image / Other Icon */}
//                     {sport.image ? (
//                       <Image
//                         source={sport.image}
//                         resizeMode="contain"
//                         style={styles.sportImage}
//                       />
//                     ) : (
//                       <Text style={styles.otherIcon}>＋</Text>
//                     )}

//                     {/* Title */}
//                     <Text style={styles.cardTitle}>
//                       {sport.title}
//                     </Text>
//                   </Pressable>
//                 );
//               })}
//             </View>

//             {/* Hint */}
//             <View style={styles.hint}>
//               <View style={styles.hintIcon}>
//                 <Text style={styles.bulb}>♧</Text>
//               </View>

//               <Text style={styles.hintText}>
//                 سيساعدنا اختيار رياضتك على تخصيص التمارين،{'\n'}
//                 التغذية، والمتابعة بما يناسب أهدافك.
//               </Text>
//             </View>

//             {/* Continue */}
//             <Pressable
//               onPress={() => {}}
//               style={({ pressed }) => [
//                 styles.continueButton,
//                 pressed && { opacity: 0.85 },
//               ]}
//             >
//               <Text style={styles.continueText}>
//                 متابعة
//               </Text>

//               <Text style={styles.continueArrow}>
//                 ←
//               </Text>
//             </Pressable>

//           </View>
//         </SafeAreaView>
//       </View>
//     </View>
//   );
// }

// const SIDE = 20;
// const CARD_GAP = 10;

// // 3 بطاقات في كل صف
// const CARD_WIDTH = 110;

// const styles = StyleSheet.create({

//   /* خلفية الويب */
//   webBackground: {
//     flex: 1,
//     backgroundColor: '#000000',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },

//   /* إطار الجوال */
//   phoneFrame: {
//     width: BASE_WIDTH,
//     height: '100%',
//     maxHeight: 844,
//     backgroundColor: '#F8FAFA',
//     overflow: 'hidden',
//   },

//   safe: {
//     flex: 1,
//     backgroundColor: '#F8FAFA',
//   },

//   screen: {
//     flex: 1,
//     backgroundColor: '#F8FAFA',
//     paddingHorizontal: SIDE,
//     paddingTop: Platform.OS === 'ios' ? 8 : 14,
//     paddingBottom: 12,
//   },

//   /* Header */
//   header: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     width: '100%',
//     marginBottom: 14,
//   },

//   backButton: {
//     width: 44,
//     height: 44,
//     borderRadius: 22,
//     borderWidth: 1,
//     borderColor: '#E2E7E7',
//     backgroundColor: '#F5F8F8',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },

//   backArrow: {
//     color: '#153F46',
//     fontSize: 34,
//     lineHeight: 38,
//     fontWeight: '300',
//     marginTop: -3,
//   },

//   progressArea: {
//     flex: 1,
//     marginLeft: 14,
//     marginRight: 10,
//   },

//   progressTrack: {
//     height: 8,
//     borderRadius: 8,
//     backgroundColor: '#DCE3E3',
//     overflow: 'hidden',
//   },

//   progressFill: {
//     width: '55%',
//     height: '100%',
//     borderRadius: 8,
//     backgroundColor: '#17636C',
//   },

//   stepText: {
//     minWidth: 52,
//     textAlign: 'right',
//     color: '#6B8084',
//     fontSize: 14,
//     fontWeight: '500',
//     writingDirection: 'rtl',
//   },

//   /* Title */
//   titleArea: {
//     alignItems: 'center',
//     marginBottom: 14,
//   },

//   title: {
//     color: '#0C252B',
//     fontSize: 27,
//     lineHeight: 34,
//     fontWeight: '800',
//     textAlign: 'center',
//     writingDirection: 'rtl',
//     marginBottom: 2,
//   },

//   subtitle: {
//     color: '#9AA6A8',
//     fontSize: 15,
//     lineHeight: 21,
//     fontWeight: '500',
//     textAlign: 'center',
//     writingDirection: 'rtl',
//   },

//   /* Grid */
//   grid: {
//     flexDirection: 'row',
//     flexWrap: 'wrap',
//     justifyContent: 'space-between',
//     rowGap: CARD_GAP,
//     direction: 'ltr',
//   },

//   /* Card */
//   card: {
//     width: CARD_WIDTH,
//     height: 145,
//     borderRadius: 19,
//     borderWidth: 1.2,
//     borderColor: '#E2E6E6',
//     backgroundColor: '#FFFFFF',
//     alignItems: 'center',
//     justifyContent: 'flex-end',
//     paddingBottom: 13,

//     shadowColor: '#23464A',
//     shadowOpacity: 0.035,
//     shadowRadius: 5,
//     shadowOffset: {
//       width: 0,
//       height: 2,
//     },

//     elevation: 1,
//   },

//   cardSelected: {
//     borderColor: '#5D9FA5',
//     borderWidth: 2,
//     backgroundColor: '#FCFFFF',
//   },

//   /* Radio */
//   radio: {
//     position: 'absolute',
//     top: 9,
//     right: 9,
//     width: 24,
//     height: 24,
//     borderRadius: 12,
//     borderWidth: 2,
//     borderColor: '#D5DCDD',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },

//   radioSelected: {
//     borderColor: '#4E969D',
//   },

//   radioDot: {
//     width: 11,
//     height: 11,
//     borderRadius: 6,
//     backgroundColor: '#4E969D',
//   },

//   /* Sport image */
//   sportImage: {
//     position: 'absolute',
//     top: 18,
//     width: 90,
//     height: 90,
//   },

//   /* Other icon */
//   otherIcon: {
//     position: 'absolute',
//     top: 27,
//     fontSize: 48,
//     fontWeight: '300',
//     color: '#66A6AB',
//   },

//   /* Card title */
//   cardTitle: {
//     color: '#111C20',
//     fontSize: 15,
//     lineHeight: 21,
//     fontWeight: '800',
//     textAlign: 'center',
//     writingDirection: 'rtl',
//   },

//   /* Hint */
//   hint: {
//     height: 70,
//     borderWidth: 1,
//     borderColor: '#E0E6E6',
//     borderRadius: 18,
//     backgroundColor: '#FAFCFC',
//     marginTop: 13,
//     paddingHorizontal: 12,
//     flexDirection: 'row',
//     alignItems: 'center',
//     direction: 'ltr',
//   },

//   hintIcon: {
//     width: 40,
//     height: 40,
//     borderRadius: 20,
//     backgroundColor: '#E5F1F1',
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginRight: 10,
//   },

//   bulb: {
//     fontSize: 21,
//     color: '#6C9497',
//   },

//   hintText: {
//     flex: 1,
//     color: '#60787B',
//     fontSize: 12,
//     lineHeight: 18,
//     fontWeight: '500',
//     textAlign: 'right',
//     writingDirection: 'rtl',
//   },

//   /* Continue */
//   continueButton: {
//     height: 58,
//     borderRadius: 19,
//     backgroundColor: '#66A6AB',
//     marginTop: 11,
//     marginHorizontal: 3,
//     alignItems: 'center',
//     justifyContent: 'center',
//     flexDirection: 'row',
//     direction: 'rtl',
//   },

//   continueText: {
//     color: '#FFFFFF',
//     fontSize: 19,
//     fontWeight: '800',
//     writingDirection: 'rtl',
//   },

//   continueArrow: {
//     color: '#FFFFFF',
//     fontSize: 25,
//     fontWeight: '300',
//     marginLeft: 18,
//     marginTop: -2,
//   },
// });