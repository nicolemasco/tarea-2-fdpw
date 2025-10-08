document.getElementById("btn-login").addEventListener("click", login); 

function validation_alert(ptext) {
    swal.fire({
        title: "Verificá los campos ingresados",
        text: ptext,
        confirmButtonText: "Reintentar",
        confirmButtonColor: "#fe391fff",
        html: '<iframe width="320" height="240" frameborder="0" src="https://lottie.host/embed/c8fbba86-3d24-44be-b99f-3617caf88e3e/SHnOBua8hA.json"></iframe> <br><p>' + ptext + " </p>", 

        
    });
}

function login() {

    let user_input = document.getElementById("in-txt-user").value;
    let pass_input = document.getElementById("in-txt-pass").value;

    let username = "cenfo";
    let password = "123";

    let input = [user_input, pass_input]; 

    let input_id = ["in-txt-user", "in-txt-pass"];

    let error_count = 0; 

    let text = "";

    for (let i = 0; i < input.length; i++) {
        document.getElementById(input_id[i]).classList.remove("error"); 
        if (input[i] == "") { 
            text = "Completá todos los campos";
            validation_alert(text);
            document.getElementById(input_id[i]).classList.add("error"); 

            error_count++;
        }
    }


    if (error_count == 0) {  
    
        if (user_input == username && pass_input == password) {
            Swal.fire({
                title: "Ingreso exitoso",
                showConfirmButton: false,
                timer: 5000,
                html: '<iframe width="320" height="240" frameborder="0" src="https://lottie.host/embed/f0f2ad66-9aad-456d-86d7-4ad854b28a90/cBevWscPdZ.json"></iframe> <br><br><p>Un momento, por favor…</p>',                
            }).then(() => {
                window.location.href = "landing.html", "blank"; 
            });
            
        } else {
            text = "Usuario o contraseña no válidos"; 
            validation_alert(text);
        }
    }
}


function limpiar(){
    document.getElementById('in-txt-user').value = "";
    document.getElementById('in-txt-pass').value = "";
}

