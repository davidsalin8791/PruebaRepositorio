import React, { useState, useEffect, useMemo } from 'react';
import { 
  BookOpen, 
  Calculator, 
  CheckCircle, 
  ChevronRight, 
  ChevronLeft, 
  Award,
  PenTool,
  Eye,
  Activity,
  Zap,
  Thermometer,
  Radio
} from 'lucide-react';

// --- IB Physics SL Mock Questions Database ---
const ibQuestions = [
  {
    id: 1,
    topic: "Mechanics",
    icon: <Activity className="w-5 h-5" />,
    context: "A car of mass 1200 kg accelerates uniformly from rest to a speed of 25 m s⁻¹ in 8.0 s.",
    parts: [
      {
        partId: "1a",
        label: "a",
        question: "Calculate the average acceleration of the car.",
        marks: 1,
        markScheme: [
          "[1 mark] a = (v - u) / t = (25 - 0) / 8.0 = 3.1 m s⁻² (or 3.125 m s⁻²)"
        ]
      },
      {
        partId: "1b",
        label: "b",
        question: "Calculate the average net force acting on the car.",
        marks: 2,
        markScheme: [
          "[1 mark] F = ma = 1200 × 3.125",
          "[1 mark] F = 3750 N (or 3800 N to 2 sig figs)"
        ]
      },
      {
        partId: "1c",
        label: "c",
        question: "The car now travels at a constant velocity of 25 m s⁻¹ against a total resistive force of 1500 N. Calculate the power output of the engine.",
        marks: 2,
        markScheme: [
          "[1 mark] P = Fv",
          "[1 mark] P = 1500 × 25 = 37500 W (or 37.5 kW)"
        ]
      }
    ]
  },
  {
    id: 2,
    topic: "Thermal Physics",
    icon: <Thermometer className="w-5 h-5" />,
    context: "An electric immersion heater of power 2.0 kW is used to heat 1.5 kg of water initially at 20 °C. The specific heat capacity of water is 4.2 × 10³ J kg⁻¹ K⁻¹.",
    parts: [
      {
        partId: "2a",
        label: "a",
        question: "Calculate the thermal energy supplied by the heater in 3.0 minutes.",
        marks: 2,
        markScheme: [
          "[1 mark] Time in seconds = 3.0 × 60 = 180 s",
          "[1 mark] Energy = Pt = 2000 × 180 = 3.6 × 10⁵ J (or 360 kJ)"
        ]
      },
      {
        partId: "2b",
        label: "b",
        question: "Calculate the final temperature of the water, assuming no thermal energy is lost to the surroundings.",
        marks: 3,
        markScheme: [
          "[1 mark] Q = mcΔT  =>  3.6 × 10⁵ = 1.5 × 4200 × ΔT",
          "[1 mark] ΔT = 360000 / 6300 = 57.1 K (or °C)",
          "[1 mark] Final Temp = 20 + 57.1 = 77 °C"
        ]
      },
      {
        partId: "2c",
        label: "c",
        question: "In practice, the actual final temperature is lower than the calculated value. State one reason for this.",
        marks: 1,
        markScheme: [
          "[1 mark] Thermal energy is lost to the surroundings / energy is used to heat the container or the heater itself."
        ]
      }
    ]
  },
  {
    id: 3,
    topic: "Electricity & Magnetism",
    icon: <Zap className="w-5 h-5" />,
    context: "A battery of electromotive force (emf) 9.0 V and internal resistance r is connected in series to a resistor of resistance 12 Ω. The current in the circuit is measured to be 0.60 A.",
    parts: [
      {
        partId: "3a",
        label: "a",
        question: "Define electromotive force (emf).",
        marks: 2,
        markScheme: [
          "[1 mark] The work done per unit charge...",
          "[1 mark] ...in moving charge completely around the circuit. (OR: Total power generated per unit current)"
        ]
      },
      {
        partId: "3b",
        label: "b",
        question: "Calculate the internal resistance r of the battery.",
        marks: 3,
        markScheme: [
          "[1 mark] ε = I(R + r) OR V = IR",
          "[1 mark] 9.0 = 0.60(12 + r)  =>  15 = 12 + r",
          "[1 mark] r = 3.0 Ω"
        ]
      },
      {
        partId: "3c",
        label: "c",
        question: "Calculate the power dissipated in the 12 Ω resistor.",
        marks: 2,
        markScheme: [
          "[1 mark] P = I²R  (or P = IV where V = 0.6 × 12 = 7.2V)",
          "[1 mark] P = (0.60)² × 12 = 4.3 W"
        ]
      }
    ]
  },
  {
    id: 4,
    topic: "Waves",
    icon: <Radio className="w-5 h-5" />,
    context: "A uniform tube, open at both ends, has a length of 0.85 m. The speed of sound in air is 340 m s⁻¹.",
    parts: [
      {
        partId: "4a",
        label: "a",
        question: "Explain how a standing wave is formed in the tube.",
        marks: 3,
        markScheme: [
          "[1 mark] A wave from the source travels down the tube and reflects at the open end.",
          "[1 mark] The incident and reflected waves travel in opposite directions and superpose (interfere).",
          "[1 mark] They have the same frequency/wavelength, forming nodes and antinodes."
        ]
      },
      {
        partId: "4b",
        label: "b",
        question: "Calculate the fundamental frequency (first harmonic) of the tube.",
        marks: 2,
        markScheme: [
          "[1 mark] For a tube open at both ends, λ = 2L = 2 × 0.85 = 1.70 m",
          "[1 mark] f = v / λ = 340 / 1.70 = 200 Hz"
        ]
      },
      {
        partId: "4c",
        label: "c",
        question: "The tube is now closed at one end. Determine the new fundamental frequency.",
        marks: 2,
        markScheme: [
          "[1 mark] For a tube closed at one end, λ = 4L = 4 × 0.85 = 3.40 m",
          "[1 mark] f = v / λ = 340 / 3.40 = 100 Hz (OR recognize it is halved)"
        ]
      }
    ]
  },
  {
    id: 5,
    topic: "Atomic & Nuclear Physics",
    icon: <div className="w-5 h-5 flex items-center justify-center font-bold text-sm">⚛</div>,
    context: "The radioactive isotope Carbon-14 (¹⁴C) undergoes beta-minus (β⁻) decay to Nitrogen-14 (¹⁴N).",
    parts: [
      {
        partId: "5a",
        label: "a",
        question: "Write down the complete nuclear equation for this decay, including the antineutrino.",
        marks: 2,
        markScheme: [
          "[1 mark] ¹⁴₆C → ¹⁴₇N + ⁰₋₁e (or β⁻)",
          "[1 mark] + anti-electron neutrino (ν̄ₑ)"
        ]
      },
      {
        partId: "5b",
        label: "b",
        question: "The half-life of Carbon-14 is 5730 years. A sample initially contains 4.0 × 10¹⁰ atoms of Carbon-14. Calculate the number of Carbon-14 atoms remaining after 11460 years.",
        marks: 2,
        markScheme: [
          "[1 mark] Number of half-lives = 11460 / 5730 = 2",
          "[1 mark] Remaining atoms = (4.0 × 10¹⁰) / 2² = 1.0 × 10¹⁰ atoms"
        ]
      },
      {
        partId: "5c",
        label: "c",
        question: "Explain why the beta particles emitted in this process have a continuous range of energies.",
        marks: 2,
        markScheme: [
          "[1 mark] The total energy released in the decay is shared between the beta particle and the antineutrino.",
          "[1 mark] Since the sharing is random/statistical, the beta particle can have any energy up to a maximum value."
        ]
      }
    ]
  }
];

export default function App() {
  const [selectedTopic, setSelectedTopic] = useState("All");
  const [currentIndex, setCurrentIndex] = useState(0);
  
  // State for user interactions
  const [revealedParts, setRevealedParts] = useState({});
  const [userScores, setUserScores] = useState({});
  const [scratchpads, setScratchpads] = useState({});

  // Derive filtered questions based on topic
  const filteredQuestions = useMemo(() => {
    if (selectedTopic === "All") return ibQuestions;
    return ibQuestions.filter(q => q.topic === selectedTopic);
  }, [selectedTopic]);

  const currentQuestion = filteredQuestions[currentIndex] || filteredQuestions[0];

  // Handle topic change
  useEffect(() => {
    setCurrentIndex(0);
  }, [selectedTopic]);

  const topics = ["All", ...new Set(ibQuestions.map(q => q.topic))];

  const handleReveal = (partId) => {
    setRevealedParts(prev => ({ ...prev, [partId]: true }));
  };

  const handleScoreChange = (partId, score, maxMarks) => {
    let parsedScore = parseInt(score);
    if (isNaN(parsedScore)) parsedScore = 0;
    if (parsedScore < 0) parsedScore = 0;
    if (parsedScore > maxMarks) parsedScore = maxMarks;
    
    setUserScores(prev => ({ ...prev, [partId]: parsedScore }));
  };

  const handleScratchpadChange = (partId, text) => {
    setScratchpads(prev => ({ ...prev, [partId]: text }));
  };

  const navigateQuestion = (direction) => {
    if (direction === 'next' && currentIndex < filteredQuestions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else if (direction === 'prev' && currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  // Calculate stats
  const totalPossibleMarks = filteredQuestions.reduce((acc, q) => 
    acc + q.parts.reduce((pAcc, p) => pAcc + p.marks, 0)
  , 0);

  const currentAchievedMarks = filteredQuestions.reduce((acc, q) => 
    acc + q.parts.reduce((pAcc, p) => pAcc + (userScores[p.partId] || 0), 0)
  , 0);

  const progressPercentage = Math.round((currentAchievedMarks / (totalPossibleMarks || 1)) * 100);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans">
      {/* Header */}
      <header className="bg-slate-900 text-white shadow-md sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <BookOpen className="w-6 h-6 text-blue-400" />
            <h1 className="text-xl font-bold tracking-tight">IB Physics SL Paper 2 Simulator</h1>
          </div>
          
          <div className="flex items-center gap-6 text-sm">
            <div className="flex items-center gap-2">
              <Calculator className="w-4 h-4 text-slate-400" />
              <span className="text-slate-300 hidden sm:inline">Data Booklet recommended</span>
            </div>
            <div className="bg-slate-800 px-4 py-1.5 rounded-full flex items-center gap-2 border border-slate-700">
              <Award className="w-4 h-4 text-yellow-400" />
              <span className="font-semibold">{currentAchievedMarks} / {totalPossibleMarks} Marks</span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8 flex flex-col md:flex-row gap-8">
        
        {/* Sidebar Filters */}
        <aside className="w-full md:w-64 flex-shrink-0">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 sticky top-24">
            <h2 className="text-xs font-bold uppercase text-slate-400 mb-3 tracking-wider">Topics</h2>
            <div className="flex flex-col gap-1">
              {topics.map(topic => (
                <button
                  key={topic}
                  onClick={() => setSelectedTopic(topic)}
                  className={`text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    selectedTopic === topic 
                      ? 'bg-blue-50 text-blue-700 border border-blue-100' 
                      : 'text-slate-600 hover:bg-slate-100 border border-transparent'
                  }`}
                >
                  {topic}
                </button>
              ))}
            </div>

            <div className="mt-8">
              <h2 className="text-xs font-bold uppercase text-slate-400 mb-2 tracking-wider">Your Progress</h2>
              <div className="w-full bg-slate-100 rounded-full h-2.5 mb-2">
                <div className="bg-blue-500 h-2.5 rounded-full transition-all duration-500" style={{ width: `${progressPercentage}%` }}></div>
              </div>
              <p className="text-xs text-slate-500 text-right">{progressPercentage}% Yield</p>
            </div>
          </div>
        </aside>

        {/* Main Question Area */}
        <div className="flex-1 min-w-0">
          {filteredQuestions.length === 0 ? (
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8 text-center text-slate-500">
              No questions found for this topic.
            </div>
          ) : (
            <div className="space-y-6">
              
              {/* Question Context Card */}
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="bg-slate-100 border-b border-slate-200 px-6 py-3 flex justify-between items-center">
                  <div className="flex items-center gap-2 text-sm font-semibold text-slate-600">
                    {currentQuestion.icon}
                    <span>Question {currentQuestion.id} • {currentQuestion.topic}</span>
                  </div>
                  <span className="text-xs font-medium text-slate-500 bg-slate-200 px-2 py-1 rounded">
                    Total: {currentQuestion.parts.reduce((a, b) => a + b.marks, 0)} marks
                  </span>
                </div>
                
                <div className="p-6">
                  <p className="text-lg text-slate-800 leading-relaxed font-serif">
                    {currentQuestion.context}
                  </p>
                </div>
              </div>

              {/* Sub-Questions */}
              {currentQuestion.parts.map((part) => (
                <div key={part.partId} className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex flex-col gap-4">
                  
                  <div className="flex justify-between items-start gap-4">
                    <div className="flex gap-4">
                      <span className="font-bold text-slate-800 text-lg w-6 flex-shrink-0">
                        ({part.label})
                      </span>
                      <p className="text-slate-800 leading-relaxed font-serif">
                        {part.question}
                      </p>
                    </div>
                    <span className="flex-shrink-0 font-medium text-slate-500 bg-slate-100 border border-slate-200 px-3 py-1 rounded-full text-sm">
                      [{part.marks}]
                    </span>
                  </div>

                  <div className="mt-4 border-t border-slate-100 pt-4">
                    
                    {/* Scratchpad Area */}
                    <div className="relative mb-4 group">
                      <div className="absolute top-3 left-3 text-slate-400 group-focus-within:text-blue-500 transition-colors">
                        <PenTool className="w-4 h-4" />
                      </div>
                      <textarea
                        className="w-full h-32 p-4 pl-10 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none transition-shadow font-mono text-slate-700 placeholder-slate-400"
                        placeholder="Scratchpad for working out... (For true Paper 2 practice, grab a real pen & paper!)"
                        value={scratchpads[part.partId] || ""}
                        onChange={(e) => handleScratchpadChange(part.partId, e.target.value)}
                      />
                    </div>

                    {/* Mark Scheme Toggle & View */}
                    <div className="flex flex-col gap-4">
                      {!revealedParts[part.partId] ? (
                        <button
                          onClick={() => handleReveal(part.partId)}
                          className="flex items-center gap-2 self-start px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg transition-colors text-sm font-medium shadow-sm"
                        >
                          <Eye className="w-4 h-4" />
                          Reveal Mark Scheme
                        </button>
                      ) : (
                        <div className="bg-emerald-50 border border-emerald-200 rounded-lg overflow-hidden animate-in fade-in slide-in-from-top-4 duration-300">
                          <div className="bg-emerald-100/50 border-b border-emerald-200 px-4 py-2 flex items-center gap-2">
                            <CheckCircle className="w-4 h-4 text-emerald-600" />
                            <h3 className="font-bold text-emerald-800 text-sm tracking-wide">Official Mark Scheme</h3>
                          </div>
                          
                          <div className="p-4 space-y-2 font-mono text-sm text-slate-700">
                            {part.markScheme.map((step, idx) => (
                              <div key={idx} className="flex gap-3">
                                <span className="text-emerald-500">•</span>
                                <span>{step}</span>
                              </div>
                            ))}
                          </div>

                          <div className="bg-white border-t border-emerald-200 p-4 flex flex-col sm:flex-row justify-between items-center gap-4">
                            <span className="text-sm font-medium text-slate-600">
                              Self-Grade your response:
                            </span>
                            <div className="flex items-center gap-2">
                              <input
                                type="number"
                                min="0"
                                max={part.marks}
                                value={userScores[part.partId] ?? ""}
                                onChange={(e) => handleScoreChange(part.partId, e.target.value, part.marks)}
                                className="w-16 h-10 text-center border-2 border-slate-300 rounded-lg focus:border-emerald-500 focus:ring-0 outline-none text-lg font-bold"
                              />
                              <span className="text-slate-500 font-medium">/ {part.marks}</span>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                </div>
              ))}

              {/* Navigation Controls */}
              <div className="flex justify-between items-center py-6">
                <button
                  onClick={() => navigateQuestion('prev')}
                  disabled={currentIndex === 0}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium transition-colors ${
                    currentIndex === 0 
                      ? 'text-slate-300 bg-slate-100 cursor-not-allowed border border-transparent' 
                      : 'text-slate-600 bg-white border border-slate-300 hover:bg-slate-50 hover:text-slate-900 shadow-sm'
                  }`}
                >
                  <ChevronLeft className="w-5 h-5" />
                  Previous
                </button>
                
                <div className="text-sm font-medium text-slate-500 bg-white px-4 py-2 rounded-full border border-slate-200 shadow-sm hidden sm:block">
                  {currentIndex + 1} of {filteredQuestions.length}
                </div>

                <button
                  onClick={() => navigateQuestion('next')}
                  disabled={currentIndex === filteredQuestions.length - 1}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium transition-colors ${
                    currentIndex === filteredQuestions.length - 1 
                      ? 'text-slate-300 bg-slate-100 cursor-not-allowed border border-transparent' 
                      : 'text-white bg-blue-600 border border-blue-700 hover:bg-blue-700 shadow-sm'
                  }`}
                >
                  Next Question
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          )}
        </div>
      </main>

    </div>
  );
}