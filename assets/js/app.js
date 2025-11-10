const cl = console.log;

function loginToApp () {
    setTimeout(() => {
        let error = Math.random() > .5 ? false : true;
         
        if(!error){
            cl(`Login successfully !!!`);
            redirectToDashboard();
        }else{
            cl(`Invalid email or password !!!`);
        }
    },2500)
}

function redirectToDashboard () {
    cl(`Redirected to dashboard !!`);
}
loginToApp();