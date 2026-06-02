import { StyleSheet, Text, View } from 'react-native';

const ExploreScreen = () => {
    return (
        <View style={styles.container}>
            <Text style={styles.text}>Sample Explore Screen</Text>
        </View>
    );
};

export default ExploreScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fff',
    },
    text: {
        fontSize: 18,
        fontWeight: '600',
    },
});
