import orderModel from "../models/orderModel.js";
import userModel from "../models/userModel.js";
import crypto from "crypto"
import Razorpay from 'razorpay';






// placing user order for frontend
const placeOrder = async (req, res) => {
    console.log("--- DEBUG START ---");
    console.log("ALL ENV KEYS:", Object.keys(process.env).filter(k => k.includes('RAZORPAY')));
    console.log("KEY_ID VALUE:", process.env.RAZORPAY_KEY_ID);
    console.log("--- DEBUG END ---");
    const razorpay = new Razorpay({
        key_id: process.env.RAZORPAY_KEY_ID,
        key_secret: process.env.RAZORPAY_SECRET_KEY,
    })

    try {
        const newOrder = new orderModel({
            userId: req.userId,
            items: req.body.items,
            amount: req.body.amount,
            address: req.body.address
        })

        await newOrder.save();
        // console.log("ORDER SAVED ", newOrder);
        await userModel.findByIdAndUpdate(req.userId, { cartData: {} });

        const options = {
            amount: req.body.amount * 100, // amount in paise
            currency: "INR",
            receipt: `order_rcptid_${newOrder._id}`,
        };
        const order = await razorpay.orders.create(options);
        res.json({ success: true, order, newOrderId: newOrder._id });
    } catch (error) {
        // console.log("placeorder error",error);
        res.json({ success: false, message: "Error" })

    }
}

const verifyPayment = async (req, res) => {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, orderId } = req.body;

    const hmac = crypto.createHmac('sha256', process.env.RAZORPAY_SECRET_KEY);
    hmac.update(razorpay_order_id + "|" + razorpay_payment_id);
    const generated_signature = hmac.digest('hex');

    if (generated_signature === razorpay_signature) {
        await orderModel.findByIdAndUpdate(orderId, {
            status: "Paid",
            payment: true
        }, { new: true })

        res.json({ success: true, message: "Payment verified" });
    } else {
        res.status(400).json({ success: false, message: "Payment verification failed" });
    }
}


// user orders for frontend
const userOrders = async (req, res) => {
    try {
        const orders = await orderModel.find({ userId: req.userId });
        res.json({ success: true, data: orders })
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: 'Error' })
    }
}

// all the orders of users/listing orders foe admin panel
const listOrders = async (req, res) => {
    try {
        const orders = await orderModel.find({})
        res.json({ success: true, data: orders })
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error" })
    }
}



// test api for updating order status
const updateStatus = async(req,res)=>{
try {
    await orderModel.findByIdAndUpdate(req.body.orderId,{status:req.body.status})
    res.json({success:true,message:"status updated"})
} catch (error) {
   console.log(error);
   res.json({success:false,message:"Error"})
    
}
}








export { placeOrder, verifyPayment, userOrders, listOrders,updateStatus }