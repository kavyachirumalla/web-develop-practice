
function si()
{    

        let P=document.getElementById("P value").value;
        let T=document.getElementById("T value").value;
        let R=document.getElementById("R value").value;
        let si=(P*T*R)/100;
        console.log(si)
        let result=document.getElementById("si value");
        result.innerHTML=si

}