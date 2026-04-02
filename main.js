
let ul = document.querySelector('.ul')

let users = [
{name: 'Dinara💕', familyasi: 'Tursunboyeva💖'},

{name: 'Samira💕', familyasi: 'Rashidova💖'},

{name: 'Omina💕', familyasi: 'Abdullayeva💖'},

{name: 'Diana💕', familyasi: 'Raximova💖'},

{name: 'Odina💕', familyasi: 'Ravshanova💖'},

{name: 'Omina💕', familyasi: 'Baxtiyorova💖'},
]

users.forEach((item)=>{
    ul.innerHTML += `<li>
    <span> ${item.name} </span>
    <span> ${item.familyasi} </span>
    
    </li>`
})

// let text = document.querySelector('.t')
let btn  = document.querySelector('.btn ')
let btn1 = document.querySelector('.btn1')

btn.addEventListener('click', ()=>{
    ul.classList.add('red')
    ul.classList.remove('blue')
})

btn1.addEventListener('click', ()=>{
    ul.classList.add('blue')
})

let btn2 = document.querySelector('.btn2')
let btn3 = document.querySelector('.btn3')

btn2.addEventListener('click', ()=>{
ul.classList.add('hidden')
})

btn3.addEventListener('click', ()=>{
ul.classList.add('show')
})  
