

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


// const getData = async ()  => {
//     const response = await fetch("https://fakestoreapi.com/products");
//     const data = await response.json();
    
//     const UserList = document.getElementById("users");
//     console.log(data);

//     data.forEach((user) => {
//         const Card = document.createElement("div");
//         card.classList.add("card");

//         const name = document.createElement("h2");
//         name.textContent = user.title;

//         const email = document.createElement("p");
//         email.innerHTML = `<b>Description :</b> ${user.description}`;

//         const img = document.createElement("img");
//         img.src = user.image;
//         img.alt = user.title;
//         img.width = 200;

//         card.appendChild(img);

//         card.appendChild(name);
//         card.appendChild(email);
//         UserList.appendChild(card);
//     });
    
// };

// getData();


   async function getProducts() {
      const res = await fetch('https://fakestoreapi.com/products');
      const products = await res.json();

      const container = document.getElementById('productContainer');
      container.innerHTML = '';

      products.forEach(product => {
        const card = document.createElement('div');
        card.className = `
          bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md 
          hover:-translate-y-1 transition-all cursor-pointer border border-gray-200
        `;

        card.innerHTML = `
          <div class="w-full h-56 bg-gray-50 flex items-center justify-center">
            <img src="${product.image}" alt="${product.title}" class="w-36 h-36 object-contain">
          </div>

          <div class="p-3">
            <p class="text-sm text-gray-800 font-medium line-clamp-2 min-h-[40px]">${product.title}</p>

            <div class="flex items-center text-yellow-400 text-sm mt-1">
              ⭐⭐⭐⭐☆ <span class="text-gray-500 text-xs ml-2">(125)</span>
            </div>

            <div class="flex items-baseline gap-2 mt-2">
              <p class="text-lg font-bold text-[#6a00f4]">$${product.price}</p>
              <p class="text-sm text-gray-400 line-through">$${(product.price * 1.2).toFixed(2)}</p>
            </div>

            <button class="w-full mt-3 py-2 text-sm font-semibold bg-[#6a00f4] text-white rounded-lg hover:bg-[#5800c4] transition">
              Savatga qo‘shish
            </button>
          </div>
        `;

        container.appendChild(card);
      });
    }

    getProducts();
    // end

     const menuBtn = document.getElementById('menuBtn');
        const mobileMenu = document.getElementById('mobileMenu');
        const menuSidebar = document.getElementById('menuSidebar');
        const closeMenu = document.getElementById('closeMenu');

        function openMenu() {
            mobileMenu.classList.remove('hidden');
            setTimeout(() => {
                menuSidebar.classList.remove('translate-x-full');
            }, 10);
        }

        function closeMenuFunc() {
            menuSidebar.classList.add('translate-x-full');
            setTimeout(() => {
                mobileMenu.classList.add('hidden');
            }, 300);
        }

        menuBtn.addEventListener('click', openMenu);
        closeMenu.addEventListener('click', closeMenuFunc);
        mobileMenu.addEventListener('click', (e) => {
            if (e.target === mobileMenu) {
                closeMenuFunc();
            }
        });
