const button = document.querySelectorAll('.btn');
button.forEach(button => {
    button.textContent = "Agregar al carrito";
});

const button1 = document.querySelectorAll('.btn');
button1.forEach(button1 => {
    button1.addEventListener('click', () => {
    });
});


const remove =document.querySelectorAll(".remove");
console.log(remove);
remove.forEach(elem => {
    elem.addEventListener("click", () =>{
        const elemParent =elem.parentElement;
        elemParent.remove();
    })
});

const header = document.querySelector("header");
const cartIcon = header.lastElementChild;
const cart = document.querySelector(".cart");

cartIcon.addEventListener("click", () =>{
    cart.classList.toggle("show");
});

function openNav() {
  document.getElementById("mySidenav").style.width = "250px";
  document.getElementById("main").style.marginLeft = "250px";
  document.body.style.backgroundColor = "#00000066";
}

function closeNav() {
  document.getElementById("mySidenav").style.width = "0";
  document.getElementById("main").style.marginLeft= "0";
  document.body.style.backgroundColor = "white";
}


const addToCart = document.querySelectorAll('.btn');
const cartBadge = document.querySelector('.cart-badge');
let cartCount = 0;
cartBadge.textContent = cartCount;
const cartSection = document.querySelector('.cart');

function createCartItem(imgSrc, title, price) {
    const cartItem = document.createElement('div');
    cartItem.classList.add('cart-item');

    const img = document.createElement('img');
    img.src = imgSrc;
    img.alt = title;
    cartItem.appendChild(img);

    const desc = document.createElement('p');
    desc.textContent = title;
    cartItem.appendChild(desc);

    const priceTag = document.createElement('p');
    priceTag.textContent = price;
    cartItem.appendChild(priceTag);

    const removeIcon = document.createElement('i');
    removeIcon.classList.add('remove');
    const removeImg = document.createElement('img');
    removeImg.src = 'img/eliminar.png';
    removeImg.alt = 'eliminar';
    removeImg.classList.add('delete-icon');
    removeIcon.appendChild(removeImg);
    cartItem.appendChild(removeIcon);

    removeIcon.addEventListener('click', () => {
        cartItem.remove();
        cartCount = Math.max(1, cartCount - 1);
        cartBadge.textContent = cartCount;
    });

    return cartItem;
}

addToCart.forEach(button => {
    button.addEventListener('click', (e) => {
        cartCount++;
        cartBadge.textContent = cartCount;

        const product = button.closest('.products-items');
        const imgSrc = product.querySelector('img').src;
        const title = product.querySelector('.products__title').textContent;
        const price = product.querySelector('.price').textContent;

        const cartItem = createCartItem(imgSrc, title, price);
        
        const buyBtn = cartSection.querySelector('.buy');
        cartSection.insertBefore(cartItem, buyBtn);
    });
});


const clean = document.querySelectorAll('.buy');
clean.forEach(clean => {
    clean.addEventListener('click', () => {
        alert("Procesando compra");
    });
});