import { View, Text } from "react-native";
import  { BottomSheetBackdrop, BottomSheetModal, BottomSheetView, BottomSheetScrollView} from "@gorhom/bottom-sheet";
import { useCallback, useEffect, useState } from "react";
import ShadowButton from "src/components/button/ShadowButton";
import { Asset } from "expo-asset";
import Sound from "react-native-sound";
import { processContent } from "@utils/processContent";
import { InlineTeX } from "ratex-react-native";


const continueAudio = Asset.fromModule(require("@/assets/audio/continue.mp3")).uri;
const continuePlayer  = new Sound(continueAudio);

function ExplanationAndSolution({explanationAndSolutionSheet, question, user, onCloseExplanationBottomSheet}){


     const renderBackDrop = useCallback((props)=>(
     <BottomSheetBackdrop 
     {...props}
     pressBehavior="close"
     appearsOnIndex={0}
     disappearsOnIndex={-1}
     />
     ))

     const [solutionIndex, setSolutionIndex] = useState(0);
     const [solution, setSolution] =  useState(question?.solution  && [question?.solution[solutionIndex]]);
     
     
     function handleSolutionContinue(){
       if(question.solution.length-1 === solutionIndex) return null;
       continuePlayer.setCurrentTime(0);
       continuePlayer.play();

      setSolutionIndex((prev)=> prev+1);
      setSolution((prev)=>[...prev,question.solution[solutionIndex+1]])

     }
     
     useEffect(()=>{
      setSolutionIndex(0);
       setSolution(()=>question.solution  && [question.solution[0]])
     },[question.solution])
     

    return(
       <>
        {
  solution? <BottomSheetModal ref={explanationAndSolutionSheet} containerStyle={{paddingBottom:10}} stackBehavior="push"  enablePanDownToClose={true} snapPoints={["90%"]}  backdropComponent={renderBackDrop} enableDynamicSizing={false}>

  <BottomSheetScrollView>
    <View style={{gap:20}}>
      <Text className  =" font-cofosansBold text-2xl px-5">{user?.userPreference?.language === "english" ?"Solution" : "समाधान"}</Text>
     {
      solution?.map((item,i)=>{
        return (
          <View key={i} className=" px-5 gap-5"  >
            <InlineTeX content={user?.userPreference?.language === "english" ? item?.terms?.english : item ?.terms?.hindi} textStyle={{fontFamily:"cofosans-medium", fontSize:18}} /> 

             {processContent( user?.userPreference?.language === "english" ? item?.value?.calculation?.english: item?.value?.calculation?.hindi)}
              </View>
        )
      })
     }

      <View className="w-full px-4">
        {
          question?.solution?.length-1 !== solutionIndex  &&
           <ShadowButton shadowView={"w-1/3 bg-black-950"}  pressableColor={"bg-black-800"} text={"font-cofosansMedium text-white text-lg"} onClick={handleSolutionContinue}>
              {user?.userPreference?.language === "english" ?"Continue" : "आगे बढ़ें"}
           </ShadowButton>

        }
      </View>
              

     </View>
  </BottomSheetScrollView>
</BottomSheetModal>
 :

 <BottomSheetModal ref={explanationAndSolutionSheet} stackBehavior="push"  enablePanDownToClose={true} enableDynamicSizing={true} backdropComponent={renderBackDrop} >
  <BottomSheetView style={{gap:25}}>
     
         <View  className ="px-8">
          <Text className = " font-cofosansBold text-2xl ">
            {user?.userPreference?.language === "english" ? "Explanation" : "व्याख्या"}
            </Text>

          </View>

      <View className ="px-8">
       {processContent(user?.userPreference?.language === "english" ? question?.explanation?.english : question?.explanation?.hindi)}
      </View>
     
      <View className="w-full items-center pb-8">
           <ShadowButton shadowView={"w-9/10 bg-black-950"}  pressableColor={"bg-black-800"} text={"font-cofosansMedium text-white text-lg"} onClick={onCloseExplanationBottomSheet}>
               {user?.userPreference?.language === "english" ?"Got it" : "समझ गया"}
           </ShadowButton>
      </View>
        
  </BottomSheetView>
</BottomSheetModal> 





}

 </>     
    )
}


export default ExplanationAndSolution;