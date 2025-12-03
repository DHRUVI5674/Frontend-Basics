let plus = document.querySelector("#plus");
let minus = document.querySelector("#minus");
let number = document.querySelector("#num");
let numvar = 0;

plus.addEventListener('click',function(){
     numvar++;
     number.textContent = numvar;
     localStorage.setItem('numStore',numvar);
})
minus.addEventListener('click',function(){
    numvar--;
     number.textContent = numvar;
     localStorage.setItem('numStore',numvar);
})
