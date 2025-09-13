import React, { useState } from 'react';
import { Zap, X, Check, RefreshCw, Award, Brain } from 'lucide-react';

const MythBusting = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [gameComplete, setGameComplete] = useState(false);

  const mythQuestions = [
    {
      myth: "During an earthquake, you should run outside immediately",
      truth: "You should Drop, Cover, and Hold On where you are",
      explanation: "Running during shaking increases injury risk. The safest action is to drop to hands and knees, take cover under a desk, and hold on.",
      options: [
        "True - Always run outside",
        "False - Drop, Cover, and Hold On",
        "True - Find the nearest doorway",
        "False - Stand in a corner"
      ],
      correctAnswer: 1,
      difficulty: "Beginner"
    },
    {
      myth: "You can outrun a tsunami",
      truth: "Tsunamis can travel faster than cars on land",
      explanation: "Tsunamis can reach speeds of 20-30 mph on land. The only safe response is to move to higher ground immediately.",
      options: [
        "True - Humans can run 30+ mph",
        "False - Tsunamis are too fast",
        "True - If you're a good runner",
        "False - Only cars can outrun them"
      ],
      correctAnswer: 1,
      difficulty: "Intermediate"
    },
    {
      myth: "Opening windows during a tornado reduces damage",
      truth: "Opening windows wastes precious time and doesn't help",
      explanation: "This myth comes from outdated pressure theories. Modern research shows it's ineffective and dangerous.",
      options: [
        "True - Equalizes pressure",
        "False - Wastes valuable time",
        "True - Prevents glass breakage",
        "False - Only works for weak tornadoes"
      ],
      correctAnswer: 1,
      difficulty: "Advanced"
    }
  ];

  const handleAnswerSelect = (answerIndex: number) => {
    setSelectedAnswer(answerIndex);
    setShowResult(true);
    
    if (answerIndex === mythQuestions[currentQuestion].correctAnswer) {
      setScore(score + 1);
    }

    setTimeout(() => {
      if (currentQuestion < mythQuestions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedAnswer(null);
        setShowResult(false);
      } else {
        setGameComplete(true);
      }
    }, 3000);
  };

  const resetGame = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setGameComplete(false);
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner': return 'bg-green-100 text-green-700';
      case 'Intermediate': return 'bg-yellow-100 text-yellow-700';
      case 'Advanced': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  if (gameComplete) {
    return (
      <div className="bg-gradient-to-br from-indigo-50 to-slate-50 rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 border border-indigo-100">
        <div className="text-center">
          <div className="w-20 h-20 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <Award className="h-10 w-10 text-white" />
          </div>
          <h3 className="text-3xl font-bold text-slate-900 mb-4">Game Complete!</h3>
          <p className="text-xl text-slate-600 mb-6">
            You scored {score} out of {mythQuestions.length}
          </p>
          
          <div className="bg-white rounded-2xl p-6 mb-6 shadow-lg">
            <h4 className="text-lg font-bold text-slate-900 mb-4">Your Performance</h4>
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-indigo-600">{score}</div>
                <div className="text-sm text-slate-600">Correct</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-slate-600">{mythQuestions.length - score}</div>
                <div className="text-sm text-slate-600">Incorrect</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">
                  {Math.round((score / mythQuestions.length) * 100)}%
                </div>
                <div className="text-sm text-slate-600">Accuracy</div>
              </div>
            </div>
          </div>

          <button
            onClick={resetGame}
            className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-3 rounded-full font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300 flex items-center mx-auto"
          >
            <RefreshCw className="w-5 h-5 mr-2" />
            Play Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-indigo-50 to-slate-50 rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 border border-indigo-100">
      <div className="flex items-center mb-6">
        <div className="w-14 h-14 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center mr-4 shadow-lg">
          <Brain className="h-7 w-7 text-white" />
        </div>
        <div>
          <h3 className="text-2xl font-bold text-slate-900">Myth-Busting Challenge</h3>
          <p className="text-slate-600">Test your disaster knowledge</p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-slate-600">
            Question {currentQuestion + 1} of {mythQuestions.length}
          </span>
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${getDifficultyColor(mythQuestions[currentQuestion].difficulty)}`}>
            {mythQuestions[currentQuestion].difficulty}
          </span>
        </div>
        <div className="w-full h-2 bg-slate-200 rounded-full">
          <div 
            className="h-2 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full transition-all duration-500"
            style={{ width: `${((currentQuestion + 1) / mythQuestions.length) * 100}%` }}
          ></div>
        </div>
      </div>

      {/* Question */}
      <div className="bg-white rounded-2xl p-6 mb-6 shadow-lg">
        <div className="flex items-start space-x-3 mb-4">
          <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
            <X className="w-4 h-4 text-red-600" />
          </div>
          <div>
            <h4 className="text-lg font-bold text-slate-900 mb-2">Myth:</h4>
            <p className="text-slate-700">{mythQuestions[currentQuestion].myth}</p>
          </div>
        </div>

        {showResult && (
          <div className="flex items-start space-x-3 p-4 bg-green-50 rounded-xl border border-green-200">
            <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
              <Check className="w-4 h-4 text-green-600" />
            </div>
            <div>
              <h5 className="font-bold text-green-800 mb-1">Truth:</h5>
              <p className="text-green-700 mb-2">{mythQuestions[currentQuestion].truth}</p>
              <p className="text-sm text-green-600">{mythQuestions[currentQuestion].explanation}</p>
            </div>
          </div>
        )}
      </div>

      {/* Answer Options */}
      <div className="space-y-3">
        {mythQuestions[currentQuestion].options.map((option, index) => (
          <button
            key={index}
            onClick={() => !showResult && handleAnswerSelect(index)}
            disabled={showResult}
            className={`w-full p-4 rounded-xl text-left transition-all duration-300 border-2 ${
              showResult
                ? index === mythQuestions[currentQuestion].correctAnswer
                  ? 'bg-green-100 border-green-300 text-green-800'
                  : selectedAnswer === index
                  ? 'bg-red-100 border-red-300 text-red-800'
                  : 'bg-slate-50 border-slate-200 text-slate-600'
                : 'bg-white border-slate-200 hover:border-indigo-300 hover:bg-indigo-50 text-slate-700'
            } disabled:cursor-not-allowed`}
          >
            <div className="flex items-center justify-between">
              <span className="font-medium">{option}</span>
              {showResult && index === mythQuestions[currentQuestion].correctAnswer && (
                <Check className="w-5 h-5 text-green-600" />
              )}
              {showResult && selectedAnswer === index && index !== mythQuestions[currentQuestion].correctAnswer && (
                <X className="w-5 h-5 text-red-600" />
              )}
            </div>
          </button>
        ))}
      </div>

      {/* Score Display */}
      <div className="mt-6 text-center">
        <div className="inline-flex items-center space-x-4 bg-white/70 px-6 py-3 rounded-full">
          <div className="flex items-center space-x-2">
            <Zap className="w-4 h-4 text-indigo-600" />
            <span className="text-sm font-medium text-slate-700">Score: {score}/{mythQuestions.length}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MythBusting;