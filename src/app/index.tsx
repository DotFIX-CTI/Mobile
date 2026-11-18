import { View } from 'react-native';
import { Redirect } from 'expo-router';


import Header from '@/components/Header';
import { Brand } from '@/constants/theme';

export default function Index() {
  return <Redirect href="/agenda" />;
}