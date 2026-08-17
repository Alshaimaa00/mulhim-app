import { router } from 'expo-router';
import React from "react";
import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Svg, {
    Circle,
    Defs,
    LinearGradient,
    Path,
    Stop,
} from "react-native-svg";

const BASE_WIDTH = 390;

const points = [
  { x: 18, y: 88, value: "6.4", day: "الأحد" },
  { x: 70, y: 98, value: "5.8", day: "الإثنين" },
  { x: 122, y: 65, value: "7.2", day: "الثلاثاء" },
  { x: 174, y: 85, value: "6.0", day: "الأربعاء" },
  { x: 226, y: 54, value: "7.5", day: "الخميس" },
  { x: 278, y: 74, value: "6.7", day: "الجمعة" },
  { x: 330, y: 65, value: "6.4", day: "السبت" },
];

const createSmoothPath = (points: any[]) => {
  let path = `M ${points[0].x} ${points[0].y}`;

  for (let i = 0; i < points.length - 1; i++) {
    const current = points[i];
    const next = points[i + 1];

    const controlX1 = current.x + (next.x - current.x) / 2;
    const controlX2 = next.x - (next.x - current.x) / 2;

    path += ` C ${controlX1} ${current.y}, ${controlX2} ${next.y}, ${next.x} ${next.y}`;
  }

  return path;
};

const smoothPath = createSmoothPath(points);

const Macro = ({
  name,
  amount,
}: {
  name: string;
  amount: string;
}) => (
  <View style={styles.macroRow}>
    <Text style={styles.macroName}>{name}</Text>

    <View style={styles.macroLine}>
      <View style={styles.macroDot} />

      <View style={styles.macroTrack}>
        <View style={styles.macroFill} />
      </View>
    </View>

    <Text style={styles.macroAmount}>{amount}</Text>
  </View>
);

export default function WellnessScreen() {
  return (
    <View style={styles.webBackground}>
      <View style={styles.phoneFrame}>

        <SafeAreaView style={styles.safeArea}>
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollContent}
          >

            {/* Header */}
            <View style={styles.header}>

              <TouchableOpacity
                style={styles.headerButton}
                onPress={() => router.back()}
              >
                <Text style={styles.backIcon}>‹</Text>
              </TouchableOpacity>

              <View style={styles.headerTitleContainer}>
                <Text style={styles.headerTitle}>
                  العافية
                </Text>

                <Text style={styles.headerSubtitle}>
                  سجل تقييمك اليومي للعافية والحالة العامة
                </Text>
              </View>

              <TouchableOpacity style={styles.headerButton}>
                <Text style={styles.infoIcon}>ⓘ</Text>
              </TouchableOpacity>

            </View>


            {/* Main Score Card */}
            <View style={styles.mainCard}>

              <View style={styles.cardTop}>

                <View style={styles.scoreCircle}>
                  <View style={styles.scoreInner}>

                    <Text style={styles.scoreNumber}>
                      6.4
                    </Text>

                    <Text style={styles.scoreOutOf}>
                      من 10
                    </Text>

                    <Text style={styles.scoreAverage}>
                      متوسط
                    </Text>

                  </View>
                </View>


                <View style={styles.todayInfo}>

                  <Text style={styles.sectionTitle}>
                    تقييم اليوم
                  </Text>

                  <Text style={styles.dateText}>
                    السبت، 10 مايو 2025
                  </Text>


                  <View style={styles.statsRow}>

                    <View style={styles.stat}>

                      <Text style={styles.statIcon}>
                        ◌
                      </Text>

                      <Text style={styles.statLabel}>
                        RPE
                      </Text>

                      <Text style={styles.statValue}>
                        7/10
                      </Text>

                      <Text style={styles.statDescription}>
                        مجهود التدريب
                      </Text>

                    </View>


                    <View style={styles.verticalLine} />


                    <View style={styles.stat}>

                      <Text style={styles.statIcon}>
                        ♡
                      </Text>

                      <Text style={styles.statLabel}>
                        Wellness
                      </Text>

                      <Text style={styles.statValue}>
                        6.2/10
                      </Text>

                      <Text style={styles.statDescription}>
                        الحالة العامة
                      </Text>

                    </View>


                    <View style={styles.verticalLine} />


                    <View style={styles.stat}>

                      <Text style={styles.statIcon}>
                        〽
                      </Text>

                      <Text style={styles.statLabel}>
                        العافية
                      </Text>

                      <Text style={styles.statValue}>
                        متوسط
                      </Text>

                      <Text style={styles.statDescription}>
                        مستوى العافية
                      </Text>

                    </View>

                  </View>

                </View>

              </View>


              <View style={styles.tipBox}>

                <Text style={styles.tipIcon}>
                  ✦
                </Text>

                <Text style={styles.tipText}>
                  تساعد هذه التقييمات في فهم تأثير التدريب على جسمك لاتخاذ قرارات أفضل.
                </Text>

              </View>

            </View>


            {/* Today's Evaluation */}
            <View style={styles.largeCard}>

              <View style={styles.cardHeader}>

                <Text style={styles.cardHeaderTitle}>
                  تقييم اليوم
                </Text>

                <Text style={styles.editIcon}>
                  ✎
                </Text>

              </View>


              <View style={styles.evaluationRow}>

                {/* Wellness */}
                <View style={styles.wellnessCard}>

                  <View style={styles.smallIconCircle}>
                    <Text style={styles.smallIcon}>
                      ♡
                    </Text>
                  </View>

                  <Text style={styles.smallTitle}>
                    الحالة العامة
                  </Text>

                  <Text style={styles.question}>
                    كيف حالتك بصورة عامة؟
                  </Text>

                  <Macro
                    name="النوم"
                    amount="7/10"
                  />

                  <Macro
                    name="التعب"
                    amount="6/10"
                  />

                  <Macro
                    name="ألم العضلات"
                    amount="5/10"
                  />

                  <Macro
                    name="التوتر"
                    amount="6/10"
                  />

                  <Macro
                    name="المزاج"
                    amount="7/10"
                  />


                  <View style={styles.averageBox}>

                    <Text style={styles.averageLabel}>
                      متوسط الحالة
                    </Text>

                    <Text style={styles.averageValue}>
                      6.2/10
                    </Text>

                  </View>

                </View>


                {/* RPE */}
                <View style={styles.rpeCard}>

                  <View style={styles.smallIconCircle}>
                    <Text style={styles.smallIcon}>
                      ◌
                    </Text>
                  </View>

                  <Text style={styles.smallTitle}>
                    مجهود التدريب (RPE)
                  </Text>

                  <Text style={styles.question}>
                    ما مدى صعوبة تدريبك اليوم؟
                  </Text>


                  <View style={styles.rpeNumberRow}>

                    <Text style={styles.rpeNumber}>
                      7
                    </Text>

                    <Text style={styles.rpeOutOf}>
                      /10
                    </Text>

                  </View>


                  <Text style={styles.rpeLevel}>
                    مجهود عالٍ
                  </Text>


                  <View style={styles.numberSelector}>

                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(
                      (num) => (
                        <View
                          key={num}
                          style={[
                            styles.numberBox,
                            num === 7 &&
                              styles.activeNumber,
                          ]}
                        >

                          <Text
                            style={[
                              styles.numberText,
                              num === 7 &&
                                styles.activeNumberText,
                            ]}
                          >
                            {num}
                          </Text>

                        </View>
                      )
                    )}

                  </View>


                  <View style={styles.difficultyRow}>

                    <Text style={styles.difficultyText}>
                      سهل جدًا
                    </Text>

                    <Text style={styles.difficultyText}>
                      صعب جدًا
                    </Text>

                  </View>


                  <View style={styles.rpeTip}>

                    <Text style={styles.rpeTipIcon}>
                      ♧
                    </Text>

                    <Text style={styles.rpeTipText}>
                      تذكر: القدرة على التوازن بين الجهد والتعافي.
                    </Text>

                  </View>

                </View>

              </View>

            </View>


            {/* Smooth Wellness Chart */}
            <View style={styles.chartCard}>

              <View style={styles.chartHeader}>

                <View style={styles.chartTitleRow}>

                  <Text style={styles.chartTitle}>
                    اتجاه العافية
                  </Text>

                  <View style={styles.chartIcon}>

                    <Text style={styles.chartIconText}>
                      ↗
                    </Text>

                  </View>

                </View>


                <TouchableOpacity
                  style={styles.periodButton}
                >

                  <Text style={styles.periodText}>
                    آخر 7 أيام
                  </Text>

                  <Text style={styles.arrow}>
                    ⌄
                  </Text>

                </TouchableOpacity>

              </View>


              {/* Chart */}
              <View style={styles.chartContainer}>

                <View style={styles.guideLineTop} />
                <View style={styles.guideLineMiddle} />
                <View style={styles.guideLineBottom} />


                <Text style={styles.chartScaleTop}>
                  10
                </Text>

                <Text style={styles.chartScaleMiddle}>
                  5
                </Text>

                <Text style={styles.chartScaleBottom}>
                  0
                </Text>


                <Svg style={styles.svgChart}>

                  <Defs>

                    <LinearGradient
                      id="wellnessGradient"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >

                      <Stop
                        offset="0"
                        stopColor="#35C4CC"
                        stopOpacity="0.22"
                      />

                      <Stop
                        offset="1"
                        stopColor="#35C4CC"
                        stopOpacity="0"
                      />

                    </LinearGradient>

                  </Defs>


                  {/* Filled smooth area */}
                  <Path
                    d={`${smoothPath} L ${points[points.length - 1].x} 130 L ${points[0].x} 130 Z`}
                    fill="url(#wellnessGradient)"
                  />


                  {/* Smooth Line */}
                  <Path
                    d={smoothPath}
                    fill="none"
                    stroke="#3CC4CC"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />


                  {/* Points */}
                  {points.map((point, index) => (
                    <React.Fragment key={index}>

                      <Circle
                        cx={point.x}
                        cy={point.y}
                        r={
                          index === points.length - 1
                            ? 6
                            : 4
                        }
                        fill="#0B1B1D"
                        stroke="#3CC4CC"
                        strokeWidth={
                          index === points.length - 1
                            ? 3
                            : 2
                        }
                      />

                    </React.Fragment>
                  ))}

                </Svg>


                {/* Values */}
                <View style={styles.valuesRow}>

                  {points.map((point, index) => (

                    <View
                      key={index}
                      style={styles.valueItem}
                    >

                      <Text
                        style={[
                          styles.chartValue,
                          index === points.length - 1 &&
                            styles.activeChartValue,
                        ]}
                      >
                        {point.value}
                      </Text>

                    </View>

                  ))}

                </View>


                {/* Days */}
                <View style={styles.daysRow}>

                  {points.map((point, index) => (

                    <Text
                      key={index}
                      style={[
                        styles.dayText,
                        index === points.length - 1 &&
                          styles.activeDay,
                      ]}
                    >
                      {point.day}
                    </Text>

                  ))}

                </View>

              </View>


              <View style={styles.goodTrendBox}>

                <Text style={styles.goodTrendIcon}>
                  ✦
                </Text>

                <Text style={styles.goodTrendText}>
                  اتجاهك مستقر — استمر على هذا النمط الجيد.
                </Text>

              </View>

            </View>


            {/* Bottom Message */}
            <View style={styles.messageCard}>

              <Text style={styles.messageIcon}>
                ♧
              </Text>

              <Text style={styles.messageText}>
                التقييم اليومي يستغرق أقل من دقيقة، لكنه يصنع فرقًا كبيرًا في خطتك التدريبية.
              </Text>

            </View>

          </ScrollView>
        </SafeAreaView>


        {/* Bottom Navigation */}
        <View style={styles.bottomNav}>

          <TouchableOpacity style={styles.navItem}>
            <Text style={styles.navIcon}>
              🏋
            </Text>
          </TouchableOpacity>


          <TouchableOpacity style={styles.navItem}>
            <Text style={styles.navIcon}>
              🍴
            </Text>
          </TouchableOpacity>


          <TouchableOpacity style={styles.addButton}>
            <Text style={styles.addText}>
              +
            </Text>
          </TouchableOpacity>


          <TouchableOpacity style={styles.navItem}>
            <Text style={styles.navIcon}>
              ✦
            </Text>
          </TouchableOpacity>


          <TouchableOpacity style={styles.navItem}>
            <Text style={styles.activeNavIcon}>
              ⌂
            </Text>

            <View style={styles.activeDot} />
          </TouchableOpacity>

        </View>

      </View>
    </View>
  );
}


const styles = StyleSheet.create({

  /* =========================
     WEB / PHONE FRAME
  ========================= */

  webBackground: {
    flex: 1,
    backgroundColor: "#000000",
    alignItems: "center",
    justifyContent: "center",
  },

  phoneFrame: {
    width: BASE_WIDTH,
    height: "100%",
    maxHeight: 844,
    backgroundColor: "#061719",
    overflow: "hidden",
  },

  safeArea: {
    flex: 1,
    backgroundColor: "#061719",
  },

  scrollContent: {
    paddingHorizontal: 18,
    paddingTop: 15,
    paddingBottom: 120,
  },


  /* =========================
     HEADER
  ========================= */

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 20,
  },

  headerButton: {
    width: 50,
    height: 50,
    borderRadius: 16,
    backgroundColor: "#0D2426",
    borderWidth: 1,
    borderColor: "#163638",
    alignItems: "center",
    justifyContent: "center",
  },

  backIcon: {
    color: "#B6C9CA",
    fontSize: 38,
    lineHeight: 38,
    marginTop: -4,
  },

  infoIcon: {
    color: "#9FB7B9",
    fontSize: 23,
  },

  headerTitleContainer: {
    alignItems: "center",
    flex: 1,
  },

  headerTitle: {
    color: "#F3F8F8",
    fontSize: 23,
    fontWeight: "700",
  },

  headerSubtitle: {
    color: "#82999B",
    fontSize: 11,
    marginTop: 4,
  },


  /* =========================
     MAIN SCORE CARD
  ========================= */

  mainCard: {
    backgroundColor: "#0B2022",
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#163638",
    padding: 16,
    marginBottom: 14,
  },

  cardTop: {
    flexDirection: "row-reverse",
    alignItems: "center",
  },

  scoreCircle: {
    width: 135,
    height: 135,
    borderRadius: 70,
    borderWidth: 12,
    borderColor: "#36BFC7",
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 14,
  },

  scoreInner: {
    alignItems: "center",
  },

  scoreNumber: {
    color: "#F2FAFA",
    fontSize: 28,
    fontWeight: "700",
  },

  scoreOutOf: {
    color: "#91A9AA",
    fontSize: 10,
    marginTop: -2,
  },

  scoreAverage: {
    color: "#899FA0",
    fontSize: 11,
    marginTop: 3,
  },

  todayInfo: {
    flex: 1,
  },

  sectionTitle: {
    color: "#F4F8F8",
    fontSize: 17,
    fontWeight: "700",
    textAlign: "right",
  },

  dateText: {
    color: "#84999A",
    fontSize: 10,
    textAlign: "right",
    marginTop: 4,
  },

  statsRow: {
    flexDirection: "row-reverse",
    marginTop: 20,
    alignItems: "center",
  },

  stat: {
    flex: 1,
    alignItems: "center",
  },

  verticalLine: {
    width: 1,
    height: 55,
    backgroundColor: "#193739",
  },

  statIcon: {
    color: "#38BDC5",
    fontSize: 19,
    marginBottom: 3,
  },

  statLabel: {
    color: "#899D9F",
    fontSize: 10,
  },

  statValue: {
    color: "#E8F3F3",
    fontSize: 13,
    fontWeight: "600",
    marginTop: 4,
  },

  statDescription: {
    color: "#687E80",
    fontSize: 8,
    marginTop: 2,
  },

  tipBox: {
    backgroundColor: "#10292B",
    borderRadius: 12,
    marginTop: 15,
    padding: 11,
    flexDirection: "row-reverse",
    alignItems: "center",
  },

  tipIcon: {
    color: "#42C7CE",
    fontSize: 18,
    marginLeft: 8,
  },

  tipText: {
    flex: 1,
    color: "#A3B7B8",
    fontSize: 10,
    textAlign: "right",
  },


  /* =========================
     TODAY EVALUATION
  ========================= */

  largeCard: {
    backgroundColor: "#0B2022",
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#163638",
    padding: 10,
    marginBottom: 14,
  },

  cardHeader: {
    flexDirection: "row",
    justifyContent: "flex-start",
    alignItems: "center",
    marginBottom: 12,
    paddingHorizontal: 8,
  },

  cardHeaderTitle: {
    color: "#F2F8F8",
    fontSize: 17,
    fontWeight: "700",
    marginRight: "auto",
  },

  editIcon: {
    color: "#37BFC7",
    fontSize: 19,
  },

  evaluationRow: {
    flexDirection: "row-reverse",
    gap: 9,
  },

  wellnessCard: {
    flex: 1,
    backgroundColor: "#0D2426",
    borderRadius: 15,
    borderWidth: 1,
    borderColor: "#17383A",
    padding: 10,
    minHeight: 275,
  },

  rpeCard: {
    flex: 1,
    backgroundColor: "#0D2426",
    borderRadius: 15,
    borderWidth: 1,
    borderColor: "#17383A",
    padding: 10,
    minHeight: 275,
  },

  smallIconCircle: {
    width: 40,
    height: 40,
    borderRadius: 13,
    backgroundColor: "#102E30",
    borderWidth: 1,
    borderColor: "#1A4143",
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "flex-end",
    marginBottom: 5,
  },

  smallIcon: {
    color: "#39C1C8",
    fontSize: 20,
  },

  smallTitle: {
    color: "#E4EEEE",
    fontSize: 12,
    fontWeight: "600",
    textAlign: "right",
  },

  question: {
    color: "#738B8D",
    fontSize: 8,
    textAlign: "right",
    marginTop: 3,
    marginBottom: 8,
  },


  /* =========================
     MACROS
  ========================= */

  macroRow: {
    flexDirection: "row-reverse",
    alignItems: "center",
    marginVertical: 5,
  },

  macroName: {
    color: "#B1C2C3",
    fontSize: 9,
    width: 52,
    textAlign: "right",
  },

  macroLine: {
    flex: 1,
    flexDirection: "row-reverse",
    alignItems: "center",
    marginHorizontal: 5,
  },

  macroDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#3CC3C9",
  },

  macroTrack: {
    height: 5,
    flex: 1,
    backgroundColor: "#1D393B",
    borderRadius: 5,
    marginRight: 3,
    overflow: "hidden",
  },

  macroFill: {
    height: "100%",
    width: "55%",
    backgroundColor: "#39BFC5",
    borderRadius: 5,
  },

  macroAmount: {
    color: "#D4E2E2",
    fontSize: 9,
    width: 30,
  },

  averageBox: {
    backgroundColor: "#102B2D",
    borderRadius: 11,
    padding: 8,
    marginTop: 5,
    flexDirection: "row-reverse",
    justifyContent: "space-between",
    alignItems: "center",
  },

  averageLabel: {
    color: "#A5B8B9",
    fontSize: 9,
  },

  averageValue: {
    color: "#39C2C9",
    fontSize: 13,
    fontWeight: "700",
  },


  /* =========================
     RPE
  ========================= */

  rpeNumberRow: {
    flexDirection: "row",
    alignItems: "baseline",
    justifyContent: "center",
    marginTop: 2,
  },

  rpeNumber: {
    color: "#3CC4CB",
    fontSize: 31,
    fontWeight: "700",
  },

  rpeOutOf: {
    color: "#819798",
    fontSize: 11,
  },

  rpeLevel: {
    color: "#3CC4CB",
    fontSize: 10,
    textAlign: "center",
    marginBottom: 8,
  },

  numberSelector: {
    flexDirection: "row",
    backgroundColor: "#112B2D",
    borderRadius: 6,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#1D3D3F",
  },

  numberBox: {
    flex: 1,
    height: 28,
    alignItems: "center",
    justifyContent: "center",
    borderLeftWidth: 1,
    borderLeftColor: "#1D3D3F",
  },

  activeNumber: {
    backgroundColor: "#32AEB5",
  },

  numberText: {
    color: "#9FB3B4",
    fontSize: 9,
  },

  activeNumberText: {
    color: "#FFFFFF",
    fontWeight: "700",
  },

  difficultyRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 5,
  },

  difficultyText: {
    color: "#627B7C",
    fontSize: 7,
  },

  rpeTip: {
    backgroundColor: "#10292B",
    borderRadius: 10,
    padding: 8,
    marginTop: 12,
    flexDirection: "row-reverse",
    alignItems: "center",
  },

  rpeTipIcon: {
    color: "#B7D0D1",
    fontSize: 16,
    marginLeft: 5,
  },

  rpeTipText: {
    color: "#899FA0",
    fontSize: 8,
    flex: 1,
    textAlign: "right",
  },


  /* =========================
     CHART
  ========================= */

  chartCard: {
    backgroundColor: "#0B2022",
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#163638",
    padding: 12,
    marginBottom: 14,
  },

  chartHeader: {
    flexDirection: "row-reverse",
    justifyContent: "space-between",
    alignItems: "center",
  },

  chartTitleRow: {
    flexDirection: "row-reverse",
    alignItems: "center",
  },

  chartTitle: {
    color: "#F2F8F8",
    fontSize: 17,
    fontWeight: "700",
  },

  chartIcon: {
    width: 35,
    height: 35,
    borderRadius: 11,
    backgroundColor: "#102E30",
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 8,
  },

  chartIconText: {
    color: "#3DC4CA",
    fontSize: 17,
  },

  periodButton: {
    flexDirection: "row-reverse",
    alignItems: "center",
    backgroundColor: "#0D292B",
    borderRadius: 12,
    paddingHorizontal: 11,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: "#173B3D",
  },

  periodText: {
    color: "#A6B9BA",
    fontSize: 9,
  },

  arrow: {
    color: "#48BFC5",
    fontSize: 15,
    marginLeft: 5,
  },

  chartContainer: {
    height: 205,
    marginTop: 8,
    position: "relative",
  },

  svgChart: {
    position: "absolute",
    left: 0,
    top: 25,
  },

  guideLineTop: {
    position: "absolute",
    left: 24,
    right: 0,
    top: 25,
    height: 1,
    backgroundColor: "#173638",
  },

  guideLineMiddle: {
    position: "absolute",
    left: 24,
    right: 0,
    top: 85,
    height: 1,
    backgroundColor: "#173638",
  },

  guideLineBottom: {
    position: "absolute",
    left: 24,
    right: 0,
    top: 145,
    height: 1,
    backgroundColor: "#173638",
  },

  chartScaleTop: {
    position: "absolute",
    left: 0,
    top: 20,
    color: "#637B7D",
    fontSize: 8,
  },

  chartScaleMiddle: {
    position: "absolute",
    left: 0,
    top: 80,
    color: "#637B7D",
    fontSize: 8,
  },

  chartScaleBottom: {
    position: "absolute",
    left: 0,
    top: 140,
    color: "#637B7D",
    fontSize: 8,
  },

  valuesRow: {
    position: "absolute",
    left: 22,
    right: 0,
    top: 3,
    flexDirection: "row",
    justifyContent: "space-between",
  },

  valueItem: {
    width: 34,
    alignItems: "center",
  },

  chartValue: {
    color: "#D5E3E3",
    fontSize: 9,
  },

  activeChartValue: {
    color: "#3CC5CB",
    fontWeight: "700",
  },

  daysRow: {
    position: "absolute",
    left: 22,
    right: 0,
    top: 166,
    flexDirection: "row",
    justifyContent: "space-between",
  },

  dayText: {
    color: "#657E80",
    fontSize: 8,
  },

  activeDay: {
    color: "#3CC5CB",
    fontWeight: "700",
  },


  /* =========================
     MESSAGE
  ========================= */

  goodTrendBox: {
    backgroundColor: "#102B2D",
    borderRadius: 11,
    padding: 10,
    flexDirection: "row-reverse",
    alignItems: "center",
  },

  goodTrendIcon: {
    color: "#3DC4CA",
    fontSize: 17,
    marginLeft: 7,
  },

  goodTrendText: {
    color: "#A5B8B9",
    fontSize: 9,
    textAlign: "right",
  },

  messageCard: {
    backgroundColor: "#0B2022",
    borderRadius: 17,
    borderWidth: 1,
    borderColor: "#163638",
    padding: 12,
    flexDirection: "row-reverse",
    alignItems: "center",
  },

  messageIcon: {
    color: "#3DC3C9",
    fontSize: 20,
    marginLeft: 10,
  },

  messageText: {
    flex: 1,
    color: "#92A9AA",
    fontSize: 9,
    textAlign: "right",
    lineHeight: 16,
  },


  /* =========================
     BOTTOM NAVIGATION
  ========================= */

  bottomNav: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 85,
    backgroundColor: "#0B211F",
    borderTopWidth: 1,
    borderTopColor: "#173532",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
  },

  navItem: {
    width: 55,
    height: 60,
    alignItems: "center",
    justifyContent: "center",
  },

  navIcon: {
    color: "#718D8B",
    fontSize: 25,
  },

  activeNavIcon: {
    color: "#78B7C0",
    fontSize: 34,
  },

  activeDot: {
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: "#78B7C0",
    marginTop: 2,
  },

  addButton: {
    width: 78,
    height: 78,
    borderRadius: 39,
    backgroundColor: "#73B4C0",
    alignItems: "center",
    justifyContent: "center",
    marginTop: -38,
  },

  addText: {
    color: "#FFFFFF",
    fontSize: 45,
    fontWeight: "300",
  },

});