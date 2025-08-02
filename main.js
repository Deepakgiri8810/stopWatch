let number = document.querySelector(".number");
let btnContainer = document.querySelector(".btnContainer");
let startBtn=document.querySelector(".startBtn");
let setIntervalID;
let stratCount=1

const start=()=>{
  setIntervalID= setInterval(()=>{
    number.innerText=stratCount++
  },1000)
}


const resetBtn=()=>{
  number.innerText=0
  clearInterval(setIntervalID)
  stratCount=0
}

const stop=()=>{
  clearInterval(setIntervalID)
}

const getTime=()=>{
  let newPara=document.createElement("p");
  newPara.classList.add("getTimePara");
  
  newPara.innerText=`Your time is ${number.innerText} seconds`

  document.querySelector(".getTimeDiv").appendChild(newPara);

}

const clearTime=()=>{
  document.querySelector(".getTimeDiv").innerHTML="";
}
startBtn.addEventListener("click",()=>{
  start()
})

document.querySelector(".reset").addEventListener("click",()=>{
  resetBtn()
})

document.querySelector(".stop").addEventListener("click",()=>{
  stop()
})

document.querySelector(".getTime").addEventListener("click",()=>{
  getTime()
})

document.querySelector(".clearTime").addEventListener("click",()=>{
  clearTime()
})