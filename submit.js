// let input = document.getElementById("input");
// let inputemail = document.getElementById("inputemail");
// let submit = document.getElementById("submit");
// let myfrom = document.getElementById("myfrom");

// myfrom.addEventListener("submit",(e)=>{
//     e.preventDefault();
//     submit.innerText 
//     =`from submit`
//     alert("the form submit")

//     // alert ("from submit")

// })
let showmsg = document.getElementById("showmsg");
let para = document.createElement("p");

showmsg.addEventListener("keydown",()=>{
    para.innerText = `you press ${showmsg.value}`
})

document.body.appendChild(para)

let countnumber = document.getElementById("countnumber");
let para1 = document.createElement("p");

let count = 0;

countnumber.addEventListener("click",()=>{
    count++;
    para1.innerText = `you press ${count} time`
})

document.body.appendChild(para1);


let pic = document.getElementById("pic");

pic.addEventListener("mouseover",()=>{
    pic.src ="2nd.jpg";
})

let fragment = document.createDocumentFragment();
let prant = document.getElementById("prant");

for (let i = 0; i <= 20; i++) {
    let list = document.createElement("li");
    list.innerText = `This is index number ${i}`;

    if (i % 2 === 0) {
        list.style.color = "yellow";
        list.innerText = `yellow color is Even ${i}`
    }else{
        list.style.color = "red"
        list.innerText= `red is odd ${i}`
        list.style.fontSize = "40px";
    }

    fragment.appendChild(list);
}

prant.appendChild(fragment); // ✅ spelling ঠিক করলাম
