const user= {
  name: "Ruslan",
  surname: "Cherkess",
  age: 45,
  country: "Russia",
  city: "Baksan",
  status: "married",
  post: "frontend developer", 
  email: "cherkess@gmail.com",
}
console.log(user);


const carInfo={
  brand: "Volkswagen",
  model: "Passat",
  year: 2009,
  transmission: "automat",
  color: "white",
  carOwner: {
  owner:user
  }
}
console.log(carInfo);


function checkProperty(has) {
  if (!has.property) {
    has.property="maxspeed";
  } 
}
checkProperty(carInfo);
console.log(carInfo);


function showProperty(car, key) {
  console.log(car [key]);
}
const car={
  brand: "AUDI",
  year: 2020,
}
showProperty (car,"brand")

const products=["apple", "pineapple", "orange"]
console.log(products)

const marvelMovies=[
  {name: "Человек паук",
   year: 2002,
   genre: "комикс"},

  {name: "Железный человек",
   year: 2003,
   genre: "комикс"},

  {name: "Капитан Америка",
   year: 2005,
   genre: "комикс"}
];
marvelMovies.push({название:"Мстители", год:2006, жанр: "комикс"});

console.log(marvelMovies);

const dcMovies=[
  {name: "Бэтмен",
   year: 2002,
   genre: "комикс"},
  
  {name: "Супермен",
   year: 2003,
   genre: "комикс"},

  {name: "Доктор Стрендж",
   year: 2005,
   genre: "комикс"}
]
const allMovies=[...marvelMovies,...dcMovies];

console.log(allMovies);


function checkAllmovies (year) {
  return year.map ((movie)=>{
  if (movie.year<=2003) {
    movie.isOld=true;
  } else {
    movie.isOld=false;
  }
  return movie;
  });
}
  const saveResult=checkAllmovies (allMovies);
  console.log(saveResult);

