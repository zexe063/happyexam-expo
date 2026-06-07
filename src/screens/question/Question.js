import { Text, View, ActivityIndicator, Pressable, Keyboard} from "react-native"
import {SafeAreaProvider, SafeAreaView} from "react-native-safe-area-context"
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useRef, useState } from "react";
import ServerError from "@components/error/ServerError";
import NetWorkError from "@components/error/NetworkError";
import QuestionProgressBar from "@components/progressbar/QuestionProgressBar";
import NormalButton from "@components/button/NormalButton";
import Animated, { Easing , SlideInRight, SlideOutLeft, SlideOutRight } from "react-native-reanimated";
import { icons } from "@constant/assets";
import { Image } from "expo-image";
import AnswerFeedback from "./AnswerFeedback";
import ShadowButton from "@components/button/ShadowButton";
import ExplanationAndSolution from "./ExplanationAndSolution";
import { CancelIcon, TickIcon } from "@svgicon/icons";
import ReportQuestion from "./ReportQuestion";
import { toastFail, toastSuccess } from "@utils/toast";
import { useNavigation, useTheme } from "@react-navigation/native"
import OutOfHeartsModal from "@components/outOfHeartsModal/OutOfHeartsModal";
import { InlineTeX } from "ratex-react-native"
import { Asset } from "expo-asset";
import Sound from "react-native-sound";
import { processContent } from "@utils/processContent";
import { useGetQuestionQuery, useReportQuestionMutation } from "@slices/happyExamApi";
import { Gesture, GestureDetector } from "react-native-gesture-handler";


const clickAudio =  Asset.fromModule(require("@/assets/audio/click.mp3")).uri;
const continueAudio = Asset.fromModule(require("@/assets/audio/continue.mp3")).uri;
const correctAudio = Asset.fromModule(require("@/assets/audio/correct.mp3")).uri;
const wrongAudio = Asset.fromModule(require("@/assets/audio/wrong.mp3")).uri;

const clickPlayer = new Sound(clickAudio)
const continuePlayer  = new Sound(continueAudio);
const correctPlayer = new Sound(correctAudio);
const wrongPlayer = new Sound(wrongAudio);




function Question({route}){

    const dispatch = useDispatch();
    const navigation = useNavigation()
    const user = useSelector((state)=> state.auth.user);
    const questionId = {...route.params, class_name:10};
    const {data:questionList, isLoading:isQuestionListLoading, refetch, isFetching, error:questionListError} = useGetQuestionQuery(questionId);
     const [reportQuestion, {isLoading:isReportLoading}] = useReportQuestionMutation()
  

    const [questionData, setQuestionData] = useState([]);
    const [questionIndex, setQuestionIndex] = useState(0);
    const [maxReachedIndex, setmaxReachedIndex] = useState(0)
    const question = questionData[questionIndex];
    const explanationAndSolutionSheet = useRef()
    const reportSheet = useRef();
    const [quizStats, setQuizStats] = useState({correct:0, wrong:0, totalHEP:0});
  
     useEffect(()=>{
          !isQuestionListLoading && !questionListError &&  setQuestionData(questionList.result);
        },[questionList])

        if(questionListError){
           return questionListError?.status === 0 ? <NetWorkError title="Network error" message={questionListError?.data?.message} onRetry={()=> refetch()} /> : <ServerError title="Server error" message={questionListError?.data?.message} onRetry={()=> refetch()}/>
          }

      if(isQuestionListLoading  || isFetching || !questionData.length) {
           return <View className ="flex-1 justify-center items-center"><ActivityIndicator size="large" color="#B1A3A3" /></View>
         }
        
  

    function handleSelectOption(selectedIndex){
        if(question.isAttempt) return null;
        clickPlayer.setCurrentTime(0);
        clickPlayer.play();
         setQuestionData((prev)=> prev.map((item, index)=> questionIndex === index  ?  {...item, optionSelectedIndex:selectedIndex, userAnswerIndex: null, isCorrect:null, isWrong:null} : item))

    }


    function handleOptionCheck(){
    
         if(question.optionSelectedIndex === question.answer){
           correctPlayer.setCurrentTime(0);
            correctPlayer.play()
             setQuestionData((prev)=> prev.map((item, index) => questionIndex === index ? {...item, isAttempt:true, isCorrect:true, userAnswerIndex:item.optionSelectedIndex, optionSelectedIndex:null} : item ))
             setQuizStats((prev)=>({...prev, correct:prev.correct+1, totalHEP:prev.totalHEP+10}));
            
        
         }
         else{
        wrongPlayer.setCurrentTime(0);
        wrongPlayer.play();
        setQuestionData((prev)=> prev.map((item, index) => questionIndex === index ? {...item, isAttempt:true, isWrong:true, userAnswerIndex:item.optionSelectedIndex, optionSelectedIndex:null} : item ))
         setQuizStats((prev)=>({...prev, wrong:prev.wrong+1}));

         }
        
    }



    function handleContinue(){
         if(!question.isAttempt) return null;

        continuePlayer.setCurrentTime(0)
        continuePlayer.play();
        if(questionData.length-1 === questionIndex) {
              navigation.replace("LevelCompleted", {quizStats:quizStats, routeParams: questionId});
            return null;
        }
      setQuestionIndex((prev)=> prev+1)
      questionIndex  === maxReachedIndex && setmaxReachedIndex((prev)=> prev+1);


    
    }


    function handlePrevious(){
        if(questionIndex < 1) return null;
        setQuestionIndex((prev)=> prev-1)
    }

    async function handleReportQuestion(reportData){
        
    Keyboard.dismiss()
    reportData = {...reportData, questionId:question._id, userId:user._id}
    
    try{
   const reportQuestionData = await reportQuestion(reportData).unwrap();
    if(reportQuestionData.success)  toastSuccess(reportQuestionData?.message, "top-center")
    }
    catch(err){
    if(err) toastFail(err?.data?.message, "top-center");
    }
   
    reportSheet.current.dismiss();

    }
    
    const swipeGesture = Gesture.Pan()
    .runOnJS(true)
    .onEnd((event)=>{
      if(event.translationX > 25){
        handlePrevious()
      }
      else if (event.translationX  < -25){
       ( questionIndex < maxReachedIndex  && questionData.length-1 !== questionIndex )  && handleContinue()
      }
    })

    
    return(
     <SafeAreaProvider>
        <SafeAreaView className = "flex-1 bg-white">
          
                 <View className=" flex-1 gap-10">

                   <View className ="flex-row items-center px-5">

                     <QuestionProgressBar currentLength ={questionIndex+1} totalLength={questionList?.result?.length} maxReachedLength={maxReachedIndex+1} onClick={handlePrevious} />

                     <Image source={user.isPremium? icons.premiumHeart : icons.hearts} style={{width:28, height:28}} />
                     {!user.isPremium && <Text className =" font-cofosansMedium text-lg">{user.hearts}</Text>}
                   </View>
                 
                  <GestureDetector gesture={swipeGesture}>    
                    <View className =" flex-1 overflow-hidden">

                        <Animated.View 
                        key={questionIndex}
                        entering={SlideInRight.duration(300).easing(Easing.out(Easing.cubic))}
                        exiting={SlideOutLeft.duration(300).easing(Easing.out(Easing.cubic))}
                        className ="flex-1 gap-10">

                        <View className ="flex-row gap-2 ml-2">
                            <Text className={"text-lg font-cofosansRegular mb-1"}>({questionIndex+1}).</Text>

                             <View className ="flex-1 flex-col gap-10 justify-center">
                              {processContent(user?.userPreference?.language === "english" ? question?.question_name.english : question?.question_name?.hindi)} 
                             
                              </View>
                        </View>

                        {
                        question.image && 
                        <View className =" items-center">
                          <Image source={question.image} width={300} height={300} contentFit="contain"></Image>
                        </View>
                        }

                        <View className ={`${question.question_type ===  "DND" &&" flex-row flex-wrap"} gap-3 ml-8`}>
                            {

                    question.option[user.userPreference.language === "english" ? "english" : "hindi"]?.map((item, index)=>{

                  return(

                    <Pressable key={index} className ={ 
                      `${question.question_type === "DND"  ? " w-4.5/10" : "w-9/10"}
                       min-h-14 relative px-5 py-2 border-2 border-solid rounded-xl flex-row items-center  gap-3  ${question.optionSelectedIndex === index ?  "border-blue-400" : question.userAnswerIndex === index ? question.isCorrect ? "border-green-400" : "border-gray-200" : "border-gray-200"} ${(question.isAttempt && question.isWrong) &&  question.answer === index && "border-gray-600"} `} onPress={()=> handleSelectOption(index)}>

                        <View className ={`w-6 h-6 rounded-full justify-center items-center ${question.optionSelectedIndex === index ? "bg-blue-A400" : question.userAnswerIndex === index ? question.isCorrect ? "bg-green-500" :"bg-gray-200" :"bg-gray-A50"} ${(question.isAttempt && question.isWrong) &&  question.answer === index && "bg-gray-500"}  `}>

                            <Text className ={`text-sm font-cofosansMedium ${(question.optionSelectedIndex === index || question.userAnswerIndex === index || question.isAttempt  && question.answer === index) ? "text-white" :"text-black-950" } `}>{String.fromCharCode(65+index)}</Text>

                        </View>
                        
                            <View className ="flex-1">
                                <InlineTeX  content={item} fontSize={16} textStyle={{fontFamily:"cofosans-regular"}} ></InlineTeX>
                                </View>

                         
                         <View className={`w-6 h-6 absolute top-[-6px] right-[-5px] rounded-md  ${question.userAnswerIndex === index  ? question.isCorrect? "bg-green-B600" : "bg-gray-200" : null } ${(question.isAttempt && question.isWrong) &&  question.answer === index && "bg-gray-600"} justify-center items-center`}>
                            {question.isAttempt  && question.answer === index  ? <TickIcon  /> : question.userAnswerIndex  === index  && <CancelIcon  size={16} />}
                         </View>

                           </Pressable>
                )
           })
                            }
                        </View>

                        </Animated.View>

                    </View>
                    </GestureDetector> 
                
                     <View className ="mb-5 items-center">
                       {
                        question.optionSelectedIndex === null ? 
                        <NormalButton pressableColor={"w-9/10 bg-gray-100"} text={"text-gray-400 font-cofosansMedium text-lg"}>Check</NormalButton> 

                        :
                  <ShadowButton shadowView={"w-9/10 bg-black-950"} pressableColor={" bg-black-800"} text={"text-white font-cofosansMedium text-lg"} onClick={handleOptionCheck}>
                     {user?.userPreference?.language === "english" ? "Check" : "चेक करें"}
                    </ShadowButton>
                       }
                     </View>
                 </View>

            
        
         <AnswerFeedback   levelCompleted={questionData.length-1 === questionIndex} question={question}  user={user} onOpenExplanationBottomSheet={()=>explanationAndSolutionSheet.current.present()} onContinue={handleContinue} onReport={()=>reportSheet.current.present()}  />

        <ExplanationAndSolution explanationAndSolutionSheet={explanationAndSolutionSheet} question={question} user={user} onCloseExplanationBottomSheet={()=>explanationAndSolutionSheet.current.dismiss()}  />
         <ReportQuestion user={user} reportSheet={reportSheet} isReportLoading={isReportLoading} handleReportQuestion={handleReportQuestion}  />

         {/* <OutOfHeartsModal /> */}
         
 
        </SafeAreaView>
     </SafeAreaProvider>
    )
}


export default Question;