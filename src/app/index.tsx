import { router } from 'expo-router';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const BASE_WIDTH = 390;

function Macro({
  name,
  amount,
}: {
  name: string;
  amount: string;
}) {
  return (
    <View style={styles.macro}>
      <View style={styles.macroHeader}>
        <Text style={styles.macroAmount}>{amount}</Text>
        <Text style={styles.macroName}>{name}</Text>
      </View>

      <View style={styles.macroTrack}>
        <View style={styles.macroProgress} />
      </View>
    </View>
  );
}

export default function HomeScreen() {
  return (
    <View style={styles.webBackground}>
      <View style={styles.phoneFrame}>

        <SafeAreaView style={styles.safeArea}>
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.content}
          >

            {/* الإنجازات */}
            <TouchableOpacity style={styles.achievementCard}>
              <Text style={styles.arrow}>‹</Text>

              <View style={styles.cardText}>
                <Text style={styles.achievementTitle}>
                  إنجازاتي 🏆
                </Text>

                <Text style={styles.achievementSubtitle}>
                  لسا ما فيه إنجازات — ابدأ الحين!
                </Text>
              </View>
            </TouchableOpacity>


            {/* السعرات */}
            <View style={styles.caloriesCard}>
              <Text style={styles.caloriesTitle}>
                السعرات المتبقية : 2585 سعرة
              </Text>

              <View style={styles.caloriesRow}>

                <View style={styles.calorieCircle}>
                  <Text style={styles.calorieNumber}>0</Text>
                  <Text style={styles.calorieUnit}>سعرة</Text>
                </View>

                <View style={styles.macros}>
                  <Macro
                    name="كربوهيدرات"
                    amount="0/258 g"
                  />

                  <Macro
                    name="بروتين"
                    amount="0/112 g"
                  />

                  <Macro
                    name="دهون"
                    amount="0/123 g"
                  />
                </View>

              </View>
            </View>


            {/* الماء */}
            <View style={styles.waterCard}>

              <View style={styles.waterHeader}>
                <Text style={styles.waterCount}>
                  0/10 كوب
                </Text>

                <Text style={styles.waterTitle}>
                  شرب الماء 💧
                </Text>
              </View>

              <View style={styles.cups}>
                {Array.from({ length: 10 }).map((_, index) => (
                  <View key={index} style={styles.cup}>
                    <View style={styles.cupWater} />
                  </View>
                ))}
              </View>

            </View>


            {/* وجبات اليوم */}
            <Text style={styles.todayTitle}>
              وجبات اليوم
            </Text>


            {/* المقاضي */}
            <TouchableOpacity style={styles.groceryCard}>

              <Text style={styles.arrow}>‹</Text>

              <View style={styles.iconBox}>
                <Text style={styles.icon}>
                  🛍️
                </Text>
              </View>

              <View style={styles.cardText}>
                <Text style={styles.actionTitle}>
                  مقاضي تحتاجها!
                </Text>

                <Text style={styles.actionSubtitle}>
                  قائمة تسوق بمكونات وجبات أسبوعك
                </Text>
              </View>

            </TouchableOpacity>


            {/* العافية */}
            <TouchableOpacity
  style={styles.wellnessCard}
  onPress={() => router.push('/wellness')}
>

              <View style={styles.newBadge}>
                <Text style={styles.newText}>
                  جديد
                </Text>
              </View>

              <Text style={styles.arrow}>‹</Text>

              <View style={styles.iconBoxDark}>
                <Text style={styles.heart}>
                  ♥
                </Text>
              </View>

              <View style={styles.cardText}>
                <Text style={styles.actionTitle}>
                  العافية
                </Text>

                <Text style={styles.actionSubtitle}>
                  سجل تقييمك اليومي للحالة العامة
                </Text>
              </View>

              </TouchableOpacity>
              
          

          </ScrollView>
        </SafeAreaView>


        {/* الشريط السفلي */}
        <View style={styles.bottomNav}>

          <TouchableOpacity style={styles.navItem}>
            <Text style={styles.navIcon}>🏋</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.navItem}>
            <Text style={styles.navIcon}>🍴</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.plusButton}>
            <Text style={styles.plus}>+</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.navItem}>
            <Text style={styles.navIcon}>✦</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.navItem}>
            <Text style={styles.homeIcon}>⌂</Text>
            <View style={styles.homeDot} />
          </TouchableOpacity>

        </View>

      </View>
    </View>
  );
}


const styles = StyleSheet.create({

  /* خلفية المتصفح */
  webBackground: {
    flex: 1,
    backgroundColor: '#000000',
    alignItems: 'center',
    justifyContent: 'center',
  },

  /* شاشة الجوال */
  phoneFrame: {
    width: BASE_WIDTH,
    height: '100%',
    maxHeight: 844,
    backgroundColor: '#061615',
    overflow: 'hidden',
  },

  safeArea: {
    flex: 1,
    backgroundColor: '#061615',
  },

  content: {
    paddingHorizontal: 18,
    paddingTop: 15,
    paddingBottom: 120,
  },


  /* الإنجازات */

  achievementCard: {
    height: 90,
    backgroundColor: '#0C211F',
    borderRadius: 25,
    borderWidth: 1,
    borderColor: '#173734',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    marginBottom: 20,
  },

  arrow: {
    color: '#78918F',
    fontSize: 38,
    width: 30,
  },

  cardText: {
    flex: 1,
    alignItems: 'flex-end',
    marginHorizontal: 12,
  },

  achievementTitle: {
    color: '#F5F7F6',
    fontSize: 20,
    fontWeight: '800',
  },

  achievementSubtitle: {
    color: '#829B9A',
    fontSize: 14,
    marginTop: 5,
  },


  /* السعرات */

  caloriesCard: {
    height: 260,
    backgroundColor: '#206A79',
    borderRadius: 28,
    padding: 20,
    marginBottom: 20,
  },

  caloriesTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800',
    textAlign: 'right',
    marginBottom: 15,
  },

  caloriesRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },

  calorieCircle: {
    width: 145,
    height: 145,
    borderRadius: 73,
    borderWidth: 14,
    borderColor: 'rgba(150,210,215,0.22)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 18,
  },

  calorieNumber: {
    color: '#FFFFFF',
    fontSize: 38,
    fontWeight: '800',
  },

  calorieUnit: {
    color: '#B8CECE',
    fontSize: 13,
  },

  macros: {
    flex: 1,
  },

  macro: {
    marginBottom: 14,
  },

  macroHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },

  macroName: {
    color: '#FFFFFF',
    fontSize: 14,
  },

  macroAmount: {
    color: '#A7BDBD',
    fontSize: 13,
  },

  macroTrack: {
    height: 7,
    backgroundColor: 'rgba(200,230,230,0.18)',
    borderRadius: 10,
  },

  macroProgress: {
    width: '0%',
    height: '100%',
    backgroundColor: '#76B5C0',
    borderRadius: 10,
  },


  /* الماء */

  waterCard: {
    height: 180,
    backgroundColor: '#0B211F',
    borderRadius: 25,
    borderWidth: 1,
    borderColor: '#183532',
    padding: 18,
    marginBottom: 24,
  },

  waterHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  waterTitle: {
    color: '#F5F7F6',
    fontSize: 19,
    fontWeight: '800',
  },

  waterCount: {
    color: '#829B9A',
    fontSize: 15,
  },

  cups: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 28,
    paddingHorizontal: 8,
  },

  cup: {
    width: 23,
    height: 34,
    borderWidth: 3,
    borderColor: '#718D8B',
    borderRadius: 4,
    justifyContent: 'flex-end',
    overflow: 'hidden',
  },

  cupWater: {
    height: 9,
    backgroundColor: '#284846',
  },


  /* وجبات اليوم */

  todayTitle: {
    color: '#F5F7F6',
    fontSize: 23,
    fontWeight: '800',
    textAlign: 'right',
    marginBottom: 15,
  },


  /* المقاضي */

  groceryCard: {
    height: 110,
    backgroundColor: '#206A79',
    borderRadius: 25,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    marginBottom: 14,
  },

  iconBox: {
    width: 68,
    height: 68,
    borderRadius: 19,
    backgroundColor: 'rgba(170,220,225,0.18)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  icon: {
    fontSize: 28,
  },

  actionTitle: {
    color: '#F5F7F6',
    fontSize: 19,
    fontWeight: '800',
    textAlign: 'right',
  },

  actionSubtitle: {
    color: '#829B9A',
    fontSize: 13,
    marginTop: 5,
    textAlign: 'right',
  },


  /* العافية */

  wellnessCard: {
    height: 110,
    backgroundColor: '#061615',
    borderRadius: 25,
    borderWidth: 1.5,
    borderColor: '#6BC6D1',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
  },

  iconBoxDark: {
    width: 68,
    height: 68,
    borderRadius: 19,
    backgroundColor: '#122A28',
    alignItems: 'center',
    justifyContent: 'center',
  },

  heart: {
    color: '#F5F7F6',
    fontSize: 30,
  },

  newBadge: {
    position: 'absolute',
    right: 12,
    top: 8,
    backgroundColor: '#075C55',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
    zIndex: 2,
  },

  newText: {
    color: '#5ED4C8',
    fontSize: 10,
    fontWeight: '700',
  },


  /* Bottom Navigation */

  bottomNav: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 85,
    backgroundColor: '#0B211F',
    borderTopWidth: 1,
    borderTopColor: '#173532',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
  },

  navItem: {
    width: 55,
    height: 60,
    alignItems: 'center',
    justifyContent: 'center',
  },

  navIcon: {
    color: '#718D8B',
    fontSize: 25,
  },

  homeIcon: {
    color: '#78B7C0',
    fontSize: 34,
  },

  homeDot: {
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: '#78B7C0',
    marginTop: 2,
  },

  plusButton: {
    width: 78,
    height: 78,
    borderRadius: 39,
    backgroundColor: '#73B4C0',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -38,
  },

  plus: {
    color: '#FFFFFF',
    fontSize: 45,
    fontWeight: '300',
  },
});

