function bmi()
{ 
        let weight=document.getElementById("w value").value;
        let height=document.getElementById("H value").value;
        let bmi=weight/(height*height);
        let category="";
        if(bmi<18.5){
            category="underweight";
        }
        else if(bmi<25)
        {
            category="normal";
        }
        else if(bmi<30)
        {
            category="overweight";
        } else{
            category="obese";
        }
        console.log(bmi);
        console.log(category)
        let result=document.getElementById("bvalue");
        result.innerHTML=category
    }