function bill()
{

        let units=document.getElementById("units value").value;
        let bill=0;
        if(units<=200){
            bill=0;
        } 
        else if(units<=500)
        {
            bill=(units-200)*5;
        } 
        else if(units<=1000){
            bill=(300*5)+(units-500)*10;
        } 
        else{
            bill=(300*5)+(500*10)+(units-1000)*15;
        }
        console.log(bill)
        let result=document.getElementById("bill value");
        result.innerHTML=bill

    }