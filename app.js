// Birinchi usul
function fakeBin(x) {
    let result = []
    const myArr = x.split('')

    for(el of myArr) {
        if(el >= 5) {
            result.push(1)
        } else {
            result.push(0)
        }
    }
    return result.join('')
}

console.log(fakeBin('123456712983498'))

// Ikkinchi usul
//function fakeBin(x) {
  //  const newArr = x.split('')
   // const result = newArr.map(el => el >= 5 ? 1 : 0).join('')
//}
// console.log(fakeBin('123456712983498'))