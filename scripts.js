let segmap = {}
let clock = []
let lastRecordedMinute = 0

let updateLoop = function() {
    setupMap()
    setSegments()
    setInterval(updateClock, 1000)
} 

let setupMap = function() {
    segmap = {
        1: [0, 0, 1, 0, 0, 1, 0],
        2: [1, 0, 1, 1, 1, 0, 1],
        3: [1, 0, 1, 1, 0, 1, 1],
        4: [0, 1, 1, 1, 0, 1, 0],
        5: [1, 1, 0, 1, 0, 1, 1],
        6: [1, 1, 0, 1, 1, 1, 1],
        7: [1, 1, 1, 0, 0, 1, 0],
        8: [1, 1, 1, 1, 1, 1, 1],
        9: [1, 1, 1, 1, 0, 1, 1],
        0: [1, 1, 1, 0, 1, 1, 1]
    }
}

let setSegments = function() {
    for (let i = 0; i < 4; i++) {
        let segments = []
        for (let j = 0; j < 7; j++){
            let currentID = `seg${i}${j}`
            let current = document.getElementById(currentID) 
            segments.push(current)
        }
        clock.push(segments)
    }
    //console.log(clock)
}

let updateClock = function() {
    let time = new Date()
    let hours = time.getHours()
    let minutes = time.getMinutes()
    console.log(hours, minutes)
    if (minutes === lastRecordedMinute) {
        return
    }
    let hoursTen, hoursOne = null
    if (hours < 10) {
        hoursOne = hours
        hoursTen = 0
    } else {
        hoursTen = hours.toString().charAt(0)
        hoursOne = hours.toString().charAt(1)
    }
    lastRecordedMinute = minutes

    let minutesTen = minutes.toString().charAt(0)
    let minutesOne = minutes.toString().charAt(1)
    numbers = [hoursTen, hoursOne, minutesTen, minutesOne]
    //console.log("Current time: " + hours + ":" + minutes)
    //console.log(`Hour is made up of parts ${hoursTen} and ${hoursOne}`)
    //console.log(`Minutes is made up of parts ${minutesTen} and ${minutesOne}`)
    console.log(numbers)
    deactivateAll()
    for (let i = 0; i < 4; i++) {
        activateSegments(clock[i], numbers[i])
    }
    
}

let deactivateAll = function() {
    for (let segs of clock) {
        for (let part of segs) {
            part.classList.remove('active')
        }
    }
}

let activateSegments = function(part, number) {
    console.log(part, number)
    if (number == '') number = '0'
    let pattern = segmap[number]
    for (let i = 0; i < pattern.length; i++) {
        if (pattern[i] === 1) {
            part[i].classList.add('active')
        }
    }
}