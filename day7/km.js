function km()
{
        let km=document.getElementById("km value").value;
        let miles=km*0.621371;
        console.log(miles);
        let result=document.getElementById("rsvalue");
        result.innerHTML=miles
}