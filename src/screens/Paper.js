import { StyleSheet, View } from 'react-native';
import React from 'react';
import { Avatar, Button, Card, Text,Icon, MD3Colors } from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';

const LeftContent = props => <Avatar.Icon {...props} icon="folder" />;

export default function Paper() {
  return (
    <SafeAreaProvider>
      <View style={styles.container}>
        <Button
          icon="camera"
          mode="contained"
          onPress={() => console.log('Pressed')}
        >
          Press me
        </Button>
        <Card>
          <Card.Title
            title="Card Title"
            subtitle="Card Subtitle"
            left={LeftContent}
          />
          <Card.Content>
            <Text variant="titleLarge">Card title</Text>
            <Text variant="bodyMedium">Card content</Text>
          </Card.Content>
          <Card.Cover source={{ uri: 'https://picsum.photos/700' }} />
          <Card.Actions>
            <Button>Cancel</Button>
            <Button>Ok</Button>
          </Card.Actions>
        </Card>
        <Icon source="camera" color={MD3Colors.error50} size={20} />
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    margin: 20,
  },
});
