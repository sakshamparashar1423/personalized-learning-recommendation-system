import {useEffect,useMemo,useState} from 'react';
import {BookOpen,BrainCircuit,ChartNoAxesCombined,ChevronRight,Compass,Flame,GraduationCap,LayoutDashboard,Lightbulb,Menu,MessageCircle,Search,Settings,ShieldCheck,Sparkles,Target,Trophy,UserRound,Clock3,CheckCircle2,ArrowUpRight,PlayCircle,Plus, X,Code} from 'lucide-react';
import {Area,AreaChart,CartesianGrid,ResponsiveContainer,Tooltip,XAxis,YAxis,BarChart,Bar} from 'recharts';
import {api,setAuthToken} from './api';
import { quizQuestions } from './quizQuestions';
import { courseQuizQuestions } from './courseQuizQuestions';
const BASE = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';

type Course={id:number;title:string;description:string;category:string;difficulty:string;instructor:string;duration_hours:number;rating:number;skills:string[];format:string};
type Rec={course:Course;score:number;reason:string};
const nav=[
  ['Overview',LayoutDashboard],
  ['Discover Courses',Compass],
  ['My Learning',BookOpen],
  ['Learning Roadmap',Target],
  ['Skill Analysis',ChartNoAxesCombined],
  ['AI Study Assistant',MessageCircle],
  ['Quiz',Lightbulb],
  ['Coding Playground',Code],
  ['Achievements',Trophy]
] as const;
const fallbackActivity=[{day:'Mon',minutes:35},{day:'Tue',minutes:50},{day:'Wed',minutes:25},{day:'Thu',minutes:65},{day:'Fri',minutes:40},{day:'Sat',minutes:75},{day:'Sun',minutes:30}];


const pythonCurriculum = [
  {
    level: 'Beginner',
    topics: [
      'Introduction to Python', 'Installing Python and VS Code',
      'Python Syntax and Comments', 'Variables and Constants',
      'Data Types', 'Type Casting', 'Input and Output',
      'Python Operators', 'Strings and String Methods',
      'Conditional Statements', 'For and While Loops',
      'Break, Continue and Pass', 'Basic Python Programs'
    ]
  },
  {
    level: 'Intermediate',
    topics: [
      'Lists and List Methods', 'Tuples', 'Sets and Set Operations',
      'Dictionaries and Dictionary Methods', 'Functions and Parameters',
      'Return Statements', 'Lambda Functions', 'Recursion',
      'List, Set and Dictionary Comprehensions', 'Modules and Packages',
      'File Handling', 'Exception Handling', 'Object-Oriented Programming',
      'Classes and Objects', 'Inheritance and Polymorphism',
      'Encapsulation and Abstraction'
    ]
  },
  {
    level: 'Advanced',
    topics: [
      'Iterators and Iterables', 'Generators and Yield', 'Decorators',
      'Closures', 'Regular Expressions', 'Advanced Data Structures',
      'Context Managers', 'Working with JSON and CSV',
      'Virtual Environments and pip', 'Working with APIs',
      'Database Connectivity with SQLite', 'Multithreading and Multiprocessing',
      'Asynchronous Programming', 'Unit Testing and Debugging',
      'Performance Optimization', 'Python Best Practices'
    ]
  },
  {
    level: 'Libraries and Applications',
    topics: [
      'NumPy Fundamentals', 'Pandas Series and DataFrames',
      'Data Cleaning with Pandas', 'Data Visualization with Matplotlib',
      'Data Visualization with Seaborn', 'Web Scraping Basics',
      'Automation with Python', 'Flask and FastAPI Basics',
      'Machine Learning with Python', 'Introduction to Scikit-learn'
    ]
  },
  {
    level: 'Practical Projects',
    topics: [
      'Calculator Application', 'Number Guessing Game',
      'Quiz Application', 'Student Management System',
      'Expense Tracker', 'Weather API Application',
      'CSV Data Analysis Project', 'Personal Portfolio Project'
    ]
  }
];
const courseCurricula: Record<string, { level: string; topics: string[] }[]> = {
  "sql and database fundamentals": [
    { level: "Beginner", topics: ["Introduction to Databases", "DBMS and RDBMS", "Tables, Rows and Columns", "Introduction to SQL", "SELECT Statement", "WHERE Clause", "ORDER BY and DISTINCT"] },
    { level: "Intermediate", topics: ["SQL Aggregate Functions", "GROUP BY and HAVING", "INNER JOIN", "LEFT and RIGHT JOIN", "Subqueries", "INSERT, UPDATE and DELETE", "Primary and Foreign Keys"] },
    { level: "Advanced", topics: ["Database Normalization", "Indexes", "Views", "Stored Procedures", "Transactions", "Query Optimization", "Database Security"] },
    
  ],

  "statistics for data science": [
    { level: "Beginner", topics: ["Introduction to Statistics", "Types of Data", "Population and Sample", "Mean, Median and Mode", "Range and Variance", "Standard Deviation"] },
    { level: "Intermediate", topics: ["Probability Basics", "Probability Distributions", "Normal Distribution", "Sampling Methods", "Central Limit Theorem", "Confidence Intervals", "Hypothesis Testing"] },
    { level: "Advanced", topics: ["Z-Test and T-Test", "Chi-Square Test", "ANOVA", "Correlation", "Regression Analysis", "Bayesian Statistics", "Statistical Inference"] }
  ],

  "data analysis with pandas": [
    { level: "Beginner", topics: ["Introduction to Pandas", "Installing Pandas", "Series and DataFrames", "Reading CSV Files", "Inspecting Data", "Selecting Rows and Columns"] },
    { level: "Intermediate", topics: ["Data Cleaning", "Handling Missing Values", "Removing Duplicates", "Filtering Data", "Sorting Data", "Grouping Data", "Merging DataFrames"] },
    { level: "Advanced", topics: ["Pivot Tables", "Apply and Lambda Functions", "Datetime Operations", "MultiIndex DataFrames", "Performance Optimization", "Exploratory Data Analysis", "Real-World Data Analysis Project"] }
  ],

  "machine learning foundations": [
    { level: "Beginner", topics: ["Introduction to Machine Learning", "Types of Machine Learning", "Python for Machine Learning", "NumPy Basics", "Pandas Basics", "Preparing a Dataset"] },
    { level: "Intermediate", topics: ["Data Preprocessing", "Feature Engineering", "Linear Regression", "Logistic Regression", "Decision Trees", "K-Nearest Neighbors", "Model Evaluation"] },
    { level: "Advanced", topics: ["Random Forest", "Support Vector Machines", "Clustering", "K-Means Algorithm", "Cross Validation", "Hyperparameter Tuning", "Model Deployment"] }
  ],

  "data visualization with python": [
    { level: "Beginner", topics: ["Introduction to Data Visualization", "Matplotlib Basics", "Line Charts", "Bar Charts", "Pie Charts", "Histograms"] },
    { level: "Intermediate", topics: ["Scatter Plots", "Box Plots", "Subplots", "Seaborn Basics", "Heatmaps", "Customizing Charts"] },
    { level: "Advanced", topics: ["Advanced Seaborn", "Interactive Visualizations", "Plotly Basics", "Dashboard Design", "Visual Storytelling", "Data Visualization Project"] }
  ],

  "html and css essentials": [
    { level: "Beginner", topics: ["Introduction to Web Development", "HTML Document Structure", "HTML Elements and Tags", "Headings and Paragraphs", "Links and Images", "Lists and Tables", "CSS Introduction"] },
    { level: "Intermediate", topics: ["CSS Selectors", "Colors and Typography", "Box Model", "Margin and Padding", "Flexbox", "CSS Grid", "Forms and Input Styling"] },
    { level: "Advanced", topics: ["Responsive Web Design", "Media Queries", "CSS Animations", "Transitions", "Positioning", "Website Accessibility", "Portfolio Website Project"] }
  ],

  "react from fundamentals to projects": [
    { level: "Beginner", topics: ["Introduction to React", "Setting Up React", "JSX", "Components", "Props", "State and Events", "Conditional Rendering"] },
    { level: "Intermediate", topics: ["React Hooks", "useState", "useEffect", "Event Handling", "Forms in React", "Lists and Keys", "React Router"] },
    { level: "Advanced", topics: ["Context API", "Custom Hooks", "API Integration", "Error Handling", "Performance Optimization", "Authentication", "React Project Deployment"] }
  ],

  "cybersecurity fundamentals": [
    { level: "Beginner", topics: ["Introduction to Cybersecurity", "CIA Triad", "Types of Cyber Threats", "Malware and Viruses", "Password Security", "Safe Browsing"] },
    { level: "Intermediate", topics: ["Networking Fundamentals", "IP Addresses and Ports", "Firewalls", "Encryption Basics", "Authentication", "Phishing Awareness", "Operating System Security"] },
    { level: "Advanced", topics: ["Vulnerability Assessment", "Security Auditing", "Incident Response", "Risk Management", "Web Security Fundamentals", "Network Monitoring", "Ethical Security Practices"] }
  ],

  "deep learning and neural networks": [
    { level: "Beginner", topics: ["Introduction to Deep Learning", "Artificial Neural Networks", "Neurons and Layers", "Activation Functions", "Perceptron", "Introduction to TensorFlow"] },
    { level: "Intermediate", topics: ["Forward Propagation", "Backpropagation", "Loss Functions", "Gradient Descent", "Optimizers", "Training Neural Networks", "Overfitting and Regularization"] },
    { level: "Advanced", topics: ["Convolutional Neural Networks", "Recurrent Neural Networks", "LSTM Networks", "Transfer Learning", "Dropout", "Model Evaluation", "Deep Learning Project"] }
  ],

  "figma ui/ux design": [
    { level: "Beginner", topics: ["Introduction to UI and UX", "Figma Interface", "Frames and Layers", "Shapes and Text", "Colors and Typography", "Basic Layout Design"] },
    { level: "Intermediate", topics: ["Auto Layout", "Components", "Variants", "Constraints", "Design Systems", "User Research", "Wireframing"] },
    { level: "Advanced", topics: ["Interactive Prototypes", "Usability Testing", "Responsive Design", "Accessibility in Design", "Design Handoff", "UX Case Studies", "Complete App Design Project"] }
  ],

  "business analytics with excel": [
    { level: "Beginner", topics: ["Introduction to Excel", "Workbook and Worksheets", "Rows and Columns", "Basic Formulas", "Cell References", "Sorting and Filtering"] },
    { level: "Intermediate", topics: ["IF Function", "SUMIF and COUNTIF", "VLOOKUP and XLOOKUP", "Conditional Formatting", "Data Validation", "Charts and Graphs", "Pivot Tables"] },
    { level: "Advanced", topics: ["Advanced Pivot Tables", "Power Query Basics", "What-If Analysis", "Dashboard Creation", "Business Reporting", "Data Cleaning", "Business Analytics Project"] }
  ],
  "java programming": [
  {
    level: "Beginner",
    topics: ["Introduction to Java", "JDK, JRE and JVM", "Variables and Data Types", "Operators", "Input and Output", "Conditional Statements", "Loops", "Arrays", "Strings", "Methods"]
  },
  {
    level: "Intermediate",
    topics: ["Classes and Objects", "Constructors", "Inheritance", "Polymorphism", "Encapsulation", "Abstraction", "Interfaces", "Exception Handling", "Collections Framework", "File Handling"]
  },
  {
    level: "Advanced",
    topics: ["Generics", "Multithreading", "Synchronization", "Lambda Expressions", "Stream API", "Functional Programming", "JDBC", "Memory Management", "Design Patterns", "Java Projects"]
  }
],

"c programming": [
  {
    level: "Beginner",
    topics: ["Introduction to C", "Structure of a C Program", "Variables and Data Types", "Operators", "Input and Output", "Conditional Statements", "Loops", "Arrays", "Strings", "Functions"]
  },
  {
    level: "Intermediate",
    topics: ["Pointers", "Pointer Arithmetic", "Structures", "Unions", "Enumerations", "Dynamic Memory Allocation", "File Handling", "Recursion", "Preprocessor Directives", "Header Files"]
  },
  {
    level: "Advanced",
    topics: ["Function Pointers", "Pointers to Structures", "Bitwise Operations", "Memory Management", "Linked Lists", "Stacks and Queues", "Trees", "Sorting Algorithms", "Searching Algorithms", "C Projects"]
  }
],

"c++ programming": [
  {
    level: "Beginner",
    topics: ["Introduction to C++", "Structure of a C++ Program", "Variables and Data Types", "Operators", "Input and Output", "Conditional Statements", "Loops", "Arrays", "Strings", "Functions"]
  },
  {
    level: "Intermediate",
    topics: ["Classes and Objects", "Constructors and Destructors", "Encapsulation", "Inheritance", "Polymorphism", "Function Overloading", "Operator Overloading", "Pointers", "References", "File Handling"]
  },
  {
    level: "Advanced",
    topics: ["Templates", "STL", "Iterators", "Lambda Expressions", "Smart Pointers", "Exception Handling", "Move Semantics", "Multithreading", "Data Structures", "C++ Projects"]
  }
],
};

function App(){
  const [quizStarted,setQuizStarted]=useState(false);
  const [selectedCourse,setSelectedCourse]=useState<Course|null>(null);
  const [studyMaterials,setStudyMaterials]=useState<Record<string,string>>({});
const [studyLoading,setStudyLoading]=useState<string|null>(null);
const [studyErrors,setStudyErrors]=useState<Record<string,string>>({});
const [quizIndex,setQuizIndex]=useState(0);
const [showSavedOnly,setShowSavedOnly]=useState(false);

const [quizAnswers,setQuizAnswers]=useState<number[]>([]);
const [quizFinished,setQuizFinished]=useState(false);

const [courseQuizStarted, setCourseQuizStarted] = useState(false);
const [courseQuizIndex, setCourseQuizIndex] = useState(0);
const [courseQuizAnswers, setCourseQuizAnswers] = useState<number[]>([]);
const [courseQuizFinished, setCourseQuizFinished] = useState(false);

 const [token,setToken]=useState(localStorage.getItem('plrs_token')||''),[authMode,setAuthMode]=useState<'login'|'register'>('login'),[authName,setAuthName]=useState(''),[authUser,setAuthUser]=useState(''),[authPassword,setAuthPassword]=useState(''),[authBusy,setAuthBusy]=useState(false),[authError,setAuthError]=useState('');
 const [page,setPage]=useState('Overview'),[student,setStudent]=useState<any>(null),[recs,setRecs]=useState<Rec[]>([]),[courses,setCourses]=useState<Course[]>([]),[gap,setGap]=useState<any>(null),[roadmap,setRoadmap]=useState<any>(null),[analytics,setAnalytics]=useState<any>(null),[enrollments,setEnrollments]=useState<any[]>([]),[query,setQuery]=useState(''),[loading,setLoading]=useState(true),[notice,setNotice]=useState(''),[mobile,setMobile]=useState(false),[dark,setDark]=useState(false);
 const [courseCategory,setCourseCategory]=useState('All');
const [courseDifficulty,setCourseDifficulty]=useState('All');
const [courseSort,setCourseSort]=useState('relevance');
const [savedCourses,setSavedCourses]=useState<number[]>([]);
const [playgroundLanguage,setPlaygroundLanguage]=useState('python');
const [playgroundCode,setPlaygroundCode]=useState('print("Hello, world!")');
const [playgroundInput,setPlaygroundInput]=useState('');
const [playgroundOutput,setPlaygroundOutput]=useState('');
const [playgroundStatus,setPlaygroundStatus]=useState('');
const [playgroundLoading,setPlaygroundLoading]=useState(false);
 const load=async()=>{setLoading(true);try{const [s,r,c,g,p,a,e]=await Promise.all([api.student(),api.recommendations(),api.courses(),api.gap(),api.path(),api.analytics(),api.enrollments()]);setStudent(s);setRecs(r);setCourses(c);setGap(g);setRoadmap(p);setAnalytics(a);setEnrollments(e);const history=await api.chatHistory();setMessages(history.map((m:any)=>m.role==='user'?`You: ${m.content}`:m.content));}catch(e:any){if(String(e?.message||'').includes('sign in')||String(e?.message||'').includes('Session')){setAuthToken('');setToken('')}else setNotice('Could not connect to API. Start the FastAPI backend and refresh.')}finally{setLoading(false)}};
 useEffect(()=>{if(token){setAuthToken(token);load()}else{setLoading(false)}},[token]);
 const submitAuth=async()=>{setAuthBusy(true);setAuthError('');try{const result=authMode==='login'?await api.login(authUser,authPassword):await api.register(authName,authUser,authPassword);setAuthToken(result.access_token);setToken(result.access_token);setStudent(result.student)}catch(e:any){setAuthError(e.message||'Unable to authenticate.')}finally{setAuthBusy(false)}};
 const logout=()=>{setAuthToken('');setToken('');setStudent(null);setMessages([]);setPage('Overview')};
const filtered=useMemo(()=>{
let result=courses.filter(c=>{
   if(showSavedOnly&&!savedCourses.includes(c.id)) return false;
      const matchesSearch=(c.title+' '+c.category+' '+c.skills.join(' ')+' '+c.instructor).toLowerCase().includes(query.toLowerCase());
   const matchesCategory=courseCategory==='All'||c.category===courseCategory;
   const matchesDifficulty=courseDifficulty==='All'||c.difficulty.toLowerCase()===courseDifficulty.toLowerCase();
   return matchesSearch&&matchesCategory&&matchesDifficulty;
 });
 if(courseSort==='rating') result.sort((a,b)=>b.rating-a.rating);
 if(courseSort==='duration') result.sort((a,b)=>a.duration_hours-b.duration_hours);
 if(courseSort==='title') result.sort((a,b)=>a.title.localeCompare(b.title));
 return result;
},[courses,query,courseCategory,courseDifficulty,courseSort,showSavedOnly,savedCourses]);
const flash=(s:string)=>{setNotice(s);setTimeout(()=>setNotice(''),3000)};
const categories=useMemo(
 ()=>['All',...Array.from(new Set(courses.map(c=>c.category)))],
 [courses]
); 
const enroll=async(id:number)=>{try{await api.enroll(id);await load();flash('Course added to your learning plan.')}catch{flash('Unable to enroll. Please check the API.')}};
 const updateProgress=async(id:number,p:number)=>{try{await api.progress(id,p);await load();flash('Learning progress updated.')}catch{flash('Could not update progress.')}};
 const startQuiz=async()=>{try{await api.quiz({topic:'Python fundamentals',score:80,total:10});await load();flash('Demo quiz result saved: 80%.')}catch{flash('Could not save quiz result.')}};
 const [chat,setChat]=useState(''),[messages,setMessages]=useState<string[]>([]),[chatBusy,setChatBusy]=useState(false);
 
 const ask=async()=>{const question=chat.trim();if(!question||chatBusy)return;setChat('');setMessages(m=>[...m,`You: ${question}`]);setChatBusy(true);try{const result=await api.ask(question);setMessages(m=>[...m,result.answer])}catch(e:any){setMessages(m=>[...m,`Assistant error: ${e.message||'Could not reach the AI assistant.'}`])}finally{setChatBusy(false)}};
 const generateStudyMaterial = async (topic: string, level: string) => {
  if (!selectedCourse || studyLoading) return;

  setStudyLoading(topic);
  setStudyErrors(prev => ({ ...prev, [topic]: '' }));

  try {
    const response = await fetch(`${BASE}/api/study-material`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({
        topic,
        course_title: selectedCourse.title,
        level
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.detail || 'Study material generate nahi ho paya.');
    }

    setStudyMaterials(prev => ({
      ...prev,
      [topic]: data.content
    }));
  } catch (error: any) {
    setStudyErrors(prev => ({
      ...prev,
      [topic]: error.message || 'Something went wrong.'
    }));
    } finally {
    setStudyLoading(null);
  }
};

// YAHAN PASTE KARO
const runPlaygroundCode = async () => {
  setPlaygroundLoading(true);
  setPlaygroundOutput('');
  setPlaygroundStatus('Running...');

  try {
    const response = await fetch(`${BASE}/api/run-code`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({
        language: playgroundLanguage,
        source_code: playgroundCode,
        stdin: playgroundInput
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.detail || 'Code run nahi ho paya.');
    }

    const output = [
      data.stdout,
      data.compile_output,
      data.stderr
    ].filter(Boolean).join('\n');

    setPlaygroundOutput(output || 'No output.');
    setPlaygroundStatus(data.status || 'Finished');
  } catch (error: any) {
    setPlaygroundOutput(error.message || 'Something went wrong.');
    setPlaygroundStatus('Error');
  } finally {
    setPlaygroundLoading(false);
  }
};
const currentCourseQuizQuestions = selectedCourse
  ? courseQuizQuestions.filter(
      (question) => question.course === selectedCourse.title
    )
  : [];

const currentCurriculum =
  selectedCourse?.title.toLowerCase() === 'python for everybody'
    ? pythonCurriculum
    : selectedCourse
      ? courseCurricula[selectedCourse.title.toLowerCase()] || []
      : [];

const content=<>
 {page==='Overview'&&<div className="space-y-6">
   <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#26205f] via-[#5144d9] to-[#2589b8] p-7 text-white md:p-9"><div className="absolute -right-8 -top-16 h-64 w-64 rounded-full border-[35px] border-white/10"/><div className="relative max-w-2xl"><div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-bold"><Sparkles size={14}/> YOUR PERSONAL LEARNING SPACE</div><h1 className="text-3xl font-extrabold tracking-tight md:text-4xl">Your next breakthrough<br/>starts with one lesson.</h1><p className="mt-3 max-w-xl text-sm leading-6 text-indigo-100">Welcome back, {student?.name?.split(' ')[0]||'Learner'}. Your learning journey is adapting to your goals and progress.</p><button onClick={()=>setPage('Discover Courses')} className="btn mt-5 bg-white text-indigo-700">Explore recommendations <ChevronRight className="ml-1 inline" size={16}/></button></div></div>
   <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{[{label:'Enrolled courses',value:analytics?.enrolled??0,icon:BookOpen,tone:'bg-violet-50 text-violet-600'},{label:'Completed courses',value:analytics?.completed??0,icon:CheckCircle2,tone:'bg-emerald-50 text-emerald-600'},{label:'Learning hours',value:analytics?.learning_hours??0,icon:Clock3,tone:'bg-sky-50 text-sky-600'},{label:'Quiz average',value:`${analytics?.average_quiz_score??0}%`,icon:Target,tone:'bg-amber-50 text-amber-600'}].map(x=><div className="card p-5" key={x.label}><div className="flex items-center justify-between"><span className="text-sm font-semibold text-slate-500">{x.label}</span><span className={`rounded-xl p-2 ${x.tone}`}><x.icon size={18}/></span></div><div className="mt-3 text-3xl font-extrabold text-slate-900">{x.value}</div><div className="mt-1 text-xs text-slate-400">Based on your learning activity</div></div>)}</div>
   <div className="grid gap-5 xl:grid-cols-[1.5fr_1fr]"><section className="card p-5"><div className="mb-4 flex items-center justify-between"><div><h2 className="font-extrabold text-slate-900">Your learning activity</h2><p className="text-xs text-slate-400">Minutes spent learning · demonstration weekly series</p></div><span className="pill">This week</span></div><div className="h-56"><ResponsiveContainer width="100%" height="100%"><AreaChart data={analytics?.weekly_activity||fallbackActivity}><defs><linearGradient id="activity" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#6558e8" stopOpacity={.25}/><stop offset="95%" stopColor="#6558e8" stopOpacity={0}/></linearGradient></defs><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#edf0f5"/><XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fontSize:12,fill:'#98a2b3'}}/><YAxis axisLine={false} tickLine={false} tick={{fontSize:11,fill:'#98a2b3'}}/><Tooltip/><Area type="monotone" dataKey="minutes" stroke="#6558e8" strokeWidth={3} fill="url(#activity)"/></AreaChart></ResponsiveContainer></div></section>
   <section className="card p-5"><div className="mb-4 flex items-center justify-between"><div><h2 className="font-extrabold text-slate-900">Your career focus</h2><p className="text-xs text-slate-400">Personalized skill priorities</p></div><Target className="text-violet-600"/></div><div className="rounded-2xl bg-violet-50 p-4"><div className="text-xs font-bold uppercase tracking-wide text-violet-600">Target career</div><div className="mt-1 text-xl font-extrabold text-slate-900">{student?.career_goal||'Choose a goal'}</div><p className="mt-1 text-xs text-slate-500">Build the skills that move you closer to your goal.</p></div><div className="mt-4 space-y-3">{(gap?.skills||[]).slice(0,4).map((s:any)=><div key={s.skill}><div className="mb-1 flex justify-between text-xs"><span className="font-semibold text-slate-700">{s.skill}</span><span className={s.status==='develop'?'text-amber-600':'text-emerald-600'}>{s.status}</span></div><div className="h-2 rounded-full bg-slate-100"><div className="h-2 rounded-full bg-gradient-to-r from-violet-500 to-blue-500" style={{width:s.status==='develop'?'28%':'78%'}}/></div></div>)}</div><button onClick={()=>setPage('Skill Analysis')} className="btn btn-light mt-4 w-full">View skill analysis</button></section></div>
   <section><div className="mb-4 flex items-end justify-between"><div><h2 className="text-lg font-extrabold text-slate-900">Picked for your potential <Sparkles className="inline text-violet-500" size={17}/></h2><p className="text-sm text-slate-500">Recommendations explained by your profile and career goal.</p></div><button onClick={()=>setPage('Discover Courses')} className="text-sm font-bold text-violet-600">See all <ArrowUpRight className="inline" size={15}/></button></div><div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{recs.slice(0,3).map(r=><CourseCard key={r.course.id} course={r.course} score={r.score} reason={r.reason} onEnroll={enroll}/>)}</div></section>
 </div>}
{page==='Discover Courses'&&<div className="space-y-5">
  <div>
    <h1 className="text-2xl font-extrabold">Discover your next skill</h1>
    <p className="text-sm text-slate-500">Explore courses and find your next learning opportunity.</p>
  </div>

  <div className="relative">
    <Search className="absolute left-3 top-3 text-slate-400" size={18}/>
    <input
      className="field w-full pl-10"
      placeholder="Search courses, skills, instructors..."
      value={query}
      onChange={e=>setQuery(e.target.value)}
    />
  </div>

  <div className="grid gap-3 md:grid-cols-3">
    <select className="field w-full" value={courseCategory} onChange={e=>setCourseCategory(e.target.value)}>
      {categories.map(category=><option key={category} value={category}>{category}</option>)}
    </select>

    <select className="field w-full" value={courseDifficulty} onChange={e=>setCourseDifficulty(e.target.value)}>
      <option value="All">All Levels</option>
      <option value="Beginner">Beginner</option>
      <option value="Intermediate">Intermediate</option>
      <option value="Advanced">Advanced</option>
    </select>

    <select className="field w-full" value={courseSort} onChange={e=>setCourseSort(e.target.value)}>
      <option value="relevance">Default Order</option>
      <option value="rating">Highest Rated</option>
      <option value="duration">Shortest Duration</option>
      <option value="title">Course Name (A-Z)</option>
    </select>
  </div>

  <div className="flex flex-wrap items-center justify-between gap-2">
    <div className="flex gap-2">
      <span className="pill">{filtered.length} courses found</span>
      <span className="pill">{savedCourses.length} saved</span>
    </div>
    <button className="text-sm font-semibold text-indigo-600" onClick={()=>{
      setQuery('');
      setCourseCategory('All');
      setCourseDifficulty('All');
      setCourseSort('relevance');
    }}>Reset filters</button>
  </div>

  <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
    {filtered.map(c=><div key={c.id} className="relative">
      <button
        className="absolute right-3 top-3 z-10 rounded-lg border bg-white px-3 py-1 text-xs font-semibold text-indigo-600 shadow-sm"
        onClick={()=>setSavedCourses(prev=>prev.includes(c.id)?prev.filter(id=>id!==c.id):[...prev,c.id])}
      >
        {savedCourses.includes(c.id)?'Saved ✓':'＋ Save'}
      </button>
<CourseCard
  course={c}
  onEnroll={enroll}
onStudy={(course)=>{
  setSelectedCourse(course);
  setPage('Course Study Material');

}}
/>    </div>)}
  </div>

  {filtered.length===0&&<div className="rounded-xl border border-dashed p-8 text-center text-slate-500">
    No courses found. Try changing your search or filters.
  </div>}
</div>}
{page==='Course Study Material'&&selectedCourse&&<div className="space-y-5">
  <button
    className="text-sm font-semibold text-violet-600"
    onClick={()=>setPage('Discover Courses')}
  >
    ← Back to Discover Courses
  </button>

  <div className="card bg-gradient-to-br from-violet-700 to-blue-600 p-6 text-white">
    <span className="text-xs font-bold uppercase tracking-wider">Course Study Material</span>
    <h1 className="mt-3 text-2xl font-extrabold">{selectedCourse.title}</h1>
    <p className="mt-2 text-sm text-violet-100">{selectedCourse.description}</p>
    <div className="mt-4 flex flex-wrap gap-2">
      <span className="rounded-full bg-white/15 px-3 py-1 text-xs">{selectedCourse.difficulty}</span>
      <span className="rounded-full bg-white/15 px-3 py-1 text-xs">{selectedCourse.duration_hours} hours</span>
      <span className="rounded-full bg-white/15 px-3 py-1 text-xs">{selectedCourse.category}</span>
    </div>
  </div>

  <div className="card p-5">
    <h2 className="text-lg font-extrabold">What you will learn</h2>
    <div className="mt-4 grid gap-3 sm:grid-cols-2">
      {selectedCourse.skills.map((skill,i)=><div key={skill} className="flex items-center gap-3 rounded-xl bg-slate-50 p-3">
        <CheckCircle2 className="text-violet-600" size={20}/>
        <span className="text-sm font-semibold">{i+1}. {skill}</span>
      </div>)}
    </div>
  </div>

  <div className="card p-5">
  <h2 className="text-lg font-extrabold">Study Material</h2>
  <p className="mt-2 text-sm text-slate-500">
    Learn each course topic with notes, examples and practice questions.
  </p>

  <div className="mt-5 space-y-3">
   
{currentCurriculum.length > 0 ? (
  <div className="space-y-5">
    <h2 className="text-xl font-extrabold">
      {selectedCourse.title} - Complete Learning Syllabus
    </h2>

    {currentCurriculum.map((section) => (
      <div key={section.level} className="card p-5">
        <h3 className="mb-3 text-lg font-extrabold text-violet-700">
          {section.level}
        </h3>

        <div className="grid gap-2 sm:grid-cols-2">
          {section.topics.map((topic, index) => (
            <details
              key={`${section.level}-${topic}`}
              className="rounded-xl border border-slate-200 bg-white p-3"
            >
              <summary className="cursor-pointer text-sm font-semibold text-violet-700">
                {index + 1}. {topic}
              </summary>

              <div className="mt-3 space-y-3">
                <button
                  onClick={() => generateStudyMaterial(topic, section.level)}
                  disabled={studyLoading !== null}
                  className="btn btn-primary w-full disabled:opacity-50"
                >
                  {studyLoading === topic
                    ? 'Generating Study Material...'
                    : studyMaterials[topic]
                      ? 'Regenerate Study Material'
                      : '✨ Generate AI Study Material'}
                </button>

                {studyErrors[topic] && (
                  <div className="rounded-xl bg-rose-50 p-3 text-sm text-rose-700">
                    {studyErrors[topic]}
                  </div>
                )}

                {studyMaterials[topic] && (
                  <div className="rounded-xl border border-violet-200 bg-white p-4">
                    <h4 className="mb-3 font-bold text-violet-700">
                      📘 AI Generated Hinglish Study Material
                    </h4>

                    <div className="whitespace-pre-wrap text-sm leading-7 text-slate-700">
                      {studyMaterials[topic]}
                    </div>
                  </div>
                )}
              </div>
            </details>
          ))}
        </div>
      </div>
    ))}
  </div>
) : (
  <p className="text-sm text-slate-500">
    No syllabus available for this course yet.
  </p>
)}
  </div>
</div>
{/* COURSE-WISE QUIZ */}
<div className="card p-6 space-y-5">
  <div>
    <h2 className="text-xl font-extrabold">
      {selectedCourse.title} - Practice Quiz
    </h2>
    <p className="mt-1 text-sm text-slate-500">
      Test your knowledge with course-specific MCQs.
    </p>
  </div>

  {currentCourseQuizQuestions.length === 0 ? (
    <p className="text-sm text-slate-500">
      Quiz questions for this course will be added soon.
    </p>
  ) : !courseQuizStarted ? (
    <div className="text-center">
      <Lightbulb size={36} className="mx-auto text-violet-600" />
      <p className="mt-3 font-bold">
        {currentCourseQuizQuestions.length} questions available
      </p>
      <p className="mt-1 text-sm text-slate-500">
        Beginner: 15 · Intermediate: 15 · Advanced: 10
      </p>
      <button
        className="btn btn-primary mt-4"
        onClick={() => {
          setCourseQuizStarted(true);
          setCourseQuizIndex(0);
          setCourseQuizAnswers([]);
          setCourseQuizFinished(false);
        }}
      >
        Start Course Quiz
      </button>
    </div>
  ) : courseQuizFinished ? (
    <div className="space-y-5">
      <div className="text-center">
        <h3 className="text-2xl font-extrabold">Quiz Completed!</h3>
        <p className="mt-2 text-lg font-bold text-violet-700">
          {courseQuizAnswers.filter(
            (answer, index) =>
              answer === currentCourseQuizQuestions[index].answer
          ).length} / {currentCourseQuizQuestions.length} correct
        </p>
        <p className="text-sm text-slate-500">
          Percentage: {Math.round(
            (courseQuizAnswers.filter(
              (answer, index) =>
                answer === currentCourseQuizQuestions[index].answer
            ).length / currentCourseQuizQuestions.length) * 100
          )}%
        </p>
      </div>

      <div>
        <h4 className="font-extrabold">Level-wise Performance</h4>
        {(["Beginner", "Intermediate", "Advanced"] as const).map(level => {
          const questions = currentCourseQuizQuestions.filter(
            q => q.level === level
          );
          const correct = questions.filter(q => {
            const index = currentCourseQuizQuestions.findIndex(
              item => item.id === q.id
            );
            return courseQuizAnswers[index] === q.answer;
          }).length;

          return (
            <div key={level} className="mt-3 rounded-xl bg-slate-50 p-3">
              <div className="flex justify-between text-sm font-semibold">
                <span>{level}</span>
                <span>{correct}/{questions.length}</span>
              </div>
            </div>
          );
        })}
      </div>

      <div>
        <h4 className="font-extrabold">Review Your Answers</h4>
        {currentCourseQuizQuestions.map((q, index) =>
          courseQuizAnswers[index] !== q.answer ? (
            <div key={q.id} className="mt-3 rounded-xl border border-rose-200 p-4">
              <p className="text-sm font-bold">{q.question}</p>
              <p className="mt-2 text-sm text-rose-600">
                Your answer: {q.options[courseQuizAnswers[index]] ?? "Not answered"}
              </p>
              <p className="mt-1 text-sm text-emerald-700">
                Correct answer: {q.options[q.answer]}
              </p>
              <p className="mt-2 text-sm text-slate-600">
                {q.explanation}
              </p>
            </div>
          ) : null
        )}
      </div>

      <button
        className="btn btn-primary"
        onClick={() => {
          setCourseQuizStarted(false);
          setCourseQuizIndex(0);
          setCourseQuizAnswers([]);
          setCourseQuizFinished(false);
        }}
      >
        Try Again
      </button>
    </div>
  ) : (
    <div>
      <div className="mb-3 flex justify-between text-sm font-bold">
        <span>
          Question {courseQuizIndex + 1} of {currentCourseQuizQuestions.length}
        </span>
        <span>{currentCourseQuizQuestions[courseQuizIndex].level}</span>
      </div>

      <div className="h-2 rounded-full bg-slate-100">
        <div
          className="h-2 rounded-full bg-violet-600"
          style={{
            width: `${((courseQuizIndex + 1) / currentCourseQuizQuestions.length) * 100}%`
          }}
        />
      </div>

      <p className="mt-5 text-xs font-semibold text-violet-600">
        {currentCourseQuizQuestions[courseQuizIndex].topic}
      </p>

      <h3 className="mt-2 text-lg font-extrabold">
        {currentCourseQuizQuestions[courseQuizIndex].question}
      </h3>

      <div className="mt-4 grid gap-3">
        {currentCourseQuizQuestions[courseQuizIndex].options.map(
          (option, index) => (
            <button
              key={index}
              onClick={() => {
                const updated = [...courseQuizAnswers];
                updated[courseQuizIndex] = index;
                setCourseQuizAnswers(updated);
              }}
              className={`rounded-xl border p-4 text-left text-sm ${
                courseQuizAnswers[courseQuizIndex] === index
                  ? "border-violet-600 bg-violet-50"
                  : "border-slate-200"
              }`}
            >
              {String.fromCharCode(65 + index)}. {option}
            </button>
          )
        )}
      </div>

      <button
        className="btn btn-primary mt-5"
        disabled={courseQuizAnswers[courseQuizIndex] === undefined}
        onClick={() => {
          if (courseQuizIndex === currentCourseQuizQuestions.length - 1) {
            setCourseQuizFinished(true);
          } else {
            setCourseQuizIndex(courseQuizIndex + 1);
          }
        }}
      >
        {courseQuizIndex === currentCourseQuizQuestions.length - 1
          ? "Finish Quiz"
          : "Next Question"}
      </button>
    </div>
  )}
</div>


</div>} 
{page==='My Learning'&&<div className="space-y-5"><div><h1 className="text-2xl font-extrabold">My learning</h1><p className="text-sm text-slate-500">Keep your momentum going, one milestone at a time.</p></div>{enrollments.length===0?<Empty title="Your learning shelf is waiting" text="Enroll in a recommended course to start tracking progress." action={()=>setPage('Discover Courses')}/>:<div className="grid gap-4 md:grid-cols-2">{enrollments.map(e=><div className="card p-5" key={e.id}><div className="flex justify-between"><span className="pill">{e.course.category}</span><span className="text-xs font-bold text-slate-500">{Math.round(e.progress)}% complete</span></div><h3 className="mt-3 font-extrabold">{e.course.title}</h3><p className="mt-1 text-xs text-slate-500">{e.course.duration_hours} hours · {e.course.difficulty}</p><div className="mt-4 h-2 rounded-full bg-slate-100"><div className="h-2 rounded-full bg-violet-600" style={{width:`${e.progress}%`}}/></div><div className="mt-4 flex gap-2"><button className="btn btn-primary" onClick={()=>updateProgress(e.id,Math.min(100,e.progress+25))}>Update progress +25%</button>{e.progress<100&&<button className="btn btn-light" onClick={()=>updateProgress(e.id,100)}>Complete</button>}</div></div>)}</div>}</div>}
 {page==='Learning Roadmap'&&<div className="space-y-5"><div><h1 className="text-2xl font-extrabold">Your learning roadmap</h1><p className="text-sm text-slate-500">A structured route towards {roadmap?.career_goal||'your career goal'}.</p></div><div className="card p-6"><div className="mb-5 flex items-center gap-3"><div className="rounded-xl bg-violet-100 p-3 text-violet-700"><Target/></div><div><div className="text-xs font-bold uppercase text-violet-600">Personalized career pathway</div><h2 className="text-xl font-extrabold">{roadmap?.career_goal}</h2></div></div><div className="space-y-5">{(roadmap?.phases||[]).map((p:any,i:number)=><div className="relative border-l-2 border-violet-100 pb-1 pl-6" key={p.phase}><div className="absolute -left-[9px] top-0 h-4 w-4 rounded-full border-4 border-violet-200 bg-violet-600"/><div className="flex items-center justify-between"><h3 className="font-extrabold">{`0${i+1}. ${p.phase}`}</h3><span className="pill">{p.items.length} milestones</span></div><div className="mt-3 grid gap-2 sm:grid-cols-2">{p.items.map((item:string)=><div key={item} className="flex items-center gap-2 rounded-xl bg-slate-50 p-3 text-sm"><CheckCircle2 size={16} className="text-violet-500"/>{item}</div>)}</div></div>)}</div></div></div>}
 {page==='Skill Analysis'&&<div className="space-y-5"><div><h1 className="text-2xl font-extrabold">Skill gap analysis</h1><p className="text-sm text-slate-500">Compare your profile with the skills needed for your target role.</p></div><div className="card p-6"><div className="flex flex-wrap items-center justify-between gap-3"><div><div className="text-xs font-bold uppercase text-violet-600">Your target role</div><h2 className="text-2xl font-extrabold">{gap?.career_goal}</h2></div><span className="pill">Profile-based analysis</span></div><div className="mt-6 grid gap-3 sm:grid-cols-2">{(gap?.skills||[]).map((s:any)=><div key={s.skill} className="rounded-2xl border border-slate-100 p-4"><div className="flex items-center justify-between"><span className="font-bold">{s.skill}</span><span className={`pill ${s.status==='develop'?'bg-amber-50 text-amber-700':'bg-emerald-50 text-emerald-700'}`}>{s.status}</span></div><p className="mt-2 text-xs text-slate-500">{s.status==='develop'?'Recommended development priority':'Present in your interest profile; validate proficiency with an assessment.'}</p></div>)}</div></div><div className="rounded-2xl border border-amber-100 bg-amber-50 p-4 text-sm text-amber-800"><strong>Note:</strong> This starter compares declared interests with career requirements. For a rigorous skill assessment, connect verified quiz results and proficiency levels rather than assuming interest means mastery.</div></div>}
 {page==='AI Study Assistant'&&<div className="space-y-5"><div><h1 className="text-2xl font-extrabold">AI study assistant</h1><p className="text-sm text-slate-500">A study companion for your learning journey.</p></div><div className="card flex min-h-[440px] flex-col p-5"><div className="flex items-center gap-3 border-b border-slate-100 pb-4"><div className="rounded-xl bg-violet-100 p-3 text-violet-700"><BrainCircuit/></div><div><h2 className="font-extrabold">PLRS Learning Companion</h2><p className="text-xs text-emerald-600">AI tutor · personalized to your Data Scientist learning path</p></div></div><div className="flex-1 space-y-3 overflow-auto py-4">{messages.map((m,i)=><div key={i} className={`max-w-[90%] rounded-2xl p-3 text-sm leading-6 ${m.startsWith('You:')?'ml-auto bg-violet-600 text-white':'bg-slate-50 text-slate-700'}`}>{m}</div>)}</div><div className="flex gap-2"><input className="field flex-1" value={chat} onChange={e=>setChat(e.target.value)} onKeyDown={e=>e.key==='Enter'&&ask()} placeholder="Ask a learning question..."/><button onClick={ask} disabled={chatBusy||!chat.trim()} className="btn btn-primary disabled:opacity-50">{chatBusy?'Thinking…':'Send'}</button></div></div></div>}

{page==='Quiz'&&<div className="space-y-5">  <div>
    <h1 className="text-2xl font-extrabold">Knowledge Quiz</h1>
    <p className="text-sm text-slate-500">Test your Python knowledge from beginner to advanced.</p>
  </div>
  <div className="card p-6">
    {!quizStarted ? (
      <div className="text-center">
        <Lightbulb size={40} className="mx-auto text-violet-600"/>
        <h2 className="mt-3 text-xl font-extrabold">Ready to test yourself?</h2>
        <p className="mt-2 text-sm text-slate-500">{quizQuestions.length} questions available</p>
        <button className="btn btn-primary mt-5" onClick={()=>{
          setQuizStarted(true);
          setQuizIndex(0);
          setQuizAnswers([]);
          setQuizFinished(false);
        }}>Start Quiz</button>
      </div>
    ) : quizFinished ? (
      <div className="text-center">
        <h2 className="text-2xl font-extrabold">Quiz Completed!</h2>
        <p className="mt-3 text-lg">Your score: {quizAnswers.filter((a,i)=>a===quizQuestions[i].answer).length} / {quizQuestions.length}</p>
        <button className="btn btn-primary mt-5" onClick={()=>{
          setQuizStarted(false);
          setQuizIndex(0);
          setQuizAnswers([]);
          setQuizFinished(false);
        }}>Try Again</button>
      </div>
    ) : (
      <div>
        <div className="mb-4 flex justify-between text-sm font-bold">
          <span>Question {quizIndex+1} of {quizQuestions.length}</span>
          <span>{quizQuestions[quizIndex].level}</span>
        </div>
        <div className="h-2 rounded-full bg-slate-100">
          <div className="h-2 rounded-full bg-violet-600" style={{width:`${((quizIndex+1)/quizQuestions.length)*100}%`}}/>
        </div>
        <h2 className="mt-6 text-lg font-extrabold">{quizQuestions[quizIndex].question}</h2>
        <div className="mt-4 grid gap-3">
          {quizQuestions[quizIndex].options.map((option,i)=>(
            <button key={i} onClick={()=>{
              const updated=[...quizAnswers];
              updated[quizIndex]=i;
              setQuizAnswers(updated);
            }} className={`rounded-xl border p-4 text-left text-sm ${quizAnswers[quizIndex]===i?'border-violet-600 bg-violet-50':'border-slate-200'}`}>
              {option}
            </button>
          ))}
        </div>
        <button className="btn btn-primary mt-6" disabled={quizAnswers[quizIndex]===undefined} onClick={()=>{
          if(quizIndex===quizQuestions.length-1)setQuizFinished(true);
          else setQuizIndex(quizIndex+1);
        }}>
          {quizIndex===quizQuestions.length-1?'Finish Quiz':'Next Question'}
        </button>
      </div>
    )}
  </div>
</div>}
{page==='Coding Playground'&&<div className="space-y-5">
  <div>
    <h1 className="text-2xl font-extrabold">Coding Playground</h1>
    <p className="text-sm text-slate-500">Practice Python, Java, C and C++.</p>
  </div>
  <div className="card space-y-4 p-5">
    <select
  className="field w-full"
  value={playgroundLanguage}
  onChange={e => setPlaygroundLanguage(e.target.value)}
>
  <option value="python">Python</option>
  <option value="java">Java</option>
  <option value="c">C</option>
  <option value="c++">C++</option>
</select>
    <div>
      <label className="mb-2 block text-sm font-bold">Write your code</label>
      <textarea
  className="field min-h-64 w-full font-mono text-sm"
  placeholder="Write your code here..."
  value={playgroundCode}
  onChange={e => setPlaygroundCode(e.target.value)}
  spellCheck={false}
/>
    </div>
    <div>
      <label className="mb-2 block text-sm font-bold">Custom input</label>
<textarea
  className="field min-h-20 w-full font-mono text-sm"
  placeholder="Enter input here..."
  value={playgroundInput}
  onChange={e => setPlaygroundInput(e.target.value)}
/>    </div>
  <button
  onClick={runPlaygroundCode}
  disabled={playgroundLoading}
  className="btn btn-primary w-full"
>
  <PlayCircle size={18} className="mr-2 inline" />
  {playgroundLoading ? 'Running...' : 'Run Code'}
</button>
    <div className="rounded-xl bg-slate-900 p-4 text-sm text-slate-300">
  <div className="mb-2 flex items-center justify-between">
    <span className="font-bold text-white">Output</span>
    <span>{playgroundStatus}</span>
  </div>
  <pre className="whitespace-pre-wrap font-mono">
    {playgroundOutput || 'Your code output will appear here.'}
  </pre>
</div>
  </div>
</div>}
 {page==='Achievements'&&<div className="space-y-5"><div><h1 className="text-2xl font-extrabold">Achievements</h1><p className="text-sm text-slate-500">Celebrate progress and build consistent learning habits.</p></div><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{[{name:'Curious Beginner',desc:'Explore your first course',icon:Compass},{name:'Quiz Explorer',desc:'Complete a knowledge check',icon:Lightbulb},{name:'Goal Setter',desc:'Choose a career direction',icon:Target},{name:'Learning Streak',desc:'Build a consistent routine',icon:Flame},{name:'Skill Builder',desc:'Develop a new capability',icon:ChartNoAxesCombined},{name:'Course Finisher',desc:'Complete a learning journey',icon:Trophy}].map((a,i)=><div className="card p-5" key={a.name}><div className={`mb-4 inline-flex rounded-2xl p-3 ${i%2?'bg-amber-50 text-amber-600':'bg-violet-50 text-violet-600'}`}><a.icon size={22}/></div><h3 className="font-extrabold">{a.name}</h3><p className="mt-1 text-sm text-slate-500">{a.desc}</p><span className="mt-4 inline-block pill">Milestone preview</span></div>)}</div></div>}
 </>;
 if(!token)return <div className="flex min-h-screen items-center justify-center bg-[radial-gradient(ellipse_at_top_left,_#e9e7ff,_#f8fafc_55%,_#e0f2fe)] p-5"><div className="grid w-full max-w-5xl overflow-hidden rounded-[2rem] bg-white shadow-2xl md:grid-cols-2"><div className="hidden flex-col justify-between bg-gradient-to-br from-[#28215f] via-[#5144d9] to-[#168eae] p-10 text-white md:flex"><div><div className="flex items-center gap-3"><div className="rounded-xl bg-white/15 p-3"><GraduationCap size={26}/></div><div className="text-2xl font-black">learnwise.</div></div><div className="mt-20"><div className="mb-4 inline-flex rounded-full bg-white/15 px-3 py-1 text-xs font-bold"><Sparkles size={14} className="mr-2"/> PERSONALIZED AI LEARNING</div><h1 className="text-4xl font-black leading-tight">Your learning journey, picked up right where you left off.</h1><p className="mt-5 max-w-sm leading-7 text-indigo-100">Sign in to continue your Data Scientist roadmap, saved courses, progress and AI tutor conversations.</p></div></div><div className="text-xs text-indigo-100">PLRS · Personalized Learning Recommendation System</div></div><div className="p-7 sm:p-10"><div className="mb-8 md:hidden"><div className="text-2xl font-black text-slate-900">learn<span className="text-violet-600">wise.</span></div></div><h2 className="text-2xl font-extrabold text-slate-900">{authMode==='login'?'Welcome back':'Create your learner account'}</h2><p className="mt-2 text-sm text-slate-500">{authMode==='login'?'Sign in with your account ID (email) and password.':'Your learning history will be saved to this account.'}</p><div className="mt-7 space-y-4">{authMode==='register'&&<div><label className="mb-1.5 block text-xs font-bold text-slate-600">Full name</label><input className="field w-full" placeholder="Your name" value={authName} onChange={e=>setAuthName(e.target.value)}/></div>}<div><label className="mb-1.5 block text-xs font-bold text-slate-600">User ID / Email</label><input className="field w-full" type="email" placeholder="you@example.com" value={authUser} onChange={e=>setAuthUser(e.target.value)}/></div><div><label className="mb-1.5 block text-xs font-bold text-slate-600">Password</label><input className="field w-full" type="password" placeholder={authMode==='register'?'At least 8 characters':'Your password'} value={authPassword} onChange={e=>setAuthPassword(e.target.value)} onKeyDown={e=>e.key==='Enter'&&submitAuth()}/></div>{authError&&<div className="rounded-xl bg-rose-50 p-3 text-sm text-rose-700">{authError}</div>}<button onClick={submitAuth} disabled={authBusy||!authUser||!authPassword||(authMode==='register'&&!authName)} className="btn btn-primary w-full disabled:opacity-50">{authBusy?'Please wait…':authMode==='login'?'Sign in':'Create account'}</button></div><p className="mt-6 text-center text-sm text-slate-500">{authMode==='login'?"New to Learnwise?":"Already have an account?"} <button onClick={()=>{setAuthMode(authMode==='login'?'register':'login');setAuthError('')}} className="font-extrabold text-violet-600">{authMode==='login'?'Create an account':'Sign in'}</button></p><p className="mt-6 text-center text-[11px] leading-5 text-slate-400">Your account data is stored in the local PLRS database. Use a unique password and do not reuse a sensitive password for this demo.</p></div></div></div>;
 return <div className={dark?'dark':''}><div className="min-h-screen bg-[#f6f7fb] text-slate-800"><aside className={`fixed inset-y-0 left-0 z-30 flex w-[255px] flex-col border-r border-slate-100 bg-white px-4 py-5 transition-transform lg:translate-x-0 ${mobile?'translate-x-0':'-translate-x-full'}`}><div className="mb-9 flex items-center justify-between px-2"><div className="flex items-center gap-3"><div className="rounded-xl bg-gradient-to-br from-violet-600 to-blue-500 p-2.5 text-white"><GraduationCap size={22}/></div><div><div className="font-black tracking-tight text-slate-900">learn<span className="text-violet-600">wise.</span></div><div className="text-[10px] font-bold tracking-[.18em] text-slate-400">PERSONALIZED AI</div></div></div><button className="lg:hidden" onClick={()=>setMobile(false)}><X/></button></div><div className="mb-3 px-3 text-[10px] font-extrabold uppercase tracking-[.16em] text-slate-400">Workspace</div><nav className="space-y-1">{nav.map(([label,Icon])=><button key={label} onClick={()=>{setPage(label);setMobile(false)}} className={`sidebar-link w-full ${page===label?'active':''}`}><Icon size={18}/>{label}{label==='Discover Courses'&&<span className="ml-auto rounded-full bg-violet-100 px-2 py-0.5 text-[10px] text-violet-700">AI</span>}</button>)}</nav><div className="mt-auto rounded-2xl bg-gradient-to-br from-[#28215f] to-[#5b4be7] p-4 text-white"><div className="mb-2 flex items-center gap-2"><Sparkles size={16}/><span className="text-xs font-extrabold">Keep growing</span></div><p className="text-xs leading-5 text-indigo-100">Small, consistent steps create extraordinary progress.</p><button onClick={()=>setPage('Learning Roadmap')} className="mt-3 text-xs font-bold text-white underline">View my roadmap</button></div><div className="mt-4 flex items-center gap-3 rounded-xl bg-slate-50 p-3"><div className="flex h-9 w-9 items-center justify-center rounded-full bg-violet-100 font-extrabold text-violet-700">{student?.name?.[0]||'M'}</div><div className="min-w-0 flex-1"><div className="truncate text-xs font-extrabold">{student?.name||'Demo Learner'}</div><div className="text-[10px] text-slate-500">Student workspace</div></div><Settings size={16} className="text-slate-400"/></div></aside>

 <main className="min-h-screen lg:pl-[255px]"><header className="sticky top-0 z-20 flex h-[72px] items-center justify-between border-b border-slate-100 bg-white/90 px-5 backdrop-blur md:px-8"><div className="flex items-center gap-3"><button className="lg:hidden" onClick={()=>setMobile(true)}><Menu/></button><div><div className="text-xs text-slate-400">Workspace / <span className="font-semibold text-slate-600">{page}</span></div><div className="hidden text-sm font-extrabold text-slate-900 sm:block">Learn at your own pace.</div></div></div><div className="flex items-center gap-3"><div className="hidden items-center gap-2 rounded-full bg-amber-50 px-3 py-2 text-xs font-bold text-amber-700 sm:flex"><Flame size={15}/> Build your streak</div><button onClick={logout} className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold">Sign out</button><button onClick={()=>setDark(!dark)} className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold">{dark?'Light':'Theme'}</button><div className="flex h-9 w-9 items-center justify-center rounded-full bg-violet-100 font-extrabold text-violet-700">{student?.name?.[0]||'M'}</div></div></header><div className="mx-auto max-w-[1450px] p-5 md:p-8">{notice&&<div className="mb-4 rounded-xl bg-violet-50 px-4 py-3 text-sm font-semibold text-violet-700">{notice}</div>}{loading?<div className="card p-10 text-center text-slate-500">Loading your personalized learning space…</div>:content}<footer className="mt-10 border-t border-slate-200 py-5 text-center text-xs text-slate-400">PLRS · Personalized Learning Recommendation System · Demo build</footer></div></main></div></div>
}

function CourseCard({course,score,reason,onEnroll,onStudy}:{course:Course;score?:number;reason?:string;onEnroll:(id:number)=>void;onStudy?:(course:Course)=>void}) {
  return (
    <article className="card flex flex-col overflow-hidden transition hover:-translate-y-1 hover:shadow-soft">
      <div className="relative flex h-32 items-end bg-gradient-to-br from-[#30246f] via-[#5a50d9] to-[#21a3b2] p-4 text-white">
        <div className="absolute right-4 top-4 rounded-xl bg-white/15 p-2">
          <BookOpen size={20}/>
        </div>
        <div>
          <span className="rounded-full bg-white/20 px-2 py-1 text-[10px] font-bold">{course.category}</span>
          <div className="mt-2 text-lg font-extrabold">{course.title}</div>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <p className="line-clamp-2 min-h-10 text-xs leading-5 text-slate-500">{course.description}</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {course.skills.slice(0,3).map(s=><span className="pill" key={s}>{s}</span>)}
        </div>
        <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
          <span>{course.difficulty}</span>
          <span>{course.duration_hours} hours</span>
          <span>★ {course.rating.toFixed(1)}</span>
        </div>

        {score!==undefined&&<div className="mt-3 rounded-xl bg-violet-50 p-3">
          <div className="flex justify-between text-xs font-extrabold text-violet-700">
            <span>Personalized match</span><span>{score}%</span>
          </div>
          <div className="mt-1.5 h-1.5 rounded-full bg-violet-100">
            <div className="h-1.5 rounded-full bg-violet-600" style={{width:`${score}%`}}/>
          </div>
          <p className="mt-2 text-[11px] leading-4 text-violet-700">{reason}</p>
        </div>}

        <button onClick={()=>onEnroll(course.id)} className="btn btn-primary mt-4 w-full">
          Add to my learning plan <ChevronRight className="inline" size={15}/>
        </button>

        {onStudy&&<button onClick={()=>onStudy(course)} className="btn btn-light mt-2 w-full">
          <BookOpen className="inline mr-2" size={16}/> Study Material
        </button>}
      </div>
    </article>
  );
}

function Empty({title,text,action}:{title:string;text:string;action:()=>void}){return <div className="card p-10 text-center"><BookOpen className="mx-auto text-violet-500" size={32}/><h3 className="mt-3 font-extrabold">{title}</h3><p className="mt-1 text-sm text-slate-500">{text}</p><button onClick={action} className="btn btn-primary mt-4">Explore courses</button></div>}
export default App;
