"use client";

import { useRef, useEffect } from "react";
import JsBarcode from "jsbarcode";

interface TicketPrinterProps {
  ticketNumber?: string;
  restaurantName?: string;
  tableNumber?: string;
  orderItems?: Array<{ name: string; quantity: number; price: number }>;
  total?: number;
  date?: Date;
}

export default function TicketPrinter({
  ticketNumber = "001234",
  restaurantName = "Restaurante Ejemplo",
  tableNumber = "5",
  orderItems = [
    { name: "Pizza Margarita", quantity: 2, price: 15.99 },
    { name: "Bebida", quantity: 2, price: 3.50 },
  ],
  total = 38.98,
  date = new Date(),
}: TicketPrinterProps) {
  const barcodeRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (barcodeRef.current) {
      JsBarcode(barcodeRef.current, ticketNumber, {
        format: "CODE39",
        width: 2,
        height: 50,
        displayValue: true,
        fontSize: 14,
        margin: 5,
      });
    }
  }, [ticketNumber]);

  const handlePrint = () => {
    const printWindow = window.open("", "_blank");
    if (!printWindow) return;

    const itemsHtml = orderItems
      .map(
        (item) => `
      <div class="item">
        <div class="item-row">
          <span class="item-name">${item.name}</span>
          <span class="item-qty">x${item.quantity}</span>
          <span class="item-price">${formatCurrency(item.price * item.quantity)}</span>
        </div>
      </div>
    `
      )
      .join("");

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>Ticket</title>
          <script src="https://cdn.jsdelivr.net/npm/jsbarcode@3.12.1/dist/JsBarcode.all.min.js"></script>
          <style>
            @media print {
              @page {
                size: 80mm auto;
                margin: 0;
              }
              body {
                margin: 0;
                padding: 10px;
                font-family: 'Courier New', monospace;
                font-size: 12px;
              }
            }
            body {
              margin: 0;
              padding: 10px;
              font-family: 'Courier New', monospace;
              font-size: 12px;
              width: 80mm;
            }
            .ticket {
              width: 100%;
              max-width: 80mm;
            }
            .header {
              text-align: center;
              border-bottom: 1px dashed #000;
              padding-bottom: 10px;
              margin-bottom: 10px;
            }
            .header h1 {
              margin: 5px 0;
              font-size: 18px;
              font-weight: bold;
            }
            .info {
              margin: 8px 0;
            }
            .info-row {
              display: flex;
              justify-content: space-between;
              margin: 4px 0;
            }
            .items {
              border-top: 1px dashed #000;
              border-bottom: 1px dashed #000;
              padding: 10px 0;
              margin: 10px 0;
            }
            .item {
              margin: 6px 0;
            }
            .item-row {
              display: flex;
              justify-content: space-between;
              margin: 2px 0;
            }
            .item-name {
              flex: 1;
            }
            .item-qty {
              margin: 0 5px;
            }
            .item-price {
              text-align: right;
            }
            .total {
              text-align: right;
              font-weight: bold;
              font-size: 14px;
              margin-top: 10px;
            }
            .barcode-container {
              text-align: center;
              margin: 15px 0;
            }
            .footer {
              text-align: center;
              margin-top: 15px;
              padding-top: 10px;
              border-top: 1px dashed #000;
              font-size: 10px;
            }
          </style>
        </head>
        <body>
          <div class="ticket">
            <div class="header">
              <h1>${restaurantName}</h1>
              <p>Ticket #${ticketNumber}</p>
            </div>
            <div class="info">
              <div class="info-row">
                <span>Mesa:</span>
                <span><strong>${tableNumber}</strong></span>
              </div>
              <div class="info-row">
                <span>Fecha:</span>
                <span>${formatDate(date)}</span>
              </div>
            </div>
            <div class="items">
              ${itemsHtml}
            </div>
            <div class="total">
              <div class="info-row">
                <span>TOTAL:</span>
                <span>${formatCurrency(total)}</span>
              </div>
            </div>
            <div class="barcode-container">
              <svg id="barcode"></svg>
            </div>
            <div class="footer">
              <p>¡Gracias por su visita!</p>
            </div>
          </div>
          <script>
            if (typeof JsBarcode !== 'undefined') {
              JsBarcode('#barcode', '${ticketNumber}', {
                format: 'CODE39',
                width: 2,
                height: 50,
                displayValue: true,
                fontSize: 14,
                margin: 5
              });
            }
            setTimeout(function() {
              window.print();
              window.close();
            }, 500);
          </script>
        </body>
      </html>
    `);

    printWindow.document.close();
    printWindow.focus();
  };

  const formatDate = (date: Date) => {
    return date.toLocaleString("es-ES", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const formatCurrency = (amount: number) => {
    return `$${amount.toFixed(2)}`;
  };

  const imprimirTicketRawBT = () => {
    // Formatear items del pedido
    const itemsText = orderItems
      .map((item) => {
        const itemTotal = item.price * item.quantity;
        const nameLine = item.name.padEnd(20);
        const qtyLine = `x${item.quantity}`.padStart(4);
        const priceLine = formatCurrency(itemTotal).padStart(10);
        return `${nameLine} ${qtyLine} ${priceLine}`;
      })
      .join("\n");

    // Construir el texto del ticket con formato de 80mm
    const textoTicket =
      `       ${restaurantName.toUpperCase()}\n` +
      `--------------------------------\n` +
      `Ticket: ${ticketNumber}\n` +
      `Mesa: ${tableNumber}\n` +
      `Fecha: ${formatDate(date)}\n` +
      `--------------------------------\n` +
      `${itemsText}\n` +
      `--------------------------------\n` +
      `TOTAL: ${formatCurrency(total).padStart(23)}\n` +
      `--------------------------------\n` +
      `Código: ${ticketNumber}\n` +
      `\n` +
      `      ¡Gracias por su visita!\n` +
      `\n\n`;

    // Codificar en Base64 para evitar errores de caracteres
    const base64 = btoa(textoTicket);

    // Esta línea abre RawBT directamente y evita la pantalla gris
    window.location.href = "rawbt:base64," + base64;
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <div id="ticket-content" className="ticket w-full max-w-[80mm] bg-white p-4 border border-gray-300 rounded-lg shadow-sm">
        <div className="header text-center border-b border-dashed border-gray-400 pb-3 mb-3">
          <h1 className="text-lg font-bold mb-2">{restaurantName}</h1>
          <p className="text-xs text-gray-600">Ticket #{ticketNumber}</p>
        </div>

        <div className="info space-y-2 text-sm">
          <div className="info-row flex justify-between">
            <span>Mesa:</span>
            <span className="font-semibold">{tableNumber}</span>
          </div>
          <div className="info-row flex justify-between">
            <span>Fecha:</span>
            <span>{formatDate(date)}</span>
          </div>
        </div>

        <div className="items border-t border-b border-dashed border-gray-400 py-3 my-3">
          {orderItems.map((item, index) => (
            <div key={index} className="item mb-2">
              <div className="item-row flex justify-between text-sm">
                <span className="item-name flex-1">{item.name}</span>
                <span className="item-qty mx-2">x{item.quantity}</span>
                <span className="item-price text-right">
                  {formatCurrency(item.price * item.quantity)}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="total text-right font-bold text-base mt-3">
          <div className="info-row flex justify-between">
            <span>TOTAL:</span>
            <span>{formatCurrency(total)}</span>
          </div>
        </div>

        <div className="barcode-container text-center my-4">
          <svg ref={barcodeRef} className="w-full max-w-full" />
        </div>

        <div className="footer text-center mt-4 pt-3 border-t border-dashed border-gray-400 text-xs text-gray-600">
          <p>¡Gracias por su visita!</p>
        </div>
      </div>

      <div className="flex flex-col gap-3 w-full max-w-[80mm]">
        <button
          onClick={handlePrint}
          className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors shadow-md hover:shadow-lg"
        >
          Imprimir Ticket (Navegador)
        </button>
        
        <button
          onClick={imprimirTicketRawBT}
          className="px-6 py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-colors shadow-md hover:shadow-lg"
        >
          Imprimir con RawBT
        </button>
      </div>
    </div>
  );
}

