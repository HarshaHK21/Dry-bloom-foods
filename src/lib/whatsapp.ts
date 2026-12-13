import type { CartItem } from "@/app/components/CartProvider";

export const DRY_BLOOM_WHATSAPP_NUMBER = "94763559619";

export type CheckoutCustomerDetails = {
  name: string;
  phone: string;
  address: string;
  note?: string;
};

export type CheckoutValidationErrors = {
  name?: string;
  phone?: string;
  address?: string;
};

export function formatLkr(amount: number): string {
  return `LKR ${amount.toLocaleString("en-US")}`;
}

/**
 * Validates customer checkout fields for Sri Lankan mobile numbers
 * (e.g. 0771234567, +94771234567, 94771234567) as well as standard
 * international E.164 phone numbers.
 */
export function validateCheckoutDetails(
  details: CheckoutCustomerDetails
): CheckoutValidationErrors {
  const errors: CheckoutValidationErrors = {};

  const trimmedName = details.name.trim();
  if (trimmedName.length < 2) {
    errors.name = "Please enter your full name.";
  }

  const normalizedPhone = details.phone.replace(/[\s\-()]/g, "");
  const isSriLankanLocal = /^07\d{8}$/.test(normalizedPhone);
  const isSriLankanIntl = /^(?:\+?94)7\d{8}$/.test(normalizedPhone);
  const isGeneralIntl = /^\+[1-9]\d{7,14}$/.test(normalizedPhone);

  if (!normalizedPhone) {
    errors.phone = "Please enter your mobile phone number.";
  } else if (!isSriLankanLocal && !isSriLankanIntl && !isGeneralIntl) {
    errors.phone =
      "Enter a valid Sri Lankan mobile number (e.g. 07X XXX XXXX or +94 7X XXX XXXX) or international number.";
  }

  const trimmedAddress = details.address.trim();
  if (trimmedAddress.length < 5) {
    errors.address = "Please enter your complete delivery address.";
  }

  return errors;
}

export function buildWhatsAppOrderMessage({
  items,
  subtotal,
  customer,
}: {
  items: CartItem[];
  subtotal: number;
  customer: CheckoutCustomerDetails;
}): string {
  const itemLines = items
    .map((item, index) => {
      const lineTotal = item.price * item.quantity;
      return [
        `${index + 1}. ${item.name} — ${item.weight}`,
        `   Quantity: ${item.quantity}`,
        `   Unit Price: ${formatLkr(item.price)}`,
        `   Line Total: ${formatLkr(lineTotal)}`,
      ].join("\n");
    })
    .join("\n\n");

  const trimmedNote = customer.note?.trim() ?? "";

  const lines = [
    "NEW ORDER — DRY BLOOM FOODS",
    "",
    "Customer Details",
    `Name: ${customer.name.trim()}`,
    `Phone: ${customer.phone.trim()}`,
    `Delivery Address: ${customer.address.trim()}`,
    "",
    "Order Items",
    itemLines,
    "",
    `Subtotal: ${formatLkr(subtotal)}`,
    "",
    "Delivery Fee: To be confirmed",
  ];

  if (trimmedNote) {
    lines.push("", `Additional Note: ${trimmedNote}`);
  }

  lines.push(
    "",
    "Please confirm product availability, delivery charges and order acceptance."
  );

  return lines.join("\n");
}

export function buildWhatsAppOrderUrl(message: string): string {
  return `https://wa.me/${DRY_BLOOM_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
