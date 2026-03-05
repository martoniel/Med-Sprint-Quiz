import { useEffect, useState } from "react";
import ReactConfetti from "react-confetti";
import { useWindowSize } from "react-use";


function Questions({userName, questionLimit, setPage}) {

// import React from "react";


  const questions = [
    // ================= ANATOMY (1–20) =================
    { id: 1, category: "Anatomy", question: "Longest bone in the body?", options: ["Humerus","Femur","Tibia","Ulna"], correctAnswer: "Femur" },
    { id: 2, category: "Anatomy", question: "Bone forming the forehead?", options: ["Parietal","Temporal","Frontal","Occipital"], correctAnswer: "Frontal" },
    { id: 3, category: "Anatomy", question: "Number of ribs in humans?", options: ["10","12","24","26"], correctAnswer: "24" },
    { id: 4, category: "Anatomy", question: "Largest organ of the body?", options: ["Liver","Skin","Brain","Lung"], correctAnswer: "Skin" },
    { id: 5, category: "Anatomy", question: "Knee cap is called?", options: ["Patella","Fibula","Tarsal","Scapula"], correctAnswer: "Patella" },
    { id: 6, category: "Anatomy", question: "Bone of upper arm?", options: ["Radius","Ulna","Humerus","Clavicle"], correctAnswer: "Humerus" },
    { id: 7, category: "Anatomy", question: "Part connecting muscles to bones?", options: ["Ligament","Tendon","Cartilage","Fascia"], correctAnswer: "Tendon" },
    { id: 8, category: "Anatomy", question: "Skull protects which organ?", options: ["Heart","Brain","Lungs","Liver"], correctAnswer: "Brain" },
    { id: 9, category: "Anatomy", question: "Shoulder blade is?", options: ["Scapula","Clavicle","Sternum","Ilium"], correctAnswer: "Scapula" },
    { id: 10, category: "Anatomy", question: "Vertebral column protects?", options: ["Heart","Spinal cord","Kidney","Liver"], correctAnswer: "Spinal cord" },
    { id: 11, category: "Anatomy", question: "Hip bone is also called?", options: ["Ilium","Radius","Tibia","Sacrum"], correctAnswer: "Ilium" },
    { id: 12, category: "Anatomy", question: "Bone of the lower leg?", options: ["Femur","Fibula","Humerus","Ulna"], correctAnswer: "Fibula" },
    { id: 13, category: "Anatomy", question: "Joint allowing rotation?", options: ["Hinge","Pivot","Saddle","Gliding"], correctAnswer: "Pivot" },
    { id: 14, category: "Anatomy", question: "Breastbone is?", options: ["Sternum","Clavicle","Rib","Scapula"], correctAnswer: "Sternum" },
    { id: 15, category: "Anatomy", question: "Bone forming heel?", options: ["Talus","Calcaneus","Tibia","Navicular"], correctAnswer: "Calcaneus" },
    { id: 16, category: "Anatomy", question: "Largest part of brain?", options: ["Cerebellum","Cerebrum","Medulla","Pons"], correctAnswer: "Cerebrum" },
    { id: 17, category: "Anatomy", question: "Muscle type under voluntary control?", options: ["Cardiac","Smooth","Skeletal","Visceral"], correctAnswer: "Skeletal" },
    { id: 18, category: "Anatomy", question: "Bones of fingers?", options: ["Carpals","Metacarpals","Phalanges","Tarsals"], correctAnswer: "Phalanges" },
    { id: 19, category: "Anatomy", question: "Collar bone?", options: ["Clavicle","Scapula","Humerus","Sternum"], correctAnswer: "Clavicle" },
    { id: 20, category: "Anatomy", question: "Jaw bone?", options: ["Maxilla","Mandible","Zygomatic","Nasal"], correctAnswer: "Mandible" },

    // ================= BIOCHEMISTRY (21–40) =================
    { id: 21, category: "Biochemistry", question: "Proteins are made of?", options: ["Fatty acids","Amino acids","Sugars","Bases"], correctAnswer: "Amino acids" },
    { id: 22, category: "Biochemistry", question: "Energy currency of cell?", options: ["DNA","ATP","RNA","NADH"], correctAnswer: "ATP" },
    { id: 23, category: "Biochemistry", question: "DNA stands for?", options: ["Deoxyribonucleic Acid","Dynamic Nucleic Acid","Double Nitric Acid","None"], correctAnswer: "Deoxyribonucleic Acid" },
    { id: 24, category: "Biochemistry", question: "Main carbohydrate storage?", options: ["Glycogen","Cellulose","Fructose","Sucrose"], correctAnswer: "Glycogen" },
    { id: 25, category: "Biochemistry", question: "Enzymes are mostly?", options: ["Lipids","Proteins","Vitamins","Minerals"], correctAnswer: "Proteins" },
    { id: 26, category: "Biochemistry", question: "pH less than 7 is?", options: ["Neutral","Basic","Acidic","Buffer"], correctAnswer: "Acidic" },
    { id: 27, category: "Biochemistry", question: "Genetic code carried by?", options: ["RNA","Protein","DNA","Lipids"], correctAnswer: "DNA" },
    { id: 28, category: "Biochemistry", question: "Building blocks of lipids?", options: ["Glycerol & fatty acids","Amino acids","Glucose","Bases"], correctAnswer: "Glycerol & fatty acids" },
    { id: 29, category: "Biochemistry", question: "Process of glucose breakdown?", options: ["Glycolysis","Photosynthesis","Replication","Translation"], correctAnswer: "Glycolysis" },
    { id: 30, category: "Biochemistry", question: "Vitamin C deficiency causes?", options: ["Rickets","Scurvy","Anemia","Night blindness"], correctAnswer: "Scurvy" },
    { id: 31, category: "Biochemistry", question: "RNA contains which sugar?", options: ["Ribose","Deoxyribose","Glucose","Fructose"], correctAnswer: "Ribose" },
    { id: 32, category: "Biochemistry", question: "Catalysts in cells?", options: ["Hormones","Enzymes","Vitamins","Ions"], correctAnswer: "Enzymes" },
    { id: 33, category: "Biochemistry", question: "Primary energy source?", options: ["Protein","Glucose","Cholesterol","Fiber"], correctAnswer: "Glucose" },
    { id: 34, category: "Biochemistry", question: "Fat-soluble vitamin?", options: ["Vitamin C","Vitamin B","Vitamin D","Vitamin B12"], correctAnswer: "Vitamin D" },
    { id: 35, category: "Biochemistry", question: "Protein synthesis occurs at?", options: ["Ribosome","Golgi","Lysosome","Nucleus"], correctAnswer: "Ribosome" },
    { id: 36, category: "Biochemistry", question: "Denaturation affects?", options: ["Protein structure","DNA code","Lipids","Water"], correctAnswer: "Protein structure" },
    { id: 37, category: "Biochemistry", question: "Cholesterol belongs to?", options: ["Carbohydrates","Lipids","Proteins","Nucleotides"], correctAnswer: "Lipids" },
    { id: 38, category: "Biochemistry", question: "Unit of nucleic acid?", options: ["Nucleotide","Amino acid","Monosaccharide","Triglyceride"], correctAnswer: "Nucleotide" },
    { id: 39, category: "Biochemistry", question: "Lactose is a?", options: ["Monosaccharide","Disaccharide","Polysaccharide","Protein"], correctAnswer: "Disaccharide" },
    { id: 40, category: "Biochemistry", question: "Buffer function?", options: ["Change pH","Resist pH change","Destroy acids","Add base"], correctAnswer: "Resist pH change" },

    // ================= PHYSIOLOGY (41–60) =================
    { id: 41, category: "Physiology", question: "Hormone lowering blood glucose?", options: ["Glucagon","Insulin","Adrenaline","Cortisol"], correctAnswer: "Insulin" },
    { id: 42, category: "Physiology", question: "Gas exchange occurs in?", options: ["Bronchi","Alveoli","Trachea","Pleura"], correctAnswer: "Alveoli" },
    { id: 43, category: "Physiology", question: "Normal adult pulse rate?", options: ["20 bpm","40 bpm","60–100 bpm","150 bpm"], correctAnswer: "60–100 bpm" },
    { id: 44, category: "Physiology", question: "Oxygen carried mainly by?", options: ["Plasma","Hemoglobin","Platelets","WBC"], correctAnswer: "Hemoglobin" },
    { id: 45, category: "Physiology", question: "Functional kidney unit?", options: ["Neuron","Nephron","Alveolus","Sarcomere"], correctAnswer: "Nephron" },
    { id: 46, category: "Physiology", question: "Fight-or-flight hormone?", options: ["Insulin","Adrenaline","Melatonin","Oxytocin"], correctAnswer: "Adrenaline" },
    { id: 47, category: "Physiology", question: "Brain center for breathing?", options: ["Cerebrum","Medulla","Cerebellum","Thalamus"], correctAnswer: "Medulla" },
    { id: 48, category: "Physiology", question: "Blood pressure measured using?", options: ["Thermometer","Sphygmomanometer","Stethoscope","ECG"], correctAnswer: "Sphygmomanometer" },
    { id: 49, category: "Physiology", question: "Muscle contraction needs?", options: ["Calcium","Iron","Sodium","Zinc"], correctAnswer: "Calcium" },
    { id: 50, category: "Physiology", question: "Digestive enzyme for protein?", options: ["Amylase","Pepsin","Lipase","Maltase"], correctAnswer: "Pepsin" },
    { id: 51, category: "Physiology", question: "Largest endocrine gland?", options: ["Pancreas","Thyroid","Pituitary","Adrenal"], correctAnswer: "Thyroid" },
    { id: 52, category: "Physiology", question: "Urine formed in?", options: ["Bladder","Ureter","Kidney","Urethra"], correctAnswer: "Kidney" },
    { id: 53, category: "Physiology", question: "RBC lifespan?", options: ["30 days","60 days","120 days","1 year"], correctAnswer: "120 days" },
    { id: 54, category: "Physiology", question: "Vision receptor cells?", options: ["Neurons","Rods & Cones","Glia","Axons"], correctAnswer: "Rods & Cones" },
    { id: 55, category: "Physiology", question: "Hormone regulating sleep?", options: ["Melatonin","Insulin","Thyroxine","Cortisol"], correctAnswer: "Melatonin" },
    { id: 56, category: "Physiology", question: "Main breathing muscle?", options: ["Intercostal","Diaphragm","Abdominal","Pectoral"], correctAnswer: "Diaphragm" },
    { id: 57, category: "Physiology", question: "Blood clotting cells?", options: ["RBC","Platelets","Neutrophils","Lymphocytes"], correctAnswer: "Platelets" },
    { id: 58, category: "Physiology", question: "Body temperature control center?", options: ["Hypothalamus","Medulla","Pons","Cortex"], correctAnswer: "Hypothalamus" },
    { id: 59, category: "Physiology", question: "Part storing bile?", options: ["Pancreas","Gallbladder","Liver","Duodenum"], correctAnswer: "Gallbladder" },
    { id: 60, category: "Physiology", question: "Normal blood pH?", options: ["5.0","6.2","7.35–7.45","8.5"], correctAnswer: "7.35–7.45" },
  ];



const [selectedAnswer, setSelectedAnswer] = useState(null);
const [score, setScore] = useState(0);
const [isFinished, setIsFinished] = useState(false);
const [showFeedback, setShowFeedback] = useState(false);
const [seconds, setSeconds] = useState(0)
const [n, setN] = useState(0);
const [endIt, setEndIt] = useState(false)
const {width, height} = useWindowSize();

useEffect(() => {
  setSeconds(0);
  const interval = setInterval (() => {setSeconds(prev => prev +1);}, 1000);
  return () => clearInterval(interval);
}, [n]);

useEffect(() => {
  if (seconds === 20)
  {if (n < quizQuestions.length - 1) {setN(prev => prev + 1);}}}, [seconds]);
 


const reStart = () => {
  setN(0)
  setScore(0)
  setSeconds(0)
  setShowFeedback(false)
  setQuizQuestions(getQuestions())
  setIsFinished(false)
  setEndIt(false)
}

const handleAnswer = (option) => {
  if (showFeedback) return

  setSelectedAnswer(option);
  setShowFeedback(true)

  if (option === quizQuestions[n].correctAnswer) {setScore(prevScore => prevScore + 1);}
}

const getButtonStyle = (option) => {
  if (!showFeedback) 
    return "bg-gray-600 hover:scale-105 transition-transform duration-200";
  

  if (option === quizQuestions[n].correctAnswer) return "bg-emerald-600"
  if (option === selectedAnswer) return "bg-rose-500";
}

  const Next = () => {
    if (n + 1 < quizQuestions.length) {setN(n + 1)
      setSelectedAnswer(null)
      setShowFeedback(false) }
      else {
        setIsFinished(true);}
  };

  const shuffleArray = (array) => {
    return [...array].sort(() => Math.random() - 0.5);
  };

  const getQuestions = () =>{
    const perCategory = questionLimit /3;
    const anatomy = shuffleArray (questions.filter (q => q.category === "Anatomy")).slice(0, perCategory);
        const biochem = shuffleArray (questions.filter (q => q.category === "Biochemistry")).slice(0, perCategory);
            const physiology = shuffleArray (questions.filter (q => q.category === "Physiology")).slice(0, perCategory);

            return shuffleArray ([...anatomy, ...biochem, ...physiology]);
  };

  const [quizQuestions, setQuizQuestions] = useState (getQuestions());


  

  if (isFinished) {
    return (
      <>
      <ReactConfetti
      width={width}
      height={height}
      numberOfPieces={200}
      gravity={0.3}
      recycle={false} />
    <div  className=" bg-white relative min-h-screen flex justify-center items-center" >
       <div className="absolute left-0 top-0 m-4">  
        < l-quantum size="70" speed="1.75" color="black"></l-quantum>
         </div>
           
        <div className="bg-gray-500 flex-col justify-center w-80 flex min-h-70 rounded-md  shadow-gray-700 shadow-2xl ">

      <h2 className="flex font-serif items-start text-3xl justify-center">Quiz completed!!!</h2>
      <p className="justify-center m-2 font-serif text-2xl flex">{userName}! your score is {score}</p>
      <button onClick={reStart} className="bg-gray-700 ml-22 justify-center flex w-30 m-2 p-2 drop-shadow-white text-white font-bold  rounded-md  active:bg-gray-600  hover:bg-gray-500">Restart Quiz</button>
      </div>
    </div>
    </>
    )
  }


  if (endIt) {
    return (<div  className=" bg-white relative min-h-screen flex justify-center items-center" >
       <div className="absolute left-0 top-0 m-4">  
        < l-quantum size="70" speed="1.75" color="black"></l-quantum>
         </div>
           
        <div className="bg-gray-500 flex-col justify-center w-80 flex min-h-70 rounded-md  shadow-gray-700 shadow-2xl ">

      <h2 className="flex font-serif items-start text-3xl justify-center">Quiz Cancelled!!!</h2>
      <p className="justify-center m-2 font-serif text-2xl flex">{userName}! your score is {score}</p>
      <button onClick={() => setPage("info")} className="bg-gray-700 ml-22 justify-center flex w-30 m-2 p-2 drop-shadow-white text-white font-bold  rounded-md  active:bg-gray-600  hover:bg-gray-500">Go Home</button>
      </div>
    </div>)
  }

    return (
    <>
      <div className=" bg-white min-h-screen relative flex justify-center items-center" >

         <div className="absolute left-0 top-0 m-4">  
        < l-quantum size="70" speed="1.75" color="black"></l-quantum>
         </div>
           
        <div className="bg-gray-500 w-80 relative min-h-70 rounded-md shadow-gray-700 shadow-2xl ">

            <div className=" relative justify-evenly mt-3 flex">
                                <ion-icon name="person-outline" className="size-8 gap-3 absolute mr-1 mb-1 left-5 "></ion-icon>
                                <p className="flex items-center  font-bold mt-1 ml-10 absolute mr-39" >{userName}</p>
                                <p className="flex absolute mt-1 font-bold bg-white rounded-md pr-8 p-0.5 ml-20" >Time:</p>
                                <p className="flex absolute mt-1.5 font-bold text-white bg-black rounded-md pr-0.5 pl-0.5 ml-30" >{seconds.toString().padStart(2, "0")}</p>
                                <ion-icon name="power-outline" onClick={() => setEndIt(true)} className="size-8  absolute ml-55 rounded-md bg-white cursor-pointer active:bg-red-600 "></ion-icon>
             </div>
             <div className="m-12 mb-6 mr-0 ml-55">
                                <p className="font-bold">Score: {score}</p>
             </div>
       <div>
                                    <div>
                            
                            <h1 className="ml-5 font-extralight">{quizQuestions[n].category}</h1>
                            <h2 className="ml-5 $ text-2xl mb-2 ">{quizQuestions[n].question}</h2>
                            
                           <ol key={quizQuestions[n].id} className="ml-5 mb-2 mr-90" > {quizQuestions[n].options.map((option, index) => (

                               <li key={index}  ><button onClick={() => handleAnswer(option)}
                               className={ `${getButtonStyle(option)} font-bold shadow-gray-300 w-50 rounded-md p-1 pr-50 mt-1 mb-1 hover:font-extrabold cursor-pointer`}>{option}</button> </li>
                            ))} </ol>
                        
                            </div>
                                </div>
  
                <div className="ml-5 gap-3 mt-2 flex justify-between">
             <button onClick={reStart} className="bg-gray-700 drop-shadow-white text-white font-bold p-0.5 pl-1.5 pr-1.5 rounded-md mb-8 mr-5 active:bg-gray-600  hover:bg-gray-500">Restart Quiz</button>
             {showFeedback && (
             <button onClick={Next} className="bg-white font-bold p-0.5 pl-1.5 pr-1.5 rounded-md mb-8 mr-5 active:bg-gray-600 hover:bg-gray-500  " >{n + 1 < quizQuestions.length ? "Next" : "see Result"}</button>)}
                </div>
                <div className="absolute mb-3"> <p className=" relative mt-5 bottom-12 left-23 font-bold">{n+1} of {quizQuestions.length} Questions</p>
</div>
        </div>

    </div>

                </>
    )
}

export default Questions