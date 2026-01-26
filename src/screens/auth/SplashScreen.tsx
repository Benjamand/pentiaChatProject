import React from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';


export default function SplashScreen() {
    return (
        <View style={styles.container}>
            {/* You can add your logo here */}
            <Text style={styles.title}>Pentia Chat</Text>
            <ActivityIndicator size="large" color="#007AFF" />
        </View>
    );
}


const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fff', // or dark mode variant
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        marginBottom: 20,
    },
});