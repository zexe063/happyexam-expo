import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { View, Text, FlatList, Pressable, ActivityIndicator} from "react-native";
import { ArrowLeftIcon } from "@svgicon/icons";
import { avatarCollection } from "@constant/assets";
import {useSelector } from "react-redux";
import { Image } from "expo-image";
import { useNavigation } from "@react-navigation/native";
import { useState } from "react";
import { toastSuccess, toastFail } from "@utils/toast";
import { useUserProfileMutation } from "@slices/happyExamApi";






function Avatar(){
  
    const navigation = useNavigation()
    const user = useSelector((state)=> state.auth.user);
    const [avatar, setAvatar] = useState(user.avatar);
    const [userProfile, {isLoading}] = useUserProfileMutation();
  
 async function onSave(){
     try{
      const userProfileData = await userProfile({payload:{avatar:avatar}}).unwrap()
      if(userProfileData.success) return toastSuccess(userProfileData?.message);
     }
     catch(err){
         if(err) return toastFail(err?.data?.message);
     }
  }
   
 
    return(
        <SafeAreaProvider>
            <SafeAreaView className ="flex-1 bg-white">

                <View className="flex-1 mt-5 gap-4">

                <View className="flex-row justify-between px-5">

                    <Pressable onPress={()=> navigation.goBack()} className =" w-8 h-8 rounded-full bg-gray-100 items-center justify-center pr-1">
                        <ArrowLeftIcon size={26} color="#B1A3A3" ></ArrowLeftIcon>
                        </Pressable>
                        
                    <Text className= "font-cofosansMedium text-gray-400 text-lg">Edit your avatar</Text>

                    <Pressable onPress={onSave}>
                    {isLoading ? <ActivityIndicator />  : <Text className=" font-cofosansMedium text-blue-400 text-lg">Save</Text>}

                     </Pressable>
                </View>

               <View className=" w-full h-[250px] items-center justify-end" style={{backgroundColor:`${avatar.bgcolor}`}}>
               <Image source={`https://images.happyexam.in/class10/avatars/${avatar.id}.svg`}  style={{width:225, height:225}} />
               </View>

                 <FlatList
                  columnWrapperStyle={{ gap:10, padding:10, justifyContent:"center"}}
                 showsVerticalScrollIndicator={false}
                 data={avatarCollection}
                 keyExtractor={item => item.id}
                 numColumns={3}
                 renderItem={({item})=>{
                 return(
                    <Pressable className ={`w-29 h-[118px] rounded-2xl px-[2px] ${avatar.id === item.id  ?  "bg-sky-300" : "bg-gray-200"}`} onPress={()=> setAvatar(item)}> 

                   <View className={`w-full h-28 bg-white items-center justify-end rounded-2xl mt-[2px] ${avatar.id === item.id  ? "bg-sky-100" : "bg-gray-200"}`} >

                 <Image source={`https://images.happyexam.in/class10/avatars/${item.id}.svg`}  style={{width:96, height:96}} />


                   </View>
                   </Pressable>
                 )
                 }}
                 />
            

                </View>
            </SafeAreaView> 
        </SafeAreaProvider>
    )
}


export default  Avatar;