// "use client"

// import { useEffect, useState } from "react"
// import { useSearchParams } from "next/navigation"
// import { CheckCircle, Package, Truck, Home } from "lucide-react"
// import Link from "next/link"
// import { Navigation } from "@/components/navigation"
// import { Footer } from "@/components/footer"
// import { Button } from "@/components/ui/button"
// import { Card, CardContent } from "@/components/ui/card"

// interface OrderDetails {
//   orderNumber: string
//   totalAmount: number
//   shippingAddress: {
//     firstName: string
//     lastName: string
//     address: string
//     city: string
//     state: string
//     zipCode: string
//     country: string
//   }
//   items: Array<{
//     productId: string
//     quantity: number
//     price: number
//     name: string
//     image: string
//   }>
// }

// export default function OrderConfirmationPage() {
//   const searchParams = useSearchParams()
//   const orderId = searchParams.get('orderId')
//   const [order, setOrder] = useState<OrderDetails | null>(null)
//   const [loading, setLoading] = useState(true)

//   useEffect(() => {
//     if (orderId) {
//       // In a real app, you'd fetch order details from your API
//       // For now, we'll simulate order data
//       setTimeout(() => {
//         setOrder({
//           orderNumber: `DVZ-${Date.now()}`,
//           totalAmount: 149.99,
//           shippingAddress: {
//             firstName: "John",
//             lastName: "Doe",
//             address: "123 Main St",
//             city: "New York",
//             state: "NY",
//             zipCode: "10001",
//             country: "United States"
//           },
//           items: [
//             {
//               productId: "1",
//               quantity: 1,
//               price: 149.99,
//               name: "Sample Product",
//               image: "/placeholder.svg"
//             }
//           ]
//         })
//         setLoading(false)
//       }, 1000)
//     } else {
//       setLoading(false)
//     }
//   }, [orderId])

//   const formatPrice = (price: number) => {
//     return new Intl.NumberFormat("en-US", {
//       style: "currency",
//       currency: "USD",
//     }).format(price)
//   }

//   if (loading) {
//     return (
//       <div className="min-h-screen">
//         <Navigation />
//         <main className="container mx-auto px-4 py-16 text-center">
//           <div className="flex justify-center items-center">
//             <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mr-3"></div>
//             <p>Loading order details...</p>
//           </div>
//         </main>
//         <Footer />
//       </div>
//     )
//   }

//   if (!order) {
//     return (
//       <div className="min-h-screen">
//         <Navigation />
//         <main className="container mx-auto px-4 py-16 text-center">
//           <div className="max-w-2xl mx-auto">
//             <h1 className="text-2xl font-bold mb-4">Order Not Found</h1>
//             <p className="text-muted-foreground mb-8">
//               We couldn't find the order details. Please check your order history or contact support.
//             </p>
//             <Link href="/dashboard/orders">
//               <Button>
//                 View My Orders
//               </Button>
//             </Link>
//           </div>
//         </main>
//         <Footer />
//       </div>
//     )
//   }

//   return (
//     <div className="min-h-screen">
//       <Navigation />

//       <main className="container mx-auto px-4 py-8">
//         <div className="max-w-2xl mx-auto text-center">
//           {/* Success Icon */}
//           <div className="flex justify-center mb-6">
//             <div className="rounded-full bg-green-100 p-3">
//               <CheckCircle className="w-12 h-12 text-green-600" />
//             </div>
//           </div>

//           {/* Success Message */}
//           <h1 className="text-3xl font-bold mb-4">Order Confirmed!</h1>
//           <p className="text-muted-foreground mb-8">
//             Thank you for your purchase. Your order has been received and is being processed.
//           </p>

//           {/* Order Details */}
//           <Card className="mb-8">
//             <CardContent className="p-6">
//               <div className="grid grid-cols-2 gap-4 text-left">
//                 <div>
//                   <p className="text-sm text-muted-foreground">Order Number</p>
//                   <p className="font-semibold">{order.orderNumber}</p>
//                 </div>
//                 <div>
//                   <p className="text-sm text-muted-foreground">Total Amount</p>
//                   <p className="font-semibold">{formatPrice(order.totalAmount)}</p>
//                 </div>
//                 <div className="col-span-2">
//                   <p className="text-sm text-muted-foreground">Shipping Address</p>
//                   <p className="font-semibold">
//                     {order.shippingAddress.firstName} {order.shippingAddress.lastName}<br />
//                     {order.shippingAddress.address}<br />
//                     {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zipCode}
//                   </p>
//                 </div>
//               </div>
//             </CardContent>
//           </Card>

//           {/* Next Steps */}
//           <div className="grid md:grid-cols-3 gap-6 mb-8">
//             <div className="text-center">
//               <Package className="w-8 h-8 mx-auto mb-2 text-primary" />
//               <h3 className="font-semibold mb-1">Order Processed</h3>
//               <p className="text-sm text-muted-foreground">Your order is being prepared for shipment</p>
//             </div>
//             <div className="text-center">
//               <Truck className="w-8 h-8 mx-auto mb-2 text-primary" />
//               <h3 className="font-semibold mb-1">Shipped</h3>
//               <p className="text-sm text-muted-foreground">We'll notify you when your order ships</p>
//             </div>
//             <div className="text-center">
//               <Home className="w-8 h-8 mx-auto mb-2 text-primary" />
//               <h3 className="font-semibold mb-1">Delivered</h3>
//               <p className="text-sm text-muted-foreground">Expected delivery in 3-5 business days</p>
//             </div>
//           </div>

//           {/* Action Buttons */}
//           <div className="flex flex-col sm:flex-row gap-4 justify-center">
//             <Link href="/products">
//               <Button variant="outline">
//                 Continue Shopping
//               </Button>
//             </Link>
//             <Link href="/dashboard/orders">
//               <Button>
//                 View Order Details
//               </Button>
//             </Link>
//           </div>
//         </div>
//       </main>

//       <Footer />
//     </div>
//   )
// }


"use client"

import { useEffect, useState } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import { CheckCircle, ShoppingBag, Truck, Mail, Home, History } from "lucide-react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export default function OrderConfirmationPage() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const [orderDetails, setOrderDetails] = useState<{
    orderId: string
    orderNumber: string
  } | null>(null)

  useEffect(() => {
    const orderId = searchParams.get('orderId')
    const orderNumber = searchParams.get('orderNumber')
    
    if (orderId) {
      setOrderDetails({
        orderId,
        orderNumber: orderNumber || `DVZ-${orderId}`
      })
      
      // Clear any pending cart items
      localStorage.removeItem('pendingCartItem')
      sessionStorage.removeItem('pendingCartItem')
    } else {
      // Redirect to home if no order ID
      router.push('/')
    }
  }, [searchParams, router])

  if (!orderDetails) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#051933] to-[#3132DD]/10 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#0088CC] mx-auto mb-4"></div>
          <p className="text-white/80">Loading order details...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#051933] to-[#3132DD]/10">
      <Navigation />

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto text-center">
          {/* Success Icon */}
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center">
              <CheckCircle className="w-12 h-12 text-white" />
            </div>
          </div>

          {/* Success Message */}
          <h1 className="text-4xl font-bold text-white mb-4">
            Order Confirmed!
          </h1>
          <p className="text-white/80 text-lg mb-8">
            Thank you for your purchase. Your order has been successfully placed.
          </p>

          {/* Order Details Card */}
          <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-white mb-8">
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <ShoppingBag className="w-4 h-4 text-[#0088CC]" />
                    <span className="font-semibold">Order Number:</span>
                  </div>
                  <p className="text-lg font-mono">{orderDetails.orderNumber}</p>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-[#0088CC]" />
                    <span className="font-semibold">Order ID:</span>
                  </div>
                  <p className="text-lg">#{orderDetails.orderId}</p>
                </div>

                <div className="md:col-span-2 space-y-2">
                  <div className="flex items-center gap-2">
                    <Truck className="w-4 h-4 text-[#0088CC]" />
                    <span className="font-semibold">What's Next?</span>
                  </div>
                  <ul className="text-white/80 space-y-1 text-sm">
                    <li>• You will receive an email confirmation shortly</li>
                    <li>• Your order will be processed within 24 hours</li>
                    <li>• We'll notify you when your order ships</li>
                    <li>• Expected delivery: 3-5 business days</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={() => router.push('/products')}
              className="bg-gradient-to-r from-[#3132DD] to-[#0088CC] hover:from-[#3132DD]/90 hover:to-[#0088CC]/90 text-white flex items-center gap-2"
            >
              <Home className="w-4 h-4" />
              Continue Shopping
            </Button>
            
            <Button
              variant="outline"
              onClick={() => router.push('/dashboard/orders')}
              className="border-white/20 text-white hover:bg-white/10 flex items-center gap-2"
            >
              <History className="w-4 h-4" />
              View Order History
            </Button>
          </div>

          {/* Support Info */}
          <div className="mt-8 p-4 bg-white/5 rounded-lg border border-white/10">
            <p className="text-white/70 text-sm">
              Need help?{" "}
              <a href="mailto:support@devvoltz.com" className="text-[#0088CC] hover:underline">
                Contact our support team
              </a>
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}