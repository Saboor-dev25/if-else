var userdrink = prompt('Enter the name of drink you want?')
var size = prompt('Enter the size: 2.5L , 1.5L , 1L').toUpperCase()
var price = 0

if (userdrink === 'fizup' && size === '2.5L') {
    price = 250
    console.log(`The price of ${size} ${userdrink} is ${price}.`)
}

 else if (userdrink === 'fizup' && size === '1.5L') {
    price = 170
    console.log(`The price of ${size} ${userdrink} is ${price}.`)
}

else if (userdrink === 'fizup' && size === '1L') {
    price = 150
    console.log(`The price of ${size} ${userdrink} is ${price}.`)
}

else if (userdrink === 'colanext' && size === '2.5L') {
    price = 250
    console.log(`The price of ${size} ${userdrink} is ${price}.`)
}

else if (userdrink === 'colanext' && size === '1.5L') {
    price = 170
    console.log(`The price of ${size} ${userdrink} is ${price}.`)
}

else if (userdrink === 'colanext' && size === '1L') {
    price = 150
    console.log(`The price of ${size} ${userdrink} is ${price}.`)
}

else if (userdrink === 'pakola' && size === '2.5L') {
    price = 250
    console.log(`The price of ${size} ${userdrink} is ${price}.`)
}

else if (userdrink === 'pakola' && size === '1.5L') {
    price = 170
    console.log(`The price of ${size} ${userdrink} is ${price}.`)
}

else if (userdrink === 'pakola' && size === '1L') {
    price = 150
    console.log(`The price of ${size} ${userdrink} is ${price}.`)
}

else {
    console.log(`${userdrink} is not available!!!`)
}




