const date = new Date()

let year = date.getFullYear(),
  month = date.getMonth(),
  day = date.getDate(),
  hours = date.getHours(),    
  minute = date.getMinutes(),
  seconds = date.getSeconds(),
  dayNumber = date.getDay()

  let months = [ 
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December"
  ]

let days = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday" 
 

]

let humanReadableDate = `${days[dayNumber]}, ${day} ${months[month]} ${year} ${hours}:${minute}:${seconds}`
    
console.log(humanReadableDate)  