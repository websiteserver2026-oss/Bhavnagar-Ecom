import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { formatUSD } from "./priceUtils";

export function generateInvoice(order) {
  const doc = new jsPDF();

  // --- Header ---
  doc.setFontSize(22);
  doc.setFont("helvetica", "bold");
  doc.text("BLUSH & BRILLIANCE", 14, 22);

  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.text("Fine Lab-Grown Diamond Jewelry", 14, 30);
  doc.text("United States Online Store", 14, 35);

  // --- Invoice Info ---
  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.text("INVOICE", 140, 22);

  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.text(`Invoice Ref: ${order.order_number}`, 140, 30);
  
  const orderDate = new Date(order.created_at).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
  doc.text(`Date: ${orderDate}`, 140, 35);

  // --- Bill To ---
  doc.setFontSize(12);
  doc.setFont("helvetica", "bold");
  doc.text("Bill To:", 14, 55);

  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.text(`${order.customer_name}`, 14, 62);
  
  if (order.shipping_address) {
    const { address, city, state, pincode } = order.shipping_address;
    doc.text(`${address}`, 14, 67);
    doc.text(`${city}, ${state} ${pincode || ""}`.trim(), 14, 72);
  }

  // --- Itemized Table ---
  const tableRows = [];
  
  order.items.forEach((item) => {
    const preTaxPrice = item.pre_tax_price ?? item.price;
    const lineTotal = preTaxPrice * item.quantity;
    
    tableRows.push([
      item.name,
      item.quantity,
      formatUSD(preTaxPrice, { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
      formatUSD(lineTotal, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
    ]);
  });

  autoTable(doc, {
    startY: 85,
    head: [["Product Name", "Qty", "Unit Price", "Line Total"]],
    body: tableRows,
    theme: "striped",
    headStyles: { fillColor: [58, 45, 39] },
    styles: { fontSize: 10, cellPadding: 4 },
  });

  const finalY = doc.lastAutoTable.finalY + 10;
  
  // --- Summary Calculations ---
  const totalTax = Number(order.total_gst_amount) || 0;
  const subtotalPreTax = Number(order.pre_tax_subtotal) || Number(order.subtotal) || 0;
  const shipping = Number(order.shipping) || 0;
  const grandTotal = Number(order.total) || 0;
  
  const summaryX = 140;
  let currentY = finalY;
  
  doc.setFont("helvetica", "normal");
  doc.text("Subtotal:", summaryX, currentY);
  doc.text(formatUSD(subtotalPreTax, { minimumFractionDigits: 2, maximumFractionDigits: 2 }), 196, currentY, { align: "right" });
  currentY += 7;

  if (totalTax > 0) {
    doc.text("Estimated Tax:", summaryX, currentY);
    doc.text(formatUSD(totalTax, { minimumFractionDigits: 2, maximumFractionDigits: 2 }), 196, currentY, { align: "right" });
    currentY += 7;
  }
  
  if (shipping > 0) {
    doc.text("Shipping:", summaryX, currentY);
    doc.text(formatUSD(shipping, { minimumFractionDigits: 2, maximumFractionDigits: 2 }), 196, currentY, { align: "right" });
    currentY += 7;
  }

  doc.setFont("helvetica", "bold");
  doc.text("Grand Total:", summaryX, currentY);
  doc.text(formatUSD(grandTotal, { minimumFractionDigits: 2, maximumFractionDigits: 2 }), 196, currentY, { align: "right" });
  
  // --- Footer ---
  const paymentMethod = order.payment_method === "razorpay" ? "Online Card / Checkout" : "Cash on Delivery";
  const paymentStatus = order.payment_status === "paid" ? "Paid" : "Pending";
  
  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.text(`Payment Method: ${paymentMethod}`, 14, finalY);
  doc.text(`Payment Status: ${paymentStatus}`, 14, finalY + 7);

  // Save PDF
  doc.save(`${order.order_number}-Invoice.pdf`);
}
