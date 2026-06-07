
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Home from "@screens/home/Home";
import Course from "@screens/course/Course";
import Subscription from "@screens/subscripion/Subscription";
import Notes from "@screens/notes/Notes";
import Profile from "@screens/profile/Profile";
import { HomeIcon,HomeIconActive, CourseIcon, CourseIconActive, SubscriptionIcon, SubscriptionIconActive, NoteIcon, NoteIconActive, ProfilIcon, ProfileIconActive } from "@svgicon/icons";


const Tab = createBottomTabNavigator();

function TabNavigation(){
    return(
        <Tab.Navigator screenOptions={{headerShown:false, tabBarActiveTintColor:"000", tabBarInactiveTintColor:"#ABA1A1"}}>

            <Tab.Screen name="Home"  component={Home} options={{tabBarIcon:({focused})=> focused ? <HomeIconActive/> : <HomeIcon />}} />

            <Tab.Screen name="Chaper" component={Course} options={{tabBarIcon:({focused})=> focused ? <CourseIconActive/> : <CourseIcon />}}  />

            <Tab.Screen name="Notes" component={Notes} options={{tabBarIcon:({focused})=> focused ? <NoteIconActive/> : <NoteIcon />}} />

             <Tab.Screen name="Subscription" component={Subscription}  options={{tabBarIcon:({focused})=> focused ? <SubscriptionIconActive/> : <SubscriptionIcon />}} />

            <Tab.Screen name="Profile" component={Profile} options={{tabBarIcon:({focused})=> focused ? <ProfileIconActive/> : <ProfilIcon />}} />
        </Tab.Navigator>
    )
}

export default TabNavigation