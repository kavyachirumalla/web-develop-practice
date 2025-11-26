function emi()
{
        let p=document.getElementById("p value").value;
        let R=document.getElementById("R value").value;
        let n=document.getElementById("n value").value;
        let r=R/12/100;
        let emi=(p*r*Math.pow(1+r,n))/(Math.pow(1+r,n)-1);
        console.log(emi)
        let result=document.getElementById("emi value");
        result.innerHTML=emi
}