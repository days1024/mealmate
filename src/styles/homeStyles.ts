
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F7F8F4',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 24,
        paddingTop: 20,
    },
    logo: {
        fontSize: 27,
        fontWeight: '800',
        color: '#315C45',
    },
    subtitle: {
        fontSize: 12,
        color: '#829087',
        marginTop: 5,
    },
    headerIcon: {
        fontSize: 30,
    },
    welcome: {
        marginHorizontal: 20,
        marginTop: 32,
        marginBottom: 30,
        padding: 22,
        backgroundColor: '#E5EEE5',
        borderRadius: 20,
    },
    welcomeTitle: {
        fontSize: 21,
        fontWeight: 'bold',
        color: '#294B38',
    },
    welcomeText: {
        fontSize: 13,
        color: '#64776A',
        lineHeight: 21,
        marginTop: 10,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#283B30',
        marginHorizontal: 22,
        marginBottom: 14,
    },
    mealCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        marginHorizontal: 20,
        marginBottom: 12,
        padding: 16,
        borderRadius: 16,
    },
    mealEmoji: {
        fontSize: 34,
        marginRight: 16,
    },
    mealType: {
        fontSize: 10,
        fontWeight: 'bold',
        color: '#78927E',
        letterSpacing: 1.5,
    },
    mealName: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#304638',
        marginTop: 4,
    },
    mealDescription: {
        fontSize: 12,
        color: '#929A93',
        marginTop: 4,
    },
    aiButton: {
        backgroundColor: '#315C45',
        marginHorizontal: 20,
        marginTop: 12,
        marginBottom: 30,
        padding: 20,
        borderRadius: 16,
        alignItems: 'center',
    },
    aiButtonTitle: {
        color: '#FFFFFF',
        fontSize: 17,
        fontWeight: 'bold',
    },
    aiButtonText: {
        color: '#DCE9DF',
        fontSize: 12,
        marginTop: 7,
    },
    menuContainer: {
        flexDirection: 'row',
        marginHorizontal: 20,
        gap: 12,
    },
    menuCard: {
        flex: 1,
        backgroundColor: '#FFFFFF',
        padding: 16,
        borderRadius: 16,
    },
    menuEmoji: {
        fontSize: 28,
        marginBottom: 12,
    },
    menuTitle: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#304638',
    },
    menuDescription: {
        fontSize: 11,
        color: '#929A93',
        marginTop: 6,
    },
    footer: {
        alignItems: 'center',
        paddingVertical: 35,
    },
    footerText: {
        fontSize: 11,
        color: '#A0AAA2',
    },
});
