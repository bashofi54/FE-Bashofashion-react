// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import './App.css';
// import { faSearch } from '@fortawesome/free-solid-svg-icons';
import axios from 'axios';
import { useEffect, useState } from 'react';
import Cards from './component/card';

function App() {
  const [products, setProducts] = useState([]);
  const [allProducts, setAllProducts] = useState([]); // buat nyimpen data asli
  const [showDetail, setShowDetail] = useState();
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");

  // 10 kategori yg kamu mau
  const categories = [
    { slug: "all", name: "Semua" },
    { slug: "beauty", name: "Beauty" },
    { slug: "fragrances", name: "Fragrances" },
    { slug: "womens-bags", name: "Womens Bags" },
    { slug: "womens-dresses", name: "Womens Dresses" },
    { slug: "womens-jewellery", name: "Womens Jewellery" },
    { slug: "womens-shoes", name: "Womens Shoes" },
    { slug: "womens-watches", name: "Womens Watches" },
    { slug: "mens-shirts", name: "Mens Shirts" },
    { slug: "mens-shoes", name: "Mens Shoes" },
    { slug: "mens-watches", name: "Mens Watches" },
  ];

  useEffect(() => {
    fetchProducts();
  }, [])

  // 1. AMBIL DATA DARI 10 KATEGORI SAJA
  const fetchProducts = async () => {
    try {
      const kategoriYangMau = categories.filter(c => c.slug !== "all").map(c => c.slug);
      
      // ambil semua kategori sekaligus pake Promise.all biar cepet
      const requests = kategoriYangMau.map(cat => 
        axios.get(`https://dummyjson.com/products/category/${cat}`)
      );
      
      const res = await Promise.all(requests);
      const gabungan = res.flatMap(r => r.data.products);
      
      setAllProducts(gabungan);
      setProducts(gabungan);
    } catch (error) {
      alert(error);
    }
  }

  // 2. FUNGSI FILTER KATEGORI
  const filterByCategory = (slug) => {
    setActiveCategory(slug);
    setSearch(""); // reset search pas ganti kategori
    
    if(slug === "all"){
      setProducts(allProducts);
    } else {
      const filtered = allProducts.filter(p => p.category === slug);
      setProducts(filtered);
    }
  }

  // 3. FUNGSI SEARCH
  const handleSearch = (e) => {
    const keyword = e.target.value.toLowerCase();
    setSearch(keyword);

    let data = allProducts;
    // kalau ada kategori aktif, filter dulu dari kategori itu
    if(activeCategory !== "all"){
      data = allProducts.filter(p => p.category === activeCategory);
    }

    // baru filter berdasarkan search
    const hasil = data.filter(p => 
      p.title?.toLowerCase().includes(keyword) || 
      p.description?.toLowerCase().includes(keyword) ||
      p.brand?.toLowerCase().includes(keyword)
    );
    setProducts(hasil);
  }
  
  const detail = async (productData) => {
    console.log(productData);
    setShowDetail(productData);
  }

  return (
    <div className="container">
      <div>
        <h2 className="main-head-of-products">
          Everyone Has A Style Statment<br />
          <span className="colored-word-bigger-size">FIND YOURS HERE!</span>
        </h2>
        <br />
        <div className="bg-images">
          <a href="dfg"><img src="images/14.jpg" alt="" /></a>
        </div>
        <p className="msg-ps">
          <span className="colored-word">Click</span> on the product to add in your
          shopping list. <br />Go below and check
          <span className="colored-word">YOUR CART</span> for details.
        </p>
        <hr style={{backgroundColor: "black", height: "5px"}} />
      </div>

      {/* TOMBOL FILTER KATEGORI */}
      <div className="mb-3 d-flex flex-wrap gap-2">
        {categories.map(cat => (
          <button 
            key={cat.slug}
            className={`btn ${activeCategory === cat.slug ? 'btn-primary' : 'btn-outline-primary'}`}
            style={{borderRadius: "20px", textTransform: "capitalize"}}
            onClick={() => filterByCategory(cat.slug)}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* SEARCH BAR */}
      <div className="input-group mb-4">
        <input
          value={search}
          onChange={handleSearch}
          type="text"
          className="form-control"
          placeholder="Cari Produk, Brand..."
          aria-label="Search"
        />
        {/* <span className="input-group-text"><FontAwesomeIcon icon={faSearch}/></span> */}
      </div>

      <div className='row mb-4'>
        {products.length > 0 ? (
          products.map((product) => (
            <Cards key={product.id} products={product} detail={detail} showDetail={showDetail}/>
          ))
        ) : (
          <div className="col-12 text-center mt-5">
            <h5>Produk tidak ditemukan 😢</h5>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;