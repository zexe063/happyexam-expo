import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { View,Text, Pressable, Linking} from "react-native"
import Account from "./components/Account";
import Notification from "./components/Notification";
import Sound from "./components/Sound";
import Language from "./components/Language";
import { ArrowLeftIcon } from "@svgicon/icons";
import { AboutIcon, HelpIcon, TermsAndConditionIcon, PrivacyAndPolicyIcon } from "@svgicon/icons";
import { useNavigation } from "@react-navigation/native";


function Setting(){
const navigation = useNavigation()

  const settingComponents = [
    <Account />,
    <Notification/>,
    <Sound />,
    <Language />
    
  ]

  const supportSetting = [
    {id:1, label:"About", icon:<AboutIcon  /> ,url:"https://www.happyexam.in/about-us" },
    {id:2, label:"Help", icon:<HelpIcon  />,url:"mailto:support@happyexam.in" },
    {id:3, label:"Terms and condition", icon:<TermsAndConditionIcon  /> , url:"https://www.happyexam.in/terms-and-conditions" },
    {id:4, label:"Privacy and  policy", icon:<PrivacyAndPolicyIcon  /> , url:"https://www.happyexam.in/privacy" }
  ]



    return(
        <SafeAreaProvider>
            <SafeAreaView style={{flex:1, backgroundColor:"white"}}>

            
        <View className ="flex-1 px-5 mt-5">

               {/* top part */}
          <View className = "flex-row items-center gap-5">
          <Pressable onPress={()=> navigation.goBack()} className =" w-8 h-8 rounded-full bg-gray-100 items-center justify-center pr-1">
           <ArrowLeftIcon size={24} color="#B1A3A3"  />
       </Pressable>
       <Text className =" font-cofosansBold text-2xl">Setting</Text>
          </View>
          

          {/* setting componet */}

          <View className = "  py-10 border-b-2 border-solid border-b-gray-200 gap-8">
         {
          settingComponents.map((item, index)=><View key={index} className="w-full">{item}</View>)
         }

         </View>

         {/*supportSetting  */}

      <View className =" border-b-2 border-solid border-b-gray-200 py-10 gap-8">
        {
          supportSetting.map((item)=>{
          return(
            <Pressable key={item.id} className ="flex-row items-center gap-4"onPress={async()=> Linking.openURL(item.url)}>
               {item.icon}
               <Text className="font-cofosansRegular text-lg">{item.label}</Text>
               </Pressable>
          )
          })
        }
      </View>

         
{/* Logout buton */}


    <View className ="flex-1 py-10 gap-5">
      <Pressable><Text className =" font-cofosansMedium text-red-400 text-lg" >Logout</Text></Pressable>
      <Text className ="font-cofosansMedium text-gray-400 text-lg">App version 1.0.0</Text>
    </View>


        </View>

            </SafeAreaView>
        </SafeAreaProvider>

    )
}

export default Setting





