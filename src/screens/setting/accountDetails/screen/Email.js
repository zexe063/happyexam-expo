


import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { Text, View, Pressable} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { ArrowLeftIcon } from "@svgicon/icons";
import { useSelector } from "react-redux";

function EmailDetails(){

    const navigation  = useNavigation();
    const  user = useSelector((state)=> state.auth.user);
    return(
        <SafeAreaProvider>
            <SafeAreaView className ="flex-1 bg-white">

                <View className ="flex-1 px-5 gap-8 mt-5">
                     
                {/* top part  */}
            <View className = "flex-row items-center gap-5">
                <Pressable onPress={()=> navigation.goBack()} className =" w-8 h-8 rounded-full bg-gray-100 items-center justify-center pr-1">
                     <ArrowLeftIcon size={24} color="#B1A3A3"  />
                   </Pressable>
                     <Text className =" font-cofosansBold text-2xl">Email address</Text>
                 </View>

                <View className ="gap-4">
                   <Text className =" text-start font-cofosansMedium">Current email</Text>

                   <View className ="w-full h-14 bg-gray-50 rounded-lg justify-center px-4">
                     <Text className ="font-cofosansMedium text-gray-600">{user.email}</Text>
                   </View>
                </View>


                </View>
            </SafeAreaView>
        </SafeAreaProvider>
    )
}

export default EmailDetails;