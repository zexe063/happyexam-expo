import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { View, Text, ActivityIndicator, ScrollView, useWindowDimensions, Pressable} from "react-native";
import { useSelector } from "react-redux";
import NetWorkError from "@components/error/NetworkError";
import ServerError from "@components/error/ServerError";
import { Image } from "expo-image";
import { icons } from "@constant/assets";
import Header from "@components/header/Header";
import { useNavigation } from "@react-navigation/native";
import { useGetLevelQuery } from "@slices/happyExamApi";

function Level({route}){
    const {width} = useWindowDimensions()
    const startX = width/2-45;
    const startY = 20;
    const user = useSelector((state)=> state.auth.user)
    const navigation = useNavigation()
    const levelParams = route.params;
    const {data:levels, isLoading, isFetching, refetch, error} = useGetLevelQuery(levelParams);
    
     if(isLoading  || isFetching) {
       return <View className ="flex-1 justify-center items-center"><ActivityIndicator size="large" color="#B1A3A3" /></View>
     }
     
     if(error){
       return error?.status === 0 ? <NetWorkError title="Network error" message={error?.data?.message} onRetry={()=> refetch()} /> : <ServerError title="Server error" message={error?.data?.message} onRetry={()=> refetch()}/>
      }

    const chapterDetails = {
        image:levels?.result[0]?.chapter_image,
        name: levels?.result[0]?.chapter_name,
        title:levels?.result[0]?.chapter_title,
         data:[,
            
            {  icon:icons.lessons,
                value:levels?.result.length,
                label:{english:"lessons", hindi:"पाठ"}
            },
           { 
            icon:icons.questions,
            value:levels?.result.length*10,
            label:{english:"questions", hindi:"सवाल"}
            }
         ]

        }




    return(
        <SafeAreaProvider>
            <SafeAreaView className="flex-1 bg-white">
       
    <View className ="flex-1 gap-5">
        <Header />

       <ScrollView>

      {/* chapterDetails Part */}

        <View className=" items-center gap-3">

            <Image source={chapterDetails.image} style={{width:100, height:100}} />

        <Text className ="w-3/5 font-cofosansBold text-2xl  text-center">{user?.userPreference?.language === "english"  ? chapterDetails?.name?.english : chapterDetails?.name?.hindi}</Text>
        
            <Text className ="font-cofosansMedium text-sm text-gray-400">{user?.userPreference?.language === "english"  ? chapterDetails?.title?.english : chapterDetails?.title?.hindi}</Text>

          <View className=" flex-row gap-5 items-center ">
            {
          chapterDetails.data?.map((item, index)=>{
              return (
                 <View key={index} className=" flex-row items-center gap-2">
                <Image source={item.icon} style={{width:24, height:24}} contentFit="contain" />
                <Text className ="font-cofosansMedium text-sm">{item.value}</Text>
                <Text className =" font-cofosansMedium text-base ">
                     {user?.userPreference?.language === "english" ? item.label.english : item.label.hindi}
                     </Text>
              </View>
              )
          })
            }   
          </View>

        </View>

   {/* here level part */}

  <View className ="relative " >
     {
        levels.result?.map((item, index)=>{
            return(
                <Pressable  
                key={index}
                style={{
                     transform : [{translateX: (index % 4) + 1 === 2 ?  startX-80 :  (index % 4) + 1 === 4 ?  startX+80  :   startX}, {translateY : startY *index}],
                     }}
                     onPress={()=> navigation.navigate("Question", {...item, subject_name:levelParams.subject_name})}
                     >
                      
                     <Image source={
                        item.isCompleted ? 
                        icons.levelCompleted :
                         item.isSolveable ?  
                         icons.levelSolve : 
                         icons.levelNormal
                          }
                          style={{width:95, height:95}}

                
                           />

                    </Pressable>
            )
        })
     }
  </View>

       </ScrollView>

      </View>

            </SafeAreaView>
        </SafeAreaProvider>
    )
}

export default Level