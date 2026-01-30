const setContent = document.getElementById("setContent");
const inputU = document.getElementById("inputU");
const btnBuscar = document.getElementById("btnBuscar");


const ontenerAnimes = async()=>{
    limpiar();
    try{
        const response = await fetch("https://api.jikan.moe/v4/anime?q="+inputU.value);
        if(inputU.value===""){
            return
        }
        if(!response.ok){
            setContent.innerHTML=("<div class='alert alert-danger'>Usuario no encontrado</div>");
            return
        }
        const datos= await response.json();
        console.log(datos);
    
        datos.data.forEach(element => {
            let colorScore;
            if(element.score>8){
            colorScore = "text-success"
            }else{ 
                colorScore = "text-danger"
        }
            const divU = document.createElement("div");
            divU.classList.add("col-md-3");
            divU.innerHTML=` 
         <div class="card mb-3" style="max-width: 540px;">
  <div class="row g-0">
    <div class="col-md-4">
      <img src="${element.images.jpg.image_url}" class="img-fluid rounded-start" alt="...">
    </div>
    <div class="col-md-8">
      <div class="card-body">
        <h5 class="card-title">${element.title}</h5>
        <p class="card-text">${element.rating}</p>
        <p class="card-text ${colorScore}">${element.score}</p>
        <p class="card-text"><small class="${element.broadcast.string}"</small></p>
      </div>
    </div>
  </div>
</div>`
            
            setContent.appendChild(divU);
        });

    }catch{
    console.log("ERROR");

    }

}

const limpiar = () =>{
    setContent.innerHTML=("");
}


btnBuscar.addEventListener("click",ontenerAnimes);