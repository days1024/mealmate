
import { useState } from 'react';
import {
    ScrollView,
    Text,
    View,
    Pressable,
    TextInput,
    Modal,
    KeyboardAvoidingView,
    Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { styles } from '../styles/ingredientStyles';

type Ingredient = {
    id: number;
    name: string;
    quantity: string;
    unit: string;
    expiryDate: string;
};

export default function IngredientsScreen() {
    const [ingredients, setIngredients] = useState<Ingredient[]>([
        {
            id: 1,
            name: '卵',
            quantity: '6',
            unit: '個',
            expiryDate: '1月5日',
        },
        {
            id: 2,
            name: '鶏むね肉',
            quantity: '300',
            unit: 'g',
            expiryDate: '1月2日',
        },
        {
            id: 3,
            name: '玉ねぎ',
            quantity: '2',
            unit: '個',
            expiryDate: '1月10日',
        },
    ]);

    const [modalVisible, setModalVisible] = useState(false);
    const [name, setName] = useState('');
    const [quantity, setQuantity] = useState('');
    const [unit, setUnit] = useState('個');
    const [expiryDate, setExpiryDate] = useState('');
    const [editingId, setEditingId] = useState<number | null>(null);

    // 食材を編集する
    const editIngredient = (item: Ingredient) => {
        setEditingId(item.id);
        setName(item.name);
        setQuantity(item.quantity);
        setUnit(item.unit);
        setExpiryDate(item.expiryDate);
        setModalVisible(true);
    };

    // 食材を削除する
    const deleteIngredient = () => {
        if (editingId === null) return;

        setIngredients((current) =>
            current.filter((item) => item.id !== editingId)
        );

        closeModal();
    };

    // フォームを閉じる
    const closeModal = () => {
        setModalVisible(false);
        setEditingId(null);
        setName('');
        setQuantity('');
        setUnit('個');
        setExpiryDate('');
    };

    const addIngredient = () => {
        if (!name.trim() || !quantity.trim()) {
            return;
        }

        const newIngredient: Ingredient = {
            id: Date.now(),
            name: name.trim(),
            quantity: quantity.trim(),
            unit: unit.trim() || '個',
            expiryDate: expiryDate.trim() || '未設定',
        };

        setIngredients((current) => [...current, newIngredient]);

        setName('');
        setQuantity('');
        setUnit('個');
        setExpiryDate('');
        setModalVisible(false);
    };

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView showsVerticalScrollIndicator={false}>
                <View style={styles.header}>
                    <Text style={styles.title}>食材管理</Text>
                    <Text style={styles.subtitle}>
                        冷蔵庫の中身を管理しよう
                    </Text>
                </View>

                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>🥕 食材</Text>
                    <Text style={styles.count}>
                        {ingredients.length} items
                    </Text>
                </View>

                {ingredients.map((item) => (
                    <Pressable
                        key={item.id}
                        style={styles.itemCard}
                        onPress={() => editIngredient(item)}
                    >
                        <View>
                            <Text style={styles.itemName}>{item.name}</Text>
                            <Text style={styles.itemInfo}>
                                賞味期限：{item.expiryDate}
                            </Text>
                        </View>
                        <Text style={styles.quantity}>
                            残り{item.quantity}{item.unit}
                        </Text>
                    </Pressable>
                ))}

                <Pressable
                    style={styles.addButton}
                    onPress={() => setModalVisible(true)}
                >
                    <Text style={styles.addButtonText}>＋ 食材を追加</Text>
                </Pressable>

                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>🧂 調味料</Text>
                    <Text style={styles.count}>3 items</Text>
                </View>

                <View style={styles.itemCard}>
                    <View>
                        <Text style={styles.itemName}>醤油</Text>
                        <Text style={styles.itemInfo}>保管場所：キッチン</Text>
                    </View>
                    <Text style={styles.quantity}>多い</Text>
                </View>

                <View style={styles.itemCard}>
                    <View>
                        <Text style={styles.itemName}>みりん</Text>
                        <Text style={styles.itemInfo}>保管場所：キッチン</Text>
                    </View>
                    <Text style={styles.quantity}>普通</Text>
                </View>

                <View style={styles.itemCard}>
                    <View>
                        <Text style={styles.itemName}>塩</Text>
                        <Text style={styles.itemInfo}>保管場所：キッチン</Text>
                    </View>
                    <Text style={styles.quantity}>少ない</Text>
                </View>

                <Pressable style={styles.addButton}>
                    <Text style={styles.addButtonText}>＋ 調味料を追加</Text>
                </Pressable>
            </ScrollView>


            <Modal
                visible={modalVisible}
                animationType="slide"
                transparent
                onRequestClose={() => setModalVisible(false)}
            >
                <KeyboardAvoidingView
                    style={styles.modalOverlay}
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                >
                    <ScrollView
                        keyboardShouldPersistTaps="handled"
                        contentContainerStyle={{ flexGrow: 1, justifyContent: 'center' }}
                    >
                        <View style={styles.modalContent}>
                            <Text style={styles.modalTitle}>
                                {editingId !== null ? '食材を編集' : '食材を追加'}
                            </Text>

                            <Text style={styles.inputLabel}>食材名</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="例：にんじん"
                                value={name}
                                onChangeText={setName}
                            />

                            <Text style={styles.inputLabel}>数量</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="例：3"
                                value={quantity}
                                onChangeText={setQuantity}
                                keyboardType="decimal-pad"
                            />

                            <Text style={styles.inputLabel}>単位</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="例：個、g、本"
                                value={unit}
                                onChangeText={setUnit}
                            />

                            <Text style={styles.inputLabel}>賞味期限</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="例：1月15日"
                                value={expiryDate}
                                onChangeText={setExpiryDate}
                            />

                            <Pressable
                                style={styles.saveButton}
                                onPress={addIngredient}
                            >
                                <Text style={styles.saveButtonText}>
                                    {editingId !== null ? '変更を保存' : '登録する'}
                                </Text>
                            </Pressable>

                            {editingId !== null && (
                                <Pressable
                                    style={styles.cancelButton}
                                    onPress={deleteIngredient}
                                >
                                    <Text style={{ color: '#D9534F', fontWeight: 'bold' }}>
                                        この食材を削除
                                    </Text>
                                </Pressable>
                            )}

                            <Pressable
                                onPress={closeModal}
                                style={styles.cancelButton}
                            >
                                <Text style={styles.cancelButtonText}>キャンセル</Text>
                            </Pressable>
                        </View>
                    </ScrollView>
                </KeyboardAvoidingView>
            </Modal>

        </SafeAreaView>
    );
}
