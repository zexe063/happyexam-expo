import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { NavigationContainer } from "@react-navigation/native";
import TabNavigation from "./TabNavigation";
import Welcome from "@screens/welcome/Welcome";
import Onboarding from "@screens/onboarding/Onboarding";
import Signup from "@auth/Signup";
import Login from "@auth/Login";
import Level from "@screens/level/Level";
import Avatar from "@screens/avatar/Avatar";
import Question from "@screens/question/Question";
import LevelCompleted from "@screens/levelCompleted/LevelCompleted";
import Setting from "@screens/setting/Setting";
import AccountDetails from "@screens/setting/accountDetails/AccountDetails";
import Name from "@screens/setting/accountDetails/screen/Name";
import Email from "@screens/setting/accountDetails/screen/Email";
import Password from "@screens/setting/accountDetails/screen/Password";

const Stack = createNativeStackNavigator();


function RootNavigation(){
    return(
        <NavigationContainer>
        <Stack.Navigator screenOptions={{headerShown:false}}>
            <Stack.Screen name="Welcome" component={Welcome}></Stack.Screen>
            <Stack.Screen name="Onboarding" component={Onboarding}></Stack.Screen>
            <Stack.Screen name="Signup" component={Signup}></Stack.Screen>
            <Stack.Screen name="Login" component={Login}></Stack.Screen>
            <Stack.Screen name="Dashboard" component={TabNavigation}></Stack.Screen>
            <Stack.Screen name="Level"  component={Level}></Stack.Screen>
            <Stack.Screen name="Question"  component={Question}></Stack.Screen>
            <Stack.Screen name="LevelCompleted" component={LevelCompleted} ></Stack.Screen>
            <Stack.Screen name="Avatar" component={Avatar}></Stack.Screen>
            <Stack.Screen name="Setting" component={Setting}></Stack.Screen>
            <Stack.Screen name="AccountDetails" component={AccountDetails}></Stack.Screen>
            <Stack.Screen name="Name" component={Name}></Stack.Screen>
            <Stack.Screen name="Email" component={Email}></Stack.Screen>
            <Stack.Screen name="Password" component={Password}></Stack.Screen>

            
            
        </Stack.Navigator>
        </NavigationContainer>
    )
}

export default RootNavigation;