
const images=[
'images/p2.jpg',
'images/p3.jpg',
'images/p4.jpg',
'images/p5.jpg',
'images/p1.png'
]






const sliderImg = document.querySelector('.slide'); 

let currentIndex=0
function nextImage() {
  currentIndex = (currentIndex + 1) % images.length;
  sliderImg.src = images[currentIndex];
}

function prevImage() {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  sliderImg.src = images[currentIndex];
}

function firstClick(){
    currentIndex=0;
    sliderImg.src=images[currentIndex]
}

function secondClick(){
    currentIndex=1;
    sliderImg.src=images[currentIndex]
}

function thirdClick(){
    currentIndex=2;
    sliderImg.src=images[currentIndex]
}
function fourthClick(){
    currentIndex=3;
    sliderImg.src=images[currentIndex]
}

 const radio1 = document.getElementById('radio1');
  const radio2 = document.getElementById('radio2');
  const singleSubscription = document.getElementById('singleSubscription');
  const doubleSubscription = document.getElementById('doubleSubscription');
singleSubscription.style.display = 'none';
 doubleSubscription.style.display = 'none';
  radio1.addEventListener('change', () => {
    singleSubscription.style.display = 'block';
    doubleSubscription.style.display = 'none';
  });

  radio2.addEventListener('change', () => {
    singleSubscription.style.display = 'none';
    doubleSubscription.style.display = 'block';
  });

const symbols = document.querySelectorAll('.plus');






symbols.forEach(symbol => {
  symbol.addEventListener('click', () => {
    symbol.textContent = symbol.textContent === '−' ? '+' : '−';
    const para = symbol.closest('.sec1').querySelector('.paragraph');
    para.style.display= para.style.display==='block' ? 'none' : 'block';
  });
});


const numbers = document.querySelectorAll('.progress-number');

numbers.forEach(num => {
  let start = 0;
  const end = parseInt(num.dataset.value);
  const speed = 20;

  const counter = setInterval(() => {
    start++;
    num.textContent = start + '%';

    if (start >= end) {
      clearInterval(counter);
    }
  }, speed);
});
