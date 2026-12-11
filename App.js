import React from 'react';

import Cart from './src/screens/cart/cart';
import Stores from './src/screens/stores/stores';
import Search from './src/screens/search/search';
import { AppNavigator } from './src/navigation/appNavigator/appNavigator';

import ResturantMenu from './src/screens/resturantMenu/resturantMenu';

export default function App() {
  return <AppNavigator />;
}
