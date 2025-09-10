const listelement=document.getElementById("listitem");
const list=document.getElementById("to-do-list")
let listitem;
listelement.addEventListener("input",function(e){
    listitem=e.target.value;
   
})

let tasks=JSON.parse(localStorage.getItem("tasks"))||[];
tasks.forEach(element => {
    console.log(element);
});
tasks.forEach(task=>{
    let item=document.createElement("li");
    item.innerText=task;
    list.appendChild(item);
     let removebtn=document.createElement("button");
    removebtn.classList.add("butt");
    removebtn.innerText="-";
    item.append(removebtn);
    removebtn.addEventListener("click",function(e){
        item.remove()
        tasks=tasks.filter(task=>task!==item.innerText.replace("-","").trim())
        console.log(tasks);
        localStorage.setItem("tasks",JSON.stringify(tasks))
    })
    

})

/* getting products form apiiii*/



function AddToList(){
    if(!listitem ||listitem.trim()===""){console.log("it is empty");return;}
    let listitemm=document.createElement("li");
    listitemm.innerText=listitem;
    tasks.push(listitem);
    localStorage.setItem("tasks",JSON.stringify(tasks));
    list.append(listitemm);
    let removebtn=document.createElement("button");
    removebtn.classList.add("butt");
    removebtn.innerText="-";
    listitemm.append(removebtn);
    listelement.value="";
    listitem=""; 
    removebtn.addEventListener("click",function(e){
        listitemm.remove()
    })
}
const login_form=document.getElementById("login");
const signup_form=document.getElementById("signup")
login_form.style.display="none";
const login_form_displayer=document.getElementById("login-toggle");

function login_form_toggler(){
    signup_form.style.display="none";
    login_form.style.display="block";
}
function signup_form_toggler(){
    signup_form.style.display="block";
    login_form.style.display="none";
}
const login_email=document.getElementById("login_emaill");
const login_password=document.getElementById("login_password");
let login_email_value;
let login_password_value
login_email.addEventListener("input",function(e){
    login_email_value=e.target.value;
    console.log(login_email_value);
})
login_password.addEventListener("input",function(e){
    login_password_value=e.target.value;
    console.log(login_password_value)
})
function validate_email(){
    if(!login_email_value || login_email_value.trim=="") {console.log("plz enter valid email"); return;}
    if(!login_password_value || login_password_value=="" || login_password_value.length<8){console.log("plz enter password greter than 8"); return;}
    window.location.href="./home.html"
}
console.log("start");
setTimeout(()=>{console.log("after 2 seconds")},2000);
console.log("end");
