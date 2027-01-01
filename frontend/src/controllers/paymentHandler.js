import api from "../../axios";
//using this promise to load the razor pay interface on the website on clicking the button 
    const loadRazorpayScript = () => {
        return new Promise((resolve) => {
            if (window.Razorpay) {
                resolve(true);
                return;
            }
            const script = document.createElement("script");
            script.src = "https://checkout.razorpay.com/v1/checkout.js";
            script.onload = () => resolve(true);
            script.onerror = () => resolve(false);
            document.body.appendChild(script);
        });
    };
   export const handlePayment = async (loading,setLoading,userDetails,setCart) => {
        try {
            setLoading(true);
            // Load Razorpay Checkout
            const loaded = await loadRazorpayScript();
            if (!loaded) {
                alert("Razorpay failed to load. Please try again.");
                return;
            }
            // Create order on backend
            const response = await api.post("/payment/create-order",{},{ withCredentials: true });

            //in the backend we have taken the information of the cart and created a razor pay order and in the response we are return the created order and the razorpay key
            const { order, key } = response.data;

            // Configure Razorpay checkout
            const options = {
                key: key,
                amount: order.amount,
                currency: order.currency,
                name: "My E-Commerce Store",
                description: "Purchase Payment",
                order_id: order.id,
                prefill: {
                    name: userDetails?.firstName || "",
                    email: userDetails?.email || "",
                    contact: userDetails?.phoneNo || ""
                },
                theme: {
                    color: "#2563eb"
                },
                handler: async function (paymentResponse) {
                    try {
                        // Verify payment on backend
                        const verifyResponse = await api.post("/payment/verify",paymentResponse,{ withCredentials: true });
                        if (verifyResponse.data.success) {
                            setCart([]);
                            alert("Payment successful! Your order is confirmed.");
                        }
                    } catch (error) {
                        console.error(error);

                        alert(
                            "Payment was completed but verification failed. Please contact support. Do not pay again until this is resolved."
                        );

                    }
                },

                modal: {
                    ondismiss: function () {
                        setLoading(false);
                    }
                }
            };

            const razorpay = new window.Razorpay(options);
            razorpay.on("payment.failed", function (response) {
                console.error("Payment failed:", response.error);
                alert("Payment failed. Please try again.");
                setLoading(false);
            });

            razorpay.open();
        } catch (error) {
            console.error("Payment error:", error);
            alert(error.response?.data?.message ||
                "Something went wrong while starting payment."
            );

        } finally {
            setLoading(false);
        }
    };
export default handlePayment