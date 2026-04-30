let display = document.querySelector(`#display`);
let btnum = document.querySelectorAll(`.n`);

let a;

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
    }));