import { Pressable, View, Text } from "react-native";
import { AccountIcon, SoundIcon } from "@svgicon/icons";
import { useNavigation } from "@react-navigation/native";

function Account(){

    const navigation = useNavigation();
    return(
        
        <Pressable className =" flex-row gap-3 items-center" onPress={()=> navigation.navigate("AccountDetails")}>
         <AccountIcon />
         <Text className ="font-cofosansRegular text-lg">Account</Text>
        </Pressable>
    )
}

export  default Account;