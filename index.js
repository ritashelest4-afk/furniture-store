const items =document.querySelectorAll('.item');

items.forEach(item => {
    item.addEventListener ('mouseover', ()=>{
    removeFocus();
    item.classList.add ('selected');
})

removeFocus = () => {
    items.forEach (item => {
        item.classList.remove ('selected');
    })
}
})

function shopCountdown (){
    const shopDate = new Date ("December 1, 2025 00:00");
    const now = new Date();
    const diff = shopDate - now;

    const msinSecond = 1000;
    const msinMinute = 60*1000;
    const msinHour = 60*60*1000;
    const msinDay = 24*60*60*1000;

    const displayDay = Math.floor(diff/msinDay);
    document.querySelector('.days').textContent = displayDay;
    const displayHour = Math.floor((diff%msinDay)/msinHour);
    document.querySelector('.hours').textContent = displayHour;
    const displayMinute = Math.floor((diff%msinHour)/msinMinute);
    document.querySelector('.minutes').textContent = displayMinute;
    const displaySecond = Math.floor((diff%msinMinute)/msinSecond);
    document.querySelector('.seconds').textContent = displaySecond;

    if (diff <= 0) {
        document.querySelector('.days').textContent = 0;
        document.querySelector('.hours').textContent = 0;
        document.querySelector('.minutes').textContent = 0;
        document.querySelector('.seconds').textContent = 0;

        clearInterval (timerID);
        openShop();
    }

}

let timerID = setInterval (shopCountdown,1000);

function openShop () {
    const heading = document.querySelector("h1");
    heading.textContent = 'We are finally open!';
    heading.classList.add = ('pink');
}    

const myButton = document.querySelector ('#myBTN');

myButton.addEventListener('click', function(){
    document.querySelector('#myAudio').play();
})

