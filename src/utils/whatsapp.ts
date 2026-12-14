import { CartItem, CustomerOrderDetails } from '../types/sipSpark';

export const OWNER_WHATSAPP_NUMBER = '919963953966';
export const OWNER_DISPLAY_PHONE = '+91 99639 53966';

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function generateOrderId(): string {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `SS-${num}`;
}

export function buildOrderWhatsAppPayload(
  orderId: string,
  items: CartItem[],
  subtotal: number,
  deliveryFee: number,
  total: number,
  customer: CustomerOrderDetails
): { formattedMessage: string; whatsappUrl: string } {
  const itemLines = items.map(
    (item, idx) =>
      `${idx + 1}. ${item.name} (${item.packLabel}) × ${item.quantity} = ${formatINR(
        item.unitPrice * item.quantity
      )}`
  );

  const lines = [
    `*NEW ORDER — SIP SPARK*`,
    `Order ID: ${orderId}`,
    ``,
    `*Items Ordered:*`,
    ...itemLines,
    ``,
    `Subtotal: ${formatINR(subtotal)}`,
    `Delivery: ${deliveryFee === 0 ? 'FREE' : formatINR(deliveryFee)}`,
    `*Total Payable: ${formatINR(total)}*`,
    ``,
    `*Customer Delivery Details:*`,
    `Name: ${customer.fullName.trim()}`,
    `Phone: ${customer.phone.trim()}`,
    `Address: ${customer.address.trim()}, ${customer.city.trim()} - ${customer.pincode.trim()}`,
    `Preferred Slot: ${customer.deliverySlot}`,
    ...(customer.notes.trim() ? [`Notes: ${customer.notes.trim()}`] : []),
    ``,
    `Sent from Sip Spark Online Store`,
  ];

  const formattedMessage = lines.join('\n');
  const whatsappUrl = `https://wa.me/${OWNER_WHATSAPP_NUMBER}?text=${encodeURIComponent(
    formattedMessage
  )}`;

  return { formattedMessage, whatsappUrl };
}

export function buildQuickProductWhatsAppUrl(
  productName: string,
  packLabel: string,
  quantity: number,
  unitPrice: number
): string {
  const lines = [
    `Hello Sip Spark, I would like to place a quick order:`,
    ``,
    `Product: ${productName}`,
    `Pack: ${packLabel}`,
    `Quantity: ${quantity}`,
    `Estimated Total: ${formatINR(unitPrice * quantity)}`,
    ``,
    `Please confirm availability and delivery.`,
  ];

  return `https://wa.me/${OWNER_WHATSAPP_NUMBER}?text=${encodeURIComponent(
    lines.join('\n')
  )}`;
}

export function buildWholesaleWhatsAppUrl(params: {
  businessName: string;
  contactName: string;
  phone: string;
  city: string;
  inquiryType: string;
  estimatedCases: string;
  preferredFlavors: string;
  eventDate: string;
  notes: string;
}): string {
  const lines = [
    `*WHOLESALE / EVENT INQUIRY — SIP SPARK*`,
    ``,
    `Business / Event: ${params.businessName.trim()}`,
    `Contact Person: ${params.contactName.trim()}`,
    `Phone: ${params.phone.trim()}`,
    `City: ${params.city.trim()}`,
    `Inquiry Type: ${params.inquiryType}`,
    `Estimated Volume: ${params.estimatedCases} cases`,
    ...(params.eventDate ? [`Target Date: ${params.eventDate}`] : []),
    `Preferred Flavors: ${params.preferredFlavors || 'Mixed Assortment'}`,
    ...(params.notes.trim() ? [`Notes: ${params.notes.trim()}`] : []),
  ];

  return `https://wa.me/${OWNER_WHATSAPP_NUMBER}?text=${encodeURIComponent(
    lines.join('\n')
  )}`;
}

export function buildContactWhatsAppUrl(params: {
  name: string;
  phone: string;
  topic: string;
  message: string;
}): string {
  const lines = [
    `*MESSAGE FROM SIP SPARK WEBSITE*`,
    `Name: ${params.name.trim()}`,
    ...(params.phone.trim() ? [`Phone: ${params.phone.trim()}`] : []),
    `Topic: ${params.topic}`,
    ``,
    params.message.trim(),
  ];

  return `https://wa.me/${OWNER_WHATSAPP_NUMBER}?text=${encodeURIComponent(
    lines.join('\n')
  )}`;
}
