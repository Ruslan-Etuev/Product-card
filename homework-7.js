function showWeather(city, temperature) {
  console.log(`Сейчас в ${city} температура ${temperature} градусов по цельсии`)
}
showWeather('Нью Йорк','28')

const speedLight=299792458
function compareSpeed(currentSpeed) {
  if (currentSpeed > speedLight) {
    console.log("Сверхсветовая скорость");
  
  } else if (currentSpeed < speedLight) {
    console.log("Субсветовая скорость");
    
  } else {
    console.log("Скорость света");
  }
  }
  compareSpeed(300000000)
  compareSpeed(290000000)
  compareSpeed(299792458)

const product="хлеб"
const productPrice=5

function budget(myBudget) {
  if (myBudget>=productPrice) {
    console.log(`${product} приобретен. Спасибо за покупку!`);
    
  } else {
    const Debt=productPrice-myBudget
    console.log(`Вам не хватает ${Debt}$, пополните баланс`);
    
  }
}
budget(10)
budget(4)

function calculatePerimeter (length, width) {
  const formula=(length+width)*2
  console.log(`Периметр прямоугольника: ${formula}см'`);
  
}
calculatePerimeter (8,4) 

const firstNumber=10
const secondNumber=8
const thirdNumber=6
  console.log(`Сумма чисел ${firstNumber+secondNumber+thirdNumber}`);
  console.log(`Производное чисел ${firstNumber*secondNumber*thirdNumber}`);
  
  


  

