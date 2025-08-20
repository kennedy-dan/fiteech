import { Tabs, useRouter } from "expo-router";
import AntDesign from "@expo/vector-icons/AntDesign";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";

const TabsLayout = () => {
  const router = useRouter();
  return (
    <Tabs>
      <Tabs.Screen
        name="(home)"
        options={{
          title: "Home",
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <>
              {focused ? (
                <MaterialCommunityIcons name="home" size={24} color="blue" />
              ) : (
                <AntDesign name="home" size={24} color="black" />
              )}
            </>
          ),
        }}
      />
      <Tabs.Screen
        name="loan"
        options={{
          title: "Loan",
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <>
              {focused ? (
                <MaterialIcons name="monetization-on" size={24} color="blue" />
              ) : (
                <MaterialIcons name="monetization-on" size={24} color="black" />
              )}
            </>
          ),
        }}
      />
      <Tabs.Screen
        name="transaction"
        options={{
          title: "Transaction",
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <>
              {focused ? (
                <FontAwesome name="bar-chart-o" size={24} color="blue" />
              ) : (
                <FontAwesome name="bar-chart-o" size={24} color="black" />
              )}
            </>
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <>
              {focused ? (
                <FontAwesome5 name="user-circle" size={24} color="blue" />
              ) : (
                <FontAwesome5 name="user-circle" size={24} color="black" />
              )}
            </>
          ),
        }}
      />

    </Tabs>
  );
};

export default TabsLayout;
