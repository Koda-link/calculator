let display = document.querySelector(`#display`);
let btnum = document.querySelectorAll(`.n`);
let btnop = document.querySelectorAll(`.op`);

let a;
let op;

// for(let i = 0 ; i < btnum.length ; i++){
//     btnum[i].addEventListener(`click`, () => {
//         display.value += btnum[i].textContent;
//         a = display.value;
//     });
// }
btnum.forEach((btn, i) => 
    btnum[i].addEventListener(`click`, () => {
        display.value += btnum[i].textContent;
        a = display.value;
    })
);

btnop.forEach((btn, i) => 
    btnop[i].addEventListener(`click`, () => {
        display.value += btnop[i].textContent;
        op = btnop[i].getAttribute(`id`);
    })
);
