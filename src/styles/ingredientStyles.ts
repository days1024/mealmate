
import { StyleSheet } from 'react-native';


export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F7F8F5',
        paddingHorizontal: 20,
    },
    header: {
        marginTop: 20,
        marginBottom: 30,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#24352B',
    },
    subtitle: {
        fontSize: 14,
        color: '#879188',
        marginTop: 6,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 15,
        marginBottom: 12,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#24352B',
    },
    count: {
        fontSize: 12,
        color: '#879188',
    },
    itemCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 14,
        padding: 16,
        marginBottom: 10,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    itemName: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#26372D',
    },
    itemInfo: {
        fontSize: 12,
        color: '#929A93',
        marginTop: 5,
    },
    quantity: {
        fontSize: 13,
        fontWeight: 'bold',
        color: '#64866D',
    },
    addButton: {
        borderWidth: 1,
        borderColor: '#A8BBAA',
        borderStyle: 'dashed',
        borderRadius: 12,
        padding: 14,
        alignItems: 'center',
        marginBottom: 20,
    },
    addButtonText: {
        color: '#64866D',
        fontSize: 14,
        fontWeight: 'bold',
    },

    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.45)',
        justifyContent: 'center',
        padding: 20,
    },
    modalContent: {
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        padding: 24,
    },
    modalTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#24352B',
        marginBottom: 20,
    },
    inputLabel: {
        fontSize: 13,
        fontWeight: 'bold',
        color: '#526257',
        marginBottom: 6,
    },
    input: {
        backgroundColor: '#F7F8F5',
        borderRadius: 10,
        padding: 13,
        marginBottom: 14,
        fontSize: 15,
    },
    saveButton: {
        backgroundColor: '#64866D',
        borderRadius: 12,
        padding: 15,
        alignItems: 'center',
        marginTop: 8,
    },
    saveButtonText: {
        color: '#FFFFFF',
        fontSize: 15,
        fontWeight: 'bold',
    },
    cancelButton: {
        padding: 12,
        alignItems: 'center',
    },
    cancelButtonText: {
        color: '#879188',
        fontSize: 14,
    },

});
