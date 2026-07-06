import { useCart } from "../context/CartContext";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrash, faPlus, faMinus } from "@fortawesome/free-solid-svg-icons";
import { useHistory } from "react-router-dom"; // <-- GANTI INI

const CartCard = () => {
  const { cart, updateQty, removeFromCart, totalPrice, setCart } = useCart();
  const kurs = 16500;
  const history = useHistory(); // <-- GANTI INI

  const handleCheckout = () => {
    alert("Terima kasih sudah belanja! Pesanan akan segera diproses.");
    setCart([]); 
    history.push("/menu"); // <-- GANTI INI. dari navigate() jadi history.push()
  }

  if(cart.length === 0){
    return <div className="text-center mt-5"><h4>Keranjang kamu masih kosong 😢</h4></div>
  }

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Keranjang Belanja</h2>
      {cart.map(item => {
        const hargaSatuan = item.price * kurs * (1 - item.discountPercentage / 100);
        const subtotal = hargaSatuan * item.qty;

        return(
          <div key={item.id} className="card mb-3 shadow-sm">
            <div className="row g-0">
              <div className="col-md-2">
                <img src={item.thumbnail} className="img-fluid rounded-start p-2" alt={item.title} crossOrigin="anonymous" style={{height: "120px", objectFit: "contain"}}/>
              </div>
              <div className="col-md-10">
                <div className="card-body">
                  <div className="d-flex justify-content-between">
                    <h5 className="card-title">{item.title}</h5>
                    <button className="btn btn-danger btn-sm" onClick={() => removeFromCart(item.id)}>
                      <FontAwesomeIcon icon={faTrash} />
                    </button>
                  </div>
                  
                  <p className="card-text mb-1">Harga: Rp {hargaSatuan.toLocaleString('id-ID')}</p>
                  
                  <div className="d-flex align-items-center gap-2 my-2">
                    <b>Jumlah:</b>
                    <button className="btn btn-sm btn-outline-secondary" onClick={() => updateQty(item.id, item.qty - 1)}>
                      <FontAwesomeIcon icon={faMinus} />
                    </button>
                    <span className="fw-bold px-2">{item.qty}</span>
                    <button className="btn btn-sm btn-outline-secondary" onClick={() => updateQty(item.id, item.qty + 1)} disabled={item.qty >= item.stock}>
                      <FontAwesomeIcon icon={faPlus} />
                    </button>
                  </div>

                  <p className="mt-2 text-dark">Subtotal: <b style={{color: "#0d6efd", fontSize: "18px"}}>Rp {subtotal.toLocaleString('id-ID')}</b></p>
                </div>
              </div>
            </div>
          </div>
        )
      })}

      <div className="card p-3 mt-4 shadow">
        <h4>Total Belanja: Rp {(totalPrice * kurs).toLocaleString('id-ID')}</h4>
        <button className="btn btn-success w-100 mt-2" onClick={handleCheckout}>Checkout</button>
      </div>
    </div>
  );
};

export default CartCard;