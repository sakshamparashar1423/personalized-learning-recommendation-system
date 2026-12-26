export type QuizQuestion = {
  id: number;
  level: "Beginner" | "Intermediate" | "Advanced";
  topic: string;
  question: string;
  options: string[];
  answer: number;
  explanation: string;
};

export const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    level: "Beginner",
    topic: "Python Basics",
    question: "Who developed Python?",
    options: ["Dennis Ritchie", "Guido van Rossum", "James Gosling", "Bjarne Stroustrup"],
    answer: 1,
    explanation: "Python was created by Guido van Rossum."
  },
  {
    id: 2,
    level: "Beginner",
    topic: "Python Basics",
    question: "Which extension is commonly used for Python files?",
    options: [".java", ".py", ".cpp", ".html"],
    answer: 1,
    explanation: "Python source files commonly use the .py extension."
  },
  {
    id: 3,
    level: "Beginner",
    topic: "Variables",
    question: "Which is a valid Python variable name?",
    options: ["2score", "my-score", "my_score", "class"],
    answer: 2,
    explanation: "Variable names can contain underscores but cannot start with digits or use reserved keywords."
  },
  {
    id: 4,
    level: "Beginner",
    topic: "Variables",
    question: "Which symbol is used for assignment?",
    options: ["==", "=", "!=", ">="],
    answer: 1,
    explanation: "The = operator assigns a value to a variable."
  },
  {
    id: 5,
    level: "Beginner",
    topic: "Data Types",
    question: 'What is the type of "Python"?',
    options: ["int", "float", "str", "bool"],
    answer: 2,
    explanation: "Text enclosed in quotes is a string (str)."
  },
  {
    id: 6,
    level: "Beginner",
    topic: "Data Types",
    question: "Which data type represents True or False?",
    options: ["int", "bool", "str", "list"],
    answer: 1,
    explanation: "The bool type represents Boolean values True and False."
  },
  {
    id: 7,
    level: "Beginner",
    topic: "Data Types",
    question: "What is the type of 10.5?",
    options: ["int", "float", "str", "bool"],
    answer: 1,
    explanation: "Decimal numbers are represented by float."
  },
  {
    id: 8,
    level: "Beginner",
    topic: "Type Conversion",
    question: "Which function converts a value to an integer?",
    options: ["str()", "float()", "int()", "bool()"],
    answer: 2,
    explanation: "int() converts a compatible value to an integer."
  },
  {
    id: 9,
    level: "Beginner",
    topic: "Input and Output",
    question: "Which function displays output?",
    options: ["input()", "print()", "read()", "show()"],
    answer: 1,
    explanation: "print() displays information on the screen."
  },
  {
    id: 10,
    level: "Beginner",
    topic: "Input and Output",
    question: "Which function accepts user input?",
    options: ["print()", "input()", "write()", "display()"],
    answer: 1,
    explanation: "input() reads text entered by the user."
  },
    {
    id: 11,
    level: "Beginner",
    topic: "Operators",
    question: "What is the result of 10 // 3?",
    options: ["3.33", "3", "1", "0"],
    answer: 1,
    explanation: "// performs floor division and returns 3."
  },
  {
    id: 12,
    level: "Beginner",
    topic: "Operators",
    question: "What does the ** operator do in Python?",
    options: ["Multiplication", "Division", "Exponentiation", "Modulus"],
    answer: 2,
    explanation: "** is used for exponentiation."
  },
  {
    id: 13,
    level: "Beginner",
    topic: "Operators",
    question: "What is the output of 5 == 5?",
    options: ["True", "False", "5", "Error"],
    answer: 0,
    explanation: "== checks whether two values are equal."
  },
  {
    id: 14,
    level: "Beginner",
    topic: "Strings",
    question: "Which method converts a string to uppercase?",
    options: ["upper()", "uppercase()", "capitalize_all()", "toUpper()"],
    answer: 0,
    explanation: "upper() returns a string with all letters in uppercase."
  },
  {
    id: 15,
    level: "Beginner",
    topic: "Strings",
    question: "What is the output of len('Python')?",
    options: ["5", "6", "7", "8"],
    answer: 1,
    explanation: "len() returns the number of characters. Python has 6."
  },
  {
    id: 16,
    level: "Beginner",
    topic: "Strings",
    question: "What is the output of 'Python'[0]?",
    options: ["y", "P", "n", "Error"],
    answer: 1,
    explanation: "Python indexing starts at 0, so index 0 is P."
  },
  {
    id: 17,
    level: "Beginner",
    topic: "Conditions",
    question: "Which keyword executes code when an if condition is false?",
    options: ["for", "else", "while", "def"],
    answer: 1,
    explanation: "else provides an alternative branch when the if condition is false."
  },
  {
    id: 18,
    level: "Beginner",
    topic: "Loops",
    question: "Which loop is commonly used to iterate over a sequence?",
    options: ["if", "for", "try", "class"],
    answer: 1,
    explanation: "A for loop iterates over items in a sequence or iterable."
  },
  {
    id: 19,
    level: "Beginner",
    topic: "Loops",
    question: "What does the break statement do?",
    options: ["Skips one iteration", "Exits the loop", "Restarts the loop", "Pauses the program"],
    answer: 1,
    explanation: "break immediately exits the nearest enclosing loop."
  },
  {
    id: 20,
    level: "Beginner",
    topic: "Loops",
    question: "What does continue do inside a loop?",
    options: ["Ends the program", "Exits the loop", "Skips to the next iteration", "Repeats the same iteration"],
    answer: 2,
    explanation: "continue skips the remaining code in the current iteration."
  },
    {
    id: 21,
    level: "Beginner",
    topic: "Loops",
    question: "What is the output of list(range(1, 5))?",
    options: ["[1, 2, 3, 4, 5]", "[1, 2, 3, 4]", "[0, 1, 2, 3, 4]", "[1, 5]"],
    answer: 1,
    explanation: "range(1, 5) generates numbers from 1 up to, but not including, 5."
  },
  {
    id: 22,
    level: "Beginner",
    topic: "Loops",
    question: "How many times does range(3) iterate?",
    options: ["2", "3", "4", "1"],
    answer: 1,
    explanation: "range(3) generates 0, 1, and 2."
  },
  {
    id: 23,
    level: "Beginner",
    topic: "Lists",
    question: "Which brackets are used to create a list?",
    options: ["()", "{}", "[]", "<>"],
    answer: 2,
    explanation: "Square brackets [] are used to create lists."
  },
  {
    id: 24,
    level: "Beginner",
    topic: "Lists",
    question: "Which method adds an item to the end of a list?",
    options: ["append()", "remove()", "pop()", "clear()"],
    answer: 0,
    explanation: "append() adds one item at the end of a list."
  },
  {
    id: 25,
    level: "Beginner",
    topic: "Lists",
    question: "What is the output of [10, 20, 30][2]?",
    options: ["10", "20", "30", "2"],
    answer: 2,
    explanation: "List indexing starts at 0, so index 2 contains 30."
  },
  {
    id: 26,
    level: "Beginner",
    topic: "Lists",
    question: "Which method removes an item by its value from a list?",
    options: ["delete()", "remove()", "discard()", "clear()"],
    answer: 1,
    explanation: "remove(value) removes the first matching value from a list."
  },
  {
    id: 27,
    level: "Beginner",
    topic: "Tuples",
    question: "Which brackets are commonly used to create a tuple?",
    options: ["[]", "{}", "()", "<>"],
    answer: 2,
    explanation: "Parentheses are commonly used for tuples."
  },
  {
    id: 28,
    level: "Beginner",
    topic: "Tuples",
    question: "Can a tuple be modified after creation?",
    options: ["Yes, always", "No, tuples are immutable", "Only numbers can change", "Only strings can change"],
    answer: 1,
    explanation: "Tuples are immutable, meaning their elements cannot be reassigned."
  },
  {
    id: 29,
    level: "Beginner",
    topic: "Sets",
    question: "What is a major feature of a Python set?",
    options: ["Allows duplicate elements", "Stores only strings", "Stores unique elements", "Uses numeric indexes"],
    answer: 2,
    explanation: "A set stores unique elements and removes duplicates."
  },
  {
    id: 30,
    level: "Beginner",
    topic: "Sets",
    question: "Which method adds an element to a set?",
    options: ["append()", "add()", "insert()", "push()"],
    answer: 1,
    explanation: "add() inserts an element into a set."
  },
  {
    id: 31,
    level: "Beginner",
    topic: "Dictionaries",
    question: "Which structure does a Python dictionary use?",
    options: ["Key-value pairs", "Only indexes", "Only values", "Rows and columns"],
    answer: 0,
    explanation: "A dictionary stores data as key-value pairs."
  },
  {
    id: 32,
    level: "Beginner",
    topic: "Dictionaries",
    question: "Which method returns all keys of a dictionary?",
    options: ["values()", "items()", "keys()", "get()"],
    answer: 2,
    explanation: "keys() returns a view of the dictionary's keys."
  },
  {
    id: 33,
    level: "Beginner",
    topic: "Dictionaries",
    question: "How can you safely access a possibly missing dictionary key?",
    options: ["get()", "append()", "push()", "sort()"],
    answer: 0,
    explanation: "get() can return a default value if the key is missing."
  },
  {
    id: 34,
    level: "Beginner",
    topic: "Functions",
    question: "Which keyword defines a function in Python?",
    options: ["function", "define", "def", "fun"],
    answer: 2,
    explanation: "The def keyword starts a function definition."
  },
  {
    id: 35,
    level: "Beginner",
    topic: "Functions",
    question: "Which keyword sends a result back from a function?",
    options: ["print", "return", "break", "yield"],
    answer: 1,
    explanation: "return sends a value back to the caller."
  },
  {
    id: 36,
    level: "Beginner",
    topic: "Functions",
    question: "What happens if a function has no return statement?",
    options: ["It returns 0", "It returns False", "It returns None", "It causes an error"],
    answer: 2,
    explanation: "A Python function returns None by default if no value is returned."
  },
  {
    id: 37,
    level: "Beginner",
    topic: "Modules",
    question: "Which keyword is used to include a module?",
    options: ["include", "using", "import", "module"],
    answer: 2,
    explanation: "The import keyword makes a module available."
  },
  {
    id: 38,
    level: "Beginner",
    topic: "Modules",
    question: "Which built-in module provides mathematical functions?",
    options: ["math", "random", "os", "sys"],
    answer: 0,
    explanation: "The math module provides functions such as sqrt() and factorial()."
  },
  {
    id: 39,
    level: "Beginner",
    topic: "Error Handling",
    question: "Which error occurs when dividing an integer by zero?",
    options: ["TypeError", "ValueError", "ZeroDivisionError", "NameError"],
    answer: 2,
    explanation: "Dividing a number by zero raises ZeroDivisionError."
  },
  {
    id: 40,
    level: "Beginner",
    topic: "Error Handling",
    question: "Which keyword is used to raise an exception manually?",
    options: ["throw", "raise", "error", "except"],
    answer: 1,
    explanation: "The raise keyword explicitly raises an exception."
  },
  
  {
    id: 41,
    level: "Beginner",
    topic: "Python",
    question: "Which keyword is used to define a function in Python?",
    options: ["function", "def", "fun", "define"],
    answer: 1,
    explanation: "The def keyword is used to define a function."
  },
  {
    id: 42,
    level: "Beginner",
    topic: "Python",
    question: "Which function converts a string into an integer?",
    options: ["str()", "float()", "int()", "input()"],
    answer: 2,
    explanation: "int() converts a valid numeric string into an integer."
  },
  {
    id: 43,
    level: "Beginner",
    topic: "Python",
    question: "What is the output of len('Python')?",
    options: ["5", "6", "7", "Error"],
    answer: 1,
    explanation: "Python contains six characters."
  },
  {
    id: 44,
    level: "Beginner",
    topic: "Python",
    question: "Which operator is used for exponentiation?",
    options: ["^", "**", "//", "%"],
    answer: 1,
    explanation: "The ** operator performs exponentiation."
  },
  {
    id: 45,
    level: "Beginner",
    topic: "Python",
    question: "Which method adds an item to the end of a list?",
    options: ["add()", "insert()", "append()", "push()"],
    answer: 2,
    explanation: "append() adds an item at the end of a list."
  },
  {
    id: 46,
    level: "Beginner",
    topic: "Python",
    question: "Which value represents no value in Python?",
    options: ["NULL", "None", "0", "undefined"],
    answer: 1,
    explanation: "None represents the absence of a value."
  },
  {
    id: 47,
    level: "Beginner",
    topic: "Python",
    question: "Which loop is commonly used to iterate over a list?",
    options: ["for", "switch", "repeat", "foreach"],
    answer: 0,
    explanation: "A for loop iterates over items in a list."
  },
  {
    id: 48,
    level: "Beginner",
    topic: "Python",
    question: "What does the break statement do?",
    options: ["Skips one iteration", "Stops a loop", "Restarts a loop", "Defines a function"],
    answer: 1,
    explanation: "break immediately terminates the nearest loop."
  },
  {
    id: 49,
    level: "Beginner",
    topic: "Python",
    question: "Which symbol starts a comment in Python?",
    options: ["//", "#", "/*", "--"],
    answer: 1,
    explanation: "The # symbol starts a single-line comment."
  },
  {
    id: 50,
    level: "Beginner",
    topic: "Python",
    question: "What is the result of 10 % 3?",
    options: ["3", "1", "0", "10"],
    answer: 1,
    explanation: "The modulo operator returns the remainder, which is 1."
  },
  {
    id: 51,
    level: "Intermediate",
    topic: "Functions",
    question: "What does *args allow in a function?",
    options: ["Multiple keyword arguments", "Multiple positional arguments", "Only integers", "No arguments"],
    answer: 1,
    explanation: "*args collects extra positional arguments into a tuple."
  },
  {
    id: 52,
    level: "Intermediate",
    topic: "Functions",
    question: "What does **kwargs collect?",
    options: ["A list", "A tuple", "A dictionary", "A set"],
    answer: 2,
    explanation: "**kwargs collects extra keyword arguments into a dictionary."
  },
  {
    id: 53,
    level: "Intermediate",
    topic: "Functions",
    question: "What is a lambda function?",
    options: ["An anonymous function", "A class", "A loop", "A module"],
    answer: 0,
    explanation: "A lambda creates a small anonymous function."
  },
  {
    id: 54,
    level: "Intermediate",
    topic: "Functions",
    question: "What does the map() function do?",
    options: ["Sorts a list", "Applies a function to each item", "Deletes items", "Creates a class"],
    answer: 1,
    explanation: "map() applies a given function to each item in an iterable."
  },
  {
    id: 55,
    level: "Intermediate",
    topic: "Functions",
    question: "What does filter() return?",
    options: ["All items unchanged", "Items satisfying a condition", "Only strings", "A dictionary"],
    answer: 1,
    explanation: "filter() selects items for which the function returns true."
  },
  {
    id: 56,
    level: "Intermediate",
    topic: "Comprehensions",
    question: "What is the output of [x*x for x in range(3)]?",
    options: ["[1, 4, 9]", "[0, 1, 4]", "[0, 1, 2]", "[1, 2, 3]"],
    answer: 1,
    explanation: "The squares of 0, 1 and 2 are 0, 1 and 4."
  },
  {
    id: 57,
    level: "Intermediate",
    topic: "Comprehensions",
    question: "Which brackets are used for a set comprehension?",
    options: ["[]", "{}", "()", "<>"],
    answer: 1,
    explanation: "Curly braces create a set comprehension when it contains an expression and a for clause."
  },
  {
    id: 58,
    level: "Intermediate",
    topic: "Exceptions",
    question: "Which block runs whether an exception occurs or not?",
    options: ["except", "else", "finally", "raise"],
    answer: 2,
    explanation: "The finally block normally runs whether an exception occurs or not."
  },
  {
    id: 59,
    level: "Intermediate",
    topic: "Exceptions",
    question: "Which keyword manually raises an exception?",
    options: ["throw", "raise", "error", "except"],
    answer: 1,
    explanation: "The raise keyword explicitly raises an exception."
  },
  {
    id: 60,
    level: "Intermediate",
    topic: "File Handling",
    question: "Which mode opens a file for appending?",
    options: ["r", "w", "a", "x"],
    answer: 2,
    explanation: "The a mode appends data without removing existing content."
  },
  {
    id: 61,
    level: "Intermediate",
    topic: "File Handling",
    question: "What is the main benefit of using with open()?",
    options: ["Automatic file closing", "Faster internet", "Creates classes", "Deletes files"],
    answer: 0,
    explanation: "A with statement manages the file context and closes it automatically."
  },
  {
    id: 62,
    level: "Intermediate",
    topic: "OOP",
    question: "What is self in a Python instance method?",
    options: ["The class name", "The current instance", "A global variable", "A module"],
    answer: 1,
    explanation: "self refers to the current object instance."
  },
  {
    id: 63,
    level: "Intermediate",
    topic: "OOP",
    question: "Which method is commonly used as a constructor initializer?",
    options: ["__start__", "__init__", "__newclass__", "__main__"],
    answer: 1,
    explanation: "__init__ initializes a newly created instance."
  },
  {
    id: 64,
    level: "Intermediate",
    topic: "OOP",
    question: "What is inheritance?",
    options: ["Deleting a class", "Creating a class based on another class", "Importing a package", "Repeating a loop"],
    answer: 1,
    explanation: "Inheritance allows a class to reuse or extend another class."
  },
  {
    id: 65,
    level: "Intermediate",
    topic: "OOP",
    question: "What is method overriding?",
    options: ["Changing a parent method in a child class", "Deleting all methods", "Creating a variable", "Importing a module"],
    answer: 0,
    explanation: "A child class can provide its own implementation of an inherited method."
  },
  {
    id: 66,
    level: "Intermediate",
    topic: "Modules",
    question: "Which statement imports the math module?",
    options: ["include math", "using math", "import math", "load math"],
    answer: 2,
    explanation: "The import keyword loads a module."
  },
  {
    id: 67,
    level: "Intermediate",
    topic: "Modules",
    question: "What does pip commonly manage?",
    options: ["Python packages", "Operating systems", "Images", "Databases only"],
    answer: 0,
    explanation: "pip installs and manages Python packages."
  },
  {
    id: 68,
    level: "Intermediate",
    topic: "Data Structures",
    question: "Which data structure follows FIFO order?",
    options: ["Stack", "Queue", "Tree", "Set"],
    answer: 1,
    explanation: "A queue follows First In, First Out order."
  },
  {
    id: 69,
    level: "Intermediate",
    topic: "Data Structures",
    question: "Which data structure follows LIFO order?",
    options: ["Queue", "Stack", "Graph", "Dictionary"],
    answer: 1,
    explanation: "A stack follows Last In, First Out order."
  },
  {
    id: 70,
    level: "Intermediate",
    topic: "Data Structures",
    question: "What is the average lookup time for a dictionary key?",
    options: ["O(1)", "O(n)", "O(n²)", "O(log n)"],
    answer: 0,
    explanation: "Dictionary lookup is average O(1) due to hash-table implementation."
  },
  {
    id: 71,
    level: "Intermediate",
    topic: "Strings",
    question: "What does 'python'.upper() return?",
    options: ["python", "Python", "PYTHON", "Error"],
    answer: 2,
    explanation: "upper() returns a copy with all letters converted to uppercase."
  },
  {
    id: 72,
    level: "Intermediate",
    topic: "Strings",
    question: "What does split() do to a string?",
    options: ["Joins characters", "Splits it into a list", "Makes it uppercase", "Deletes spaces only"],
    answer: 1,
    explanation: "split() divides a string into a list using a separator."
  },
  {
    id: 73,
    level: "Intermediate",
    topic: "Iterators",
    question: "Which function gets the next item from an iterator?",
    options: ["next()", "following()", "move()", "step()"],
    answer: 0,
    explanation: "next() retrieves the next item from an iterator."
  },
  {
    id: 74,
    level: "Intermediate",
    topic: "Iterators",
    question: "Which function creates an iterator from an iterable?",
    options: ["iter()", "next()", "list()", "range()"],
    answer: 0,
    explanation: "iter() returns an iterator from an iterable object."
  },
  {
    id: 75,
    level: "Intermediate",
    topic: "Generators",
    question: "Which keyword produces a value from a generator?",
    options: ["return", "yield", "send", "break"],
    answer: 1,
    explanation: "yield produces a value and suspends the generator's state."
  },
  {
    id: 76,
    level: "Advanced",
    topic: "Generators",
    question: "What is a major advantage of generators?",
    options: ["They always run faster", "They can produce values lazily", "They store every result", "They remove exceptions"],
    answer: 1,
    explanation: "Generators produce values on demand, often reducing memory usage."
  },
  {
    id: 77,
    level: "Advanced",
    topic: "Decorators",
    question: "What is a decorator commonly used for?",
    options: ["Modifying or extending function behavior", "Creating loops", "Deleting modules", "Converting strings"],
    answer: 0,
    explanation: "Decorators wrap functions or classes to add or change behavior."
  },
  {
    id: 78,
    level: "Advanced",
    topic: "Decorators",
    question: "Which symbol is used to apply a decorator?",
    options: ["#", "@", "$", "&"],
    answer: 1,
    explanation: "The @ syntax applies a decorator to a function or class."
  },
  {
    id: 79,
    level: "Advanced",
    topic: "OOP",
    question: "What is polymorphism?",
    options: ["One interface with different implementations", "One variable only", "A type of loop", "A file format"],
    answer: 0,
    explanation: "Polymorphism allows different object types to respond to a common interface."
  },
  {
    id: 80,
    level: "Advanced",
    topic: "OOP",
    question: "What does super() help a child class do?",
    options: ["Access parent class behavior", "Delete the parent", "Create a package", "Stop inheritance"],
    answer: 0,
    explanation: "super() provides access to methods in the next class in the method resolution order."
  },
  {
    id: 81,
    level: "Advanced",
    topic: "OOP",
    question: "What is MRO in Python?",
    options: ["Method Resolution Order", "Memory Read Operation", "Module Runtime Output", "Main Return Object"],
    answer: 0,
    explanation: "MRO determines the order in which base classes are searched for methods."
  },
  {
    id: 82,
    level: "Advanced",
    topic: "OOP",
    question: "Which method is used to customize object string representation for str()?",
    options: ["__repr__", "__str__", "__call__", "__len__"],
    answer: 1,
    explanation: "__str__ provides the informal string representation of an object."
  },
  {
    id: 83,
    level: "Advanced",
    topic: "OOP",
    question: "Which method customizes the result of len(object)?",
    options: ["__size__", "__count__", "__len__", "__length__"],
    answer: 2,
    explanation: "__len__ defines the behavior of len() for an object."
  },
  {
    id: 84,
    level: "Advanced",
    topic: "Concurrency",
    question: "Which module provides thread-based concurrency?",
    options: ["threading", "multiprocessing", "statistics", "csv"],
    answer: 0,
    explanation: "The threading module provides thread-based concurrency."
  },
  {
    id: 85,
    level: "Advanced",
    topic: "Concurrency",
    question: "Which module is used for process-based parallelism?",
    options: ["asyncio", "multiprocessing", "random", "string"],
    answer: 1,
    explanation: "multiprocessing supports separate processes and can use multiple CPU cores."
  },
  {
    id: 86,
    level: "Advanced",
    topic: "Concurrency",
    question: "Which keyword defines an asynchronous function?",
    options: ["async", "await", "yield", "parallel"],
    answer: 0,
    explanation: "async def defines a coroutine function."
  },
  {
    id: 87,
    level: "Advanced",
    topic: "Concurrency",
    question: "What does await do?",
    options: ["Waits for an awaitable to complete", "Starts a new thread", "Stops Python", "Imports a module"],
    answer: 0,
    explanation: "await suspends a coroutine until an awaitable produces its result."
  },
  {
    id: 88,
    level: "Advanced",
    topic: "Memory",
    question: "What is garbage collection used for?",
    options: ["Managing unreachable objects", "Compiling code", "Sorting lists", "Creating functions"],
    answer: 0,
    explanation: "Garbage collection helps reclaim memory occupied by unreachable objects."
  },
  {
    id: 89,
    level: "Advanced",
    topic: "Memory",
    question: "Which module provides tools to trace memory allocations?",
    options: ["tracemalloc", "memory", "syslog", "inspect"],
    answer: 0,
    explanation: "tracemalloc traces memory allocations made by Python."
  },
  {
    id: 90,
    level: "Advanced",
    topic: "Python Internals",
    question: "What does the GIL refer to in CPython?",
    options: ["Global Interpreter Lock", "General Input Library", "Graphical Interface Layer", "Global Import List"],
    answer: 0,
    explanation: "The GIL is a lock that, in standard CPython builds, allows only one thread at a time to execute Python bytecode."
  },
  {
    id: 91,
    level: "Advanced",
    topic: "Python Internals",
    question: "What does the __name__ variable contain when a file is run directly?",
    options: ["main", "__main__", "direct", "__file__"],
    answer: 1,
    explanation: "When executed as the top-level program, __name__ is set to __main__."
  },
  {
    id: 92,
    level: "Advanced",
    topic: "Testing",
    question: "Which standard library module supports unit testing?",
    options: ["unittest", "pytest", "testing", "check"],
    answer: 0,
    explanation: "unittest is included in the Python standard library."
  },
  {
    id: 93,
    level: "Advanced",
    topic: "Testing",
    question: "What does an assertion do?",
    options: ["Checks whether a condition is true", "Creates a class", "Imports a module", "Repeats a loop"],
    answer: 0,
    explanation: "An assert statement raises AssertionError if its condition is false."
  },
  {
    id: 94,
    level: "Advanced",
    topic: "Regular Expressions",
    question: "Which module supports regular expressions?",
    options: ["regex", "re", "pattern", "text"],
    answer: 1,
    explanation: "Python's re module provides regular expression operations."
  },
  {
    id: 95,
    level: "Advanced",
    topic: "Data Processing",
    question: "Which module is commonly used to work with JSON data?",
    options: ["json", "csv", "pickle", "pathlib"],
    answer: 0,
    explanation: "The json module encodes and decodes JSON data."
  },
  {
    id: 96,
    level: "Advanced",
    topic: "Data Processing",
    question: "Which method converts a JSON string into a Python object?",
    options: ["json.dumps()", "json.loads()", "json.write()", "json.convert()"],
    answer: 1,
    explanation: "json.loads() parses a JSON string into a Python object."
  },
  {
    id: 97,
    level: "Advanced",
    topic: "Data Processing",
    question: "What does enumerate() provide when iterating?",
    options: ["Only values", "Index-value pairs", "Only indexes", "Sorted values"],
    answer: 1,
    explanation: "enumerate() yields pairs containing an index and the corresponding item."
  },
  {
    id: 98,
    level: "Advanced",
    topic: "Data Processing",
    question: "What does zip() do?",
    options: ["Compresses files", "Combines corresponding items from iterables", "Sorts dictionaries", "Removes duplicates"],
    answer: 1,
    explanation: "zip() groups corresponding items from multiple iterables into tuples."
  },
  {
    id: 99,
    level: "Advanced",
    topic: "Algorithms",
    question: "What is the average time complexity of binary search on a sorted list?",
    options: ["O(n)", "O(log n)", "O(n²)", "O(1)"],
    answer: 1,
    explanation: "Binary search halves the search space at each step, giving O(log n) time."
  },
  {
    id: 100,
    level: "Advanced",
    topic: "Algorithms",
    question: "Which data structure is commonly used for efficient priority queue operations?",
    options: ["Heap", "Stack", "Plain string", "Tuple only"],
    answer: 0,
    explanation: "A heap supports efficient priority queue operations such as retrieving the smallest item."
  }

];