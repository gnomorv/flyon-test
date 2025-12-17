function App() {
  return (
    <div className="min-h-screen bg-base-200 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl font-bold text-center mb-8">
          FlyonUI + React Test 🚀
        </h1>
        
        {/* Test FlyonUI Buttons */}
        <div className="flex flex-wrap gap-4 justify-center mb-8">
          <button className="btn">Default</button>
          <button className="btn btn-primary">Primary</button>
          <button className="btn btn-secondary">Secondary</button>
          <button className="btn btn-accent">Accent</button>
          <button className="btn btn-success">Success</button>
        </div>

        {/* Test FlyonUI Card */}
        <div className="card bg-base-100 shadow-xl mb-6">
          <div className="card-body">
            <h2 className="card-title">FlyonUI Card Component</h2>
            <p>If you see styled buttons and this card, FlyonUI CSS is working!</p>
            <div className="card-actions justify-end">
              <button className="btn btn-primary">Learn More</button>
            </div>
          </div>
        </div>

        {/* Test Alert */}
        <div className="alert alert-info mb-6">
          <span>This is an info alert - FlyonUI styles are active!</span>
        </div>

        {/* Test Badge */}
        <div className="flex gap-2 justify-center">
          <span className="badge badge-primary">Badge</span>
          <span className="badge badge-secondary">Badge</span>
          <span className="badge badge-accent">Badge</span>
        </div>
      </div>
    </div>
  );
}

export default App;