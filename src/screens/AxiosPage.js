import { View, Text } from 'react-native';
import React, { useEffect } from 'react';
import axios from 'axios';
import { FlatList } from 'react-native/types_generated/index';
import CompanyCard from '../component/CompanyCard'

export default function AxiosPage() {
  useEffect(() => {
    axios
      .get('https://student-api.acpt.lk/api/companies')
      .then(function (response) {

        console.log(response.data);
      })
      .catch(function (error) {

        console.log(error);
      });
  }, []);

  return (
    <View>
      <Text>AxiosPage</Text>
      <FlatList
        data = {data}
        renderItem = {({item})=><CompanyCard title={item.company}/>}
        keyExtractor={item=>item.title}
      />
    </View>
  );
}
