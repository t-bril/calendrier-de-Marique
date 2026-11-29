// let button_list = document.getElementsByClassName("locked")
let color = '#007';
let bg = '#eee'
let data;

today = new Date().getDate();
if (new Date().getMonth() < 11){
    today = 0;
}


function get_info() {
  return fetch('data.json')
    .then(response => {
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
      return response.json();
    })
    .then(data => data)
    .catch(error => {
      console.error('Failed to fetch data:', error);
      return undefined; // ou relancer l'erreur selon ton besoin
    });
}
get_info().then(_info => {set_backgrounds(_info);data =_info});


document.querySelectorAll("button").forEach(button => {
    button.addEventListener("click", () => {
        if (button.id <= today && button.className.startsWith('door')) {
            dataShow(button.id)
            show_box()
        }
    });
});



for (let i=1; i<=today; i++) {
    button = document.getElementById(i);
}

function set_backgrounds(data) {
    for (let i=1; i<=today; i++) {
        console.log('url("'+data[i][0]+'")')
        document.getElementById(i).style.backgroundImage = 'url("'+data[i][0]+'")';
    }
    for (let i=today+1; i<=25; i++) {
        button = document.getElementById(i);
        button.className += ' locked';
        button.innerHTML = i+'🔒';
    }
}

function show_box() {
    let popupContainer = document.getElementById('popup-container')
    popupContainer.style.top = '50px';
}

function hide_box() {
    let popupContainer = document.getElementById('popup-container');
    popupContainer.style.top = '-100vh';
}

function dataShow(daySelected){
    img = document.getElementById('popup-img');
    date = document.getElementById('popup-date');
    text = document.getElementById('popup-text');
    let [inImg,inAlt,inDate,inText] = data[String(daySelected)];
    img.src = inImg;
    img.alt = inAlt
    date.innerHTML = inDate;
    text.innerHTML = inText;
}
/*
*/