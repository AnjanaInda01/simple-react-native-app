import { View, Text } from 'react-native';
import React, { useState } from 'react';
import { Card, IconButton, MD3Colors } from 'react-native-paper';

export default function CompanyCard({ title }) {
  const [view, setView] = useState(false);
  return (
    <View>
      <Card>
        <View>
          <Text style={{ width: 250 }} variant="titleLarge">
            {title}
          </Text>
          <IconButton icon={view ? 'arrow-up' : 'arrow-down'} iconColor={MD3Colors.error50} size={20} onPress={()=>setView(!view)} />
        </View>
        {
          view &&
          <Card.Content>
            <Text>Department</Text>
          </Card.Content>
        }
      </Card>
    </View>
  );
}
