const text = "abcde"
if (text.length % 2 === 0) {
    const leftPart = text.substring(0, text.length / 2)
    const rightPart = text.substring(text.length / 2)
    console.log(leftPart + rightPart)
} else{
    const centerIndex = Math.floor(text.length / 2)
    const leftPart = text.substring(0, centerIndex)
    const rightPart = text.substring(centerIndex)
    console.log(rightPart + leftPart)
}