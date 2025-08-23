"use client"

import type React from "react"

import { useState, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { Search, TreePine, Bike, Zap, Github, ExternalLink, Leaf } from "lucide-react"

// Mock data for the chart
const mockChartData = [
  { time: "00:00", CO2: 400, PM25: 25, CO: 1.2 },
  { time: "04:00", CO2: 420, PM25: 30, CO: 1.5 },
  { time: "08:00", CO2: 480, PM25: 45, CO: 2.1 },
  { time: "12:00", CO2: 520, PM25: 55, CO: 2.8 },
  { time: "16:00", CO2: 490, PM25: 40, CO: 2.3 },
  { time: "20:00", CO2: 450, PM25: 35, CO: 1.8 },
]

const aiSuggestions = [
  {
    icon: TreePine,
    title: "Plant Trees & Gardens",
    description: "Add rooftop gardens or plant trees in your area to absorb CO₂",
  },
  {
    icon: Bike,
    title: "Use Public Transport",
    description: "Switch to bicycles, buses, or trains to reduce vehicle emissions",
  },
  {
    icon: Zap,
    title: "Renewable Energy",
    description: "Transition to solar, wind, or other clean energy sources",
  },
]

export default function CarbonTracker() {
  const [location, setLocation] = useState("")
  const [showDashboard, setShowDashboard] = useState(false)
  const [showInsights, setShowInsights] = useState(false)
  const [currentAQI] = useState(78)

  const particles = useMemo(() => {
    return [...Array(80)].map((_, i) => {
      const size = Math.random() * 6 + 2 // 2px to 8px
      const opacity = Math.random() * 0.6 + 0.1 // 0.1 to 0.7
      return {
        id: i,
        size,
        opacity,
        left: Math.random() * 100,
        top: Math.random() * 100,
        animationDelay: Math.random() * 15,
        animationDuration: 10 + Math.random() * 8,
      }
    })
  }, [])

  const handleLocationSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (location.trim()) {
      setShowDashboard(true)
    }
  }

  const scrollToLocation = () => {
    document.getElementById("location-section")?.scrollIntoView({ behavior: "smooth" })
  }

  const scrollToTracker = () => {
    document.getElementById("location-section")?.scrollIntoView({ behavior: "smooth" })
  }

  const scrollToFooter = () => {
    document.querySelector("footer")?.scrollIntoView({ behavior: "smooth" })
  }

  const handleAnalyze = () => {
    setShowInsights(true)
  }

  return (
    <div className="min-h-screen relative">
      <div className="fixed inset-0 bg-gradient-radial from-teal-400 via-teal-600 to-slate-900 -z-10"></div>

      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        {particles.map((particle) => (
          <div
            key={particle.id}
            className="absolute bg-white rounded-full animate-float"
            style={{
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              left: `${particle.left}%`,
              top: `${particle.top}%`,
              opacity: particle.opacity,
              animationDelay: `${particle.animationDelay}s`,
              animationDuration: `${particle.animationDuration}s`,
            }}
          />
        ))}
      </div>

      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/20 backdrop-blur-md border-b border-white/10">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Leaf className="h-6 w-6 text-green-400" />
              <span className="text-white font-bold text-lg">CarbonTrack</span>
            </div>
            <div className="flex items-center space-x-8">
              <button
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="text-white hover:text-green-300 transition-colors font-medium"
              >
                Home
              </button>
              <button
                onClick={scrollToTracker}
                className="text-white hover:text-green-300 transition-colors font-medium"
              >
                Tracker
              </button>
              <button
                onClick={scrollToFooter}
                className="text-white hover:text-green-300 transition-colors font-medium"
              >
                Footer
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center text-white relative overflow-hidden pt-20">
        <div className="absolute inset-0 bg-black/10"></div>

        <div className="absolute inset-0 overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-white/20 rounded-full animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 10}s`,
                animationDuration: `${8 + Math.random() * 4}s`,
              }}
            />
          ))}
        </div>

        <div className="container mx-auto px-6 text-center relative z-10">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">Carbon Footprint in Real-Time 🌱</h1>
          <p className="text-xl md:text-2xl mb-12 max-w-4xl mx-auto leading-relaxed opacity-90">
            Get live air quality insights, visualize pollution levels, and receive AI-driven suggestions to reduce your
            impact.
          </p>
          <Button
            onClick={scrollToLocation}
            size="lg"
            className="bg-white/15 backdrop-blur-md border border-white/30 text-white hover:bg-white/25 hover:border-white/40 hover:shadow-[0_0_30px_rgba(255,255,255,0.3)] hover:scale-105 text-lg px-8 py-4 rounded-2xl shadow-lg transition-all duration-300 ease-in-out"
          >
            Start Exploring ↓
          </Button>
        </div>
      </section>

      {/* Location Selection Section */}
      <section id="location-section" className="py-20 bg-black/20 backdrop-blur-sm">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl mx-auto text-center">
            <p className="text-white/80 mb-8 text-lg">Enter your location to check live carbon emissions.</p>
            <form onSubmit={handleLocationSubmit} className="relative">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <Input
                  type="text"
                  placeholder="Enter your city..."
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="pl-12 pr-4 py-6 text-lg rounded-2xl shadow-lg border-0 bg-white/90 backdrop-blur-sm focus:ring-2 focus:ring-green-400"
                />
              </div>
              <Button
                type="submit"
                className="mt-6 px-8 py-3 rounded-2xl bg-gradient-to-r from-green-500 to-teal-500 hover:from-green-600 hover:to-teal-600 hover:shadow-[0_0_25px_rgba(16,185,129,0.4)] hover:scale-105 text-white shadow-lg transition-all duration-300 ease-in-out"
              >
                Check Air Quality
              </Button>
            </form>
          </div>
        </div>
      </section>

      {/* Air Quality Dashboard */}
      {showDashboard && (
        <section className="py-20 bg-black/20 backdrop-blur-sm">
          <div className="container mx-auto px-6">
            <div className="max-w-6xl mx-auto">
              {/* Location & AQI Card */}
              <Card className="mb-12 rounded-2xl shadow-lg border border-white/20 bg-gradient-to-br from-white/15 via-white/10 to-white/5 backdrop-blur-md hover:shadow-[0_0_30px_rgba(255,255,255,0.1)] hover:border-white/30 hover:scale-[1.02] transition-all duration-300 ease-in-out">
                <CardHeader className="text-center pb-4">
                  <CardTitle className="text-3xl font-bold text-white">{location}</CardTitle>
                  <div className="flex items-center justify-center gap-4 mt-4">
                    <div className="text-center">
                      <div className="text-4xl font-bold text-orange-400">{currentAQI}</div>
                      <div className="text-sm text-white/70">AQI</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-semibold text-orange-300">Moderate</div>
                      <div className="text-sm text-white/70">Air Quality</div>
                    </div>
                  </div>
                </CardHeader>
              </Card>

              {/* Chart */}
              <Card className="mb-8 rounded-2xl shadow-lg border border-white/20 bg-gradient-to-br from-white/15 via-white/10 to-white/5 backdrop-blur-md hover:shadow-[0_0_30px_rgba(255,255,255,0.1)] hover:border-white/30 hover:scale-[1.01] transition-all duration-300 ease-in-out">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold text-center text-white">24-Hour Pollution Trends</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={mockChartData}>
                        <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                        <XAxis dataKey="time" tick={{ fill: "white" }} />
                        <YAxis tick={{ fill: "white" }} />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "rgba(0, 0, 0, 0.8)",
                            border: "1px solid rgba(255, 255, 255, 0.2)",
                            borderRadius: "12px",
                            boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                            backdropFilter: "blur(8px)",
                            color: "white",
                          }}
                        />
                        <Line
                          type="monotone"
                          dataKey="CO2"
                          stroke="#10b981"
                          strokeWidth={3}
                          dot={{ fill: "#10b981", strokeWidth: 2, r: 4 }}
                        />
                        <Line
                          type="monotone"
                          dataKey="PM25"
                          stroke="#f59e0b"
                          strokeWidth={3}
                          dot={{ fill: "#f59e0b", strokeWidth: 2, r: 4 }}
                        />
                        <Line
                          type="monotone"
                          dataKey="CO"
                          stroke="#ef4444"
                          strokeWidth={3}
                          dot={{ fill: "#ef4444", strokeWidth: 2, r: 4 }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              {/* Pollutant Cards */}
              <div className="grid md:grid-cols-3 gap-6 mb-12">
                <Card className="rounded-2xl shadow-lg border border-green-400/30 bg-gradient-to-br from-green-500/25 via-white/15 to-green-500/10 backdrop-blur-md hover:shadow-[0_0_25px_rgba(34,197,94,0.3)] hover:border-green-400/50 hover:scale-105 transition-all duration-300 ease-in-out">
                  <CardContent className="p-6 text-center">
                    <div className="text-3xl font-bold text-green-300 mb-2">520</div>
                    <div className="text-lg font-semibold text-white">CO₂</div>
                    <div className="text-sm text-white/70">ppm</div>
                  </CardContent>
                </Card>
                <Card className="rounded-2xl shadow-lg border border-orange-400/30 bg-gradient-to-br from-orange-500/25 via-white/15 to-orange-500/10 backdrop-blur-md hover:shadow-[0_0_25px_rgba(249,115,22,0.3)] hover:border-orange-400/50 hover:scale-105 transition-all duration-300 ease-in-out">
                  <CardContent className="p-6 text-center">
                    <div className="text-3xl font-bold text-orange-300 mb-2">55</div>
                    <div className="text-lg font-semibold text-white">PM2.5</div>
                    <div className="text-sm text-white/70">μg/m³</div>
                  </CardContent>
                </Card>
                <Card className="rounded-2xl shadow-lg border border-red-400/30 bg-gradient-to-br from-red-500/25 via-white/15 to-red-500/10 backdrop-blur-md hover:shadow-[0_0_25px_rgba(239,68,68,0.3)] hover:border-red-400/50 hover:scale-105 transition-all duration-300 ease-in-out">
                  <CardContent className="p-6 text-center">
                    <div className="text-3xl font-bold text-red-300 mb-2">2.8</div>
                    <div className="text-lg font-semibold text-white">CO</div>
                    <div className="text-sm text-white/70">mg/m³</div>
                  </CardContent>
                </Card>
              </div>

              {/* Analyze Button */}
              <div className="text-center">
                <Button
                  onClick={handleAnalyze}
                  size="lg"
                  className="px-12 py-4 text-lg rounded-2xl bg-gradient-to-r from-teal-500 to-green-500 hover:from-teal-600 hover:to-green-600 hover:shadow-[0_0_30px_rgba(20,184,166,0.4)] hover:scale-105 text-white shadow-lg transition-all duration-300 ease-in-out"
                >
                  Analyse
                </Button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* AI Insights Section */}
      {showInsights && (
        <section className="py-20 bg-black/20 backdrop-blur-sm">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-4xl font-bold text-center mb-4 text-white">AI-Powered Recommendations</h2>
              <p className="text-center text-white/80 mb-12 text-lg">
                Based on your location's air quality data, here are personalized suggestions to reduce carbon emissions:
              </p>

              <div className="grid md:grid-cols-3 gap-8">
                {aiSuggestions.map((suggestion, index) => {
                  const Icon = suggestion.icon
                  return (
                    <Card
                      key={index}
                      className="rounded-2xl shadow-lg border border-white/20 bg-gradient-to-br from-white/15 via-white/10 to-white/5 backdrop-blur-md hover:shadow-[0_0_30px_rgba(255,255,255,0.15)] hover:border-white/30 hover:scale-105 hover:-translate-y-2 transition-all duration-300 ease-in-out"
                      style={{
                        animationDelay: `${index * 200}ms`,
                        animation: "fadeInUp 0.6s ease-out forwards",
                      }}
                    >
                      <CardContent className="p-8 text-center">
                        <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-green-400 to-teal-500 rounded-full flex items-center justify-center">
                          <Icon className="h-8 w-8 text-white" />
                        </div>
                        <h3 className="text-xl font-bold mb-4 text-white">{suggestion.title}</h3>
                        <p className="text-white/80 leading-relaxed">{suggestion.description}</p>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="bg-black/40 backdrop-blur-sm text-white py-12 border-t border-white/10">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="text-2xl font-bold mb-8">Carbon Emission Tracker</h3>
            <div className="flex flex-wrap justify-center gap-8 mb-8">
              <a href="#" className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors">
                <Github className="h-5 w-5" />
                GitHub Repo
              </a>
              <a href="#" className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors">
                <ExternalLink className="h-5 w-5" />
                Hackathon Credits
              </a>
            </div>
            <div className="text-sm text-gray-400">
              <p className="mb-2">APIs used: Open Meteo, HuggingFace</p>
              <p>&copy; 2024 Carbon Emission Tracker. Built for sustainability.</p>
            </div>
          </div>
        </div>
      </footer>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  )
}
