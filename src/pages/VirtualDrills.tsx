import React, { useState } from 'react';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  Settings, 
  BarChart3, 
  Trophy, 
  Star, 
  Clock, 
  Users, 
  Target, 
  Shield, 
  AlertTriangle,
  CheckCircle,
  XCircle,
  Zap,
  Brain,
  Heart,
  Award,
  TrendingUp,
  Calendar,
  Download,
  Share2,
  Bookmark,
  Flag,
  Eye,
  Headphones,
  Camera,
  Video,
  Mic,
  Volume2,
  VolumeX,
  Maximize,
  Minimize,
  Fullscreen,
  FullscreenExit,
  SkipBack,
  SkipForward,
  FastForward,
  Rewind,
  PlayCircle,
  PauseCircle,
  StopCircle,
  Square,
  Circle,
  Triangle,
  Hexagon,
  Octagon,
  Pentagon,
  Diamond,
  Square as SquareIcon,
  Circle as CircleIcon,
  Triangle as TriangleIcon,
  Hexagon as HexagonIcon,
  Octagon as OctagonIcon,
  Pentagon as PentagonIcon,
  Diamond as DiamondIcon,
  ChevronRight,
  ChevronLeft,
  ChevronUp,
  ChevronDown,
  Menu,
  Grid,
  List,
  Layout,
  Sidebar,
  PanelLeft,
  PanelRight,
  PanelTop,
  PanelBottom,
  Move,
  RotateCcw as RotateLeft,
  RotateCw,
  FlipHorizontal,
  FlipVertical,
  Crop,
  Scissors,
  Paintbrush,
  Palette,
  Droplets,
  Sun,
  Moon,
  Cloud,
  CloudRain,
  CloudSnow,
  CloudLightning,
  Wind,
  Thermometer,
  Gauge,
  Battery,
  Wifi,
  Signal,
  Bluetooth,
  Radio,
  Tv,
  Monitor,
  Laptop,
  Smartphone,
  Tablet,
  Watch,
  Headphones as HeadphoneIcon,
  Speaker,
  Mic as Microphone,
  Camera as CameraIcon,
  Video as VideoIcon,
  Image,
  File,
  FileText,
  FileImage,
  FileVideo,
  FileAudio,
  FilePdf,
  FileWord,
  FileExcel,
  FilePowerpoint,
  FileCode,
  FileJson,
  FileXml,
  FileCss,
  FileHtml,
  FileJs,
  FileTs,
  FileJsx,
  FileTsx,
  FileVue,
  FileSvelte,
  FileAngular,
  FileReact,
  FileNode,
  FilePython,
  FileJava,
  FileCpp,
  FileC,
  FileCsharp,
  FilePhp,
  FileRuby,
  FileGo,
  FileRust,
  FileSwift,
  FileKotlin,
  FileDart,
  FileR,
  FileMatlab,
  FileSql,
  FileYaml,
  FileToml,
  FileIni,
  FileEnv,
  FileGitignore,
  FileDockerfile,
  FileMakefile,
  FileReadme,
  FileLicense,
  FileChangelog,
  FileContributing,
  FileSecurity,
  FilePrivacy,
  FileTerms,
  FileCookies,
  FileSitemap,
  FileRobots,
  FileManifest,
  FilePackage,
  FileLock,
  FileUnlock,
  FileKey,
  FileCertificate,
  FileShield,
  FileCheck,
  FileX,
  FilePlus,
  FileMinus,
  FileEdit,
  FileTrash,
  FileCopy,
  FileMove,
  FileRename,
  FileDownload,
  FileUpload,
  FileSync,
  FileRefresh,
  FileRotate,
  FileFlip,
  FileCrop,
  FileResize,
  FileCompress,
  FileExtract,
  FileZip,
  FileRar,
  File7z,
  FileTar,
  FileGz,
  FileBz2,
  FileXz,
  FileLz4,
  FileZstd,
  FileIso,
  FileDmg,
  FileImg,
  FileVhd,
  FileVdi,
  FileVmdk,
  FileOva,
  FileOvf,
  FileVagrant,
  FileDocker,
  FileKubernetes,
  FileHelm,
  FileTerraform,
  FileAnsible,
  FilePuppet,
  FileChef,
  FileSalt,
  FileVagrant as VagrantFile,
  FileDocker as DockerFile,
  FileKubernetes as K8sFile,
  FileHelm as HelmFile,
  FileTerraform as TerraformFile,
  FileAnsible as AnsibleFile,
  FilePuppet as PuppetFile,
  FileChef as ChefFile,
  FileSalt as SaltFile
} from 'lucide-react';

const VirtualDrills = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedDrill, setSelectedDrill] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState(0);

  const categories = [
    { id: 'all', name: 'All Drills', icon: Grid, count: 50 },
    { id: 'earthquake', name: 'Earthquake', icon: AlertTriangle, count: 12 },
    { id: 'fire', name: 'Fire', icon: Zap, count: 8 },
    { id: 'flood', name: 'Flood', icon: Droplets, count: 10 },
    { id: 'hurricane', name: 'Hurricane', icon: Wind, count: 6 },
    { id: 'tornado', name: 'Tornado', icon: CloudLightning, count: 4 },
    { id: 'power', name: 'Power Outage', icon: Battery, count: 5 },
    { id: 'medical', name: 'Medical Emergency', icon: Heart, count: 5 }
  ];

  const drills = [
    {
      id: 1,
      title: 'Earthquake Response Training',
      category: 'earthquake',
      difficulty: 'Beginner',
      duration: '15 min',
      description: 'Learn proper earthquake response procedures including drop, cover, and hold techniques.',
      objectives: [
        'Master the drop, cover, and hold technique',
        'Identify safe locations in different environments',
        'Practice evacuation procedures',
        'Learn post-earthquake safety checks'
      ],
      completionRate: 87,
      rating: 4.8,
      participants: 1250,
      completed: false,
      progress: 0
    },
    {
      id: 2,
      title: 'Fire Evacuation Simulation',
      category: 'fire',
      difficulty: 'Intermediate',
      duration: '20 min',
      description: 'Practice fire evacuation procedures in various building types and scenarios.',
      objectives: [
        'Learn fire evacuation routes',
        'Practice using fire extinguishers',
        'Master smoke navigation techniques',
        'Understand fire safety protocols'
      ],
      completionRate: 92,
      rating: 4.9,
      participants: 980,
      completed: true,
      progress: 100
    },
    {
      id: 3,
      title: 'Flood Preparedness Drill',
      category: 'flood',
      difficulty: 'Beginner',
      duration: '12 min',
      description: 'Prepare for flood emergencies with evacuation planning and safety measures.',
      objectives: [
        'Create emergency evacuation plans',
        'Learn flood safety protocols',
        'Practice emergency communication',
        'Understand flood warning systems'
      ],
      completionRate: 78,
      rating: 4.6,
      participants: 756,
      completed: false,
      progress: 45
    },
    {
      id: 4,
      title: 'Hurricane Preparedness',
      category: 'hurricane',
      difficulty: 'Advanced',
      duration: '25 min',
      description: 'Comprehensive hurricane preparedness including evacuation and shelter procedures.',
      objectives: [
        'Develop hurricane preparedness plans',
        'Learn evacuation procedures',
        'Practice shelter-in-place protocols',
        'Master emergency communication'
      ],
      completionRate: 85,
      rating: 4.7,
      participants: 634,
      completed: false,
      progress: 0
    },
    {
      id: 5,
      title: 'Tornado Safety Training',
      category: 'tornado',
      difficulty: 'Intermediate',
      duration: '18 min',
      description: 'Learn tornado safety procedures and shelter identification.',
      objectives: [
        'Identify safe tornado shelters',
        'Learn tornado warning signs',
        'Practice emergency positioning',
        'Master communication protocols'
      ],
      completionRate: 91,
      rating: 4.8,
      participants: 892,
      completed: true,
      progress: 100
    },
    {
      id: 6,
      title: 'Power Outage Response',
      category: 'power',
      difficulty: 'Beginner',
      duration: '10 min',
      description: 'Prepare for power outages with backup systems and safety measures.',
      objectives: [
        'Set up backup power systems',
        'Learn power outage safety',
        'Practice emergency lighting',
        'Master communication without power'
      ],
      completionRate: 94,
      rating: 4.9,
      participants: 1123,
      completed: false,
      progress: 30
    }
  ];

  const filteredDrills = selectedCategory === 'all' 
    ? drills 
    : drills.filter(drill => drill.category === selectedCategory);

  const stats = [
    { label: 'Total Drills', value: '50', icon: Target },
    { label: 'Completed', value: '23', icon: CheckCircle },
    { label: 'In Progress', value: '4', icon: Clock },
    { label: 'Achievements', value: '12', icon: Trophy }
  ];

  const achievements = [
    { name: 'First Steps', description: 'Complete your first drill', icon: Star, earned: true },
    { name: 'Earthquake Expert', description: 'Complete 5 earthquake drills', icon: AlertTriangle, earned: true },
    { name: 'Fire Fighter', description: 'Complete 3 fire drills', icon: Zap, earned: false },
    { name: 'Flood Master', description: 'Complete 5 flood drills', icon: Droplets, earned: false },
    { name: 'Hurricane Hero', description: 'Complete 3 hurricane drills', icon: Wind, earned: false },
    { name: 'Tornado Survivor', description: 'Complete 2 tornado drills', icon: CloudLightning, earned: true },
    { name: 'Power Pro', description: 'Complete 3 power outage drills', icon: Battery, earned: false },
    { name: 'Medical Master', description: 'Complete 5 medical emergency drills', icon: Heart, earned: false }
  ];

  const startDrill = (drill) => {
    setSelectedDrill(drill);
    setIsPlaying(true);
    setProgress(0);
    setTimeRemaining(parseInt(drill.duration) * 60); // Convert minutes to seconds
  };

  const stopDrill = () => {
    setIsPlaying(false);
    setSelectedDrill(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-teal-50">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-slate-900 via-blue-900 to-teal-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl md:text-7xl font-bold mb-8">
              Virtual <span className="bg-gradient-to-r from-blue-400 to-teal-400 bg-clip-text text-transparent">Drills</span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-300 max-w-4xl mx-auto mb-12">
              Practice your disaster response skills through immersive virtual reality drills and simulations.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <button className="bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700 text-white px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl flex items-center">
                <Play className="mr-3 h-6 w-6" />
                Start Training
              </button>
              <button className="border-2 border-white text-white hover:bg-white hover:text-slate-900 px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 hover:scale-105 flex items-center">
                <Settings className="mr-3 h-6 w-6" />
                Configure VR
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-teal-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  {React.createElement(stat.icon, { className: "h-8 w-8 text-white" })}
                </div>
                <div className="text-3xl font-bold text-slate-900 mb-2">{stat.value}</div>
                <div className="text-slate-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-12 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                  selectedCategory === category.id
                    ? 'bg-gradient-to-r from-blue-600 to-teal-600 text-white shadow-lg'
                    : 'bg-white text-slate-700 hover:bg-slate-100 shadow-md'
                }`}
              >
                {React.createElement(category.icon, { className: "mr-3 h-5 w-5" })}
                {category.name}
                <span className="ml-2 px-2 py-1 bg-white/20 rounded-full text-sm">
                  {category.count}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Drills Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-6">
              Available <span className="bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">Drills</span>
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Choose from our comprehensive library of disaster preparedness drills.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredDrills.map((drill) => (
              <div key={drill.id} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
                <div className="p-8">
                  <div className="flex items-center justify-between mb-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      drill.difficulty === 'Beginner' 
                        ? 'bg-green-100 text-green-800'
                        : drill.difficulty === 'Intermediate'
                        ? 'bg-yellow-100 text-yellow-800'
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {drill.difficulty}
                    </span>
                    <div className="flex items-center text-slate-500">
                      <Clock className="h-4 w-4 mr-1" />
                      {drill.duration}
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 mb-3">{drill.title}</h3>
                  <p className="text-slate-600 mb-6">{drill.description}</p>

                  <div className="space-y-3 mb-6">
                    {drill.objectives.slice(0, 2).map((objective, index) => (
                      <div key={index} className="flex items-center text-sm text-slate-600">
                        <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                        {objective}
                      </div>
                    ))}
                    {drill.objectives.length > 2 && (
                      <div className="text-sm text-slate-500">
                        +{drill.objectives.length - 2} more objectives
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center space-x-4 text-sm text-slate-500">
                      <div className="flex items-center">
                        <Star className="h-4 w-4 text-yellow-500 mr-1" />
                        {drill.rating}
                      </div>
                      <div className="flex items-center">
                        <Users className="h-4 w-4 mr-1" />
                        {drill.participants}
                      </div>
                    </div>
                    <div className="text-sm text-slate-500">
                      {drill.completionRate}% completion
                    </div>
                  </div>

                  {drill.progress > 0 && (
                    <div className="mb-6">
                      <div className="flex justify-between text-sm text-slate-600 mb-2">
                        <span>Progress</span>
                        <span>{drill.progress}%</span>
                      </div>
                      <div className="w-full bg-slate-200 rounded-full h-2">
                        <div 
                          className="bg-gradient-to-r from-blue-500 to-teal-500 h-2 rounded-full transition-all duration-300"
                          style={{ width: `${drill.progress}%` }}
                        ></div>
                      </div>
                    </div>
                  )}

                  <button
                    onClick={() => startDrill(drill)}
                    className="w-full bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105 flex items-center justify-center"
                  >
                    {drill.completed ? (
                      <>
                        <RotateCcw className="mr-2 h-5 w-5" />
                        Retake Drill
                      </>
                    ) : drill.progress > 0 ? (
                      <>
                        <Play className="mr-2 h-5 w-5" />
                        Continue Drill
                      </>
                    ) : (
                      <>
                        <Play className="mr-2 h-5 w-5" />
                        Start Drill
                      </>
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-6">
              Your <span className="bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">Achievements</span>
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Track your progress and earn badges as you complete drills.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {achievements.map((achievement, index) => (
              <div key={index} className={`bg-white rounded-2xl p-6 shadow-lg transition-all duration-300 ${
                achievement.earned ? 'ring-2 ring-yellow-400' : 'opacity-60'
              }`}>
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 ${
                  achievement.earned 
                    ? 'bg-gradient-to-r from-yellow-400 to-orange-500' 
                    : 'bg-slate-200'
                }`}>
                  {React.createElement(achievement.icon, { 
                    className: `h-8 w-8 ${achievement.earned ? 'text-white' : 'text-slate-400'}`
                  })}
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2 text-center">
                  {achievement.name}
                </h3>
                <p className="text-sm text-slate-600 text-center">
                  {achievement.description}
                </p>
                {achievement.earned && (
                  <div className="mt-4 text-center">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold bg-yellow-100 text-yellow-800">
                      <Trophy className="h-4 w-4 mr-1" />
                      Earned
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Drill Player Modal */}
      {selectedDrill && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
            <div className="p-6 border-b border-slate-200">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-2xl font-bold text-slate-900">{selectedDrill.title}</h3>
                  <p className="text-slate-600">{selectedDrill.description}</p>
                </div>
                <button
                  onClick={stopDrill}
                  className="text-slate-400 hover:text-slate-600"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
            </div>

            <div className="p-6">
              <div className="aspect-video bg-slate-900 rounded-lg mb-6 flex items-center justify-center">
                <div className="text-center text-white">
                  <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    {isPlaying ? (
                      <Pause className="h-10 w-10" />
                    ) : (
                      <Play className="h-10 w-10 ml-1" />
                    )}
                  </div>
                  <p className="text-lg">
                    {isPlaying ? 'Drill in Progress' : 'Ready to Start'}
                  </p>
                </div>
              </div>

              <div className="mb-6">
                <div className="flex justify-between text-sm text-slate-600 mb-2">
                  <span>Progress</span>
                  <span>{progress}%</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-blue-500 to-teal-500 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <button
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="bg-gradient-to-r from-blue-600 to-teal-600 hover:from-blue-700 hover:to-teal-700 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 flex items-center"
                  >
                    {isPlaying ? (
                      <>
                        <Pause className="mr-2 h-5 w-5" />
                        Pause
                      </>
                    ) : (
                      <>
                        <Play className="mr-2 h-5 w-5" />
                        Play
                      </>
                    )}
                  </button>
                  <button className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-6 py-3 rounded-lg font-semibold transition-all duration-300 flex items-center">
                    <RotateCcw className="mr-2 h-5 w-5" />
                    Restart
                  </button>
                </div>
                <div className="text-slate-600">
                  Time Remaining: {Math.floor(timeRemaining / 60)}:{(timeRemaining % 60).toString().padStart(2, '0')}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-teal-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Start Training?
          </h2>
          <p className="text-xl text-blue-100 mb-12 max-w-3xl mx-auto">
            Join thousands of users who have already enhanced their disaster preparedness through our virtual drills.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <button className="bg-white text-blue-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-50 transition-all duration-300 hover:scale-105 flex items-center">
              <Play className="mr-3 h-6 w-6" />
              Start Your First Drill
            </button>
            <button className="border-2 border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 hover:scale-105 flex items-center">
              <Settings className="mr-3 h-6 w-6" />
              Configure Settings
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default VirtualDrills;
