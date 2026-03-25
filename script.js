function clearinput() {
    const name1= document.getElementById('name1');
    const name2= document.getElementById('name2');

    if (name1) name1.value = '';
    if (name2) name2.value ='';
} 
function calculatelove() {
    const name1= document.getElementById('name1').value.trim();
    const name2= document.getElementById('name2').value.trim();

    if(name1==="" || name2===""){
        alert("Please input both names.");
    }else{

        const lovepercentage= Math.floor(Math.random() * 101);

        const result= document.getElementById("result");

        result.innerHTML= `${name1} and ${name2} 's lovepercentage: ${lovepercentage}`;  

        if(lovepercentage <30){
            result.innerHTML +="<br> not a Great Match"
        }else if(lovepercentage >=30 && lovepercentage < 70){
            result.innerHTML +="<br> There is a potential. Give it a try!!!"
    }else{
        result.innerHTML +="<br> Great Match!! Love is in the Air!!!"
    }
}
}