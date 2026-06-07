import { LanguageIcon } from "@svgicon/icons";
import {View, Pressable, Text, ActivityIndicator } from "react-native";
import { useSelector } from "react-redux";
import { useUserProfileMutation } from "@slices/happyExamApi";
import { toastSuccess, toastFail } from "@utils/toast";

function Language(){
    const user = useSelector((state)=> state.auth.user);
    const [userProfile, {isLoading}]   = useUserProfileMutation()
    const languageInfo = [{id:1,label:"ENG", value:"english"}, {id:2,label:"हिंदी", value:"hindi"}]


    async function onSave(languageValue){
        try{
        const userProfileData = await userProfile({payload:{"userPreference.language" : languageValue }}).unwrap();
        if(userProfileData.success) return toastSuccess(userProfileData?.message);
         }

         catch(err){
            if(err) return toastFail(err?.data?.message);
         }

        }


   return(

    <View className  = "flex-row justify-between items-center">
      
     <View className ="flex-row gap-3">
          <LanguageIcon />
       <Text className ="font-cofosansRegular text-lg">Language</Text>
     </View>



{/* toggle part */}
       <View className =" w-38 h-12 bg-gray-100 rounded-full items-center justify-between px-2 flex-row ">
          {
            languageInfo.map((item)=>{
                return(
                    <Pressable key={item.id} className ={` w-15 h-10 items-center justify-center rounded-full
                     ${user.userPreference.language === item.value && "bg-black-950"}`} onPress={()=> onSave(item.value)}>

                       {isLoading ? <ActivityIndicator size="small" color="#000" /> : <Text className ={`${user.userPreference.language === item.value ?  "text-white font-cofosansRegular text-sm" : "text-gray-A400 font-cofosansBold" }  `}>{item.label}</Text>}

                    </Pressable>
                )
            })
          }
       </View>

    </View>
   ) 
}

export default Language;