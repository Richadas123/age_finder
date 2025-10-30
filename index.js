let isDOBopen = false;
let dob;


const icon = document.getElementById("icon");
const settingContent = document.getElementById("setting_content");

const initialText = document.getElementById("initialText");
const finalText = document.getElementById("finalText");
const btn = document.getElementById("btn");
const dobInput = document.getElementById("dobInput");

const yearEL = document.getElementById("year");
const monthEL = document.getElementById("month");
const dayEL = document.getElementById("day");


const makeTwoDigitNumber = (num) => {
    return num > 9 ? num : `0${num}`;
}

const toggleDOB = () =>{
    if(isDOBopen==true){
        settingContent.classList.add("hide");
    }else{
        settingContent.classList.remove("hide");
    }

    isDOBopen = !isDOBopen;
}


const updateTimer = () => {
    const currentDate = new Date();
    let years = currentDate.getFullYear() - dob.getFullYear();
    let months = currentDate.getMonth() - dob.getMonth();
    let days = currentDate.getDate() - dob.getDate();

    yearEL.innerHTML = makeTwoDigitNumber(years);
    monthEL.innerHTML = makeTwoDigitNumber(months);
    dayEL.innerHTML = makeTwoDigitNumber(days);
    
};


const contentToggler = () => {
    if (dob) {
        initialText.classList.add("hide");
        finalText.classList.remove("hide");
        updateTimer();
    } else {
        finalText.classList.add("hide");
        initialText.classList.remove("hide");
    }
}

const setDOB = () => {

    const dateString = dobInput.value;
    dob = dateString ? new Date(dateString) : null;
    
    contentToggler();
}


icon.addEventListener("click", toggleDOB);
btn.addEventListener("click", setDOB);






