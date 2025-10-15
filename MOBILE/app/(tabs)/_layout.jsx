import {Redirect,Tabs} from 'expo-router';
import {Ionicons} from "@expo/vector-icons";
import {useAuth} from "@clerk/clerk-expo"; 
import {COLORS} from "../../constants/colors";
const TabsLayout = () => {
  const {isSignedIn,isLoaded} =useAuth();

  if(!isLoaded) return null;

  if(!isSignedIn) return <Redirect href={"/(auth)/sign-in"}/>;
  return( 
  <Tabs 
  screenOptions={{
    headerShown:false,
    tabBarActiveintColor:COLORS.primary,
        tabBarInactiveTintColor: COLORS.textLight,
        tabBarStyle: {
          backgroundColor: COLORS.white,
          borderTopColor: COLORS.border,
          borderTopWidth: 1,
          paddingBottom: 8,
          paddingTop: 8,
          height: 80,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: "600",
        },    
  }}>
    <Tabs.Screen
    name="index" //matching with index file name
    options={{
      title:"Recipes",
      tabBarIcon:({color,size})=><Ionicons name="restaurant" size={size}
      color={color}/>,
    }}
    />
    <Tabs.Screen
    name="search" //matching with index file name
    options={{
      title:"Search",
      tabBarIcon:({color,size})=><Ionicons name="search" size={size}
      color={color}/>,
    }}
    />
    <Tabs.Screen
    name="favorites" //matching with index file name
    options={{
      title:"Favorites",
      tabBarIcon:({color,size})=><Ionicons name="heart" size={size}
      color={color}/>,
    }}
    />
  </Tabs>
  );
};
export default TabsLayout;