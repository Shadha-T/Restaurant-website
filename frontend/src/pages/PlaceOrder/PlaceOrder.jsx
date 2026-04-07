import React, { useContext } from 'react';
import './PlaceOrder.css';
import { StoreContext } from '../../context/StoreContext';
import { useState} from 'react';
import axios from 'axios';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const PlaceOrder = () => {
  const { getTotalCartAmount, token, food_list, cartItems, url } = useContext(StoreContext);
  const [data, setData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    street: "",
    city: "",
    state: "",
    zipcode: "",
    country: "",
    phone: ""
  });

  const onChangeHandler = (event) => {
    const name = event.target.name;
    const value = event.target.value;
    setData(prev => ({ ...prev, [name]: value }));
  };

  const placeOrderHandler = async (event) => {
    event.preventDefault();


    // Prepare order items
    let orderItems = [];
    food_list.forEach(item => {
      if (cartItems[item._id] > 0) {
        let itemInfo = { ...item, quantity: cartItems[item._id] };
        orderItems.push(itemInfo);
      }
    });

    // Order data to backend
    let orderData = {
      address: data,
      items: orderItems,
      amount: getTotalCartAmount() + 2
    };

    try {
      console.log("SENDING ORDER DATA:", orderData);
      const response = await axios.post(

        url + '/api/order/place',
        orderData,
        { headers: { token } }
      );

      if (response.data.success) {
        console.log("API RESPONSE:", response.data);
        const { order, newOrderId } = response.data;
        console.log(import.meta.env.VITE_RAZORPAY_KEY_ID);
        console.log(window.Razorpay);

        // Razorpay options
        const options = {
          key: import.meta.env.VITE_RAZORPAY_KEY_ID, // frontend key
          amount: order.amount,
          currency: order.currency,
          name: "Food Delivery",
          description: "Order Payment",
          order_id: order.id,

          handler: async function (res) {
            try {
              const verifyRes = await axios.post(

                url + "/api/order/verifyPayment",
                {
                  razorpay_order_id: res.razorpay_order_id,
                  razorpay_payment_id: res.razorpay_payment_id,
                  razorpay_signature: res.razorpay_signature,
                  orderId: newOrderId
                },
                { headers: { token } }
              );
              if (verifyRes.data.success) {
                alert("Payment successful!");
                window.location.href = `/verify?success=true&orderId=${newOrderId}`;
              } else {
                window.location.href = `/verify?success=false&orderId=${newOrderId}`;
              }
            } catch (error) {
              console.log(error);
              alert("something went wrong")
              window.location.href = `/verify?success=false&orderId=${newOrderId}`;

            }
            // Verify payment



            // alert("Payment successful!");
            // window.location.href = "/success"; // redirect to success page
            // window.location.href = `/verify?success=true&orderId=${newOrderId}`;
          },

          prefill: {
            name: `${data.firstName} ${data.lastName}`,
            email: data.email,
            contact: data.phone
          },
          theme: { color: "#F37254" }
        };

        const rzp = new window.Razorpay(options);
        rzp.open();

      } else {
        alert("Error placing order");
      }
    } catch (error) {
      console.log(error);
      alert("Something went wrong!");
    }
  };


  const navigate = useNavigate()

  useEffect(() => {
    if (!token) {
      navigate('/cart')
    } else if (getTotalCartAmount() === 0) {
      navigate('/cart')
    }
  }, [token])

  return (
    <form onSubmit={placeOrderHandler} className='place-order'>
      <div className="place-order-left">
        <p>Delivery Information</p>
        <div className="multi-fields">
          <input required name='firstName' onChange={onChangeHandler} value={data.firstName} type="text" placeholder='First Name' />
          <input required name='lastName' onChange={onChangeHandler} value={data.lastName} type="text" placeholder='Last Name' />
        </div>
        <input required name='email' onChange={onChangeHandler} value={data.email} type="email" placeholder='Email address' />
        <input required name='street' onChange={onChangeHandler} value={data.street} type="text" placeholder='Street' />
        <div className="multi-fields">
          <input required name='city' onChange={onChangeHandler} value={data.city} type="text" placeholder='City' />
          <input required name='state' onChange={onChangeHandler} value={data.state} type="text" placeholder='State' />
        </div>
        <div className="multi-fields">
          <input required name='zipcode' onChange={onChangeHandler} value={data.zipcode} type="text" placeholder='Zip code' />
          <input required name='country' onChange={onChangeHandler} value={data.country} type="text" placeholder='Country' />
        </div>
        <input required name='phone' onChange={onChangeHandler} value={data.phone} type="text" placeholder='Phone' />
      </div>

      <div className="place-order-right">
        <div className="cart-total">
          <h2>Cart Total</h2>
          <div>
            <div className="cart-total-details">
              <p>$Subtotal</p>
              <p>{getTotalCartAmount()}</p>
            </div>
            <hr />
            <div className="cart-total-details">
              <p>$Delivery Fee</p>
              <p>{getTotalCartAmount() === 0 ? 0 : 2}</p>
            </div>
            <hr />
            <div className="cart-total-details">
              <b>Total</b>
              <b>{getTotalCartAmount() === 0 ? 0 : getTotalCartAmount() + 2}</b>
            </div>
          </div>
          <button type='submit'>PROCEED TO PAYMENT</button>
        </div>
      </div>
    </form>
  )
};

export default PlaceOrder;