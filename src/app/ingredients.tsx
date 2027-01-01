
import { useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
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

type Seasoning = {
    id: number;
    name: string;
    amount: string;
    location: string;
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
    // 調味料一覧
    const [seasonings, setSeasonings] = useState<Seasoning[]>([
        {
            id: 1,
            name: '醤油',
            amount: '多い',
            location: 'キッチン',
            expiryDate: '2027年6月',
        },
        {
            id: 2,
            name: 'みりん',
            amount: '普通',
            location: 'キッチン',
            expiryDate: '2027年3月',
        },
        {
            id: 3,
            name: '塩',
            amount: '少ない',
            location: 'キッチン',
            expiryDate: '2028年1月',
        },
    ]);
    const [isLoaded, setIsLoaded] = useState(false);
    // 調味料フォーム
    const [seasoningModalVisible, setSeasoningModalVisible] = useState(false);
    const [seasoningName, setSeasoningName] = useState('');
    const [seasoningAmount, setSeasoningAmount] = useState('普通');
    const [seasoningLocation, setSeasoningLocation] = useState('キッチン');
    const [seasoningExpiryDate, setSeasoningExpiryDate] = useState('');
    const [editingSeasoningId, setEditingSeasoningId] = useState<number | null>(null);
    
    // 保存されている食材・調味料を読み込む
    useEffect(() => {
        const loadData = async () => {
            try {
                const savedIngredients =
                    await AsyncStorage.getItem('ingredients');

                const savedSeasonings =
                    await AsyncStorage.getItem('seasonings');

                if (savedIngredients !== null) {
                    setIngredients(JSON.parse(savedIngredients));
                }

                if (savedSeasonings !== null) {
                    setSeasonings(JSON.parse(savedSeasonings));
                }
            } catch (error) {
                console.error('データの読み込みに失敗しました', error);
            } finally {
                setIsLoaded(true);
            }
        };

        loadData();
    }, []);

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

        if (editingId !== null) {
            // 既存の食材を編集
            setIngredients((current) =>
                current.map((item) =>
                    item.id === editingId
                        ? {
                            ...item,
                            name: name.trim(),
                            quantity: quantity.trim(),
                            unit: unit.trim() || '個',
                            expiryDate: expiryDate.trim() || '未設定',
                        }
                        : item
                )
            );
        } else {
            // 新しい食材を追加
            const newIngredient: Ingredient = {
                id: Date.now(),
                name: name.trim(),
                quantity: quantity.trim(),
                unit: unit.trim() || '個',
                expiryDate: expiryDate.trim() || '未設定',
            };

            setIngredients((current) => [...current, newIngredient]);
        }

        closeModal();
    };

    // 調味料を追加・編集する
    const saveSeasoning = () => {
        if (!seasoningName.trim()) {
            return;
        }

        if (editingSeasoningId !== null) {
            setSeasonings((current) =>
                current.map((item) =>
                    item.id === editingSeasoningId
                        ? {
                            ...item,
                            name: seasoningName.trim(),
                            amount: seasoningAmount,
                            location: seasoningLocation.trim(),
                            expiryDate: seasoningExpiryDate.trim() || '未設定',
                        }
                        : item
                )
            );
        } else {
            const newSeasoning: Seasoning = {
                id: Date.now(),
                name: seasoningName.trim(),
                amount: seasoningAmount,
                location: seasoningLocation.trim(),
                expiryDate: seasoningExpiryDate.trim() || '未設定',
            };

            setSeasonings((current) => [...current, newSeasoning]);
        }

        closeSeasoningModal();
    };

    // 調味料を編集する
    const editSeasoning = (item: Seasoning) => {
        setEditingSeasoningId(item.id);
        setSeasoningName(item.name);
        setSeasoningAmount(item.amount);
        setSeasoningLocation(item.location);
        setSeasoningExpiryDate(item.expiryDate);
        setSeasoningModalVisible(true);
    };

    // 調味料を削除する
    const deleteSeasoning = () => {
        if (editingSeasoningId === null) return;

        setSeasonings((current) =>
            current.filter((item) => item.id !== editingSeasoningId)
        );

        closeSeasoningModal();
    };

    // 調味料フォームを閉じる
    const closeSeasoningModal = () => {
        setSeasoningModalVisible(false);
        setEditingSeasoningId(null);
        setSeasoningName('');
        setSeasoningAmount('普通');
        setSeasoningLocation('キッチン');
        setSeasoningExpiryDate('');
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
                    onPress={() => {
                        setEditingId(null);
                        setName('');
                        setQuantity('');
                        setUnit('個');
                        setExpiryDate('');
                        setModalVisible(true);
                    }}
                >
                    <Text style={styles.addButtonText}>＋ 食材を追加</Text>
                </Pressable>


                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>🧂 調味料</Text>
                    <Text style={styles.count}>
                        {seasonings.length} items
                    </Text>
                </View>

                {seasonings.map((item) => (
                    <Pressable
                        key={item.id}
                        style={styles.itemCard}
                        onPress={() => editSeasoning(item)}
                    >
                        <View>
                            <Text style={styles.itemName}>{item.name}</Text>
                            <Text style={styles.itemInfo}>
                                保管場所：{item.location}
                            </Text>
                            <Text style={styles.itemInfo}>
                                賞味期限：{item.expiryDate}
                            </Text>
                        </View>

                        <Text style={styles.quantity}>
                            {item.amount}
                        </Text>
                    </Pressable>
                ))}

                <Pressable
                    style={styles.addButton}
                    onPress={() => {
                        setEditingSeasoningId(null);
                        setSeasoningName('');
                        setSeasoningAmount('普通');
                        setSeasoningLocation('キッチン');
                        setSeasoningExpiryDate('');
                        setSeasoningModalVisible(true);
                    }}
                >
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


            <Modal
                visible={seasoningModalVisible}
                animationType="slide"
                transparent
                onRequestClose={closeSeasoningModal}
            >
                <KeyboardAvoidingView
                    style={styles.modalOverlay}
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                >
                    <ScrollView
                        keyboardShouldPersistTaps="handled"
                        contentContainerStyle={{
                            flexGrow: 1,
                            justifyContent: 'center',
                        }}
                    >
                        <View style={styles.modalContent}>
                            <Text style={styles.modalTitle}>
                                {editingSeasoningId !== null
                                    ? '調味料を編集'
                                    : '調味料を追加'}
                            </Text>

                            <Text style={styles.inputLabel}>調味料名</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="例：醤油"
                                value={seasoningName}
                                onChangeText={setSeasoningName}
                            />

                            <Text style={styles.inputLabel}>残量</Text>
                            <View style={{ flexDirection: 'row', gap: 10 }}>
                                {['多い', '普通', '少ない'].map((amount) => (
                                    <Pressable
                                        key={amount}
                                        onPress={() => setSeasoningAmount(amount)}
                                        style={{
                                            flex: 1,
                                            padding: 12,
                                            borderRadius: 10,
                                            alignItems: 'center',
                                            backgroundColor:
                                                seasoningAmount === amount
                                                    ? '#DDF2E5'
                                                    : '#F0F0F0',
                                        }}
                                    >
                                        <Text>{amount}</Text>
                                    </Pressable>
                                ))}
                            </View>

                            <Text style={styles.inputLabel}>保管場所</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="例：キッチン"
                                value={seasoningLocation}
                                onChangeText={setSeasoningLocation}
                            />

                            <Text style={styles.inputLabel}>賞味期限</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="例：2027年6月"
                                value={seasoningExpiryDate}
                                onChangeText={setSeasoningExpiryDate}
                            />

                            <Pressable
                                style={styles.saveButton}
                                onPress={saveSeasoning}
                            >
                                <Text style={styles.saveButtonText}>
                                    {editingSeasoningId !== null
                                        ? '変更を保存'
                                        : '登録する'}
                                </Text>
                            </Pressable>

                            {editingSeasoningId !== null && (
                                <Pressable
                                    style={styles.cancelButton}
                                    onPress={deleteSeasoning}
                                >
                                    <Text style={{ color: '#D9534F', fontWeight: 'bold' }}>
                                        この調味料を削除
                                    </Text>
                                </Pressable>
                            )}

                            <Pressable
                                onPress={closeSeasoningModal}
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
