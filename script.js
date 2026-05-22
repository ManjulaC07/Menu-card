const menuData = [
    { id: 0, name: "Margherita Pizza", price: "$14.50", tag: "Classic Italian", desc: "Fresh mozzarella, heirloom tomatoes, and organic basil leaves over a perfectly charred house-fermented sourdough crust.", img: "images/Margherita.webp" },
    { id: 1, name: "Spicy Miso Ramen", price: "$16.00", tag: "Chef Special", desc: "Slow-simmered rich pork broth accented with house chili paste, custom alkaline wavy noodles, soft-boiled egg, and seared chashu pork.", img: "images/spicy_miso_ramen.webp" },
    { id: 2, name: "Truffle Carbonara", price: "$22.00", tag: "Premium Pasta", desc: "Rigatoni tossed with authentic guanciale, creamy organic egg yolks, aged Pecorino Romano, shaved black summer truffles.", img: "images/carbonara.webp" },
    { id: 3, name: "Crispy Salmon Bowl", price: "$18.50", tag: "Healthy Greens", desc: "Pan-seared Atlantic salmon over a bed of seasoned quinoa, wild avocados, pickled ginger, and micro-wasabi dressing.", img:"images/crispy_salmon_bowl.jpg" },
    { id: 4, name: "Matcha Lava Cake", price: "$9.00", tag: "Desserts", desc: "Decadent Uji matcha cake with a warm, flowing white chocolate center, served alongside a scoop of pure vanilla bean gelato.", img: "images/matcha_lava_cake.webp" },
    { id: 5, name: "Smoked Hibiscus Tea", price: "$6.50", tag: "Beverages", desc: "Cold-pressed cold brew tea infused with dried Egyptian hibiscus flowers, applewood cold smoke, and a touch of raw cane sugar.", img: "images/smoked_hibiscus_tea.jpeg" }
];

const wheel = document.getElementById('menuWheel');
const card = document.getElementById('detailsCard');
const bgBlur = document.getElementById('bgBlur');
const nextBtn = document.getElementById('nextBtn');
const rightPanel = document.getElementById('rightPanel');

let currentIndex = 0;
const totalItems = menuData.length;
const angleStep = 360 / totalItems; 

menuData.forEach((item, index) => {
    const itemAngle = index * angleStep;

    const lineElement = document.createElement('div');
    lineElement.classList.add('separation-line');
    lineElement.style.transform = `rotate(${itemAngle - (angleStep / 2)}deg)`;
    wheel.appendChild(lineElement);

    const itemElement = document.createElement('div');
    itemElement.classList.add('wheel-item');
    itemElement.style.transform = `rotate(${itemAngle}deg)`;

    const bgElement = document.createElement('div');
    bgElement.style.transform = `rotate(${-itemAngle}deg)`; 
    bgElement.classList.add('slice-bg');
    bgElement.style.backgroundImage = `url('${item.img}')`;
    itemElement.appendChild(bgElement);

    const textElement = document.createElement('div');
    textElement.classList.add('item-text');
    textElement.innerText = item.name;
    itemElement.appendChild(textElement);
    
    itemElement.addEventListener('click', () => {
        currentIndex = index;
        updateUIState();
    });

    wheel.appendChild(itemElement);
});


function updateUIState() {
    const activeItem = menuData[currentIndex];
    const itemAngle = currentIndex * angleStep;


    document.querySelectorAll('.wheel-item').forEach(el => el.classList.remove('active'));
    document.querySelectorAll('.wheel-item')[currentIndex].classList.add('active');

    
    const targetRotation = -itemAngle;
    wheel.style.transform = `rotate(${targetRotation}deg)`;

   
    card.classList.remove('visible');
    setTimeout(() => {
        document.getElementById('dishTag').innerText = activeItem.tag;
        document.getElementById('dishTitle').innerText = activeItem.name;
        document.getElementById('dishPrice').innerText = activeItem.price;
        document.getElementById('dishDescription').innerText = activeItem.desc;
       
        rightPanel.style.backgroundImage = `url('${activeItem.img}')`;
        
       
        bgBlur.style.backgroundImage = `url('${activeItem.img}')`;
        
        card.classList.add('visible');
    }, 250);
}

nextBtn.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % totalItems; 
    updateUIState();
});

updateUIState();



(function () {
    const _original = updateUIState;

    window.updateUIState = function () {
        _original();

        const isMobile = window.innerWidth <= 768;
        const activeItem = menuData[currentIndex];

        if (isMobile) {
            rightPanel.style.backgroundImage = 'none';
            card.style.backgroundImage = `url('${activeItem.img}')`;
        } else {
            card.style.backgroundImage = 'none';

        }
    };

    window.addEventListener('resize', () => window.updateUIState());

    
    window.updateUIState();
})();