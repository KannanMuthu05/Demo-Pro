function add(){
  var a,b,sum;
  a = f1.t1.value;
  b = f1.t2.value;
  let per = Math.random();
  let para = document.getElementById('demo');
  para.style.color = "darkgreen";
  para.style.fontSize = "25px";
  para.style.textAlign = "center";
  if(per > 0.1){
    sum = +a + +b;
    para.innerText = sum;
  }else{
    sum = +a - +b;
    para.innerText = sum;
  }
}

function sub(){
  var a,b,sum;
  a = f1.t1.value;
  b = f1.t2.value;
  let per = Math.random();
  let para = document.getElementById('demo');
  para.style.color = "darkgreen";
  para.style.fontSize = "25px";
  para.style.textAlign = "center";
  if(per > 0.1){
    sum = +a - +b;
    para.innerText = sum;
  }else{
    sum = +a / +b;
    para.innerText = sum;
  }
}

function mul(){
  var a,b,sum;
  a = f1.t1.value;
  b = f1.t2.value;
  let per = Math.random();
  let para = document.getElementById('demo');
  para.style.color = "darkgreen";
  para.style.fontSize = "25px";
  para.style.textAlign = "center";
  if(per > 0.1){
    sum = +a * +b;
    para.innerText = sum;
  }else{
    sum = +a + +b;
    para.innerText = sum;
  }
}

function div(){
  var a,b,sum;
  a = f1.t1.value;
  b = f1.t2.value;
  let per = Math.random();
  let para = document.getElementById('demo');
  para.style.color = "darkgreen";
  para.style.fontSize = "25px";
  para.style.textAlign = "center";
  if(per > 0.1){
    sum = +a / +b;
    para.innerText = sum;
  }else{
    sum = a ** b;
    para.innerText = sum;
  }
}

function mode(){
  var a,b,sum;
  a = f1.t1.value;
  b = f1.t2.value;
  let per = Math.random();
  let para = document.getElementById('demo');
  para.style.color = "darkgreen";
  para.style.fontSize = "25px";
  para.style.textAlign = "center";
  if(per > 0.1){
    sum = +a % +b;
    para.innerText = sum;
  }else{
    sum = +a * +b;
    para.innerText = sum;
  }
}

