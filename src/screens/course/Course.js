
import { View, Text, SectionList, ActivityIndicator, Pressable, Alert} from "react-native";
import { useSelector } from "react-redux";
import Header from "@components/header/Header";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { Image } from "expo-image";
import ServerError from "src/components/error/ServerError";
import NetWorkError from "src/components/error/NetworkError";
import { useNavigation } from "@react-navigation/native";
import { useGetCourseQuery } from "@slices/happyExamApi";
import { LinearGradient } from "expo-linear-gradient";




function Course(){
    const navigation =  useNavigation();
    const user  = useSelector((state)=>state.auth.user);
    const {data: Course, isLoading, isFetching, refetch, error} = useGetCourseQuery()
 
      if(isLoading  || isFetching) {
        return <View className ="flex-1 justify-center items-center"><ActivityIndicator size="large" color="#B1A3A3" /></View>
      }

      if(error){
        return error?.status === 0 ? <NetWorkError title="Network error" message={error?.data?.message} onRetry={()=> refetch()} /> : <ServerError title="Server error" message={error?.data?.message} onRetry={()=> refetch()}/>
      }

      const courseData = Course.result.map((item)=>{
        const {chapter, ...restProperties} = item
          return {...restProperties, data:chapter}
      })
      
        


    return(

       <SafeAreaProvider>
        <SafeAreaView className = "flex-1 bg-white">
  
    <View className="flex-1 gap-4">

     <Header />

   <SectionList
    sections={courseData}
    keyExtractor={(item)=> item._id}
    showsVerticalScrollIndicator={false}
    renderSectionHeader={({section:{subject_name}})=>{
     return(
        <View className =" mt-5 px-6 py-5">
            <Text className ="font-cofosansMedium text-xl">{user.userPreference.language === "english" ? subject_name.english : subject_name.hindi}</Text>
        </View>
    )
}}

 renderItem={({item, section, index})=>{

    return(
         <Pressable  className="w-full  items-center" onPress={()=> navigation.navigate("Level", item)}>

{/* card wrapper */}
        <View className =" w-9/10  h-28 bg-gray-200  items-center rounded-2xl">
        <View className ="h-26 bg-white rounded-2xl flex-row items-center px-5 mt-1 gap-5" style={{width:"98.5%"}}>

      <Image source={item.chapter_image} style={{width:70, height:70}} contentFit="contain" />

        <Text className=" font-cofosansMedium text-base flex-1">{user?.userPreference?.language === "english" ? item.chapter_name.english :item.chapter_name.hindi}</Text>
     
    </View>
</View>

{/* line */}

 {index < section.data.length-1 && <View className=" w-1 h-5 bg-gray-200" />}
 </Pressable>
    )
 }}

 />

  </View>


        </SafeAreaView>
       </SafeAreaProvider>
    )
}

export default Course



