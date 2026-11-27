let timer = document.querySelector(".time")
let wish_time = document.querySelector(".wishTime")
let tab
let tab1

function spechapi() {
    let text_1 = timer.innerHTML
    let text_2 = wish_time.innerHTML

    let combine = text_1 + " " + text_2

    const speak = new SpeechSynthesisUtterance(combine)

    speak.lang = "hi-IN"
    speak.rate = 1
    speak.volume = 1
    speak.pitch = 1.2

    speechSynthesis.speak(speak)
}


function time_Function() {
    let dt = new Date()
    
    dt.toLocaleTimeString()
    
    if (dt.getHours() >= 4 && dt.getHours() < 12) {
        timer.innerHTML = `Your Time : ${dt.getHours()}:${dt.getMinutes()} : ${dt.getSeconds()}`
        wish_time.innerHTML = "Good Morning Sir"
    } else if (dt.getHours() >= 12 && dt.getHours() < 16) {
        timer.innerHTML = `Your Time : ${dt.getHours()}:${dt.getMinutes()} : ${dt.getSeconds()}`
        wish_time.innerHTML = "Good Afternoon Sir"
    } else if (dt.getHours() >= 16 && dt.getHours() < 20) {
        timer.innerHTML = `Your Time : ${dt.getHours()}:${dt.getMinutes()} : ${dt.getSeconds()}`
        wish_time.innerHTML = "Good Evening Sir"
    } else {
        timer.innerHTML = `Your Time : ${dt.getHours()}:${dt.getMinutes()} : ${dt.getSeconds()}`
        wish_time.innerHTML = "Good Night Sir"
    }
}

tab1 = setInterval(() => {
    time_Function()
}, 1000);

tab = setInterval(() => {
    spechapi()
}, 1000);

let mode = true

document.querySelector("button").addEventListener("click", () => {
    if(mode) {
        mode = false
        clearInterval(tab)
        document.querySelector("button").innerText = "Resume"
    } else {        
        document.querySelector("button").innerText = "Paused"
        mode = true
    }
})