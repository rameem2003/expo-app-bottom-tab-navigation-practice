import { createNativeBottomTabNavigator } from "@react-navigation/bottom-tabs/unstable";
import { NavigationContainer } from "@react-navigation/native";
import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";
import Home from "./screens/Home";
import About from "./screens/About";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
// import { Ionicons } from "@expo/vector-icons";

const BottomTab = createBottomTabNavigator();

export default function App() {
  return (
    <>
      <StatusBar />
      <NavigationContainer>
        <BottomTab.Navigator
          screenOptions={{
            tabBarStyle: {
              overflow: "hidden",
              backgroundColor: "#ff841079",
              padding: 0,
              paddingBottom: 0,
              // height: 80,
              // padding: 10,
              borderRadius: 50,
              marginBottom: 10,
              marginHorizontal: 20,
              alignItems: "center",
              justifyContent: "center",
              // flexDirection: "column",
            },
            // tabBarItemStyle: {
            //   display: "flex",
            //   justifyContent: "center",
            //   alignItems: "center",
            // },
            tabBarIconStyle: {
              marginTop: 10,
              // display: "flex",
              // justifyContent: "center",
              // alignItems: "center",
            },
            tabBarInactiveTintColor: "white",
            tabBarActiveTintColor: "white",
            headerShown: false,
            tabBarLabelStyle: { fontSize: 10 },
            tabBarActiveBackgroundColor: "#ff8410ff",
            tabBarInactiveBackgroundColor: "#ff841079",
            tabBarShowLabel: false,
            // tabBarItemStyle: {
            //   display: "flex",
            //   justifyContent: "center",
            //   alignItems: "center",
            // },
            // tabBarIconStyle: { display: "none" },

            // headerShown: false,
            // tabBarIcon: {
            //   type: "drawableResource",
            //   name: "sunny",
            // },
          }}
        >
          <BottomTab.Screen
            options={{
              tabBarLabel: "Home Screen",
              tabBarIcon: ({ focused, color, size }) => (
                <Ionicons name="home" size={size} color={color} />
              ),
            }}
            name="Home"
            component={Home}
          />
          <BottomTab.Screen
            options={{
              tabBarLabel: "About Screen",
              tabBarIcon: ({ focused, color, size }) => (
                <Ionicons name="information-circle" size={size} color={color} />
              ),
            }}
            name="About"
            component={About}
          />
        </BottomTab.Navigator>
      </NavigationContainer>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
