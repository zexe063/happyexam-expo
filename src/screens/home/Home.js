import { View,  Text} from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import PagerView from "react-native-pager-view";
import { useSelector } from "react-redux";
import Header from "@components/header/Header";
import Streak from "@components/streak/Streak";
import { Image } from "expo-image";
import ShadowButton from "@components/button/ShadowButton";
import { useNavigation } from "@react-navigation/native";

function Home(){
    const navigation = useNavigation()
    const user = useSelector((state)=> state.auth.user);
    
    return(
        <SafeAreaProvider>
            <SafeAreaView className ="flex-1 bg-white">

                <View className =" gap-10">
                    <Header></Header>
                    <Streak></Streak>
                </View>

   <View className="flex-1">
    <PagerView pageMargin={-35} style={{flex:1}}>
    {
 user.recommendedChapter?.map((item, index)=>{
    return(
        <View key={index} className =" py-10 items-center">

 <View className =" w-[88%] py-5 border-2 border-solid border-gray-200 rounded-3xl items-center gap-[70px]">

   <View  className="w-full items-center gap-4">
    <View className="w-3/5 h-8 bg-blue-100 rounded-full items-center justify-center">
        <Text className=" font-cofosansMedium text-md text-blue-A500 mt-1">RECOMMENDED</Text>
    </View>

    <Text className="w-3/5 font-cofosansMedium text-lg text-center">{item.chapter_name.english}</Text>
    </View>
  
    <Image source={item.chapter_image} style={{width:160, height:160}} />

    <ShadowButton shadowView={"w-9/10 bg-blue-700"} pressableColor={" w-9/10 bg-blue-B400"}  text={"font-cofosansMedium  text-xl text-white"} onClick={()=> navigation.navigate("Level", item)}>Get start</ShadowButton>

 </View>
        </View>
    )
 })
    }
    </PagerView>

   </View>

  
  
            </SafeAreaView>
        </SafeAreaProvider>
    )
}


export default Home;