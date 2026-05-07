// 第四周周二：轮播 + 吸顶 + 平滑滚动 + 回到顶部基础
// 1. 轮播图逻辑
let imgs = document.querySelectorAll('.slider img');
let prev = document.querySelector('.prev');
let next = document.querySelector('.next');
let slider = document.querySelector('.slider');
let index = 0;
let timer = null;

// 切换图片
function changeSlider() {
  imgs.forEach(item => item.classList.remove('active'));
  imgs[index].classList.add('active');
}

// 下一张
next.onclick = function() {
  index++;
  if(index >= imgs.length) index = 0;
  changeSlider();
};

// 上一张
prev.onclick = function() {
  index--;
  if(index < 0) index = imgs.length - 1;
  changeSlider();
};

// 自动轮播
function autoPlay() {
  timer = setInterval(function() {
    index++;
    if(index >= imgs.length) index = 0;
    changeSlider();
  }, 3000);
}
autoPlay();

// 鼠标移入暂停，移出继续
slider.onmouseenter = function() {
  clearInterval(timer);
};
slider.onmouseleave = function() {
  autoPlay();
};

// 2. 导航吸顶
let header = document.getElementById('header');
let backTop = document.getElementById('backTop');

window.onscroll = function() {
  let scrollTop = document.documentElement.scrollTop;
  // 导航吸顶
  if(scrollTop > 300) {
    header.classList.add('fixed');
    backTop.classList.add('show');
  } else {
    header.classList.remove('fixed');
    backTop.classList.remove('show');
  }
};

// 3. 导航平滑滚动
let navLinks = document.querySelectorAll('.nav a');
navLinks.forEach(item => {
  item.onclick = function(e) {
    e.preventDefault();
    let targetId = this.getAttribute('href').slice(1);
    let targetDom = document.getElementById(targetId);
    targetDom.scrollIntoView({
      behavior: 'smooth'
    });
  };
});

// 4. 回到顶部点击事件
backTop.onclick = function() {
  let timerTop = setInterval(function() {
    let top = document.documentElement.scrollTop;
    document.documentElement.scrollTop = top - 50;
    if(top <= 0) {
      clearInterval(timerTop);
    }
  }, 20);
};