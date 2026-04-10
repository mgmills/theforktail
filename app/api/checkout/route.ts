import { NextRequest, NextResponse } from "next/server";
import { getStripe } from "@/lib/stripe";

const FLAT_RATE_SHIPPING = 1500; // $15.00 in cents
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

export async function POST(req: NextRequest) {
  try {
    const { items, shippingMethod } = await req.json();

    if (!items || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json({ error: "No items provided" }, { status: 400 });
    }

    const lineItems = items.map((item: { name: string; size: string; price: number; quantity: number }) => ({
      price_data: {
        currency: "usd",
        product_data: {
          name: `${item.name} (${item.size})`,
        },
        unit_amount: Math.round(item.price * 100),
      },
      quantity: item.quantity,
    }));

    if (shippingMethod === "ship") {
      lineItems.push({
        price_data: {
          currency: "usd",
          product_data: {
            name: "Flat Rate Shipping",
          },
          unit_amount: FLAT_RATE_SHIPPING,
        },
        quantity: 1,
      });
    }

    const session = await getStripe().checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: lineItems,
      mode: "payment",
      success_url: `${siteUrl}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${siteUrl}/cancel`,
      shipping_address_collection: shippingMethod === "ship"
        ? { allowed_countries: ["US"] }
        : undefined,
      metadata: {
        shipping_method: shippingMethod,
      },
    });

    return NextResponse.json({ url: session.url });
  } catch (err) {
    console.error("Stripe checkout error:", err);
    return NextResponse.json({ error: "Failed to create checkout session" }, { status: 500 });
  }
}
