
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { View, Pressable, Text} from "react-native";
import { ArrowLeftIcon } from "@svgicon/icons";
import { useNavigation } from "@react-navigation/native";
import { useSelector } from "react-redux";


function AccountDetails(){

    const navigation = useNavigation()
    const user = useSelector((state)=> state.auth.user);

    const accountDetailsInfo =  [
        {
            id:1,
            label:"Name",
            value: `${user.first_name} ${user.last_name}`,
            path:"Name"
        },
        {
           id:2,
           label:"Email address",
           value:`${user.email}`,
           path:"Email"
        },
        {
            id:3,
            label:"Password",
            path:"Password"
        },
        {
            id:4,
            lable:"Delete your account",
            path:"Delete"
        }
    ]


    return(
        <SafeAreaProvider>
            <SafeAreaView className= "flex-1 bg-white">

                <View className ="flex-1 px-5 mt-5 gap-10">

                 {/* top part */}

                 <View className = "flex-row items-center gap-5">
                <Pressable onPress={()=> navigation.goBack()} className =" w-8 h-8 rounded-full bg-gray-100 items-center justify-center pr-1">
                    <ArrowLeftIcon size={24} color="#B1A3A3"  />
                    </Pressable>
                <Text className =" font-cofosansBold text-2xl">Account Details</Text>
                </View>

                {/* Details part */}

                <View className =" gap-8">
                  {
                    accountDetailsInfo.map((item)=>{
                        return(
                         <Pressable key={item.id} className ="flex-col" onPress={()=> navigation.navigate(item.path)}>
                             <Text className =" font-cofosansMedium text-lg">{item.label}</Text>
                             {item.value && <Text className=" font-cofosansMedium text-base text-gray-600">{item.value}</Text>}
                           </Pressable> 
                        )
                    })
                  }
                </View>



                </View>
            
            </SafeAreaView>
        </SafeAreaProvider>
    )
}

export default AccountDetails;