let display = document.querySelector(`#display`);
let btnum = document.querySelectorAll(`.n`);
let btnop = document.querySelectorAll(`.op`);

let equal = document.getElementById(`equal`);
let back = document.getElementById(`back`);
let clear = document.getElementById(`clear`);

let a = ``;
let op;
let b = ``;
let count = 0;

let result = ``;
// for(let i = 0 ; i < btnum.length ; i++){
//     btnum[i].addEventListener(`click`, () => {
//         display.value += btnum[i].textContent;
//         a = display.value;
//     });
// }

btnum.forEach((btn, i) => 
    btnum[i].addEventListener(`click`, () => {
        switch(count){
            case 0:
                count++;
                a = btnum[i].textContent;
                display.value = btnum[i].textContent;   
                break;
            case 1:
                a += btnum[i].textContent;
                display.value += btnum[i].textContent;                 
                break;
            case 2:
                count++;
                b = btnum[i].textContent;
                display.value += btnum[i].textContent;                      
                break;
            case 3:
                b += btnum[i].textContent;
                display.value += btnum[i].textContent;                  
                break;
        }
    })
);

btnop.forEach((btn, i) => 
    btnop[i].addEventListener(`click`, () => {
        
        if(count === 1){
            op = btnop[i].getAttribute(`id`);
            display.value += btnop[i].textContent;
            count++;
        }
        else if(count === 2){
            op = btnop[i].getAttribute(`id`);
            display.value = display.value.substring(0, display.value.length - 1);
            display.value += btnop[i].textContent;
        }
        // else if(count === 3){

        // }

    })
);

function maths(){
    a = Number(a);
    b = Number(b);

    switch(op){
        case `plus`:
            result = `${a + b}`;
            break;
        case `minus`:
            result = `${a - (b)}`;
            break;
        case `multi`:
            result = `${a * b}`; 
            break;
        case `divide`:
            result = `${a / b}`;
            break;                                    
    }
    display.value = result; 
};
equal.addEventListener(`click`, maths);