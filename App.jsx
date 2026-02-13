import React, { useEffect } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import BLE from "./src/functionality/BLE"
import Loading from "./src/pages/Loading";
import SignIn from "./src/pages/SignIn";
import CreateAccount from "./src/pages/CreateAccount";
import Login from "./src/pages/Login";

const Root = createNativeStackNavigator();
const App = createNativeStackNavigator();

function AppStack({ route }) {
  const initialRoute = route?.params?.initialRoute ?? "SignIn";

  return (
    <App.Navigator screenOptions={{ headerShown: false }}>
      <App.Screen name="SignIn" component={SignIn} />
      <App.Screen name="CreateAccount" component={CreateAccount} />
      <App.Screen name="Login" component={Login} />
    </App.Navigator>
  );
}

export default function AppRoot() {

  BLE.BleInit()

  return (
    <NavigationContainer>
      <Root.Navigator screenOptions={{ headerShown: false }}>
        <Root.Screen name="Loading" component={Loading} initialParams={{ navigateTo: 'SignIn'}} />
        <Root.Screen
          name="App"
          component={AppStack}
          options={{ animation: "fade" }}
        />
      </Root.Navigator>
    </NavigationContainer>
  );
}
