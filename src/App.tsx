import { useState, useEffect, createContext, useContext } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  MessageCircle, 
  Trophy, 
  User, 
  Settings, 
  ChevronRight, 
  Star, 
  Flame, 
  LogOut,
  Menu,
  X,
  PlayCircle,
  GraduationCap
} from 'lucide-react';
import { auth, db, handleFirestoreError, OperationType } from './lib/firebase.ts';
import { onAuthStateChanged, signInWithPopup, GoogleAuthProvider, signOut, User as FirebaseUser } from 'firebase/auth';
import { doc, getDoc, setDoc, onSnapshot } from 'firebase/firestore';
import { lessons, Lesson } from './data/lessons.ts';

// --- Types ---
interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  photoURL: string;
  xp: number;
  streak: number;
  level: string;
}

// --- Context ---
const AuthContext = createContext<{
  user: FirebaseUser | null;
  profile: UserProfile | null;
  loading: boolean;
}>({ user: null, profile: null, loading: true });

// --- Components ---

const Login = () => {
  const handleLogin = async () => {
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      const userRef = doc(db, 'users', user.uid);
      let userDoc;
      
      try {
        userDoc = await getDoc(userRef);
      } catch (e) {
        handleFirestoreError(e, OperationType.GET, `users/${user.uid}`);
      }
      
      if (userDoc && !userDoc.exists()) {
        const initialProfile = {
          uid: user.uid,
          email: user.email,
          displayName: user.displayName || 'Learner',
          photoURL: user.photoURL || '',
          xp: 0,
          streak: 1,
          level: 'A0',
          lastActive: new Date().toISOString(),
          badges: []
        };
        try {
          await setDoc(userRef, initialProfile);
        } catch (e) {
          handleFirestoreError(e, OperationType.CREATE, `users/${user.uid}`);
        }
      }
    } catch (error) {
      console.error("Login process failed:", error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#FDFDFD] p-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full bg-white rounded-3xl p-8 border border-slate-200 shadow-xl shadow-slate-200/20 text-center"
      >
        <div className="w-20 h-20 bg-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-6 transform rotate-3">
          <GraduationCap className="w-12 h-12 text-white" />
        </div>
        <h1 className="text-3xl font-bold text-slate-900 mb-2 font-sans tracking-tight">DeutschFlow</h1>
        <p className="text-slate-500 mb-8">Master German effortlessly from Zero to Fluent.</p>
        
        <button 
          onClick={handleLogin}
          className="w-full py-4 px-6 bg-slate-900 text-white rounded-2xl font-semibold flex items-center justify-center gap-3 hover:bg-slate-800 transition-colors cursor-pointer"
        >
          <img src="https://www.google.com/favicon.ico" alt="Google" className="w-5 h-5 invert" />
          Continue with Google
        </button>
      </motion.div>
    </div>
  );
};

const Navbar = ({ activeTab, setActiveTab, profile }: { activeTab: string, setActiveTab: (t: string) => void, profile: UserProfile | null }) => {
  const tabs = [
    { id: 'roadmap', icon: BookOpen, label: 'Course Map' },
    { id: 'chat', icon: MessageCircle, label: 'AI Tutor' },
    { id: 'progress', icon: Trophy, label: 'Dashboard' },
    { id: 'profile', icon: User, label: 'Profile' },
  ];

  return (
    <>
      {/* Desktop Sidebar */}
      <nav className="fixed left-0 top-0 h-screen w-64 bg-white border-r border-slate-200 hidden md:flex flex-col p-6">
        <div className="flex items-center gap-3 mb-12 px-2">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-xl">D</div>
          <span className="font-bold text-xl tracking-tight text-slate-900">DeutschFlow</span>
        </div>
        
        <div className="space-y-1 flex-1">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all cursor-pointer ${
                activeTab === tab.id 
                ? 'bg-indigo-50 text-indigo-700' 
                : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <tab.icon className="w-5 h-5" />
              {tab.label}
            </button>
          ))}
        </div>

        {profile && (
          <div className="p-4 bg-slate-900 rounded-2xl text-white mb-6">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-2">Daily Goal</p>
            <div className="flex justify-between items-end mb-1">
              <span className="text-lg font-bold">{profile.xp} <span className="text-xs text-slate-400 font-normal">/ 500 XP</span></span>
              <span className="text-xs text-emerald-400">{Math.round((profile.xp / 500) * 100)}%</span>
            </div>
            <div className="w-full bg-slate-800 h-1.5 rounded-full">
              <div className="bg-emerald-500 h-1.5 rounded-full transition-all duration-1000" style={{ width: `${Math.min((profile.xp / 500) * 100, 100)}%` }}></div>
            </div>
          </div>
        )}

        <div className="mt-8 pt-8 border-t border-slate-100 mb-6">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 px-4">Created by</p>
          <a 
            href="https://www.linkedin.com/in/rishabrai69/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-4 py-3 text-slate-600 hover:text-indigo-600 transition-colors w-full cursor-pointer group"
          >
            <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center group-hover:bg-indigo-50 transition-colors">
              <User className="w-4 h-4" />
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-bold">Rishab Rai</span>
              <span className="text-[10px] text-slate-400 font-medium">Connect on LinkedIn</span>
            </div>
          </a>
        </div>

        <button 
          onClick={() => signOut(auth)}
          className="flex items-center gap-3 px-4 py-3 text-slate-500 hover:text-red-600 transition-colors w-full cursor-pointer"
        >
          <LogOut className="w-5 h-5" />
          Sign Out
        </button>
      </nav>

      {/* Mobile Bottom Nav */}
      <nav className="fixed bottom-0 left-0 w-full bg-white border-t border-slate-200 md:hidden flex justify-around p-3 z-50">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex flex-col items-center gap-1 cursor-pointer ${
              activeTab === tab.id ? 'text-indigo-600' : 'text-slate-400'
            }`}
          >
            <tab.icon className="w-6 h-6" />
            <span className="text-[10px] uppercase font-bold tracking-widest">{tab.label}</span>
          </button>
        ))}
      </nav>
    </>
  );
};

const Roadmap = ({ onSelectLesson }: { onSelectLesson: (l: Lesson) => void }) => {
  const levels = ['A0', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'] as const;

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 pb-24 md:pb-8">
      <header className="mb-12 flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Choose Your Lesson</h2>
          <p className="text-slate-500 mt-1">Start from zero or pick your level.</p>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-1.5 rounded-lg border border-slate-200 text-sm font-medium hover:bg-slate-50 transition-colors">Overview</button>
          <button className="px-4 py-1.5 rounded-lg bg-indigo-600 text-white text-sm font-medium shadow-sm shadow-indigo-100">Recommended</button>
        </div>
      </header>

      {levels.map((level, lIndex) => (
        <div key={level} className="mb-16">
          <div className="flex items-center gap-4 mb-8">
            <span className="px-2 py-0.5 bg-indigo-100 text-indigo-700 text-[10px] font-bold rounded uppercase tracking-widest">
              Level {level}
            </span>
            <div className="flex-1 h-px bg-slate-200" />
            <span className="text-[10px] font-bold text-slate-400 uppercase">Unit {lIndex + 1}</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {lessons.filter(l => l.level === level).length > 0 ? (
              lessons.filter(l => l.level === level).map((lesson, index) => (
                <motion.button
                  key={lesson.id}
                  whileHover={{ borderColor: '#6366f1', backgroundColor: '#f8fafc' }}
                  onClick={() => onSelectLesson(lesson)}
                  className="w-full bg-white border border-slate-200 p-5 rounded-2xl flex items-center gap-4 text-left group transition-all cursor-pointer"
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 text-xl grayscale group-hover:grayscale-0 transition-all ${
                    index === 0 ? 'bg-indigo-600 text-white grayscale-0' : 'bg-slate-100'
                  }`}>
                    {index === 0 ? '📖' : '🍳'}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-slate-800 leading-tight">
                      {lesson.title}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1 line-clamp-1">{lesson.description}</p>
                  </div>
                  <div className="w-8 h-8 rounded-full border border-slate-100 flex items-center justify-center">
                    <ChevronRight className="w-4 h-4 text-slate-300" />
                  </div>
                </motion.button>
              ))
            ) : (
              <div className="col-span-full p-8 border-2 border-dashed border-slate-100 rounded-3xl text-center">
                <p className="text-slate-400 italic">Advanced content coming soon!</p>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

const LessonViewer = ({ lesson, onComplete }: { lesson: Lesson, onComplete: () => void }) => {
  const [currentSection, setCurrentSection] = useState(0);
  const [showQuiz, setShowQuiz] = useState(false);
  const [quizScore, setQuizScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [quizFinished, setQuizFinished] = useState(false);

  const section = lesson.sections[currentSection];

  const handleNext = () => {
    if (currentSection < lesson.sections.length - 1) {
      setCurrentSection(prev => prev + 1);
    } else {
      setShowQuiz(true);
    }
  };

  const handleAnswer = (answer: string) => {
    setSelectedAnswer(answer);
    if (answer === lesson.quiz[0].correctAnswer) {
      setQuizScore(prev => prev + 1);
    }
    setQuizFinished(true);
  };

  return (
    <div className="fixed inset-0 z-[60] bg-white overflow-y-auto">
      <div className="max-w-3xl mx-auto px-4 py-12">
        <button 
          onClick={onComplete}
          className="mb-8 p-2 rounded-full hover:bg-neutral-100 transition-colors absolute top-4 left-4"
        >
          <X className="w-6 h-6 text-neutral-500" />
        </button>

        {!showQuiz ? (
          <motion.div
            key={currentSection}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest block mb-2 px-2 py-0.5 bg-indigo-50 w-fit rounded">
              Part {currentSection + 1} of {lesson.sections.length}
            </span>
            <h2 className="text-4xl font-bold text-slate-900 mb-8 tracking-tight">{section.title}</h2>
            
            <div className="prose prose-slate max-w-none mb-12 text-lg text-slate-600 leading-relaxed font-sans">
              {section.content.split('\n').map((line, i) => (
                <p key={i}>{line}</p>
              ))}
            </div>

            {section.vocabulary && (
              <div className="bg-slate-50 rounded-3xl p-8 mb-12 border border-slate-200">
                <h3 className="font-bold text-xl mb-6 flex items-center gap-2 text-slate-900">
                  <span className="text-indigo-600">📖</span>
                  Key Vocabulary
                </h3>
                <div className="grid gap-4">
                  {section.vocabulary.map((v, i) => (
                    <div key={i} className="flex items-center justify-between p-4 bg-white rounded-2xl border border-slate-100 shadow-sm">
                      <div>
                        <span className="font-bold text-xl text-slate-900 block">{v.german}</span>
                        <span className="text-xs text-slate-400 font-medium italic">/ {v.pronunciation} /</span>
                      </div>
                      <span className="text-slate-500 font-medium">{v.english}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <button 
              onClick={handleNext}
              className="w-full py-5 bg-indigo-600 text-white rounded-3xl font-bold text-lg hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100 hover:scale-[1.02]"
            >
              {currentSection === lesson.sections.length - 1 ? 'Start Practice Quiz' : 'Continue to Next Part'}
            </button>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center"
          >
            <div className="w-20 h-20 bg-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-6 transform rotate-6 scale-110">
              <Star className="w-10 h-10 text-white fill-white" />
            </div>
            <h2 className="text-3xl font-bold text-slate-900 mb-2">Pop Quiz!</h2>
            <p className="text-slate-500 mb-12">Let's see what you've learned.</p>

            <div className="bg-white border border-slate-200 rounded-3xl p-8 text-left mb-12 shadow-xl shadow-slate-200/20">
              <p className="text-xl font-bold text-slate-900 mb-8">{lesson.quiz[0].question}</p>
              <div className="space-y-3">
                {lesson.quiz[0].options.map(option => (
                  <button
                    key={option}
                    disabled={quizFinished}
                    onClick={() => handleAnswer(option)}
                    className={`w-full text-left p-5 rounded-2xl border-2 transition-all font-semibold ${
                      quizFinished
                        ? option === lesson.quiz[0].correctAnswer
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                          : option === selectedAnswer
                            ? 'border-red-500 bg-red-50 text-red-700'
                            : 'border-slate-100 opacity-50'
                        : 'border-slate-200 hover:border-indigo-600 hover:bg-indigo-50 text-slate-700'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
              
              {quizFinished && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-8 p-6 bg-indigo-50 rounded-2xl border border-indigo-100">
                  <p className="text-indigo-700 font-medium leading-relaxed">
                    <span className="font-bold">Hans's Note:</span> {lesson.quiz[0].explanation}
                  </p>
                </motion.div>
              )}
            </div>

            {quizFinished && (
              <button 
                onClick={onComplete}
                className="w-full py-5 bg-slate-900 text-white rounded-3xl font-bold text-lg hover:bg-slate-800 transition-all shadow-lg"
              >
                Complete Lesson (+50 XP)
              </button>
            )}
          </motion.div>
        )}
      </div>
    </div>
  );
};

const Chat = ({ profile }: { profile: UserProfile | null }) => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<{ role: string, content: string }[]>([
    { role: 'assistant', content: "Hallo! I am Hans, your AI German tutor. How can I help you today? You can ask me grammar questions, practice a conversation, or just say 'hello'!" }
  ]);
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;
    
    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setIsTyping(true);

    try {
      const resp = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          message: userMsg,
          userLevel: profile?.level || 'A0'
        })
      });
      const data = await resp.json();
      setMessages(prev => [...prev, { role: 'assistant', content: data.text }]);
    } catch (e) {
      setMessages(prev => [...prev, { role: 'assistant', content: "Muss leid... I'm having a little trouble connecting. Can you try again?" }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="h-[calc(100vh-140px)] md:h-[calc(100vh-100px)] max-w-3xl mx-auto flex flex-col p-4">
      <div className="flex-1 overflow-y-auto space-y-4 mb-4 scrollbar-hide">
        {messages.map((m, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`max-w-[85%] p-4 rounded-2xl ${
              m.role === 'user' 
              ? 'bg-indigo-600 text-white rounded-tr-none' 
              : 'bg-white border border-slate-200 text-slate-800 rounded-tl-none shadow-sm'
            }`}>
              {m.role === 'assistant' && (
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-5 h-5 bg-slate-900 rounded-full flex items-center justify-center">
                    <span className="text-[10px]">🤖</span>
                  </div>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-emerald-600 flex items-center gap-1">
                    <span className="w-1 h-1 bg-emerald-500 rounded-full animate-pulse"></span>
                    Hans AI
                  </span>
                </div>
              )}
              <div className="whitespace-pre-wrap leading-relaxed text-sm">{m.content}</div>
            </div>
          </motion.div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-white border border-neutral-200 p-4 rounded-2xl rounded-bl-none shadow-sm flex gap-1">
              <motion.div animate={{ opacity: [0.4, 1, 0.4] }} transition={{ repeat: Infinity, duration: 1 }} className="w-2 h-2 bg-neutral-300 rounded-full" />
              <motion.div animate={{ opacity: [0.4, 1, 0.4] }} transition={{ repeat: Infinity, duration: 1, delay: 0.2 }} className="w-2 h-2 bg-neutral-300 rounded-full" />
              <motion.div animate={{ opacity: [0.4, 1, 0.4] }} transition={{ repeat: Infinity, duration: 1, delay: 0.4 }} className="w-2 h-2 bg-neutral-300 rounded-full" />
            </div>
          </div>
        )}
      </div>

      <div className="relative flex items-center gap-2 bg-white p-2 border border-neutral-200 rounded-2xl shadow-lg focus-within:ring-2 focus-within:ring-blue-100 transition-all">
        <input 
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleSend()}
          placeholder="Ask Hans anything..."
          className="flex-1 bg-transparent border-none outline-none p-3 text-neutral-900"
        />
        <button 
          onClick={handleSend}
          className="p-3 bg-neutral-900 text-white rounded-xl hover:bg-neutral-800 transition-colors cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

const Dashboard = ({ profile }: { profile: UserProfile | null }) => {
  const dailyWords = [
    { german: 'Freundschaft', english: 'Friendship', phonetics: 'fʀɔɪ̯ntʃaft' },
    { german: 'Abenteuer', english: 'Adventure', phonetics: 'ˈaːbn̩tɔɪ̯ɐ' },
    { german: 'Sprache', english: 'Language', phonetics: 'ˈʃpʀaːxə' },
    { german: 'Erfolg', english: 'Success', phonetics: 'ɛɐ̯ˈfɔlk' },
    { german: 'Glück', english: 'Happiness/Luck', phonetics: 'ɡlʏk' }
  ];
  
  const wordOfDay = dailyWords[new Date().getDate() % dailyWords.length];

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-8 space-y-8">
      <header className="h-20 bg-white border border-slate-200 px-8 rounded-3xl flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🔥</span>
            <span className="font-bold text-slate-900">{profile?.streak || 0} Day Streak</span>
          </div>
          <div className="h-6 w-px bg-slate-200 hidden sm:block"></div>
          <div className="hidden sm:flex items-center gap-2">
            <span className="px-2 py-0.5 bg-amber-100 text-amber-700 text-[10px] font-bold rounded uppercase tracking-widest">
              {profile?.level || 'A1'} Beginner
            </span>
            <span className="text-sm text-slate-500 font-medium">Daily Target Reached</span>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center font-bold text-slate-500">
            {profile?.displayName?.charAt(0)}
          </div>
        </div>
      </header>

      <div className="grid grid-cols-12 gap-8">
        <div className="col-span-12 lg:col-span-8 flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-slate-900">Education Dashboard</h1>
            <div className="flex gap-2">
              <button className="px-4 py-1.5 rounded-lg border border-slate-200 text-sm font-medium hover:bg-slate-50 transition-colors">Overview</button>
              <button className="px-4 py-1.5 rounded-lg bg-indigo-600 text-white text-sm font-medium shadow-sm">Live Learning</button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="col-span-2 p-8 rounded-[2rem] bg-gradient-to-br from-indigo-600 to-violet-700 text-white shadow-xl shadow-indigo-100 relative overflow-hidden">
              <div className="relative z-10">
                <span className="text-indigo-200 text-[10px] font-bold uppercase tracking-widest mb-2 block">Current Milestone</span>
                <h3 className="text-3xl font-bold mt-1 leading-tight max-w-sm">Master A0 Foundations to unlock German Life Lessons.</h3>
                
                <div className="mt-8 flex items-center gap-4">
                  <button className="px-8 py-3 bg-white text-indigo-700 font-bold rounded-2xl shadow-lg hover:scale-105 transition-transform cursor-pointer">
                    Start Learning
                  </button>
                  <div className="flex -space-x-2">
                    {[1,2,3].map(i => (
                      <div key={i} className="w-8 h-8 rounded-full bg-indigo-400 border-2 border-indigo-600 flex items-center justify-center text-[10px] font-bold">L</div>
                    ))}
                  </div>
                  <span className="text-xs text-indigo-200 font-medium italic">Join 42 others learning right now</span>
                </div>
              </div>
              <BookOpen className="absolute right-[-40px] bottom-[-40px] w-64 h-64 text-white/5 -rotate-12" />
            </div>

            <div className="p-5 rounded-2xl bg-white border border-slate-200 flex items-center gap-4 group hover:border-indigo-300 transition-all cursor-pointer">
              <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center text-xl grayscale group-hover:grayscale-0 transition-all">🍳</div>
              <div className="flex-1">
                <h3 className="font-bold text-slate-800">Food & Drink</h3>
                <p className="text-xs text-slate-500">Vocabulary • 12 Words</p>
              </div>
              <div className="w-8 h-8 rounded-full border border-slate-100 flex items-center justify-center">
                <ChevronRight className="w-4 h-4 text-slate-300" />
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-slate-200 flex items-center gap-4 group hover:border-indigo-300 transition-all cursor-pointer">
              <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center text-xl grayscale group-hover:grayscale-0 transition-all">👨👩👧</div>
              <div className="flex-1">
                <h3 className="font-bold text-slate-800">Family Members</h3>
                <p className="text-xs text-slate-500">Practice • 5 Mins</p>
              </div>
              <div className="w-8 h-8 rounded-full border border-slate-100 flex items-center justify-center">
                <ChevronRight className="w-4 h-4 text-slate-300" />
              </div>
            </div>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-4 space-y-6">
          <div className="bg-amber-50 rounded-[2rem] p-6 border border-amber-100">
            <div className="flex justify-between items-center mb-4">
              <span className="text-[10px] font-bold text-amber-700 uppercase tracking-widest">Word of the Day</span>
              <Star className="w-5 h-5 text-amber-400 fill-amber-400" />
            </div>
            <h3 className="text-3xl font-serif font-bold text-amber-900">{wordOfDay.german}</h3>
            <p className="text-xs text-amber-800 italic mt-1">noun • [{wordOfDay.phonetics}]</p>
            <div className="mt-4 h-px bg-amber-200/50"></div>
            <p className="text-sm text-amber-900 mt-4 leading-relaxed">
              Means "<span className="font-bold">{wordOfDay.english}</span>". <br />
              <span className="opacity-60 italic">Important for daily conversations in Germany.</span>
            </p>
          </div>

          <div className="bg-indigo-50 border border-indigo-100 p-6 rounded-[2rem] flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-4 shadow-sm border border-indigo-100">
              <Trophy className="w-8 h-8 text-indigo-600" />
            </div>
            <h4 className="font-bold text-2xl text-slate-900">{profile?.xp || 0} Total XP</h4>
            <p className="text-slate-500 text-sm mt-1">Ready for the next level?</p>
            <button className="mt-6 w-full py-3 bg-indigo-600 text-white font-bold rounded-2xl hover:bg-indigo-700 transition-colors text-sm uppercase tracking-widest">
              View Milestones
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('roadmap');
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);

  useEffect(() => {
    return onAuthStateChanged(auth, (u) => {
      setUser(u);
      if (!u) {
        setProfile(null);
        setLoading(false);
      } else {
        // Subscribe to profile changes
        return onSnapshot(doc(db, 'users', u.uid), (snap) => {
          if (snap.exists()) {
            setProfile(snap.data() as UserProfile);
          }
          setLoading(false);
        }, (error) => {
          handleFirestoreError(error, OperationType.GET, `users/${u.uid}`);
        });
      }
    });
  }, []);

  const handleLessonComplete = async (lesson: Lesson) => {
    if (!profile || !user) {
      setSelectedLesson(null);
      return;
    }
    
    try {
      const progressRef = doc(db, 'users', user.uid, 'progress', lesson.id);
      let progressSnap;
      try {
        progressSnap = await getDoc(progressRef);
      } catch (e) {
        handleFirestoreError(e, OperationType.GET, `users/${user.uid}/progress/${lesson.id}`);
      }
      
      if (progressSnap && (!progressSnap.exists() || progressSnap.data().status !== 'completed')) {
        try {
          await setDoc(progressRef, {
            userId: user.uid,
            lessonId: lesson.id,
            status: 'completed',
            lastAccessed: new Date().toISOString(),
            quizScore: 100
          });
        } catch (e) {
          handleFirestoreError(e, OperationType.WRITE, `users/${user.uid}/progress/${lesson.id}`);
        }

        try {
          await setDoc(doc(db, 'users', user.uid), {
            xp: (profile.xp || 0) + 50,
            lastActive: new Date().toISOString()
          }, { merge: true });
        } catch (e) {
          handleFirestoreError(e, OperationType.UPDATE, `users/${user.uid}`);
        }
      }
    } catch (e) {
      console.error("Failed to update progress:", e);
    } finally {
      setSelectedLesson(null);
    }
  };

  if (loading) return (
    <div className="h-screen flex items-center justify-center bg-[#FDFDFD]">
      <motion.div 
        animate={{ scale: [1, 1.1, 1], rotate: [0, 5, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="w-16 h-16 bg-indigo-600 rounded-2xl" 
      />
    </div>
  );

  if (!user) return <Login />;

  return (
    <AuthContext.Provider value={{ user, profile, loading }}>
      <div className="min-h-screen bg-[#FDFDFD] text-slate-900 font-sans selection:bg-indigo-100 selection:text-indigo-900 overflow-x-hidden">
        <Navbar activeTab={activeTab} setActiveTab={setActiveTab} profile={profile} />
        
        <main className="md:ml-64 transition-all pb-24 md:pb-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              {activeTab === 'roadmap' && <Roadmap onSelectLesson={setSelectedLesson} />}
              {activeTab === 'chat' && <Chat profile={profile} />}
              {activeTab === 'progress' && <Dashboard profile={profile} />}
              {activeTab === 'profile' && (
                <div className="p-8 text-center text-slate-400 font-medium italic mt-20">
                  Profile editing coming soon!
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        <AnimatePresence>
          {selectedLesson && (
            <LessonViewer 
              lesson={selectedLesson} 
              onComplete={() => handleLessonComplete(selectedLesson)} 
            />
          )}
        </AnimatePresence>
      </div>
    </AuthContext.Provider>
  );
}
