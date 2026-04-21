// function change() {
//   let ele = document.getElementById("abc");
//   ele.innerText = "Manish Nirmal";
//   ele.style.backgroundColor = "yellow"
//   ele.style.color = "green"
//   console.log(ele.innerText)

// }

//-------------------------------------------------------------------------------------------------

function change(){
    let firstName = document.getElementById("user").value
    let password = document.getElementById("password").value
    let email = document.getElementById("email").value

      let gender = "";
            let genderOptions = document.getElementsByName("gender");
            console.log(genderOptions);
            
            for (let i = 0; i < genderOptions.length; i++) {
                if (genderOptions[i].checked) {
                    gender = genderOptions[i].value;
                }
         }

let getUser={
    firstName:firstName,
    password:password,
    email:email,
    gender:gender
}
console.log(getUser)

    }

