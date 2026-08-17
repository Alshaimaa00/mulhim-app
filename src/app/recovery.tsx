import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import {
    Image,
    Pressable,
    SafeAreaView,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    View,
    useWindowDimensions,
} from 'react-native';

const SPORTS = [
  {
    id: 'sports_injury',
    title: 'إصابة رياضية',
    image: require('../../assets/images/sports_injury.png'),
  },
  {
    id: 'injury_joints',
    title: 'إصابة في\nالمفاصل',
    image: require('../../assets/images/injury_joints.png'),
  },
  {
    id: 'injury_muscle',
    title: 'إصابة عضلية',
    image: require('../../assets/images/injury_muscle.png'),
  },
  {
    id: 'other',
    title: 'شيء آخر',
    image: require('../../assets/images/other.png'),
  },
  {
    id: 'physical_effort',
    title: 'إجهاد أو إرهاق\nبدني',
    image: require('../../assets/images/physical_effort.png'),
  },
  {
    id: 'surgery',
    title: 'عملية جراحية',
    image: require('../../assets/images/surgery.png'),
  },
];

const HEALTH = [
  {
    id: 'unsure',
    title: 'غير متأكد',
    image: require('../../assets/images/status_unsure.png'),
  },
  {
    id: 'training',
    title: 'رجعت للتمرين\nوأبي أرجع تدريجياً',
    image: require('../../assets/images/status_training.png'),
  },
  {
    id: 'tired',
    title: 'ما أقدر أتمرن\nحالياً',
    image: require('../../assets/images/status_tired.png'),
  },
  {
    id: 'improving',
    title: 'أقدر أتمرن\nلكن بحدود',
    image: require('../../assets/images/status_improving.png'),
  },
  {
    id: 'good',
    title: 'أتعافى بشكل\nجيد',
    image: require('../../assets/images/status_good.png'),
  },
];

const GOAL_OPTIONS = [
  {
    id: 'goal_sleep',
    title: 'تحسين\nالنوم',
    image: require('../../assets/images/goal_sleep.png'),
  },
  {
    id: 'goal_effort',
    title: 'تقليل\nالإجهاد',
    image: require('../../assets/images/goal_effort.png'),
  },
  {
    id: 'goal_activity',
    title: 'استعادة\nالنشاط',
    image: require('../../assets/images/goal_activity.png'),
  },
  {
    id: 'goal_return_train',
    title: 'العودة\nللتمرين',
    image: require('../../assets/images/goal_return_training.png'),
  },
  {
    id: 'goal_prevention',
    title: 'الوقاية من\nتكرار الإصابة',
    image: require('../../assets/images/goal_prevention.png'),
  },
];
export default function RecoveryScreen() {
  const { width } = useWindowDimensions();

  // نخلي الواجهة Mobile حتى لو فتحتها على Safari أو شاشة كبيرة
  const screenWidth = Math.min(width, 390);

  const [selectedInjury, setSelectedInjury] = useState<string | null>(null);
  const [selectedHealth, setSelectedHealth] = useState<string | null>(null);
  const [selectedGoal, setSelectedGoal] = useState<string | null>(null);

  const scale = screenWidth / 390;

  const selectOption = (
    type: 'injury' | 'health' | 'goal',
    id: string
  ) => {
    if (type === 'injury') {
      setSelectedInjury(id);
    }

    if (type === 'health') {
      setSelectedHealth(id);
    }

    if (type === 'goal') {
      setSelectedGoal(id);
    }
  };

  const getSelected = (
    type: 'injury' | 'health' | 'goal'
  ) => {
    if (type === 'injury') return selectedInjury;
    if (type === 'health') return selectedHealth;
    return selectedGoal;
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#F8FAFA"
      />

      <View style={[styles.mobileContainer, { width: screenWidth }]}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[
            styles.scrollContent,
            {
              paddingHorizontal: 18 * scale,
            },
          ]}
        >
          {/* Header */}
          <View style={styles.header}>
            <Pressable style={styles.backButton}>
              <Text style={styles.backArrow}>→</Text>
            </Pressable>

            <View style={styles.progressContainer}>
              <View style={styles.progressBackground}>
                <View style={styles.progress} />
              </View>

              <Text style={styles.progressText}>1 من 3</Text>
            </View>
          </View>

          {/* Page title */}
          <View style={styles.pageTitle}>
            <Text style={styles.mainTitle}>
              الاستشفاء والتعافي
            </Text>

            <Text style={styles.mainSubtitle}>
              ساعدنا نفهم حالتك عشان نرشح لك
              {'\n'}
              خطة مناسبة لاستشفائك.
            </Text>
          </View>

          {/* ========================= */}
          {/* 1 - INJURY */}
          {/* ========================= */}

          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <View style={styles.sectionIcon}>
                <Ionicons
                  name="bandage-outline"
                  size={25}
                  color="#367C83"
                />
              </View>

              <View style={styles.sectionTitleContainer}>
                <Text style={styles.sectionTitle}>
                  1. إيش الإصابة؟
                </Text>

                <Text style={styles.sectionSubtitle}>
                  ومن إيش قاعد يتعافى؟
                </Text>
              </View>
            </View>

            <View style={styles.injuryGrid}>
              {SPORTS.map((item) => {
                const selected =
                  selectedInjury === item.id;

                return (
                  <OptionCard
                    key={item.id}
                    item={item}
                    selected={selected}
                    onPress={() =>
                      selectOption('injury', item.id)
                    }
                    type="injury"
                  />
                );
              })}
            </View>

            {/* Wide option */}
            <Pressable
              onPress={() =>
                selectOption('injury', 'recovery')
              }
              style={[
                styles.wideCard,
                selectedInjury === 'recovery' &&
                  styles.selectedWideCard,
              ]}
            >
              <View
                style={[
                  styles.radio,
                  selectedInjury === 'recovery' &&
                    styles.radioSelected,
                ]}
              >
                {selectedInjury === 'recovery' && (
                  <View style={styles.radioDot} />
                )}
              </View>

              <Image
                source={require('../../assets/images/recovery_focus.png')}
                resizeMode="contain"
                style={styles.wideImage}
              />

              <Text style={styles.wideText}>
                ما عندي إصابة، أبي أركز على
                {'\n'}
                التعافي والاستشفاء
              </Text>
            </Pressable>
          </View>

          {/* ========================= */}
          {/* 2 - HEALTH */}
          {/* ========================= */}

          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <View style={styles.sectionIcon}>
                <Ionicons
                  name="heart-outline"
                  size={26}
                  color="#367C83"
                />
              </View>

              <View style={styles.sectionTitleContainer}>
                <Text style={styles.sectionTitle}>
                  2. وش وضعك الصحي الحالي؟
                </Text>
              </View>
            </View>

            <View style={styles.fiveGrid}>
              {HEALTH.map((item) => {
                const selected =
                  selectedHealth === item.id;

                return (
                  <OptionCard
                    key={item.id}
                    item={item}
                    selected={selected}
                    onPress={() =>
                      selectOption('health', item.id)
                    }
                    type="health"
                  />
                );
              })}
            </View>
          </View>

          {/* ========================= */}
          {/* 3 - GOALS */}
          {/* ========================= */}

          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <View style={styles.sectionIcon}>
                <Ionicons
                  name="radio-button-on-outline"
                  size={26}
                  color="#367C83"
                />
              </View>

              <View style={styles.sectionTitleContainer}>
                <Text style={styles.sectionTitle}>
                  3. وش هدفك من الاستشفاء؟
                </Text>
              </View>
            </View>

            <View style={styles.fiveGrid}>
              {GOAL_OPTIONS.map((item) => {
                const selected =
                  selectedGoal === item.id;

                return (
                  <OptionCard
                    key={item.id}
                    item={item}
                    selected={selected}
                    onPress={() =>
                      selectOption('goal', item.id)
                    }
                    type="goal"
                  />
                );
              })}
            </View>
          </View>

          {/* Continue */}
          <Pressable style={styles.continueButton}>
            <Text style={styles.continueText}>
              التالي
            </Text>

            <Text style={styles.continueArrow}>
              ←
            </Text>
          </Pressable>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

/* ================================= */
/* OPTION CARD                       */
/* ================================= */

function OptionCard({
  item,
  selected,
  onPress,
  type,
}: {
  item: {
    id: string;
    title: string;
    image: any;
  };
  selected: boolean;
  onPress: () => void;
  type: 'injury' | 'health' | 'goal';
}) {
  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.optionCard,
        type === 'injury' && styles.injuryCard,
        type === 'health' && styles.healthCard,
        type === 'goal' && styles.goalCard,
        selected && styles.optionSelected,
      ]}
    >
      {/* Radio */}
      <View
        style={[
          styles.radio,
          selected && styles.radioSelected,
        ]}
      >
        {selected && (
          <View style={styles.radioDot} />
        )}
      </View>

      {/* Image */}
      <Image
        source={item.image}
        resizeMode="contain"
        style={[
          styles.optionImage,
          type === 'injury' && styles.injuryImage,
          type === 'health' && styles.healthImage,
          type === 'goal' && styles.goalImage,
        ]}
      />

      {/* Text */}
      <Text
        style={[
          styles.optionText,
          type === 'injury' && styles.injuryText,
          type === 'health' && styles.healthText,
          type === 'goal' && styles.goalText,
        ]}
        numberOfLines={3}
        adjustsFontSizeToFit
        minimumFontScale={0.75}
      >
        {item.title}
      </Text>
    </Pressable>
  );
}

/* ================================= */
/* STYLES                            */
/* ================================= */

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#F8FAFA',
  },

  mobileContainer: {
    flex: 1,
    alignSelf: 'center',
    backgroundColor: '#F8FAFA',
  },

  scrollContent: {
    paddingTop: 12,
    paddingBottom: 28,
  },

  /* Header */

  header: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 22,
  },

  backButton: {
    width: 52,
    height: 52,
    borderRadius: 26,
    borderWidth: 1,
    borderColor: '#DCE5E5',
    backgroundColor: '#F1F6F6',
    alignItems: 'center',
    justifyContent: 'center',
  },

  backArrow: {
    fontSize: 30,
    color: '#123C43',
    marginTop: -2,
  },

  progressContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 14,
  },

  progressBackground: {
    flex: 1,
    height: 8,
    borderRadius: 8,
    backgroundColor: '#DCE5E5',
    overflow: 'hidden',
  },

  progress: {
    width: '33%',
    height: '100%',
    borderRadius: 8,
    backgroundColor: '#176773',
  },

  progressText: {
    width: 58,
    marginLeft: 10,
    textAlign: 'right',
    fontSize: 16,
    fontWeight: '600',
    color: '#698287',
  },

  /* Page title */

  pageTitle: {
    alignItems: 'center',
    marginBottom: 20,
  },

  mainTitle: {
    color: '#0B2429',
    fontSize: 29,
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: 7,
  },

  mainSubtitle: {
    color: '#80969A',
    fontSize: 16,
    lineHeight: 25,
    fontWeight: '500',
    textAlign: 'center',
  },

  /* Section */

  section: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#DCE5E5',
    borderRadius: 24,
    padding: 12,
    marginBottom: 16,
  },

  sectionHeader: {
    minHeight: 64,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },

  sectionIcon: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#EDF5F5',
    alignItems: 'center',
    justifyContent: 'center',
  },

  sectionTitleContainer: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 4,
  },

  sectionTitle: {
    color: '#0C252B',
    fontSize: 21,
    fontWeight: '800',
    textAlign: 'center',
  },

  sectionSubtitle: {
    color: '#789094',
    fontSize: 15,
    marginTop: 3,
    textAlign: 'center',
  },

  /* Injury 3 columns */

  injuryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    direction: 'ltr',
    rowGap: 10,
  },

  /* Health + Goals 5 columns */

  fiveGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    direction: 'ltr',
  },

  /* Cards */

  optionCard: {
    position: 'relative',
    borderWidth: 1.3,
    borderColor: '#DCE5E5',
    backgroundColor: '#FFFFFF',
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'flex-start',
    overflow: 'hidden',
  },

  injuryCard: {
    width: '31.7%',
    height: 124,
    paddingTop: 10,
  },

  healthCard: {
    width: '18.7%',
    height: 143,
    paddingTop: 10,
  },

  goalCard: {
    width: '18.7%',
    height: 143,
    paddingTop: 10,
  },

  optionSelected: {
    borderWidth: 2,
    borderColor: '#287983',
    backgroundColor: '#FBFEFE',
  },

  /* Radio */

  radio: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1.8,
    borderColor: '#D4DFE0',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 5,
  },

  radioSelected: {
    borderColor: '#287983',
    backgroundColor: '#287983',
  },

  radioDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: '#FFFFFF',
  },

  /* Images */

  optionImage: {
    width: 72,
    height: 68,
    marginTop: 4,
    marginBottom: 2,
  },

  injuryImage: {
    width: 72,
    height: 68,
  },

  healthImage: {
    width: 58,
    height: 65,
    marginTop: 5,
  },

  goalImage: {
    width: 58,
    height: 65,
    marginTop: 5,
  },

  /* Text */

  optionText: {
    color: '#10272C',
    textAlign: 'center',
    fontWeight: '700',
    includeFontPadding: false,
  },

  injuryText: {
    fontSize: 15,
    lineHeight: 19,
    minHeight: 38,
    paddingHorizontal: 4,
  },

  healthText: {
    fontSize: 11,
    lineHeight: 15,
    paddingHorizontal: 2,
    flex: 1,
    textAlignVertical: 'center',
  },

  goalText: {
    fontSize: 11,
    lineHeight: 15,
    paddingHorizontal: 2,
    flex: 1,
    textAlignVertical: 'center',
  },

  /* Wide card */

  wideCard: {
    width: '100%',
    minHeight: 82,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#DCE5E5',
    marginTop: 10,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    position: 'relative',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 38,
  },

  selectedWideCard: {
    borderWidth: 2,
    borderColor: '#287983',
  },

  wideImage: {
    width: 64,
    height: 64,
    marginRight: 12,
  },

  wideText: {
    flex: 1,
    color: '#173136',
    fontSize: 15,
    lineHeight: 22,
    fontWeight: '700',
    textAlign: 'center',
  },

  /* Continue */

  continueButton: {
    height: 78,
    width: '100%',
    borderRadius: 22,
    backgroundColor: '#69A7AD',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    marginTop: 2,
  },

  continueText: {
    color: '#FFFFFF',
    fontSize: 23,
    fontWeight: '800',
  },

  continueArrow: {
    color: '#FFFFFF',
    fontSize: 29,
    marginLeft: 18,
  },
});