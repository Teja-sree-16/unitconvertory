function convertNumber(){
    const num=parseInt(document.getElementById("input1").value);
    const format=document.getElementById("formatSelect").value;
    const resultDiv=document.getElementById("result");
    if(isNaN(num)){
        resultDiv.innerText="Please enter valid number";
        resultDiv.style.color="blue";
        return;
    }
    let result="";
    if(format==="octal"){
        result=num.toString(8);
    }
    else if(format==="hexadecimal"){
        result=num.toString(16).toUpperCase();

    }
    resultDiv.style.color="black";
    resultDiv.innerText=`Converetd Value:${result}`;
    }
