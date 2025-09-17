function convertdollar(){
    var dollar = document.getElementById("dollar").value;
    var result = document.getElementById("result");

    if(dollar==""){
        result.innerHTML= "Enter Value";
        return false;
    }else if(isNaN(dollar)){
        result.innerHTML="enter number not text";
        return false;
    }else if(dollar<0){
        result.innerHTML="enter positive number";
        return false;
    }else if(dollar==0){
        result.innerHTML= "enter number greater than ZERO";
        return false;
    }else{
        result.innerHTML=dollar*55 + " P.E";
        return false;
    }

}