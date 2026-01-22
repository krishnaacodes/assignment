


function recoil(data){
     maindiv.innerHTML = "";
    for(let i = 0; i < data.length; i++){

    let maindiv = document.getElementById("maindiv");

    let innerdiv = document.createElement("div");
   
    let child1 = document.createElement("span");
    let child2 = document.createElement("span");

    child1.innerHTML = data[i].task;
    child2.innerHTML = data[i].des;
    innerdiv.appendChild(child1);
    innerdiv.appendChild(child2);
    maindiv.appendChild(innerdiv);
    }


}



setInterval(()=>{
    let todo = [];

    for(let i = 0; i < Math.random() * 100; i++){
        todo.push({
            task : "go to gym",
            id : i,
            des : "isjlljskdflakkd;akkf"
        })
        
    }

    recoil(todo);
    

},1000);