/**
const a = 3
const b = 4
const c = 5
if (a+b>c && a+c>b && b+c>a){
    console.log('Существует')
    if (a===b&&b===c){
        console.log('Прямоугольный')
    } else if(a === b|| a===c||b===c){
        console.log('Равнобедренный')
    } else if(a**2 + b**2 === c**2 ||
        b**2 + c**2 === a**2 ||
        a**2 + c**2 === b**2
    ) {
        console.log('Прямоугольный')
    }else{
        console.log('Обычный')
    }

} else {
    console.log('Не существует')
}
*/
const a = 3
const b = 4
const c = 5
if (a+b<=c || a+c<=b || b+c<=a){
    console.log('Не существует')
}
     else if(a===b&&b===c){
        console.log('Равносторонний')
    } else if(a === b|| a===c||b===c){
        console.log('Равнобедренный')
    } else if(a**2 + b**2 === c**2 ||
        b**2 + c**2 === a**2 ||
        a**2 + c**2 === b**2
    ) {
        console.log('Прямоугольный')
    }else{
        console.log('Обычный')
    }