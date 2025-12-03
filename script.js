// Data produk (ganti dengan data ban sesungguhnya)
const products = [
    {
        id: 1,
        name: "IRC NR25 Sport",
        price: 345000,
        size: "90/90 R14",
        image: "img/enviro.jpg", 
        isFeatured: true 
    },
    {
        id: 2,
        name: "Michelin Pilot Road",
        price: 1200000,
        size: "120/70 R17",
        image: "img/nr  73.jpg",
        isFeatured: false
    },
    {
        id: 3,
        name: "nr25",
        price: 550000,
        size: "185/70 R14",
        image: "img/nr25.jpg",
        isFeatured: true
    },
    {
        id: 4,
        name: "Pirelli Diablo Rosso",
        price: 1800000,
        size: "150/60 R17",
        image: "img/unnamed (3).jpg",
        isFeatured: false
    }
];

const productListDiv = document.getElementById('product-list');

// Fungsi untuk format harga ke Rupiah
function formatRupiah(number) {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0
    }).format(number);
}

// Fungsi untuk menampilkan produk
function displayProducts() {
    products.forEach(product => {
        // Membuat elemen div untuk kartu produk
        const card = document.createElement('div');
        card.classList.add('product-card');

        // Tambahkan badge jika isFeatured true
        const badge = product.isFeatured ? '<div class="badge-featured">BEST SELLER</div>' : '';

        // Mengisi konten kartu
        card.innerHTML = `
            ${badge}
            <img src="${product.image}" alt="${product.name}">
            <h3 title="${product.name}">${product.name}</h3>
            <p class="size">Ukuran: <strong>${product.size}</strong></p>
            <p class="price">${formatRupiah(product.price)}</p>
            <button class="buy-button">Beli Sekarang</button>
        `;

        // Menambahkan kartu ke dalam grid
        productListDiv.appendChild(card);
    });
}

// Panggil fungsi saat halaman dimuat
document.addEventListener('DOMContentLoaded', displayProducts);