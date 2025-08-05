import { Button } from "@/components/ui/button"
import { Download } from "lucide-react"

export default function Component() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-green-100 via-green-200 to-green-800">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4">
        <div className="flex items-center">
          <div className="text-2xl font-bold">
            <span className="text-green-800">MED</span>
            <span className="text-emerald-500">CARE</span>
          </div>
        </div>
        <Button variant="outline" className="bg-green-500/20 border-green-400 text-green-800 hover:bg-green-500/30">
          Login
        </Button>
      </header>

      {/* Main Content */}
      <main className="flex flex-col items-center justify-center px-6 py-20 text-center">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Main Heading */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-green-900 leading-tight">
            Palliative Care
            <br />
            Makkaraparamba
          </h1>

          {/* Subheading */}
          <p className="text-xl md:text-2xl text-green-800/90 max-w-3xl mx-auto leading-relaxed">
            Revolutionizing Palliative Care with <span className="text-green-600 font-semibold">MedCare</span>,
            Compassionate Healthcare
            <br />
            Solutions.
          </p>

          {/* Install App Button */}
          <div className="pt-8">
            <Button
              size="lg"
              className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 text-lg font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-200"
            >
              <Download className="w-5 h-5 mr-2" />
              Install App
            </Button>
          </div>
        </div>
      </main>
    </div>
  )
}
