const buttons = document.querySelectorAll('.categ button');

const items = document.querySelectorAll('.cont');

items[0].setAttribute('categ', 'lunch');
items[1].setAttribute('categ', 'lunch');
items[2].setAttribute('categ', 'lunch');
items[3].setAttribute('categ', 'shakes');
items[4].setAttribute('categ', 'shakes');
items[5].setAttribute('categ', 'shakes');
items[6].setAttribute('categ', 'breakfast');
items[7].setAttribute('categ', 'breakfast');
items[8].setAttribute('categ', 'breakfast');


function All() {
    for(let i = 0; i < items.length; i++){
        items[i].style.display = 'flex';
    }
    Show();
}

function Breakfast() {
    for(let i = 0; i < items.length; i++){
        if (items[i].getAttribute('categ') === 'breakfast'){
            items[i].style.display = 'flex';
        } else {
            items[i].style.display = 'none';
        }
        
    }
    Show();
}

function Lunch() {
    for(let i = 0; i < items.length; i++){
        if (items[i].getAttribute('categ') === 'lunch'){
            items[i].style.display = 'flex';
        } else {
            items[i].style.display = 'none';
        }
        
    }
    Show();
}

function Shake() {
    for(let i = 0; i < items.length; i++){
        if (items[i].getAttribute('categ') === 'shakes'){
            items[i].style.display = 'flex';
        } else {
            items[i].style.display = 'none';
        }
        
    }
    Show();
}


function Show() {
    const subDiv = document.querySelectorAll('.sub-div');

    let seeItems = [];
    for(let i = 0; i < items.length; i++){
        if (items[i].style.display !== 'none'){
            seeItems.push(items[i]);
        }
    }

    for(let i = 0; i < subDiv.length; i++){
        subDiv[i].innerHTML = '';
    }

    let contItems = 0;
    for (let i = 0; i < seeItems.length; i++) {
        subDiv[contItems].appendChild(seeItems[i]);

        if ((i + 1) % 2 === 0) {
            contItems++;
        }
    }


}

buttons[0].addEventListener('click', All);
buttons[1].addEventListener('click', Breakfast);
buttons[2].addEventListener('click', Lunch);
buttons[3].addEventListener('click', Shake);