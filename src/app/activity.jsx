// import { useState } from 'react';
// import {
//     Image,
//     Platform,
//     Pressable,
//     SafeAreaView,
//     StatusBar,
//     StyleSheet,
//     Text,
//     View,
// } from 'react-native';

// /* =========================
//    صور خيارات الجيم
// ========================= */

// const GYM_IMAGES = {
//   zero: require('../../assets/activity/gym_0.png'),
//   oneTwo: require('../../assets/activity/gym_1_2.png'),
//   threeFour: require('../../assets/activity/gym_3_4.png'),
//   fivePlus: require('../../assets/activity/gym_5_plus.png'),
// };

// /* =========================
//    خيارات الجيم
// ========================= */

// const GYM_OPTIONS = [
//   {
//     id: 'zero',
//     value: '0',
//     subtitle: 'لا أذهب',
//     image: GYM_IMAGES.zero,
//   },
//   {
//     id: 'oneTwo',
//     value: '1–2',
//     subtitle: 'مرة',
//     image: GYM_IMAGES.oneTwo,
//   },
//   {
//     id: 'threeFour',
//     value: '3–4',
//     subtitle: 'مرات',
//     image: GYM_IMAGES.threeFour,
//   },
//   {
//     id: 'fivePlus',
//     value: '5+',
//     subtitle: 'مرات',
//     image: GYM_IMAGES.fivePlus,
//   },
// ];

// /* =========================
//    الرياضات
// ========================= */

// const SPORT_OPTIONS = [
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
// ];

// export default function ActivityScreen({ navigation }) {
//   const [selectedGym, setSelectedGym] = useState(null);
//   const [selectedSports, setSelectedSports] = useState([]);

//   /* اختيار رياضة */
//   const toggleSport = (id) => {
//     setSelectedSports((current) => {
//       if (current.includes(id)) {
//         return current.filter((item) => item !== id);
//       }

//       return [...current, id];
//     });
//   };

//   return (
//     <View style={styles.webBackground}>
//       <View style={styles.phoneFrame}>
//         <SafeAreaView style={styles.safe}>
//           <StatusBar
//             barStyle="dark-content"
//             backgroundColor="#F8FAFA"
//           />

//           <View style={styles.screen}>

//             {/* ================= HEADER ================= */}

//             <View style={styles.header}>

//               <Pressable
//                 onPress={() => navigation?.goBack?.()}
//                 style={({ pressed }) => [
//                   styles.backButton,
//                   pressed && { opacity: 0.7 },
//                 ]}
//               >
//                 <Text style={styles.backArrow}>→</Text>
//               </Pressable>

//               <View style={styles.progressArea}>
//                 <View style={styles.progressTrack}>
//                   <View style={styles.progressFill} />
//                 </View>
//               </View>

//               <Text style={styles.stepText}>
//                 7 من 10
//               </Text>

//             </View>

//             {/* ================= TITLE ================= */}

//             <View style={styles.titleArea}>

//               <Text style={styles.title}>
//                 نشاطك الرياضي
//               </Text>

//               <Text style={styles.subtitle}>
//                 كم مرة تروح الجيم وكم مرة تمارس رياضتك في الأسبوع؟
//               </Text>

//             </View>

//             {/* ================= SECTION 1 ================= */}

//             <View style={styles.section}>

//               <View style={styles.sectionHeader}>

//                 <Text style={styles.sectionTitle}>
//                   كم مرة تروح الجيم في الأسبوع؟
//                 </Text>

//                 <View style={styles.sectionIcon}>
//                   <Text style={styles.iconText}>
//                     🏋️
//                   </Text>
//                 </View>

//               </View>

//               <View style={styles.optionsRow}>

//                 {GYM_OPTIONS.map((option) => {
//                   const selected =
//                     selectedGym === option.id;

//                   return (
//                     <Pressable
//                       key={option.id}
//                       onPress={() =>
//                         setSelectedGym(option.id)
//                       }
//                       style={({ pressed }) => [
//                         styles.optionCard,
//                         selected &&
//                           styles.optionCardSelected,
//                         pressed && {
//                           transform: [
//                             { scale: 0.97 },
//                           ],
//                         },
//                       ]}
//                     >

//                       {/* Radio */}

//                       <View
//                         style={[
//                           styles.radio,
//                           selected &&
//                             styles.radioSelected,
//                         ]}
//                       >
//                         {selected && (
//                           <Text style={styles.check}>
//                             ✓
//                           </Text>
//                         )}
//                       </View>

//                       {/* Image */}

//                       <Image
//                         source={option.image}
//                         resizeMode="contain"
//                         style={styles.gymImage}
//                       />

//                       {/* Number */}

//                       <Text style={styles.optionValue}>
//                         {option.value}
//                       </Text>

//                       {/* Subtitle */}

//                       <Text style={styles.optionSubtitle}>
//                         {option.subtitle}
//                       </Text>

//                     </Pressable>
//                   );
//                 })}

//               </View>

//             </View>

//             {/* ================= SECTION 2 ================= */}

//             <View style={styles.section}>

//               <View style={styles.sectionHeader}>

//                 <Text style={styles.sectionTitle}>
//                   كم مرة تمارس رياضتك في الأسبوع؟
//                 </Text>

//                 <View style={styles.sectionIcon}>
//                   <Text style={styles.iconText}>
//                     🏃
//                   </Text>
//                 </View>

//               </View>

//               <View style={styles.optionsRow}>

//                 {SPORT_OPTIONS.map((sport) => {
//                   const selected =
//                     selectedSports.includes(sport.id);

//                   return (
//                     <Pressable
//                       key={sport.id}
//                       onPress={() =>
//                         toggleSport(sport.id)
//                       }
//                       style={({ pressed }) => [
//                         styles.sportCard,
//                         selected &&
//                           styles.sportCardSelected,
//                         pressed && {
//                           transform: [
//                             { scale: 0.97 },
//                           ],
//                         },
//                       ]}
//                     >

//                       {/* Radio */}

//                       <View
//                         style={[
//                           styles.radio,
//                           selected &&
//                             styles.radioSelected,
//                         ]}
//                       >
//                         {selected && (
//                           <Text style={styles.check}>
//                             ✓
//                           </Text>
//                         )}
//                       </View>

//                       {/* Sport image */}

//                       <Image
//                         source={sport.image}
//                         resizeMode="contain"
//                         style={styles.sportImage}
//                       />

//                       {/* Sport name */}

//                       <Text style={styles.sportTitle}>
//                         {sport.title}
//                       </Text>

//                     </Pressable>
//                   );
//                 })}

//               </View>

//             </View>

//             {/* ================= CONTINUE ================= */}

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

// /* =====================================================
//    STYLES
// ===================================================== */

// const styles = StyleSheet.create({

//   /* ================= WEB PHONE FRAME ================= */

//   webBackground: {
//     flex: 1,
//     backgroundColor: '#000000',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },

//   phoneFrame: {
//     width: 390,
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
//     paddingHorizontal: 20,
//     paddingTop:
//       Platform.OS === 'ios' ? 8 : 14,
//     paddingBottom: 14,
//   },

//   /* ================= HEADER ================= */

//   header: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     width: '100%',
//     marginBottom: 25,
//   },

//   backButton: {
//     width: 44,
//     height: 44,
//     borderRadius: 22,
//     borderWidth: 1,
//     borderColor: '#DDE5E5',
//     backgroundColor: '#F2F7F7',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },

//   backArrow: {
//     color: '#153F46',
//     fontSize: 27,
//     fontWeight: '300',
//   },

//   progressArea: {
//     flex: 1,
//     marginLeft: 14,
//     marginRight: 12,
//   },

//   progressTrack: {
//     height: 8,
//     borderRadius: 8,
//     backgroundColor: '#DCE3E3',
//     overflow: 'hidden',
//   },

//   progressFill: {
//     width: '70%',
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

//   /* ================= TITLE ================= */

//   titleArea: {
//     alignItems: 'center',
//     marginBottom: 20,
//   },

//   title: {
//     color: '#0C252B',
//     fontSize: 30,
//     lineHeight: 38,
//     fontWeight: '800',
//     textAlign: 'center',
//     writingDirection: 'rtl',
//     marginBottom: 4,
//   },

//   subtitle: {
//     color: '#71878A',
//     fontSize: 15,
//     lineHeight: 22,
//     fontWeight: '500',
//     textAlign: 'center',
//     writingDirection: 'rtl',
//   },

//   /* ================= SECTION ================= */

//   section: {
//     borderWidth: 1.2,
//     borderColor: '#DDE5E5',
//     borderRadius: 25,
//     backgroundColor: '#FFFFFF',
//     paddingHorizontal: 11,
//     paddingTop: 15,
//     paddingBottom: 13,
//     marginBottom: 13,
//   },

//   sectionHeader: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginBottom: 12,
//     paddingHorizontal: 2,
//   },

//   sectionTitle: {
//     flex: 1,
//     color: '#101D20',
//     fontSize: 17,
//     lineHeight: 24,
//     fontWeight: '800',
//     textAlign: 'center',
//     writingDirection: 'rtl',
//   },

//   sectionIcon: {
//     width: 42,
//     height: 42,
//     borderRadius: 21,
//     backgroundColor: '#EEF4F4',
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginLeft: 7,
//   },

//   iconText: {
//     fontSize: 19,
//   },

//   /* ================= ROW ================= */

//   optionsRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     direction: 'ltr',
//   },

//   /* ================= GYM CARD ================= */

//   optionCard: {
//     width: 78,
//     height: 137,
//     borderRadius: 18,
//     borderWidth: 1.2,
//     borderColor: '#DDE5E5',
//     backgroundColor: '#FFFFFF',
//     alignItems: 'center',
//     justifyContent: 'flex-end',
//     paddingBottom: 9,
//     position: 'relative',
//   },

//   optionCardSelected: {
//     borderWidth: 2.5,
//     borderColor: '#17636C',
//     backgroundColor: '#F9FCFC',
//   },

//   /* ================= SPORT CARD ================= */

//   sportCard: {
//     width: 78,
//     height: 137,
//     borderRadius: 18,
//     borderWidth: 1.2,
//     borderColor: '#DDE5E5',
//     backgroundColor: '#FFFFFF',
//     alignItems: 'center',
//     justifyContent: 'flex-end',
//     paddingBottom: 9,
//     position: 'relative',
//   },

//   sportCardSelected: {
//     borderWidth: 2.5,
//     borderColor: '#17636C',
//     backgroundColor: '#F9FCFC',
//   },

//   /* ================= RADIO ================= */

//   radio: {
//     position: 'absolute',
//     top: 7,
//     right: 7,
//     width: 23,
//     height: 23,
//     borderRadius: 12,
//     borderWidth: 2,
//     borderColor: '#D7E0E0',
//     backgroundColor: '#FFFFFF',
//     alignItems: 'center',
//     justifyContent: 'center',
//     zIndex: 2,
//   },

//   radioSelected: {
//     borderColor: '#17636C',
//     backgroundColor: '#17636C',
//   },

//   check: {
//     color: '#FFFFFF',
//     fontSize: 14,
//     fontWeight: '800',
//     marginTop: -1,
//   },

//   /* ================= IMAGES ================= */

//   gymImage: {
//     position: 'absolute',
//     top: 14,
//     width: 68,
//     height: 76,
//   },

//   sportImage: {
//     position: 'absolute',
//     top: 17,
//     width: 67,
//     height: 70,
//   },

//   /* ================= GYM TEXT ================= */

//   optionValue: {
//     color: '#17636C',
//     fontSize: 17,
//     lineHeight: 22,
//     fontWeight: '700',
//     textAlign: 'center',
//   },

//   optionSubtitle: {
//     color: '#71878A',
//     fontSize: 13,
//     lineHeight: 18,
//     fontWeight: '500',
//     textAlign: 'center',
//     writingDirection: 'rtl',
//   },

//   /* ================= SPORT TEXT ================= */

//   sportTitle: {
//     color: '#111C20',
//     fontSize: 12.5,
//     lineHeight: 18,
//     fontWeight: '800',
//     textAlign: 'center',
//     writingDirection: 'rtl',
//   },

//   /* ================= CONTINUE ================= */

//   continueButton: {
//     height: 59,
//     borderRadius: 20,
//     backgroundColor: '#66A6AB',
//     marginHorizontal: 3,
//     marginTop: 1,
//     alignItems: 'center',
//     justifyContent: 'center',
//     flexDirection: 'row',
//     direction: 'rtl',
//   },

//   continueText: {
//     color: '#FFFFFF',
//     fontSize: 20,
//     fontWeight: '800',
//     writingDirection: 'rtl',
//   },

//   continueArrow: {
//     color: '#FFFFFF',
//     fontSize: 27,
//     fontWeight: '300',
//     marginLeft: 18,
//   },

// });