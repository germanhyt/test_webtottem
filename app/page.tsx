import TicketPrinter from "./components/TicketPrinter";
import ScannerInput from "./components/ScannerInput";

export default function Home() {
  return (
    <div className="min-h-screen bg-white from-gray-50 to-gray-100 py-8 px-4">
      <main className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Tottem
          </h1>
          <p className="text-gray-600">
            Ticketera y Scanner de Tickets
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-1 lg:grid-cols-2 text-black">
          {/* SecciÃ³n de ImpresiÃ³n de Tickets */}
          <section className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4 text-center">
              Impresión de Tickets
            </h2>
            <div className="border-b border-gray-200 mb-4"></div>
            <TicketPrinter />
          </section>

          {/* SecciÃ³n de Scanner */}
          <section className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4 text-center">
              Scanner de Códigos
            </h2>
            <div className="border-b border-gray-200 mb-4"></div>
            <ScannerInput />
          </section>
        </div>
      </main>
    </div>
  );
}