

// localStorage.setItem("name", "olim");

// localStorage.setItem("age", 12);

// console.log(localStorage.getItem("name"));

// localStorage.removeItem("age");

// localStorage.clear();

// sessionStorage.setItem("user", "qanaqadur user");

// console.log(sessionStorage.getItem("user"));
// console.log(sessionStorage.linght);

// sessionStorage.removeItem("user");

// sessionStorage.clear();

// l


// w

// request.addEventListener("readystatechange", () => {

//     if(request.status === 200 && request.readyState === 4) {
//         console.log(JSON.parse(request.response));
        
//         uiData(JSON.parse(request.response));
//     }else if (request.readyState === 4) {
//         console.log("Xatolik keldi");
//     }
// });

// request.open("GET", "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png");


const getData = async ()  => {
    const response = await fetch("https://fakestoreapi.com/products")
    const data = await response.json();
    
    const 
}