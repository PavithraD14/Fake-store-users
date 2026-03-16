const userContainer = document.getElementById("user-container");


async function getUser(){
    try{

        const response = await fetch("https://fakestoreapi.com/users");
        if(!response){
            throw new Error("Data Fetching failed");
        }
         
        const user = await response.json();

        console.log(user);
        userContainer.innerHTML = "";


        user.forEach(data => {
              console.log(data);  

          
            userContainer.innerHTML +=  `
         
                <div class= "col">
                 <div class="card shadow-sm border-0 h-100">
                 <div class="card-header bg-primary text-white  text-center">
                 <h6 class="mb-0">${data.name.firstname} ${data.name.lastname}</h6> <small>${data.username}</small></div>
                  <div class="card-body text-center">
                    <p class="mb-2"><i class="bi bi-envelope text-primary me-2"></i>${data.email}</p>
                  <p class="mb-2"><i class="bi bi-telephone text-success me-2"></i>${data.phone}</p>
             <p class="mb-0 text-center"><i class="bi bi-geo-alt text-danger me-2"></i>${data.address.city}</p>

             </div>
         </div>
    </div>
   `;
        })

    }catch(err){
console.log(err);
 } 
}
        
 getUser();    