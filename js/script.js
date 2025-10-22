let container=document.querySelector(".container")
let registerBtn=document.querySelector(".register-btn")
let loginBtn=document.querySelector(".login-btn")
let logbutton=document.querySelector("#login")
let registerButton=document.querySelector("#register")


let fullname=document.querySelector("#user-register")
let password=document.querySelector("#password-register")
let email=document.querySelector("#email-register")

let nameLogin=document.querySelector("#user-login")
let passwordLogin=document.querySelector("#password-login")


let username=localStorage.getItem("username")
let useremail=localStorage.getItem("useremail")
let userpassword=localStorage.getItem("userpassword")

registerBtn.addEventListener("click",function(){
    container.classList.add("active")
})

loginBtn.addEventListener("click",function(){
    container.classList.remove("active")
})

logbutton.addEventListener("click",function(e){
    // e.preventDefault()
       


    if(nameLogin.value!==""&&passwordLogin.value!==""){
        if(nameLogin.value===username&&passwordLogin.value===userpassword){
             alert(`welcome back ${username}`)
             nameLogin.value=""
             passwordLogin.value=""
    }else{
        alert(`incorrect email or password`)
        nameLogin.value=""
             passwordLogin.value=""
    }
        }
})

registerButton.addEventListener("click",function(e){
    // e.preventDefault()

    if(fullname.value!==""&&password.value!==""&&email.value!==""){
        alert(`welcome ${fullname.value} the account has been created `)

        localStorage.setItem("username",fullname.value)
        localStorage.setItem("useremail",email.value)
        localStorage.setItem("userpassword",password.value)


        username=fullname.value
        useremail=email.value
        userpassword=password.value

        fullname.value=""
        password.value=""
        email.value=""
    }
})
