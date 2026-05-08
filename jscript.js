let display = document.querySelector(`#display`);
let number = document.querySelectorAll(`.n`);
let operator = document.querySelectorAll(`.op`);
let decimal = document.getElementById(`decimal`);

let equal = document.getElementById(`equal`);
let back = document.getElementById(`back`);
let clear = document.getElementById(`clear`);

let a = ``;
let op = ``;
let b = ``;
let result;
let count = 0;

number.forEach((btn, i) => 
    number[i].addEventListener(`click`, () => {
        switch(count){
            case 0:
                count++;
                a = number[i].textContent;
                display.value = number[i].textContent;   
                break;
            case 1:
                a += number[i].textContent;
                display.value += number[i].textContent;                 
                break;
            case 2:
                count++;
                b = number[i].textContent;
                display.value += number[i].textContent;                      
                break;
            case 3:
                b += number[i].textContent;
                display.value += number[i].textContent;                  
                break;
            case 4:
                a = number[i].textContent;
                display.value = number[i].textContent;
                count = 1;                
                break;
        }
    })
);
decimal.addEventListener(`click`, () => {decimal.disabled = true;});

operator.forEach((btn, i) => 
    operator[i].addEventListener(`click`, () => {
        decimal.disabled = false;
        if(count === 1){
            op = operator[i].getAttribute(`id`);
            display.value += operator[i].textContent;
            count++;
        }
        else if(count === 2){
            op = operator[i].getAttribute(`id`);
            display.value = display.value.substring(0, display.value.length - 1);
            display.value += operator[i].textContent;
        }
        else if(count === 3 || count === 4){
            maths();
            if(display.value !== `you ∞ joker`){
                a = display.value;
                op = operator[i].getAttribute(`id`);
                display.value += operator[i].textContent;
                count = 2;
            }
        }
    })
);

function clean(){
    decimal.disabled = false;
    display.value = ``;
    count = 0;
    a = ``;
    op = ``;
    b = ``;
    result = ``;
}
function maths(){
    a = Number(a);
    b = Number(b);
       
    if(count === 3 && op === `divide` && b === 0){
        clean();
        result = `you ∞ joker`;
        display.value = result;
    }
    else if(count === 3){
        switch(op){
            case `plus`:
                result = a + b;
                break;
            case `minus`:
                result = a - (b);
                break;
            case `multi`:
                result = a * b; 
                break;
            case `divide`:
                result = a / b;
                break;                                    
        }
        result = result.toFixed(2);
        decimal.disabled = false;
        display.value = result;
        count++; 
    }
};

equal.addEventListener(`click`, maths);
clear.addEventListener(`click`, clean);
back.addEventListener(`click`, () => {
    display.value = display.value.substring(0, display.value.length - 1);

    if(count === 4){clean();}
    else if(count === 3){
        b = b.substring(0, b.length - 1);
        if(b.includes(`.`) === false){decimal.disabled = false;}
        if(b === ``){count--;}
    }
    else if(count === 2 && display.value.includes(`+`) === false
                    && display.value.includes(`-`) === false
                    && display.value.includes(`×`) === false
                    && display.value.includes(`÷`) === false){
        if(display.value.includes(`.`) === true){decimal.disabled = true;}               
        op = ``;
        count--;
    }
    else if(count === 1){
        a =  a.substring(0, a.length - 1);
        if(a.includes(`.`) === false){decimal.disabled = false;}
        if(a === ``){count--;}      
    }
});