import { useRouter } from 'expo-router';
import { ScrollView, Text, View, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { styles } from '../styles/homeStyles';

export default function HomeScreen() {
  const router = useRouter();
  return (

    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View>
            <Text style={styles.logo}>MealMate</Text>
            <Text style={styles.subtitle}>
              毎日の食事を、もっとスマートに。
            </Text>
          </View>
          <Text style={styles.headerIcon}>🍃</Text>
        </View>

        <View style={styles.welcome}>
          <Text style={styles.welcomeTitle}>
            今日の食事、どうする？
          </Text>
          <Text style={styles.welcomeText}>
            冷蔵庫の食材から、AIがぴったりの献立を提案します。
          </Text>
        </View>

        <Text style={styles.sectionTitle}>今日の献立</Text>

        <View style={styles.mealCard}>
          <Text style={styles.mealEmoji}>🍚</Text>
          <View>
            <Text style={styles.mealType}>LUNCH</Text>
            <Text style={styles.mealName}>昼食の献立</Text>
            <Text style={styles.mealDescription}>
              まだ献立がありません
            </Text>
          </View>
        </View>

        <View style={styles.mealCard}>
          <Text style={styles.mealEmoji}>🍽️</Text>
          <View>
            <Text style={styles.mealType}>DINNER</Text>
            <Text style={styles.mealName}>夕食の献立</Text>
            <Text style={styles.mealDescription}>
              AIに献立を考えてもらおう
            </Text>
          </View>
        </View>

        <Pressable style={styles.aiButton}>
          <Text style={styles.aiButtonTitle}>
            ✨ AIで献立を作成
          </Text>
          <Text style={styles.aiButtonText}>
            冷蔵庫の食材から献立を提案
          </Text>
        </Pressable>

        <Text style={styles.sectionTitle}>便利な機能</Text>

        <View style={styles.menuContainer}>
          <Pressable
            style={styles.menuCard}
            onPress={() => router.push('/ingredients')}
          >
            <Text style={styles.menuEmoji}>🥕</Text>
            <Text style={styles.menuTitle}>食材管理</Text>
            <Text style={styles.menuDescription}>
              冷蔵庫の中身を管理
            </Text>
          </Pressable>

          <View style={styles.menuCard}>
            <Text style={styles.menuEmoji}>🛒</Text>
            <Text style={styles.menuTitle}>買い物リスト</Text>
            <Text style={styles.menuDescription}>
              必要な食材をチェック
            </Text>
          </View>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            MealMate · Your smart meal partner
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
