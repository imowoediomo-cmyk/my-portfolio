export default function Portfolio() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-4xl font-bold text-center mb-6">Honesty Imowo</h1>
      <p className="text-center text-gray-700 mb-6">
        I am a Structural Design Professional specializing in the design and analysis of steel, 
        reinforced concrete, and timber structures. I help contractors, homeowners, and clients 
        achieve safe, code-compliant designs ready for permits.
      </p>
      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white p-4 rounded shadow">Wind Bracing Design</div>
        <div className="bg-white p-4 rounded shadow">Foundation Design</div>
        <div className="bg-white p-4 rounded shadow">Structural Load Analysis</div>
      </div>
    </div>
  );
}
