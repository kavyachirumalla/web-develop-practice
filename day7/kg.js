function kg()
{
        let kg=document.getElementById("kg value").value;
        let pounds=kg*2.20462;
        console.log(pounds);
        let result=document.getElementById("rvalue");
        result.innerHTML=pounds
}