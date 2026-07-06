import { faCartPlus, faInfoCircle, faStar, faBox, faTag, faPlus, faMinus } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { useState, useEffect } from "react";
import { useCart } from "../context/CartContext";

const Cards = ({ products, detail }) => {
  const { addToCart } = useCart();
  const [qty, setQty] = useState(1);
  const [activeImg, setActiveImg] = useState(0);
  const kurs = 16500;

  useEffect(() => {
    setQty(1);
    setActiveImg(0);
  }, [products.id])

  const hargaAsli = products.price * kurs;
  const hargaDiskon = hargaAsli - (hargaAsli * products.discountPercentage / 100);
  const totalHarga = hargaDiskon * qty;

  const formatRupiah = (angka) => new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(angka);

  const tambahQty = () => { if(qty < products.stock) setQty(qty + 1); }
  const kurangQty = () => { if(qty > 1) setQty(qty - 1); }

  // const handleAddToCart = () => {
  //   detail({...products, qty: qty, total: totalHarga });
  // }

  return (
    <div className="col-6 col-md-3 mt-4 d-flex align-items-stretch">
      <div className="card shadow w-100" style={{ borderTopLeftRadius: "25px", borderTopRightRadius: "25px", borderBottomLeftRadius: "100px", borderBottomRightRadius: "100px", display: "flex", flexDirection: "column" }}>

        {products.discountPercentage > 0 && (
          <span className="badge bg-danger position-absolute m-2" style={{zIndex: 1}}>-{Math.round(products.discountPercentage)}%</span>
        )}

        <img src={products.thumbnail} className="card-img-top" style={{ borderTopLeftRadius: "25px", borderTopRightRadius: "25px", height: "180px", objectFit: "contain", backgroundColor: "#f8f9fa" }} alt={products.title} />
        
        <div className="card-body d-flex flex-column p-3">
          <h5 className="card-title text-truncate mb-1" title={products.title}>{products.title}</h5>
          <small className="text-muted mb-2"><FontAwesomeIcon icon={faTag} /> {products.brand}</small>

          <p className="card-text fw-bold mb-2" style={{ fontSize: "15px", color: "#0d6efd" }}>{formatRupiah(hargaDiskon)}</p>
          
          {/* TOMBOL 1: DETAIL PRODUK -> BUKA MODAL DETAIL */}
          <button type="button" className="btn btn-link p-0 text-start mb-2" style={{ fontSize: "13px", textDecoration: "none" }} data-bs-toggle="modal" data-bs-target={`#modalDetail${products.id}`}>
            <FontAwesomeIcon icon={faInfoCircle} /> Detail Produk
          </button>
          
          <div className="button mt-auto text-center"> 
            {/* TOMBOL 2: PESAN -> BUKA MODAL PESAN */}
            <button type="button" className="btn btn-primary px-4" style={{ borderRadius: "20px" }} data-bs-toggle="modal" data-bs-target={`#modalPesan${products.id}`}>
              <FontAwesomeIcon icon={faCartPlus} /> Pesan
            </button>
          </div>

          {/* MODAL 1: DETAIL PRODUK SAJA. GAK ADA QTY & KERANJANG */}
          <div className="modal fade text-dark" id={`modalDetail${products.id}`} tabIndex="-1" aria-hidden="true">
            <div className="modal-dialog modal-lg modal-dialog-centered">
              <div className="modal-content text-dark" style={{borderRadius: "20px", backgroundColor: "#ffffff", color: "#000"}}>
                <div className="modal-header border-0">
                  <h1 className="modal-title fs-5 text-dark">Detail Produk</h1>
                  <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
                </div>
                <div className="modal-body text-dark">
                  <div className="row">
                    <div className="col-md-6">
                      <img src={products.images[activeImg] || products.thumbnail} className="img-fluid rounded mb-2" alt={products.title} style={{height: "300px", width: "100%", objectFit: "contain", backgroundColor: "#f8f9fa"}} />
                      <div className="d-flex gap-2 overflow-auto pb-2">
                        {products.images?.map((img, index) => (
                          <img key={index} src={img} onClick={() => setActiveImg(index)} className="img-thumbnail" alt="thumb" style={{ width: "60px", height: "60px", objectFit: "cover", cursor: "pointer", border: activeImg === index ? "2px solid #0d6efd" : "1px solid #dee2e6" }} />
                        ))}
                      </div>
                    </div>

                    <div className="col-md-6">
                      <h3 className="fw-bold">{products.title}</h3>
                      <h4 className="fw-bold" style={{color: "#0d6efd"}}>{formatRupiah(hargaDiskon)}</h4>
                      {products.discountPercentage > 0 && (<p style={{color: "#6c757d"}}><s>{formatRupiah(hargaAsli)}</s> Hemat {Math.round(products.discountPercentage)}%</p>)}

                      <hr />
                      <p className="mb-2 text-dark"><b>Brand:</b> {products.brand}</p>
                      <p className="mb-2 text-dark"><b>Kategori:</b> {products.category}</p>
                      <p className="mb-2 text-dark"><b>Rating:</b> {products.rating} <FontAwesomeIcon icon={faStar} className="text-warning" /></p>
                      <p className="mb-3 text-dark"><b>Stock:</b> <span className={`badge ms-2 ${products.stock > 10 ? 'bg-success' : 'bg-warning text-dark'}`}><FontAwesomeIcon icon={faBox} /> {products.stock} Tersedia</span></p>
                      
                      <hr />
                      <h6 className="text-dark"><b>Deskripsi Produk</b></h6>
                      <p style={{fontSize: "14px", color: "#000"}}>{products.description}</p>
                    </div>
                  </div>
                </div>
                <div className="modal-footer border-0">
                  <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Tutup</button>
                </div>
              </div>
            </div>
          </div>

          {/* MODAL 2: MODAL PESAN. ADA QTY + TOTAL + KERANJANG */}
          <div className="modal fade text-dark" id={`modalPesan${products.id}`} tabIndex="-1" aria-hidden="true">
            <div className="modal-dialog modal-lg modal-dialog-centered">
              <div className="modal-content text-dark" style={{borderRadius: "20px", backgroundColor: "#ffffff", color: "#000"}}>
                <div className="modal-header border-0">
                  <h1 className="modal-title fs-5 text-dark">Pesan: {products.title}</h1>
                  <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
                </div>
                <div className="modal-body text-dark">
                  <div className="row">
                    <div className="col-md-6 text-center">
                      <img src={products.thumbnail} className="img-fluid rounded mb-2" alt={products.title} style={{height: "250px", objectFit: "contain", backgroundColor: "#f8f9fa"}} />
                    </div>
                    <div className="col-md-6">
                      <h4 className="fw-bold" style={{color: "#0d6efd"}}>{formatRupiah(hargaDiskon)}</h4>
                      <p className="mb-2 text-dark"><b>Stock:</b> {products.stock}</p>

                      <hr />
                      {/* INPUT QTY */}
                      <div className="d-flex align-items-center justify-content-between mt-3">
                        <b>Jumlah</b>
                        <div className="btn-group">
                          <button className="btn btn-outline-dark" onClick={kurangQty} disabled={qty <= 1}><FontAwesomeIcon icon={faMinus} /></button>
                          <span className="btn btn-light disabled" style={{width: "50px", color: "#000"}}>{qty}</span>
                          <button className="btn btn-outline-dark" onClick={tambahQty} disabled={qty >= products.stock}><FontAwesomeIcon icon={faPlus} /></button>
                        </div>
                      </div>

                      <div className="alert mt-3 p-2 text-center" style={{backgroundColor: "#e7f1ff", color: "#0d6efd"}}><b>Total: {formatRupiah(totalHarga)}</b></div>
                    </div>
                  </div>
                </div>
                <div className="modal-footer border-0">
                  <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Batal</button>
                  <button type="button" className="btn btn-primary" onClick={() => {console.log('tomboldiklik', products.title); addToCart(products, qty)}} data-bs-dismiss="modal"><FontAwesomeIcon icon={faCartPlus} /> Tambah ke Keranjang ({qty})</button>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Cards;