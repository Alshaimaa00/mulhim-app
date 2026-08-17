import { router } from "expo-router";
import { useState } from "react";
import {
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const BASE_WIDTH = 390;
const BASE_HEIGHT = 844;

const GOALS = [
  {
    id: "muscle",
    title: "بناء عضل",
    description: "زيادة الكتلة العضلية واللياقة البدنية",
    image: require("../../assets/goal/goal_muscle.png"),
  },
  {
    id: "weight",
    title: "نزول وزن",
    description: "حرق الدهون والوصول لوزنك المثالي",
    image: require("../../assets/goal/goal_weight.png"),
  },
  {
    id: "health",
    title: "لياقة عامة وصحة",
    description: "تحسين صحتك العامة وزيادة نشاطك اليومي",
    image: require("../../assets/goal/goal_health.png"),
  },
  {
    id: "cutting",
    title: "تنشيف",
    description: "خسارة الدهون مع الحفاظ على العضلات",
    image: require("../../assets/goal/goal_cutting.png"),
  },
  {
    id: "performance",
    title: "تحسين الأداء الرياضي",
    description: "رفع قوتك وتحمل أدائك الرياضي",
    image: require("../../assets/goal/goal_performance.png"),
  },
  {
    id: "recovery",
    title: "الاستشفاء والتعافي",
    description: "تقليل الإجهاد، تحسين النوم والتعافي من الإصابات",
    image: require("../../assets/goal/goal_recovery.png"),
  },
];

export default function GoalScreen() {
  const [selectedGoal, setSelectedGoal] = useState("performance");

  const handleContinue = () => {
    if (!selectedGoal) return;

    console.log("Selected goal:", selectedGoal);

    // إذا تبين الانتقال للصفحة التالية:
    // router.push("/sport");

    // مؤقتًا يرجع للصفحة السابقة
    router.back();
  };

  return (
    <View style={styles.webBackground}>
      {/* شاشة الجوال */}
      <View style={styles.phoneFrame}>
        <SafeAreaView style={styles.safeArea}>
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.content}
          >
            {/* ================= TOP ================= */}

            <View style={styles.topSection}>
              {/* Back Button */}

              <TouchableOpacity
                style={styles.backButton}
                activeOpacity={0.7}
                onPress={() => router.back()}
              >
                <Text style={styles.backArrow}>→</Text>
              </TouchableOpacity>

              {/* Progress */}

              <View style={styles.progressContainer}>
                <View style={styles.progressBackground}>
                  <View style={styles.progressFill} />
                </View>
              </View>

              <Text style={styles.progressText}>4 من 10</Text>
            </View>

            {/* ================= HEADER ================= */}

            <View style={styles.header}>
              <Text style={styles.title}>الهدف</Text>

              <Text style={styles.question}>
                ما الذي تريد تحقيقه؟
              </Text>

              <Text style={styles.subtitle}>
                اختر هدفك الأساسي لنساعدك بشكل أفضل
              </Text>
            </View>

            {/* ================= GOALS ================= */}

            <View style={styles.goalsContainer}>
              {GOALS.map((goal) => {
                const isSelected = selectedGoal === goal.id;

                return (
                  <TouchableOpacity
                    key={goal.id}
                    activeOpacity={0.85}
                    onPress={() => setSelectedGoal(goal.id)}
                    style={[
                      styles.goalCard,
                      isSelected && styles.selectedCard,
                    ]}
                  >
                    {/* Selection Circle */}

                    <View
                      style={[
                        styles.selectionCircle,
                        isSelected && styles.selectedCircle,
                      ]}
                    >
                      {isSelected && (
                        <Text style={styles.checkMark}>✓</Text>
                      )}
                    </View>

                    {/* Image */}

                    <View style={styles.imageContainer}>
                      <Image
                        source={goal.image}
                        style={styles.goalImage}
                        resizeMode="contain"
                      />
                    </View>

                    {/* Text */}

                    <View style={styles.cardTextContainer}>
                      <Text style={styles.goalTitle}>
                        {goal.title}
                      </Text>

                      <Text style={styles.goalDescription}>
                        {goal.description}
                      </Text>
                    </View>
                  </TouchableOpacity>
                );
              })}
            </View>

            {/* ================= CONTINUE ================= */}

            <TouchableOpacity
              activeOpacity={0.8}
              onPress={handleContinue}
              style={[
                styles.continueButton,
                !selectedGoal && styles.disabledButton,
              ]}
            >
              <Text style={styles.continueText}>متابعة</Text>

              <Text style={styles.continueArrow}>←</Text>
            </TouchableOpacity>
          </ScrollView>
        </SafeAreaView>
      </View>
    </View>
  );
}

/* ========================================================= */
/*                         STYLES                            */
/* ========================================================= */

const styles = StyleSheet.create({
  /* ================= WEB ================= */

  webBackground: {
    flex: 1,
    backgroundColor: "#000000",
    alignItems: "center",
    justifyContent: "center",
  },

  phoneFrame: {
    width: BASE_WIDTH,
    height: BASE_HEIGHT,
    backgroundColor: "#F9FBFB",
    overflow: "hidden",
  },

  safeArea: {
    flex: 1,
    backgroundColor: "#F9FBFB",
  },

  /* ================= CONTENT ================= */

  content: {
    paddingHorizontal: 18,
    paddingTop: 15,
    paddingBottom: 30,
  },

  /* ================= TOP ================= */

  topSection: {
    width: "100%",
    height: 75,

    flexDirection: "row",
    alignItems: "center",

    gap: 12,
  },

  backButton: {
    width: 62,
    height: 62,

    borderRadius: 31,

    backgroundColor: "#F3F7F7",

    borderWidth: 2,
    borderColor: "#DCE5E6",

    alignItems: "center",
    justifyContent: "center",
  },

  backArrow: {
    fontSize: 36,
    fontWeight: "300",
    color: "#11191A",

    marginTop: -3,
  },

  progressContainer: {
    flex: 1,

    justifyContent: "center",
  },

  progressBackground: {
    height: 13,

    backgroundColor: "#DCE5E6",

    borderRadius: 10,

    overflow: "hidden",
  },

  progressFill: {
    width: "40%",
    height: "100%",

    backgroundColor: "#126A76",

    borderRadius: 10,
  },

  progressText: {
    minWidth: 65,

    color: "#58747A",

    fontSize: 19,
    fontWeight: "500",

    textAlign: "right",

    writingDirection: "rtl",
  },

  /* ================= HEADER ================= */

  header: {
    alignItems: "center",

    marginTop: 38,
    marginBottom: 25,
  },

  title: {
    color: "#0D1617",

    fontSize: 40,
    fontWeight: "800",

    textAlign: "center",

    writingDirection: "rtl",
  },

  question: {
    color: "#526D72",

    fontSize: 23,
    fontWeight: "400",

    marginTop: 7,

    textAlign: "center",

    writingDirection: "rtl",
  },

  subtitle: {
    color: "#91A8AC",

    fontSize: 18,
    fontWeight: "400",

    marginTop: 4,

    textAlign: "center",

    writingDirection: "rtl",

    lineHeight: 27,
  },

  /* ================= GOALS ================= */

  goalsContainer: {
    flexDirection: "row",

    flexWrap: "wrap",

    justifyContent: "space-between",

    rowGap: 18,
  },

  goalCard: {
    width: "48.2%",
    height: 345,

    backgroundColor: "#FFFFFF",

    borderRadius: 30,

    borderWidth: 3,
    borderColor: "#DCE5E6",

    alignItems: "center",

    paddingTop: 12,
    paddingHorizontal: 10,
    paddingBottom: 15,

    position: "relative",
  },

  selectedCard: {
    borderColor: "#126A76",
  },

  /* ================= CHECK ================= */

  selectionCircle: {
    position: "absolute",

    top: 15,
    right: 15,

    width: 40,
    height: 40,

    borderRadius: 20,

    backgroundColor: "#FFFFFF",

    borderWidth: 3,
    borderColor: "#DCE5E6",

    alignItems: "center",
    justifyContent: "center",

    zIndex: 5,
  },

  selectedCircle: {
    backgroundColor: "#126A76",
    borderColor: "#126A76",
  },

  checkMark: {
    color: "#FFFFFF",

    fontSize: 24,
    fontWeight: "700",

    marginTop: -2,
  },

  /* ================= IMAGE ================= */

  imageContainer: {
    width: "100%",
    height: 165,

    alignItems: "center",
    justifyContent: "center",

    marginTop: 5,
  },

  goalImage: {
    width: 135,
    height: 150,
  },

  /* ================= CARD TEXT ================= */

  cardTextContainer: {
    width: "100%",

    alignItems: "center",

    paddingHorizontal: 2,
  },

  goalTitle: {
    color: "#0B1415",

    fontSize: 23,
    fontWeight: "800",

    textAlign: "center",

    writingDirection: "rtl",

    lineHeight: 31,
  },

  goalDescription: {
    color: "#61777B",

    fontSize: 17,

    fontWeight: "400",

    textAlign: "center",

    writingDirection: "rtl",

    lineHeight: 25,

    marginTop: 5,
  },

  /* ================= BUTTON ================= */

  continueButton: {
    height: 82,

    width: "100%",

    backgroundColor: "#73AAB1",

    borderRadius: 28,

    marginTop: 18,

    flexDirection: "row",

    alignItems: "center",
    justifyContent: "center",

    gap: 15,
  },

  disabledButton: {
    opacity: 0.5,
  },

  continueText: {
    color: "#FFFFFF",

    fontSize: 27,
    fontWeight: "800",

    textAlign: "center",

    writingDirection: "rtl",
  },

  continueArrow: {
    color: "#FFFFFF",

    fontSize: 34,
    fontWeight: "300",

    marginTop: -2,
  },
});