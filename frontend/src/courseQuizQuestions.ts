
export type CourseQuizQuestion = {
  id: number;
  course: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  topic: string;
  question: string;
  options: string[];
  answer: number;
  explanation: string;
};


export const courseQuizQuestions: CourseQuizQuestion[] = [
  {
    id: 1,
    course: "Python for Everybody",
    level: "Beginner",
    topic: "Python Basics",
    question: "Who developed the Python programming language?",
    options: ["Dennis Ritchie", "Guido van Rossum", "James Gosling", "Bjarne Stroustrup"],
    answer: 1,
    explanation: "Guido van Rossum created Python and released its first version in 1991."
  },
  {
    id: 2,
    course: "Python for Everybody",
    level: "Beginner",
    topic: "Variables",
    question: "Which is a valid Python variable name?",
    options: ["2marks", "my-marks", "my_marks", "class"],
    answer: 2,
    explanation: "Python variable names can contain underscores but cannot start with a digit or use reserved keywords."
  },
  {
    id: 3,
    course: "Python for Everybody",
    level: "Beginner",
    topic: "Data Types",
    question: "What is the data type of the value 25?",
    options: ["str", "float", "int", "bool"],
    answer: 2,
    explanation: "25 is an integer, represented by the int data type."
  },
  {
    id: 4,
    course: "Python for Everybody",
    level: "Beginner",
    topic: "Data Types",
    question: "Which data type represents True and False?",
    options: ["int", "bool", "str", "list"],
    answer: 1,
    explanation: "The bool data type represents the Boolean values True and False."
  },
  {
    id: 5,
    course: "Python for Everybody",
    level: "Beginner",
    topic: "Input and Output",
    question: "Which function displays output in Python?",
    options: ["input()", "read()", "print()", "show()"],
    answer: 2,
    explanation: "The print() function displays text and values."
  },
  {
    id: 6,
    course: "Python for Everybody",
    level: "Beginner",
    topic: "Input and Output",
    question: "What does input() return by default?",
    options: ["An integer", "A string", "A Boolean", "A list"],
    answer: 1,
    explanation: "input() reads user input and returns it as a string."
  },
  {
    id: 7,
    course: "Python for Everybody",
    level: "Beginner",
    topic: "Operators",
    question: "What is the result of 17 % 5?",
    options: ["2", "3", "5", "12"],
    answer: 0,
    explanation: "The modulo operator % returns the remainder. 17 divided by 5 leaves remainder 2."
  },
  {
    id: 8,
    course: "Python for Everybody",
    level: "Beginner",
    topic: "Operators",
    question: "Which operator checks whether two values are equal?",
    options: ["=", "==", "!=", ":="],
    answer: 1,
    explanation: "The == operator compares two values for equality."
  },
  {
    id: 9,
    course: "Python for Everybody",
    level: "Beginner",
    topic: "Conditions",
    question: "Which keyword introduces an alternative condition after if?",
    options: ["repeat", "otherwise", "elif", "switch"],
    answer: 2,
    explanation: "elif checks another condition when the preceding if or elif condition is false."
  },
  {
    id: 10,
    course: "Python for Everybody",
    level: "Beginner",
    topic: "Loops",
    question: "How many times does range(4) iterate in a for loop?",
    options: ["3", "4", "5", "2"],
    answer: 1,
    explanation: "range(4) produces 0, 1, 2 and 3, so the loop runs four times."
  },
  {
    id: 11,
    course: "Python for Everybody",
    level: "Beginner",
    topic: "Strings",
    question: "What is the result of len('Hello')?",
    options: ["4", "5", "6", "Error"],
    answer: 1,
    explanation: "len() returns the number of characters. Hello contains five characters."
  },
  {
    id: 12,
    course: "Python for Everybody",
    level: "Beginner",
    topic: "Lists",
    question: "Which method adds an item to the end of a list?",
    options: ["remove()", "append()", "clear()", "pop()"],
    answer: 1,
    explanation: "append() adds one element to the end of a list."
  },
  {
    id: 13,
    course: "Python for Everybody",
    level: "Beginner",
    topic: "Dictionaries",
    question: "How is data stored in a Python dictionary?",
    options: ["Only as values", "As key-value pairs", "Only as indexes", "As rows and columns"],
    answer: 1,
    explanation: "A dictionary stores information using unique keys associated with values."
  },
  {
    id: 14,
    course: "Python for Everybody",
    level: "Beginner",
    topic: "Functions",
    question: "Which keyword defines a function in Python?",
    options: ["function", "define", "def", "fun"],
    answer: 2,
    explanation: "The def keyword begins a function definition."
  },
  {
    id: 15,
    course: "Python for Everybody",
    level: "Beginner",
    topic: "Files",
    question: "Which file mode opens a file for reading?",
    options: ["w", "a", "r", "x"],
    answer: 2,
    explanation: "The r mode opens an existing file for reading."
  },

  {
    id: 16,
    course: "Python for Everybody",
    level: "Intermediate",
    topic: "Functions",
    question: "What does *args collect in a Python function?",
    options: ["Extra keyword arguments", "Extra positional arguments", "Only integer values", "A list of functions"],
    answer: 1,
    explanation: "*args collects additional positional arguments into a tuple."
  },
  {
    id: 17,
    course: "Python for Everybody",
    level: "Intermediate",
    topic: "Functions",
    question: "What does **kwargs collect?",
    options: ["A tuple", "A list", "A dictionary", "A set"],
    answer: 2,
    explanation: "**kwargs collects additional keyword arguments into a dictionary."
  },
  {
    id: 18,
    course: "Python for Everybody",
    level: "Intermediate",
    topic: "Lambda Functions",
    question: "What is a lambda function?",
    options: ["An anonymous function", "A Python class", "A loop statement", "A module"],
    answer: 0,
    explanation: "A lambda expression creates a small anonymous function."
  },
  {
    id: 19,
    course: "Python for Everybody",
    level: "Intermediate",
    topic: "Comprehensions",
    question: "What is the output of [x * 2 for x in range(4)]?",
    options: ["[2, 4, 6, 8]", "[0, 2, 4, 6]", "[0, 1, 2, 3]", "[1, 2, 3, 4]"],
    answer: 1,
    explanation: "range(4) produces 0, 1, 2, 3; multiplying each by 2 gives [0, 2, 4, 6]."
  },
  {
    id: 20,
    course: "Python for Everybody",
    level: "Intermediate",
    topic: "Exceptions",
    question: "Which block executes when a matching exception occurs?",
    options: ["try", "except", "finally", "else"],
    answer: 1,
    explanation: "The except block handles exceptions raised inside the associated try block."
  },
  {
    id: 21,
    course: "Python for Everybody",
    level: "Intermediate",
    topic: "File Handling",
    question: "Which file mode appends data without truncating existing content?",
    options: ["r", "w", "a", "x"],
    answer: 2,
    explanation: "The a mode opens a file for appending and preserves existing content."
  },
  {
    id: 22,
    course: "Python for Everybody",
    level: "Intermediate",
    topic: "File Handling",
    question: "What is the main benefit of using with open()?",
    options: ["Automatic file closing", "Automatic file encryption", "Faster file downloads", "Automatic file deletion"],
    answer: 0,
    explanation: "The with statement manages the file context and closes it when the block exits."
  },
  {
    id: 23,
    course: "Python for Everybody",
    level: "Intermediate",
    topic: "Object-Oriented Programming",
    question: "What does self represent in an instance method?",
    options: ["The parent class", "The current instance", "A global variable", "The module name"],
    answer: 1,
    explanation: "self refers to the current object instance."
  },
  {
    id: 24,
    course: "Python for Everybody",
    level: "Intermediate",
    topic: "Object-Oriented Programming",
    question: "Which method initializes a newly created instance?",
    options: ["__start__", "__init__", "__main__", "__create__"],
    answer: 1,
    explanation: "__init__ initializes an instance after it has been created."
  },
  {
    id: 25,
    course: "Python for Everybody",
    level: "Intermediate",
    topic: "Inheritance",
    question: "What is inheritance in Python?",
    options: ["Creating a class based on another class", "Deleting a parent class", "Importing a module", "Repeating a function"],
    answer: 0,
    explanation: "Inheritance allows a class to reuse or extend another class's behavior."
  },
  {
    id: 26,
    course: "Python for Everybody",
    level: "Intermediate",
    topic: "Data Structures",
    question: "Which data structure follows FIFO order?",
    options: ["Stack", "Queue", "Tree", "Set"],
    answer: 1,
    explanation: "A queue follows First In, First Out order."
  },
  {
    id: 27,
    course: "Python for Everybody",
    level: "Intermediate",
    topic: "Iterators",
    question: "Which built-in function creates an iterator from an iterable?",
    options: ["next()", "iter()", "enumerate()", "sorted()"],
    answer: 1,
    explanation: "iter() returns an iterator from an iterable object."
  },
  {
    id: 28,
    course: "Python for Everybody",
    level: "Intermediate",
    topic: "Generators",
    question: "Which keyword produces a value from a generator?",
    options: ["return", "yield", "break", "continue"],
    answer: 1,
    explanation: "yield produces a value and suspends the generator's execution state."
  },
  {
    id: 29,
    course: "Python for Everybody",
    level: "Intermediate",
    topic: "Modules",
    question: "What is pip primarily used for?",
    options: ["Managing Python packages", "Managing computer memory", "Creating database tables", "Compiling operating systems"],
    answer: 0,
    explanation: "pip installs and manages Python packages."
  },
  {
    id: 30,
    course: "Python for Everybody",
    level: "Intermediate",
    topic: "Data Structures",
    question: "What is the average time complexity of dictionary key lookup?",
    options: ["O(n)", "O(log n)", "O(1)", "O(n²)"],
    answer: 2,
    explanation: "Python dictionaries use hash tables, providing average-case O(1) lookup."
  },

  {
    id: 31,
    course: "Python for Everybody",
    level: "Advanced",
    topic: "Decorators",
    question: "What is the primary purpose of a Python decorator?",
    options: [
      "To modify or extend a function's behavior",
      "To convert a list into a tuple",
      "To define a loop",
      "To delete a module"
    ],
    answer: 0,
    explanation: "A decorator wraps a function or class to add or modify behavior without directly changing its source code."
  },
  {
    id: 32,
    course: "Python for Everybody",
    level: "Advanced",
    topic: "Generators",
    question: "What is a major memory advantage of generators?",
    options: [
      "They store all results permanently",
      "They produce values lazily on demand",
      "They automatically compress objects",
      "They eliminate all variables"
    ],
    answer: 1,
    explanation: "Generators produce values on demand instead of storing the entire result sequence in memory."
  },
  {
    id: 33,
    course: "Python for Everybody",
    level: "Advanced",
    topic: "Object-Oriented Programming",
    question: "What does method resolution order (MRO) determine?",
    options: [
      "The order in which methods are searched in an inheritance hierarchy",
      "The order in which variables are deleted",
      "The sequence of imported packages",
      "The order in which files are opened"
    ],
    answer: 0,
    explanation: "MRO determines the order in which Python searches classes for a method, especially with multiple inheritance."
  },
  {
    id: 34,
    course: "Python for Everybody",
    level: "Advanced",
    topic: "Object-Oriented Programming",
    question: "Which special method customizes the behavior of len(object)?",
    options: ["__str__", "__init__", "__len__", "__repr__"],
    answer: 2,
    explanation: "__len__ defines the value returned by len() for a custom object."
  },
  {
    id: 35,
    course: "Python for Everybody",
    level: "Advanced",
    topic: "Concurrency",
    question: "Which Python module provides process-based parallelism?",
    options: ["threading", "multiprocessing", "asyncio", "statistics"],
    answer: 1,
    explanation: "multiprocessing uses separate processes and can execute work across multiple CPU cores."
  },
  {
    id: 36,
    course: "Python for Everybody",
    level: "Advanced",
    topic: "Asynchronous Programming",
    question: "Which syntax defines an asynchronous function in Python?",
    options: ["def async()", "async def", "await def", "parallel def"],
    answer: 1,
    explanation: "The async def syntax defines a coroutine function."
  },
  {
    id: 37,
    course: "Python for Everybody",
    level: "Advanced",
    topic: "Python Internals",
    question: "What does the GIL stand for in standard CPython?",
    options: [
      "General Import Library",
      "Global Interpreter Lock",
      "Graphical Interface Layer",
      "Global Integration Loop"
    ],
    answer: 1,
    explanation: "The Global Interpreter Lock coordinates access to Python bytecode execution in standard GIL-enabled CPython builds."
  },
  {
    id: 38,
    course: "Python for Everybody",
    level: "Advanced",
    topic: "Testing",
    question: "Which module is included in Python's standard library for unit testing?",
    options: ["unittest", "pytest", "testtools", "nose"],
    answer: 0,
    explanation: "unittest is part of Python's standard library and supports automated unit tests."
  },
  {
    id: 39,
    course: "Python for Everybody",
    level: "Advanced",
    topic: "Data Processing",
    question: "Which method parses a JSON string into a Python object?",
    options: ["json.dumps()", "json.loads()", "json.encode()", "json.write()"],
    answer: 1,
    explanation: "json.loads() deserializes a JSON string into a Python object."
  },
  {
    id: 40,
    course: "Python for Everybody",
    level: "Advanced",
    topic: "Algorithms",
    question: "What is the time complexity of binary search on a sorted list?",
    options: ["O(n)", "O(n²)", "O(log n)", "O(1)"],
    answer: 2,
    explanation: "Binary search halves the search interval at each step, resulting in O(log n) time complexity."
  },
    // SQL AND DATABASE FUNDAMENTALS

  // BEGINNER (15)
  {
    id: 41, course: "SQL and Database Fundamentals", level: "Beginner",
    topic: "SQL Basics",
    question: "What does SQL stand for?",
    options: ["Structured Query Language", "Simple Query Language", "Standard Question Language", "System Query Logic"],
    answer: 0,
    explanation: "SQL stands for Structured Query Language and is used to manage relational databases."
  },
  {
    id: 42, course: "SQL and Database Fundamentals", level: "Beginner",
    topic: "SQL Basics",
    question: "Which SQL command retrieves data from a table?",
    options: ["GET", "SELECT", "FETCH TABLE", "OPEN"],
    answer: 1,
    explanation: "SELECT retrieves data from one or more database tables."
  },
  {
    id: 43, course: "SQL and Database Fundamentals", level: "Beginner",
    topic: "SQL Basics",
    question: "Which command adds a new row to a table?",
    options: ["UPDATE", "ALTER", "INSERT", "CREATE"],
    answer: 2,
    explanation: "INSERT INTO adds new records to a table."
  },
  {
    id: 44, course: "SQL and Database Fundamentals", level: "Beginner",
    topic: "SQL Basics",
    question: "Which SQL command modifies existing records?",
    options: ["CHANGE", "MODIFY", "ALTER", "UPDATE"],
    answer: 3,
    explanation: "UPDATE changes values in existing rows."
  },
  {
    id: 45, course: "SQL and Database Fundamentals", level: "Beginner",
    topic: "SQL Basics",
    question: "Which clause filters rows based on a condition?",
    options: ["WHERE", "ORDER BY", "GROUP BY", "SELECT"],
    answer: 0,
    explanation: "WHERE specifies the conditions that rows must satisfy."
  },
  {
    id: 46, course: "SQL and Database Fundamentals", level: "Beginner",
    topic: "SQL Basics",
    question: "Which command removes a table and its structure?",
    options: ["DELETE", "DROP", "REMOVE", "CLEAR"],
    answer: 1,
    explanation: "DROP TABLE removes the table definition and its data."
  },
  {
    id: 47, course: "SQL and Database Fundamentals", level: "Beginner",
    topic: "SQL Basics",
    question: "Which keyword removes duplicate rows from query results?",
    options: ["UNIQUE", "SINGLE", "DISTINCT", "DIFFERENT"],
    answer: 2,
    explanation: "DISTINCT returns only unique combinations of selected column values."
  },
  {
    id: 48, course: "SQL and Database Fundamentals", level: "Beginner",
    topic: "Database Concepts",
    question: "What is a database table?",
    options: ["A programming function", "A network protocol", "A file format only", "A collection of rows and columns"],
    answer: 3,
    explanation: "A relational table organizes data into rows and columns."
  },
  {
    id: 49, course: "SQL and Database Fundamentals", level: "Beginner",
    topic: "Database Keys",
    question: "What is the main purpose of a primary key?",
    options: ["Uniquely identify each row", "Sort all rows", "Encrypt table data", "Create duplicate records"],
    answer: 0,
    explanation: "A primary key uniquely identifies each row in a table."
  },
  {
    id: 50, course: "SQL and Database Fundamentals", level: "Beginner",
    topic: "Database Keys",
    question: "What does a foreign key do?",
    options: ["Deletes a database", "References a key in another or the same table", "Encrypts a column", "Sorts records"],
    answer: 1,
    explanation: "A foreign key establishes a relationship by referencing a candidate or primary key."
  },
  {
    id: 51, course: "SQL and Database Fundamentals", level: "Beginner",
    topic: "SQL Filtering",
    question: "Which operator checks whether a value falls within a range?",
    options: ["LIKE", "IN", "BETWEEN", "IS"],
    answer: 2,
    explanation: "BETWEEN checks whether a value lies within an inclusive range."
  },
  {
    id: 52, course: "SQL and Database Fundamentals", level: "Beginner",
    topic: "SQL Sorting",
    question: "Which clause sorts query results?",
    options: ["GROUP BY", "HAVING", "WHERE", "ORDER BY"],
    answer: 3,
    explanation: "ORDER BY sorts the result set by one or more columns."
  },
  {
    id: 53, course: "SQL and Database Fundamentals", level: "Beginner",
    topic: "SQL Functions",
    question: "Which aggregate function counts rows?",
    options: ["COUNT()", "SUM()", "AVG()", "MAX()"],
    answer: 0,
    explanation: "COUNT() returns the number of rows or non-NULL values, depending on its argument."
  },
  {
    id: 54, course: "SQL and Database Fundamentals", level: "Beginner",
    topic: "SQL Filtering",
    question: "Which condition correctly checks for NULL values?",
    options: ["= NULL", "IS NULL", "EQUALS NULL", "NULL = TRUE"],
    answer: 1,
    explanation: "SQL uses IS NULL to test for NULL values."
  },
  {
    id: 55, course: "SQL and Database Fundamentals", level: "Beginner",
    topic: "SQL Basics",
    question: "Which command creates a new table?",
    options: ["MAKE TABLE", "INSERT TABLE", "CREATE TABLE", "NEW TABLE"],
    answer: 2,
    explanation: "CREATE TABLE defines a new table and its columns."
  },

  // INTERMEDIATE (15)
  {
    id: 56, course: "SQL and Database Fundamentals", level: "Intermediate",
    topic: "SQL Joins",
    question: "Which JOIN returns only rows with matching values in both tables?",
    options: ["LEFT JOIN", "FULL OUTER JOIN", "CROSS JOIN", "INNER JOIN"],
    answer: 3,
    explanation: "INNER JOIN returns rows that satisfy the join condition in both tables."
  },
  {
    id: 57, course: "SQL and Database Fundamentals", level: "Intermediate",
    topic: "SQL Joins",
    question: "Which JOIN keeps all rows from the left table, even without a match?",
    options: ["LEFT JOIN", "INNER JOIN", "CROSS JOIN", "RIGHT JOIN"],
    answer: 0,
    explanation: "LEFT JOIN preserves every left-table row and fills unmatched right-side columns with NULL."
  },
  {
    id: 58, course: "SQL and Database Fundamentals", level: "Intermediate",
    topic: "SQL Aggregation",
    question: "Which clause filters groups after aggregation?",
    options: ["WHERE", "HAVING", "ORDER BY", "DISTINCT"],
    answer: 1,
    explanation: "HAVING filters grouped results, often using aggregate expressions."
  },
  {
    id: 59, course: "SQL and Database Fundamentals", level: "Intermediate",
    topic: "SQL Aggregation",
    question: "Which clause groups rows that share the same values?",
    options: ["ORDER BY", "HAVING", "GROUP BY", "PARTITION BY"],
    answer: 2,
    explanation: "GROUP BY combines rows with matching values into groups for aggregation."
  },
  {
    id: 60, course: "SQL and Database Fundamentals", level: "Intermediate",
    topic: "SQL Functions",
    question: "What does AVG(salary) calculate?",
    options: ["Total salary", "Highest salary", "Number of salaries", "Average of non-NULL salary values"],
    answer: 3,
    explanation: "AVG calculates the arithmetic mean of non-NULL values."
  },
  {
    id: 61, course: "SQL and Database Fundamentals", level: "Intermediate",
    topic: "Subqueries",
    question: "What is a subquery?",
    options: ["A query nested inside another SQL statement", "A database backup", "A table constraint", "A type of index"],
    answer: 0,
    explanation: "A subquery is a query embedded within another SQL statement."
  },
  {
    id: 62, course: "SQL and Database Fundamentals", level: "Intermediate",
    topic: "SQL Constraints",
    question: "Which constraint prevents NULL values in a column?",
    options: ["UNIQUE", "NOT NULL", "DEFAULT", "CHECK"],
    answer: 1,
    explanation: "NOT NULL requires every inserted row to have a non-NULL value in that column."
  },
  {
    id: 63, course: "SQL and Database Fundamentals", level: "Intermediate",
    topic: "SQL Constraints",
    question: "Which constraint ensures values in a column are unique?",
    options: ["CHECK", "DEFAULT", "UNIQUE", "FOREIGN KEY"],
    answer: 2,
    explanation: "UNIQUE prevents duplicate values in the constrained column or column combination."
  },
  {
    id: 64, course: "SQL and Database Fundamentals", level: "Intermediate",
    topic: "SQL Commands",
    question: "Which command removes selected rows while keeping the table structure?",
    options: ["DROP", "ALTER", "TRUNCATE", "DELETE"],
    answer: 3,
    explanation: "DELETE removes rows from a table while preserving its structure."
  },
  {
    id: 65, course: "SQL and Database Fundamentals", level: "Intermediate",
    topic: "SQL Commands",
    question: "Which command changes a table's structure?",
    options: ["ALTER TABLE", "UPDATE TABLE", "CHANGE ROW", "MODIFY DATABASE"],
    answer: 0,
    explanation: "ALTER TABLE adds, removes, or modifies columns and constraints."
  },
  {
    id: 66, course: "SQL and Database Fundamentals", level: "Intermediate",
    topic: "SQL Joins",
    question: "What does a CROSS JOIN produce?",
    options: ["Only matching rows", "The Cartesian product of both tables", "Only unmatched rows", "A grouped result"],
    answer: 1,
    explanation: "CROSS JOIN combines every row from one table with every row from the other."
  },
  {
    id: 67, course: "SQL and Database Fundamentals", level: "Intermediate",
    topic: "SQL Operators",
    question: "Which operator tests whether a value matches a pattern?",
    options: ["BETWEEN", "IN", "LIKE", "EXISTS"],
    answer: 2,
    explanation: "LIKE performs pattern matching using wildcard characters such as % and _."
  },
  {
    id: 68, course: "SQL and Database Fundamentals", level: "Intermediate",
    topic: "SQL Set Operations",
    question: "Which operator combines query results and removes duplicate rows?",
    options: ["JOIN", "UNION ALL", "INTERSECT", "UNION"],
    answer: 3,
    explanation: "UNION combines compatible result sets and removes duplicates."
  },
  {
    id: 69, course: "SQL and Database Fundamentals", level: "Intermediate",
    topic: "Database Normalization",
    question: "What is the main goal of database normalization?",
    options: ["Reduce redundancy and prevent data anomalies", "Increase duplicate data", "Remove all relationships", "Store every value in one column"],
    answer: 0,
    explanation: "Normalization organizes data to reduce redundancy and insertion, update, and deletion anomalies."
  },
  {
    id: 70, course: "SQL and Database Fundamentals", level: "Intermediate",
    topic: "Database Normalization",
    question: "Which normal form requires every non-key attribute to depend on the whole candidate key?",
    options: ["1NF", "2NF", "3NF", "4NF"],
    answer: 1,
    explanation: "Second Normal Form eliminates partial dependencies of non-key attributes on candidate keys."
  },

  // ADVANCED (10)
  {
    id: 71, course: "SQL and Database Fundamentals", level: "Advanced",
    topic: "Window Functions",
    question: "Which SQL function assigns a unique sequential rank to rows within a partition?",
    options: ["RANK()", "DENSE_RANK()", "ROW_NUMBER()", "NTILE()"],
    answer: 2,
    explanation: "ROW_NUMBER() assigns a distinct sequential number to each row within its window partition."
  },
  {
    id: 72, course: "SQL and Database Fundamentals", level: "Advanced",
    topic: "Window Functions",
    question: "What is the key difference between RANK() and DENSE_RANK()?",
    options: ["RANK sorts ascending only", "DENSE_RANK removes NULLs", "RANK works only with integers", "RANK leaves gaps after ties; DENSE_RANK does not"],
    answer: 3,
    explanation: "RANK assigns the same rank to ties and skips subsequent rank numbers; DENSE_RANK does not skip them."
  },
  {
    id: 73, course: "SQL and Database Fundamentals", level: "Advanced",
    topic: "Transactions",
    question: "Which ACID property ensures a transaction is completed entirely or not at all?",
    options: ["Atomicity", "Consistency", "Isolation", "Durability"],
    answer: 0,
    explanation: "Atomicity ensures all operations in a transaction succeed together or are rolled back."
  },
  {
    id: 74, course: "SQL and Database Fundamentals", level: "Advanced",
    topic: "Transactions",
    question: "Which SQL command permanently saves a transaction's changes?",
    options: ["ROLLBACK", "COMMIT", "SAVEPOINT", "GRANT"],
    answer: 1,
    explanation: "COMMIT makes the current transaction's changes permanent."
  },
  {
    id: 75, course: "SQL and Database Fundamentals", level: "Advanced",
    topic: "Database Indexing",
    question: "What is a common purpose of a database index?",
    options: ["Guarantee every query is faster", "Replace table constraints", "Speed up data retrieval for suitable queries", "Automatically remove duplicate rows"],
    answer: 2,
    explanation: "Indexes can improve lookup and sorting performance, though they add storage and write overhead."
  },
  {
    id: 76, course: "SQL and Database Fundamentals", level: "Advanced",
    topic: "Transactions",
    question: "Which ACID property protects transactions from interfering with one another?",
    options: ["Atomicity", "Durability", "Consistency", "Isolation"],
    answer: 3,
    explanation: "Isolation controls how concurrent transactions interact and what intermediate states they can observe."
  },
  {
    id: 77, course: "SQL and Database Fundamentals", level: "Advanced",
    topic: "Database Design",
    question: "What is a deadlock in a database?",
    options: ["Two or more transactions wait indefinitely for resources held by each other", "A table with no rows", "A failed SELECT statement", "An index with duplicate entries"],
    answer: 0,
    explanation: "A deadlock occurs when transactions form a cycle of resource waits, preventing progress."
  },
  {
    id: 78, course: "SQL and Database Fundamentals", level: "Advanced",
    topic: "Query Optimization",
    question: "What is the main purpose of an SQL execution plan?",
    options: ["Display table contents", "Show how the database intends to execute a query", "Create database backups", "List all user permissions"],
    answer: 1,
    explanation: "An execution plan shows operations such as scans, joins, and index usage chosen by the query optimizer."
  },
  {
    id: 79, course: "SQL and Database Fundamentals", level: "Advanced",
    topic: "Database Normalization",
    question: "Which normal form is specifically concerned with multivalued dependencies?",
    options: ["1NF", "2NF", "4NF", "3NF"],
    answer: 2,
    explanation: "Fourth Normal Form addresses non-trivial multivalued dependencies."
  },
  {
    id: 80, course: "SQL and Database Fundamentals", level: "Advanced",
    topic: "Transactions",
    question: "Which ACID property ensures committed data survives a system failure?",
    options: ["Isolation", "Atomicity", "Consistency", "Durability"],
    answer: 3,
    explanation: "Durability ensures committed transaction results persist even after a crash or restart."
  },

  {
    id: 81, course: "Statistics for Data Science", level: "Beginner",
    topic: "Mean",
    question: "What is the mean of 2, 4, 6, and 8?",
    options: ["4", "5", "6", "8"], answer: 1,
    explanation: "Mean = (2 + 4 + 6 + 8) / 4 = 5."
  },
  {
    id: 82, course: "Statistics for Data Science", level: "Beginner",
    topic: "Median",
    question: "What is the median of 3, 5, 7, 9, and 11?",
    options: ["5", "7", "9", "11"], answer: 1,
    explanation: "Median is the middle value after sorting. It is 7."
  },
  {
    id: 83, course: "Statistics for Data Science", level: "Beginner",
    topic: "Mode",
    question: "Find the mode of 2, 3, 3, 4, 5.",
    options: ["2", "3", "4", "5"], answer: 1,
    explanation: "Mode is the most frequently occurring value. Here, 3 appears twice."
  },
  {
    id: 84, course: "Statistics for Data Science", level: "Beginner",
    topic: "Range",
    question: "What is the range of 10, 20, 30, and 50?",
    options: ["30", "35", "40", "50"], answer: 2,
    explanation: "Range = Maximum - Minimum = 50 - 10 = 40."
  },
  {
    id: 85, course: "Statistics for Data Science", level: "Beginner",
    topic: "Population",
    question: "What does population mean in statistics?",
    options: ["A small sample", "The entire group being studied", "Only selected observations", "A random variable"], answer: 1,
    explanation: "Population refers to the complete group of individuals or observations of interest."
  },
  {
    id: 86, course: "Statistics for Data Science", level: "Beginner",
    topic: "Sample",
    question: "What is a sample in statistics?",
    options: ["The entire population", "A subset of the population", "A data error", "A probability value"], answer: 1,
    explanation: "A sample is a subset selected from a population for analysis."
  },
  {
    id: 87, course: "Statistics for Data Science", level: "Beginner",
    topic: "Probability",
    question: "What is the probability of getting heads in a fair coin toss?",
    options: ["0", "0.25", "0.5", "1"], answer: 2,
    explanation: "A fair coin has two equally likely outcomes, so probability is 1/2."
  },
  {
    id: 88, course: "Statistics for Data Science", level: "Beginner",
    topic: "Data Types",
    question: "Which is an example of categorical data?",
    options: ["Height in cm", "Age in years", "Blood group", "Monthly income"], answer: 2,
    explanation: "Blood group represents categories such as A, B, AB, and O."
  },
  {
    id: 89, course: "Statistics for Data Science", level: "Beginner",
    topic: "Variance",
    question: "What does variance measure?",
    options: ["Central value", "Data spread around the mean", "Most frequent value", "Sample size"], answer: 1,
    explanation: "Variance measures the average squared deviation from the mean."
  },
  {
    id: 90, course: "Statistics for Data Science", level: "Beginner",
    topic: "Standard Deviation",
    question: "What is the relationship between standard deviation and variance?",
    options: ["SD is variance squared", "SD is the square root of variance", "SD is twice variance", "They are always equal"], answer: 1,
    explanation: "Standard deviation is the positive square root of variance."
  },
  {
    id: 91, course: "Statistics for Data Science", level: "Beginner",
    topic: "Outliers",
    question: "What is an outlier?",
    options: ["A repeated value", "An unusually distant observation", "The mean value", "A missing column"], answer: 1,
    explanation: "An outlier is an observation that differs substantially from the rest of the data."
  },
  {
    id: 92, course: "Statistics for Data Science", level: "Beginner",
    topic: "Correlation",
    question: "What does a correlation coefficient of +1 indicate?",
    options: ["Perfect positive linear relationship", "Perfect negative relationship", "No linear relationship", "Zero variance"], answer: 0,
    explanation: "A correlation of +1 indicates a perfect positive linear association."
  },
  {
    id: 93, course: "Statistics for Data Science", level: "Beginner",
    topic: "Normal Distribution",
    question: "Which shape is associated with a normal distribution?",
    options: ["Uniform rectangle", "Bell-shaped curve", "Right triangle", "U-shaped curve"], answer: 1,
    explanation: "The normal distribution is symmetric and bell-shaped."
  },
  {
    id: 94, course: "Statistics for Data Science", level: "Beginner",
    topic: "Quartiles",
    question: "What does the first quartile (Q1) represent?",
    options: ["25th percentile", "50th percentile", "75th percentile", "100th percentile"], answer: 0,
    explanation: "Q1 is the 25th percentile, below which approximately 25% of observations lie."
  },
  {
    id: 95, course: "Statistics for Data Science", level: "Beginner",
    topic: "Descriptive Statistics",
    question: "Which measure describes the center of a dataset?",
    options: ["Mean", "Range", "Variance", "Standard deviation"], answer: 0,
    explanation: "Mean is a measure of central tendency."
  },

  {
    id: 96, course: "Statistics for Data Science", level: "Intermediate",
    topic: "Conditional Probability",
    question: "What does P(A|B) represent?",
    options: ["Probability of A and B", "Probability of A given B", "Probability of neither A nor B", "Probability of B given A"], answer: 1,
    explanation: "P(A|B) is the conditional probability of A occurring when B is known to have occurred."
  },
  {
    id: 97, course: "Statistics for Data Science", level: "Intermediate",
    topic: "Bayes Theorem",
    question: "Which theorem updates probability using new evidence?",
    options: ["Central Limit Theorem", "Bayes' Theorem", "Pythagorean Theorem", "Law of Large Numbers"], answer: 1,
    explanation: "Bayes' Theorem updates prior probabilities using observed evidence."
  },
  {
    id: 98, course: "Statistics for Data Science", level: "Intermediate",
    topic: "Hypothesis Testing",
    question: "What is the null hypothesis usually represented by?",
    options: ["H0", "H1", "R2", "SD"], answer: 0,
    explanation: "H0 represents the null hypothesis, often describing no effect or no difference."
  },
  {
    id: 99, course: "Statistics for Data Science", level: "Intermediate",
    topic: "P-value",
    question: "What does a p-value represent?",
    options: ["Probability that H0 is true", "Probability of data at least as extreme as observed, assuming H0", "Probability that H1 is true", "The sample mean"], answer: 1,
    explanation: "The p-value measures how unusual the observed result would be under the null hypothesis."
  },
  {
    id: 100, course: "Statistics for Data Science", level: "Intermediate",
    topic: "Significance Level",
    question: "If alpha = 0.05, what is the significance level?",
    options: ["1%", "5%", "10%", "50%"], answer: 1,
    explanation: "Alpha of 0.05 corresponds to a 5% significance level."
  },
  {
    id: 101, course: "Statistics for Data Science", level: "Intermediate",
    topic: "Type I Error",
    question: "What is a Type I error?",
    options: ["Failing to reject a false null hypothesis", "Rejecting a true null hypothesis", "Using a small sample", "Accepting every alternative hypothesis"], answer: 1,
    explanation: "A Type I error occurs when a true null hypothesis is incorrectly rejected."
  },
  {
    id: 102, course: "Statistics for Data Science", level: "Intermediate",
    topic: "Type II Error",
    question: "What is a Type II error?",
    options: ["Rejecting a true null hypothesis", "Failing to reject a false null hypothesis", "Choosing the wrong sample size", "Calculating the mean incorrectly"], answer: 1,
    explanation: "A Type II error occurs when a false null hypothesis is not rejected."
  },
  {
    id: 103, course: "Statistics for Data Science", level: "Intermediate",
    topic: "Central Limit Theorem",
    question: "What does the Central Limit Theorem describe?",
    options: ["The sampling distribution of the sample mean approaches normality under suitable conditions", "Every population is normally distributed", "All samples have identical values", "The population variance is always zero"], answer: 0,
    explanation: "Under suitable conditions, the sampling distribution of the sample mean approaches a normal distribution as sample size increases."
  },
  {
    id: 104, course: "Statistics for Data Science", level: "Intermediate",
    topic: "Confidence Interval",
    question: "What does a 95% confidence level mean in repeated sampling?",
    options: ["95% of observations are identical", "About 95% of intervals constructed by the method contain the true parameter", "The parameter changes 95% of the time", "The sample mean is always correct"], answer: 1,
    explanation: "A 95% confidence procedure captures the true parameter in approximately 95% of repeated samples."
  },
  {
    id: 105, course: "Statistics for Data Science", level: "Intermediate",
    topic: "Z-score",
    question: "A value has a z-score of 2. What does this indicate?",
    options: ["Two units below the mean", "Two standard deviations above the mean", "Twice the variance", "Equal to the median"], answer: 1,
    explanation: "A z-score of 2 means the observation is two standard deviations above the mean."
  },
  {
    id: 106, course: "Statistics for Data Science", level: "Intermediate",
    topic: "Covariance",
    question: "What does positive covariance generally indicate?",
    options: ["Variables tend to move in the same direction", "Variables always move in opposite directions", "Variables are independent", "Both variables have zero variance"], answer: 0,
    explanation: "Positive covariance indicates that variables tend to be above or below their means together."
  },
  {
    id: 107, course: "Statistics for Data Science", level: "Intermediate",
    topic: "Sampling",
    question: "Which sampling method gives every population member an equal chance of selection?",
    options: ["Convenience sampling", "Simple random sampling", "Judgment sampling", "Quota sampling"], answer: 1,
    explanation: "Simple random sampling gives each population member an equal selection probability."
  },
  {
    id: 108, course: "Statistics for Data Science", level: "Intermediate",
    topic: "Correlation",
    question: "If the correlation coefficient is -0.9, what does it indicate?",
    options: ["Strong negative linear association", "Weak positive association", "No association", "Perfect positive association"], answer: 0,
    explanation: "A value close to -1 indicates a strong negative linear relationship."
  },
  {
    id: 109, course: "Statistics for Data Science", level: "Intermediate",
    topic: "Chi-square Test",
    question: "A chi-square test of independence is commonly used for which data?",
    options: ["Two categorical variables", "Two continuous variables only", "Time-series trends only", "Normally distributed residuals only"], answer: 0,
    explanation: "The chi-square test of independence assesses association between categorical variables."
  },
  {
    id: 110, course: "Statistics for Data Science", level: "Intermediate",
    topic: "T-test",
    question: "Which test is commonly used to compare the means of two independent groups when assumptions are suitable?",
    options: ["Independent samples t-test", "Chi-square goodness-of-fit test", "One-sample proportion test", "Spearman rank correlation"], answer: 0,
    explanation: "An independent samples t-test compares the means of two independent groups."
  },

  {
    id: 111, course: "Statistics for Data Science", level: "Advanced",
    topic: "Regression",
    question: "In simple linear regression, what does the slope represent?",
    options: ["Expected change in response for a one-unit increase in predictor", "The sample size", "The residual variance only", "The correlation coefficient squared"], answer: 0,
    explanation: "The slope estimates the change in the expected response for a one-unit increase in the predictor."
  },
  {
    id: 112, course: "Statistics for Data Science", level: "Advanced",
    topic: "R-squared",
    question: "What does R-squared measure in a regression model?",
    options: ["Proportion of response variance explained by the model", "Probability that the model is correct", "Number of predictors", "Mean absolute error"], answer: 0,
    explanation: "R-squared measures the proportion of variation in the response explained by the fitted model."
  },
  {
    id: 113, course: "Statistics for Data Science", level: "Advanced",
    topic: "Multicollinearity",
    question: "What is multicollinearity in multiple regression?",
    options: ["Strong correlation among predictors", "Correlation between response and residuals only", "A normally distributed response", "A lack of observations"], answer: 0,
    explanation: "Multicollinearity occurs when two or more predictors are strongly linearly related."
  },
  {
    id: 114, course: "Statistics for Data Science", level: "Advanced",
    topic: "Regularization",
    question: "What is the main effect of L1 regularization?",
    options: ["Can drive some coefficients exactly to zero", "Always increases every coefficient", "Removes the response variable", "Guarantees perfect prediction"], answer: 0,
    explanation: "L1 regularization can produce sparse models by setting some coefficients to zero."
  },
  {
    id: 115, course: "Statistics for Data Science", level: "Advanced",
    topic: "Regularization",
    question: "Which penalty is used in Ridge Regression?",
    options: ["L1 penalty", "L2 penalty", "No penalty", "Absolute prediction error only"], answer: 1,
    explanation: "Ridge regression adds an L2 penalty based on squared coefficient values."
  },
  {
    id: 116, course: "Statistics for Data Science", level: "Advanced",
    topic: "ANOVA",
    question: "What is the primary purpose of one-way ANOVA?",
    options: ["Compare means across three or more independent groups", "Compare two categorical proportions only", "Measure correlation between ranks", "Estimate a median from one sample"], answer: 0,
    explanation: "One-way ANOVA tests whether there is evidence that at least one group mean differs among three or more groups."
  },
  {
    id: 117, course: "Statistics for Data Science", level: "Advanced",
    topic: "Bootstrap",
    question: "What is the bootstrap method?",
    options: ["Repeatedly resampling observations with replacement", "Removing all duplicate observations", "Sorting data into categories", "Replacing missing values with zero"], answer: 0,
    explanation: "Bootstrap estimates sampling uncertainty by repeatedly sampling from observed data with replacement."
  },
  {
    id: 118, course: "Statistics for Data Science", level: "Advanced",
    topic: "Maximum Likelihood",
    question: "What does maximum likelihood estimation aim to do?",
    options: ["Find parameter values that maximize the likelihood of observed data", "Minimize the number of observations", "Always maximize the sample mean", "Remove all model assumptions"], answer: 0,
    explanation: "Maximum likelihood estimation selects parameters that make the observed data most likely under the model."
  },
  {
    id: 119, course: "Statistics for Data Science", level: "Advanced",
    topic: "Non-parametric Tests",
    question: "Which test is a non-parametric alternative to the independent samples t-test?",
    options: ["Mann–Whitney U test", "Paired t-test", "One-way ANOVA", "Pearson correlation test"], answer: 0,
    explanation: "The Mann–Whitney U test compares independent groups using ranks and does not require normality in the same way as the t-test."
  },
  {
    id: 120, course: "Statistics for Data Science", level: "Advanced",
    topic: "Model Diagnostics",
    question: "What pattern in a residual-versus-fitted plot may indicate heteroscedasticity?",
    options: ["A funnel-shaped spread of residuals", "A perfectly constant spread", "All residuals equal to zero", "A horizontal fitted-value axis"], answer: 0,
    explanation: "A funnel-shaped pattern suggests that residual variance changes with fitted values."
  },

  {
    id: 121, course: "Data Analysis with Pandas", level: "Beginner",
    topic: "Introduction to Pandas",
    question: "What is Pandas mainly used for in Python?",
    options: ["Web development", "Data manipulation and analysis", "Game development", "Operating systems"], answer: 1,
    explanation: "Pandas provides powerful data structures and tools for data cleaning, manipulation, and analysis."
  },
  {
    id: 122, course: "Data Analysis with Pandas", level: "Beginner",
    topic: "Importing Pandas",
    question: "Which statement is commonly used to import Pandas?",
    options: ["import pandas as pd", "include pandas as pd", "using pandas", "import pd from pandas"], answer: 0,
    explanation: "The conventional import statement is import pandas as pd."
  },
  {
    id: 123, course: "Data Analysis with Pandas", level: "Beginner",
    topic: "Series",
    question: "What is a Pandas Series?",
    options: ["A two-dimensional table", "A one-dimensional labeled array", "A database server", "A Python loop"], answer: 1,
    explanation: "A Series is a one-dimensional labeled data structure."
  },
  {
    id: 124, course: "Data Analysis with Pandas", level: "Beginner",
    topic: "DataFrame",
    question: "What is a Pandas DataFrame?",
    options: ["A two-dimensional labeled data structure", "A single integer", "A Python function", "A text file format"], answer: 0,
    explanation: "A DataFrame stores tabular data in rows and columns."
  },
  {
    id: 125, course: "Data Analysis with Pandas", level: "Beginner",
    topic: "Creating DataFrame",
    question: "Which function can create a DataFrame from a dictionary?",
    options: ["pd.Series()", "pd.DataFrame()", "pd.Array()", "pd.Dictionary()"], answer: 1,
    explanation: "pd.DataFrame() creates a DataFrame from dictionaries and other supported data structures."
  },
  {
    id: 126, course: "Data Analysis with Pandas", level: "Beginner",
    topic: "Reading CSV",
    question: "Which function reads a CSV file into a DataFrame?",
    options: ["pd.read_csv()", "pd.open_csv()", "pd.load_excel()", "pd.csv_read()"], answer: 0,
    explanation: "pd.read_csv() loads comma-separated data into a DataFrame."
  },
  {
    id: 127, course: "Data Analysis with Pandas", level: "Beginner",
    topic: "Inspecting Data",
    question: "Which method displays the first five rows by default?",
    options: ["tail()", "head()", "describe()", "info()"], answer: 1,
    explanation: "head() displays the first five rows unless another number is provided."
  },
  {
    id: 128, course: "Data Analysis with Pandas", level: "Beginner",
    topic: "Inspecting Data",
    question: "Which method displays the last five rows by default?",
    options: ["head()", "info()", "tail()", "shape()"], answer: 2,
    explanation: "tail() displays the last five rows by default."
  },
  {
    id: 129, course: "Data Analysis with Pandas", level: "Beginner",
    topic: "DataFrame Shape",
    question: "What does df.shape return?",
    options: ["Column names only", "Number of rows and columns", "Only missing values", "Data types only"], answer: 1,
    explanation: "shape returns a tuple containing the number of rows and columns."
  },
  {
    id: 130, course: "Data Analysis with Pandas", level: "Beginner",
    topic: "DataFrame Information",
    question: "Which method provides column names, data types, and non-null counts?",
    options: ["info()", "head()", "sort_values()", "drop()"], answer: 0,
    explanation: "info() provides a concise summary of a DataFrame."
  },
  {
    id: 131, course: "Data Analysis with Pandas", level: "Beginner",
    topic: "Selecting Columns",
    question: "How do you select a column named Age from df?",
    options: ["df(Age)", "df['Age']", "df{Age}", "df->Age"], answer: 1,
    explanation: "Square bracket notation with the column name selects a DataFrame column."
  },
  {
    id: 132, course: "Data Analysis with Pandas", level: "Beginner",
    topic: "Selecting Rows",
    question: "Which accessor selects rows and columns by integer position?",
    options: ["loc", "iloc", "index", "columns"], answer: 1,
    explanation: "iloc performs integer-position-based selection."
  },
  {
    id: 133, course: "Data Analysis with Pandas", level: "Beginner",
    topic: "Label Selection",
    question: "Which accessor selects data using row and column labels?",
    options: ["iloc", "loc", "shape", "values"], answer: 1,
    explanation: "loc performs label-based selection."
  },
  {
    id: 134, course: "Data Analysis with Pandas", level: "Beginner",
    topic: "Missing Values",
    question: "Which method identifies missing values in a DataFrame?",
    options: ["isnull()", "sort_values()", "groupby()", "rename()"], answer: 0,
    explanation: "isnull() returns True for missing values and False for non-missing values."
  },
  {
    id: 135, course: "Data Analysis with Pandas", level: "Beginner",
    topic: "Missing Values",
    question: "Which method removes rows containing missing values by default?",
    options: ["fillna()", "dropna()", "replace()", "duplicated()"], answer: 1,
    explanation: "dropna() removes rows with missing values by default."
  },

  {
    id: 136, course: "Data Analysis with Pandas", level: "Intermediate",
    topic: "Handling Missing Values",
    question: "Which method can replace missing values with a specified value?",
    options: ["dropna()", "fillna()", "reset_index()", "unique()"], answer: 1,
    explanation: "fillna() replaces missing values with a specified value or strategy."
  },
  {
    id: 137, course: "Data Analysis with Pandas", level: "Intermediate",
    topic: "Filtering Data",
    question: "How can you select rows where Age is greater than 25?",
    options: ["df[df['Age'] > 25]", "df['Age' > 25]", "df.filter(Age > 25)", "df.select(Age, 25)"], answer: 0,
    explanation: "Boolean indexing selects rows where the condition evaluates to True."
  },
  {
    id: 138, course: "Data Analysis with Pandas", level: "Intermediate",
    topic: "Sorting Data",
    question: "Which method sorts a DataFrame by a column?",
    options: ["sort_index()", "sort_values()", "order_rows()", "arrange_columns()"], answer: 1,
    explanation: "sort_values() sorts rows using values in one or more columns."
  },
  {
    id: 139, course: "Data Analysis with Pandas", level: "Intermediate",
    topic: "Sorting Data",
    question: "How do you sort df by Salary in descending order?",
    options: ["df.sort_values('Salary')", "df.sort_values('Salary', ascending=False)", "df.sort('Salary', reverse=True)", "df.order_by('Salary')"], answer: 1,
    explanation: "ascending=False sorts values from highest to lowest."
  },
  {
    id: 140, course: "Data Analysis with Pandas", level: "Intermediate",
    topic: "GroupBy",
    question: "What is the main purpose of groupby()?",
    options: ["Delete columns", "Group data for aggregation and analysis", "Convert data into images", "Rename the index"], answer: 1,
    explanation: "groupby() splits data into groups so operations can be applied to each group."
  },
  {
    id: 141, course: "Data Analysis with Pandas", level: "Intermediate",
    topic: "Aggregation",
    question: "Which method calculates the average of numeric values?",
    options: ["sum()", "mean()", "count()", "unique()"], answer: 1,
    explanation: "mean() calculates the arithmetic average of numeric values."
  },
  {
    id: 142, course: "Data Analysis with Pandas", level: "Intermediate",
    topic: "Aggregation",
    question: "Which method calculates the total of numeric values?",
    options: ["sum()", "median()", "mode()", "nunique()"], answer: 0,
    explanation: "sum() calculates the total of numeric values."
  },
  {
    id: 143, course: "Data Analysis with Pandas", level: "Intermediate",
    topic: "Duplicate Values",
    question: "Which method identifies duplicate rows?",
    options: ["dropna()", "duplicated()", "isnull()", "describe()"], answer: 1,
    explanation: "duplicated() returns a Boolean Series indicating duplicate rows."
  },
  {
    id: 144, course: "Data Analysis with Pandas", level: "Intermediate",
    topic: "Removing Duplicates",
    question: "Which method removes duplicate rows?",
    options: ["drop_duplicates()", "remove_nulls()", "delete_index()", "unique_rows()"], answer: 0,
    explanation: "drop_duplicates() removes duplicate rows from a DataFrame."
  },
  {
    id: 145, course: "Data Analysis with Pandas", level: "Intermediate",
    topic: "Renaming Columns",
    question: "Which method renames DataFrame columns?",
    options: ["rename()", "change_name()", "replace_index()", "modify_shape()"], answer: 0,
    explanation: "rename() can rename columns by passing a mapping through the columns parameter."
  },
  {
    id: 146, course: "Data Analysis with Pandas", level: "Intermediate",
    topic: "Combining Data",
    question: "Which function combines DataFrames using database-style joins?",
    options: ["pd.concat()", "pd.merge()", "pd.read_csv()", "pd.pivot()"], answer: 1,
    explanation: "pd.merge() combines DataFrames using common columns or indexes."
  },
  {
    id: 147, course: "Data Analysis with Pandas", level: "Intermediate",
    topic: "Concatenation",
    question: "Which function stacks DataFrames along an axis?",
    options: ["pd.merge()", "pd.concat()", "pd.cut()", "pd.to_numeric()"], answer: 1,
    explanation: "pd.concat() concatenates pandas objects along rows or columns."
  },
  {
    id: 148, course: "Data Analysis with Pandas", level: "Intermediate",
    topic: "Value Counts",
    question: "What does value_counts() return for a Series?",
    options: ["Frequency of each unique value", "Only the maximum value", "Column data types", "Missing rows only"], answer: 0,
    explanation: "value_counts() counts how often each unique value occurs."
  },
  {
    id: 149, course: "Data Analysis with Pandas", level: "Intermediate",
    topic: "Indexing",
    question: "Which method resets a DataFrame index to the default integer index?",
    options: ["set_index()", "reset_index()", "reindex_like()", "rename_axis()"], answer: 1,
    explanation: "reset_index() resets the index and can move the old index into a column."
  },
  {
    id: 150, course: "Data Analysis with Pandas", level: "Intermediate",
    topic: "Descriptive Statistics",
    question: "Which method gives count, mean, standard deviation, and quartiles?",
    options: ["info()", "describe()", "head()", "memory_usage()"], answer: 1,
    explanation: "describe() generates descriptive statistics for columns."
  },

  {
    id: 151, course: "Data Analysis with Pandas", level: "Advanced",
    topic: "Pivot Tables",
    question: "Which function creates a spreadsheet-style pivot table?",
    options: ["pd.pivot_table()", "pd.read_table()", "pd.stack_rows()", "pd.transpose_table()"], answer: 0,
    explanation: "pivot_table() summarizes data using index, columns, and aggregation functions."
  },
  {
    id: 152, course: "Data Analysis with Pandas", level: "Advanced",
    topic: "Reshaping Data",
    question: "What does melt() do in Pandas?",
    options: ["Converts wide-format data into long-format data", "Deletes missing rows", "Sorts values alphabetically", "Converts strings to dates"], answer: 0,
    explanation: "melt() unpivots a DataFrame from wide format to long format."
  },
  {
    id: 153, course: "Data Analysis with Pandas", level: "Advanced",
    topic: "Reshaping Data",
    question: "What does pivot() generally do?",
    options: ["Reshapes long-format data into a wider format", "Removes all duplicate values", "Calculates correlation only", "Reads JSON files"], answer: 0,
    explanation: "pivot() reshapes data by using unique values from a column as new columns."
  },
  {
    id: 154, course: "Data Analysis with Pandas", level: "Advanced",
    topic: "MultiIndex",
    question: "What is a MultiIndex in Pandas?",
    options: ["An index with multiple levels", "A DataFrame with no columns", "A missing-value marker", "A sorting algorithm"], answer: 0,
    explanation: "MultiIndex supports hierarchical indexing with multiple levels."
  },
  {
    id: 155, course: "Data Analysis with Pandas", level: "Advanced",
    topic: "Apply Function",
    question: "What is the purpose of DataFrame.apply()?",
    options: ["Apply a function along an axis", "Only remove duplicate rows", "Only read CSV files", "Change the Python version"], answer: 0,
    explanation: "apply() applies a function along rows or columns depending on the axis."
  },
  {
    id: 156, course: "Data Analysis with Pandas", level: "Advanced",
    topic: "Vectorization",
    question: "Why are vectorized operations generally preferred over Python loops in Pandas?",
    options: ["They often execute faster and use optimized array operations", "They always reduce data size to zero", "They prevent every possible error", "They automatically remove outliers"], answer: 0,
    explanation: "Vectorized operations use optimized underlying implementations and often improve performance."
  },
  {
    id: 157, course: "Data Analysis with Pandas", level: "Advanced",
    topic: "Time Series",
    question: "Which function converts a column to Pandas datetime values?",
    options: ["pd.to_datetime()", "pd.to_numeric()", "pd.to_string()", "pd.to_category()"], answer: 0,
    explanation: "pd.to_datetime() converts supported values into datetime objects."
  },
  {
    id: 158, course: "Data Analysis with Pandas", level: "Advanced",
    topic: "Resampling",
    question: "What is resample() commonly used for?",
    options: ["Changing the frequency of time-series data", "Removing all string columns", "Renaming DataFrames", "Creating random samples only"], answer: 0,
    explanation: "resample() groups time-series observations into different time frequencies."
  },
  {
    id: 159, course: "Data Analysis with Pandas", level: "Advanced",
    topic: "Categorical Data",
    question: "What is a benefit of using the category data type?",
    options: ["It can reduce memory usage for repeated values", "It guarantees every value is unique", "It converts all numbers into dates", "It removes the DataFrame index"], answer: 0,
    explanation: "Categorical data can save memory when a column contains a limited set of repeated values."
  },
  {
    id: 160, course: "Data Analysis with Pandas", level: "Advanced",
    topic: "Performance Optimization",
    question: "Which approach can help improve performance when processing large DataFrames?",
    options: ["Load only required columns and use suitable data types", "Convert every column to Python objects", "Create unnecessary copies repeatedly", "Use row-wise loops for every operation"], answer: 0,
    explanation: "Selecting necessary columns and using efficient data types can reduce memory use and processing time."
  },

  {
    id: 161, course: "Machine Learning Foundations", level: "Beginner",
    topic: "Introduction to Machine Learning",
    question: "What is the main goal of machine learning?",
    options: ["To manually write every rule", "To learn patterns from data", "To replace all databases", "To design web pages"], answer: 1,
    explanation: "Machine learning enables systems to learn patterns from data and make predictions or decisions."
  },
  {
    id: 162, course: "Machine Learning Foundations", level: "Beginner",
    topic: "Supervised Learning",
    question: "What type of data is used in supervised learning?",
    options: ["Labeled data", "Only unlabeled data", "Random noise", "No training data"], answer: 0,
    explanation: "Supervised learning uses labeled examples containing inputs and their known target outputs."
  },
  {
    id: 163, course: "Machine Learning Foundations", level: "Beginner",
    topic: "Unsupervised Learning",
    question: "What is the main purpose of unsupervised learning?",
    options: ["Predict known labels", "Discover patterns in unlabeled data", "Manually label every record", "Calculate only accuracy"], answer: 1,
    explanation: "Unsupervised learning finds structures or patterns in data without target labels."
  },
  {
    id: 164, course: "Machine Learning Foundations", level: "Beginner",
    topic: "Classification",
    question: "Which is an example of a classification task?",
    options: ["Predicting house prices", "Predicting tomorrow's temperature", "Classifying emails as spam or not spam", "Estimating monthly revenue"], answer: 2,
    explanation: "Classification predicts a discrete category or class."
  },
  {
    id: 165, course: "Machine Learning Foundations", level: "Beginner",
    topic: "Regression",
    question: "Which task is an example of regression?",
    options: ["Detecting spam emails", "Predicting house prices", "Recognizing animal categories", "Classifying customer reviews"], answer: 1,
    explanation: "Regression predicts continuous numerical values such as house prices."
  },
  {
    id: 166, course: "Machine Learning Foundations", level: "Beginner",
    topic: "Features and Labels",
    question: "In supervised learning, what is a feature?",
    options: ["An input variable used for prediction", "The final model accuracy", "The predicted error only", "A test result"], answer: 0,
    explanation: "Features are input variables that help a model predict the target."
  },
  {
    id: 167, course: "Machine Learning Foundations", level: "Beginner",
    topic: "Training Data",
    question: "What is the purpose of training data?",
    options: ["To evaluate only the final model", "To teach the model patterns", "To store application passwords", "To remove all features"], answer: 1,
    explanation: "Training data is used by the learning algorithm to fit model parameters."
  },
  {
    id: 168, course: "Machine Learning Foundations", level: "Beginner",
    topic: "Testing Data",
    question: "Why is test data used?",
    options: ["To train the model repeatedly", "To evaluate performance on unseen data", "To select database tables", "To create labels automatically"], answer: 1,
    explanation: "Test data estimates how well a trained model performs on unseen examples."
  },
  {
    id: 169, course: "Machine Learning Foundations", level: "Beginner",
    topic: "Model Training",
    question: "What is a machine learning model?",
    options: ["A learned mathematical representation of patterns in data", "A type of operating system", "A spreadsheet only", "A data entry form"], answer: 0,
    explanation: "A model represents learned relationships that can be used to make predictions."
  },
  {
    id: 170, course: "Machine Learning Foundations", level: "Beginner",
    topic: "Overfitting",
    question: "What is overfitting?",
    options: ["The model performs well on training data but poorly on unseen data", "The model has no parameters", "The model always predicts the average", "The model uses no training data"], answer: 0,
    explanation: "Overfitting occurs when a model learns training-specific details and fails to generalize."
  },
  {
    id: 171, course: "Machine Learning Foundations", level: "Beginner",
    topic: "Underfitting",
    question: "What is underfitting?",
    options: ["A model that memorizes training examples", "A model that is too simple to capture important patterns", "A model with perfect test accuracy", "A model trained on too many labels"], answer: 1,
    explanation: "Underfitting happens when a model cannot capture the underlying patterns in the data."
  },
  {
    id: 172, course: "Machine Learning Foundations", level: "Beginner",
    topic: "Decision Trees",
    question: "Which structure does a decision tree use to make predictions?",
    options: ["A sequence of decision rules and branches", "A collection of database tables", "A single random number", "A neural network layer only"], answer: 0,
    explanation: "Decision trees make predictions by following feature-based splits from the root to a leaf."
  },
  {
    id: 173, course: "Machine Learning Foundations", level: "Beginner",
    topic: "K-Nearest Neighbors",
    question: "What does K represent in K-Nearest Neighbors?",
    options: ["Number of features", "Number of nearest neighbors considered", "Number of datasets", "Number of output classes only"], answer: 1,
    explanation: "K specifies how many nearby training observations are considered when making a prediction."
  },
  {
    id: 174, course: "Machine Learning Foundations", level: "Beginner",
    topic: "Clustering",
    question: "Which algorithm is commonly used for clustering?",
    options: ["Linear Regression", "K-Means", "Logistic Regression", "Naive Bayes"], answer: 1,
    explanation: "K-Means groups observations into K clusters based on similarity."
  },
  {
    id: 175, course: "Machine Learning Foundations", level: "Beginner",
    topic: "Model Evaluation",
    question: "What does model accuracy measure in classification?",
    options: ["The fraction of predictions that are correct", "The number of model parameters", "The training time only", "The size of the dataset"], answer: 0,
    explanation: "Accuracy is the proportion of correctly classified observations among all evaluated observations."
  },

  {
    id: 176, course: "Machine Learning Foundations", level: "Intermediate",
    topic: "Train-Test Split",
    question: "Why should training and test datasets be separated?",
    options: ["To evaluate generalization on unseen data", "To increase duplicate records", "To remove the target variable", "To guarantee 100% accuracy"], answer: 0,
    explanation: "Separating the datasets helps evaluate whether a model generalizes beyond its training examples."
  },
  {
    id: 177, course: "Machine Learning Foundations", level: "Intermediate",
    topic: "Cross Validation",
    question: "What is the main purpose of k-fold cross-validation?",
    options: ["Evaluate a model across multiple train-validation splits", "Remove all missing values", "Increase the number of target classes", "Replace feature engineering"], answer: 0,
    explanation: "K-fold cross-validation evaluates a model across several folds to obtain a more reliable performance estimate."
  },
  {
    id: 178, course: "Machine Learning Foundations", level: "Intermediate",
    topic: "Feature Scaling",
    question: "Which technique transforms values to a specified range, commonly 0 to 1?",
    options: ["Standardization", "Min-max normalization", "One-hot encoding", "Label encoding"], answer: 1,
    explanation: "Min-max normalization scales values using the minimum and maximum of a feature."
  },
  {
    id: 179, course: "Machine Learning Foundations", level: "Intermediate",
    topic: "Standardization",
    question: "What are the typical mean and standard deviation after standardizing a feature?",
    options: ["Mean 0 and standard deviation 1", "Mean 1 and standard deviation 0", "Mean 0 and standard deviation 0", "Mean 1 and standard deviation 1"], answer: 0,
    explanation: "Standardization transforms a feature to have mean 0 and standard deviation 1, using the fitted scaling statistics."
  },
  {
    id: 180, course: "Machine Learning Foundations", level: "Intermediate",
    topic: "One-Hot Encoding",
    question: "What is the purpose of one-hot encoding?",
    options: ["Convert categorical values into binary indicator columns", "Remove numerical features", "Normalize all values to 0 and 1", "Calculate model accuracy"], answer: 0,
    explanation: "One-hot encoding represents categories using separate binary indicator columns."
  },
  {
    id: 181, course: "Machine Learning Foundations", level: "Intermediate",
    topic: "Confusion Matrix",
    question: "What does a confusion matrix summarize?",
    options: ["Correct and incorrect classification outcomes", "Only model training time", "Feature scaling ranges", "The number of hidden layers"], answer: 0,
    explanation: "A confusion matrix summarizes actual versus predicted class outcomes."
  },
  {
    id: 182, course: "Machine Learning Foundations", level: "Intermediate",
    topic: "Precision",
    question: "How is precision calculated?",
    options: ["TP / (TP + FP)", "TP / (TP + FN)", "(TP + TN) / Total", "FP / (FP + TN)"], answer: 0,
    explanation: "Precision is the fraction of predicted positives that are actually positive."
  },
  {
    id: 183, course: "Machine Learning Foundations", level: "Intermediate",
    topic: "Recall",
    question: "How is recall calculated?",
    options: ["TP / (TP + FP)", "TP / (TP + FN)", "TN / (TN + FN)", "FP / Total"], answer: 1,
    explanation: "Recall measures the fraction of actual positive cases correctly identified."
  },
  {
    id: 184, course: "Machine Learning Foundations", level: "Intermediate",
    topic: "F1 Score",
    question: "What is the F1 score?",
    options: ["Arithmetic mean of precision and recall", "Harmonic mean of precision and recall", "Difference between precision and recall", "Accuracy multiplied by sample size"], answer: 1,
    explanation: "F1 score is the harmonic mean of precision and recall."
  },
  {
    id: 185, course: "Machine Learning Foundations", level: "Intermediate",
    topic: "Linear Regression",
    question: "Which loss function is commonly used in ordinary least squares linear regression?",
    options: ["Mean squared error", "Cross-entropy", "Hinge loss", "Accuracy"], answer: 0,
    explanation: "Ordinary least squares minimizes the sum of squared residuals, which is equivalent to minimizing mean squared error for a fixed dataset size."
  },
  {
    id: 186, course: "Machine Learning Foundations", level: "Intermediate",
    topic: "Logistic Regression",
    question: "Which function commonly converts a logistic regression score into a binary-class probability?",
    options: ["ReLU", "Sigmoid", "Softplus", "Tanh only"], answer: 1,
    explanation: "The sigmoid function maps a real-valued score to a probability between 0 and 1."
  },
  {
    id: 187, course: "Machine Learning Foundations", level: "Intermediate",
    topic: "Regularization",
    question: "Why is regularization used in machine learning?",
    options: ["To reduce overfitting by penalizing model complexity", "To increase training errors deliberately", "To remove the need for data", "To guarantee a perfect fit"], answer: 0,
    explanation: "Regularization discourages overly complex models and can improve generalization."
  },
  {
    id: 188, course: "Machine Learning Foundations", level: "Intermediate",
    topic: "Random Forest",
    question: "How does a Random Forest generally make predictions?",
    options: ["By combining predictions from multiple decision trees", "By using only one linear equation", "By removing all input features", "By selecting a random target label"], answer: 0,
    explanation: "Random Forest combines multiple trees, typically using voting for classification or averaging for regression."
  },
  {
    id: 189, course: "Machine Learning Foundations", level: "Intermediate",
    topic: "Gradient Descent",
    question: "What is the main goal of gradient descent?",
    options: ["Minimize a loss function by updating parameters", "Maximize the number of features", "Sort the training data", "Remove all model weights"], answer: 0,
    explanation: "Gradient descent updates model parameters in the direction that reduces the loss."
  },
  {
    id: 190, course: "Machine Learning Foundations", level: "Intermediate",
    topic: "Learning Rate",
    question: "What can happen if the learning rate is excessively large?",
    options: ["Training may overshoot or fail to converge", "The model always reaches the global minimum", "The dataset becomes larger", "All gradients become zero"], answer: 0,
    explanation: "An excessively large learning rate can cause unstable updates and prevent convergence."
  },

  {
    id: 191, course: "Machine Learning Foundations", level: "Advanced",
    topic: "Bias-Variance Tradeoff",
    question: "What does the bias-variance tradeoff describe?",
    options: ["Balancing underfitting and sensitivity to training data", "Balancing the number of rows and columns", "Choosing between SQL and Python", "Converting categorical data into numerical data"], answer: 0,
    explanation: "The bias-variance tradeoff concerns balancing systematic error from overly simple models against variability from overly sensitive models."
  },
  {
    id: 192, course: "Machine Learning Foundations", level: "Advanced",
    topic: "Ensemble Learning",
    question: "What is the key idea behind ensemble learning?",
    options: ["Combining multiple models to improve predictive performance", "Using only one feature for every task", "Removing all model predictions", "Replacing training with manual rules"], answer: 0,
    explanation: "Ensemble methods combine multiple learners to improve accuracy, stability, or robustness."
  },
  {
    id: 193, course: "Machine Learning Foundations", level: "Advanced",
    topic: "Boosting",
    question: "How does boosting generally build an ensemble?",
    options: ["Training learners sequentially so later learners focus on earlier errors", "Training all models on unrelated targets", "Removing weak learners before training", "Using only random predictions"], answer: 0,
    explanation: "Boosting builds learners sequentially, with later learners emphasizing examples that previous learners handled poorly."
  },
  {
    id: 194, course: "Machine Learning Foundations", level: "Advanced",
    topic: "Bagging",
    question: "What is a common purpose of bagging?",
    options: ["Reduce variance by aggregating models trained on bootstrap samples", "Increase bias by removing training samples", "Convert regression into clustering", "Replace all features with labels"], answer: 0,
    explanation: "Bagging trains models on bootstrap samples and aggregates their predictions to reduce variance."
  },
  {
    id: 195, course: "Machine Learning Foundations", level: "Advanced",
    topic: "Hyperparameter Tuning",
    question: "Which technique systematically evaluates combinations of hyperparameter values?",
    options: ["Grid Search", "Data imputation", "One-hot encoding", "Principal component scoring"], answer: 0,
    explanation: "Grid Search evaluates specified hyperparameter combinations using a chosen validation strategy."
  },
  {
    id: 196, course: "Machine Learning Foundations", level: "Advanced",
    topic: "Principal Component Analysis",
    question: "What is the primary purpose of PCA?",
    options: ["Reduce dimensionality while retaining as much variance as possible", "Increase the number of target labels", "Replace all missing values", "Calculate classification accuracy"], answer: 0,
    explanation: "PCA projects data onto principal components that capture as much variance as possible."
  },
  {
    id: 197, course: "Machine Learning Foundations", level: "Advanced",
    topic: "Data Leakage",
    question: "What is data leakage in machine learning?",
    options: ["Using information during training that would not legitimately be available at prediction time", "Removing duplicate training rows", "Using a validation set correctly", "Scaling features using training data only"], answer: 0,
    explanation: "Data leakage occurs when information unavailable at prediction time improperly influences model training or evaluation."
  },
  {
    id: 198, course: "Machine Learning Foundations", level: "Advanced",
    topic: "Imbalanced Classification",
    question: "Which metric is often more informative than accuracy for a highly imbalanced classification problem?",
    options: ["F1 score", "Number of features", "Training duration", "Dataset file size"], answer: 0,
    explanation: "F1 combines precision and recall and can be more informative when class frequencies are uneven, though metric choice depends on the task."
  },
  {
    id: 199, course: "Machine Learning Foundations", level: "Advanced",
    topic: "ROC Curve",
    question: "What does the ROC curve plot?",
    options: ["True positive rate against false positive rate", "Precision against recall", "Training loss against epochs", "Predicted values against residuals"], answer: 0,
    explanation: "The ROC curve plots sensitivity (true positive rate) against false positive rate at different thresholds."
  },
  {
    id: 200, course: "Machine Learning Foundations", level: "Advanced",
    topic: "Model Generalization",
    question: "What does good generalization mean?",
    options: ["The model performs well on unseen data", "The model memorizes every training example", "The model has zero training time", "The model uses the maximum possible features"], answer: 0,
    explanation: "A model generalizes well when it makes reliable predictions on data not used during training."
  },

  {
    id: 201, course: "Data Visualization with Python", level: "Beginner",
    topic: "Introduction to Data Visualization",
    question: "What is the main purpose of data visualization?",
    options: ["To delete datasets", "To represent data graphically", "To write database queries", "To compile Python programs"], answer: 1,
    explanation: "Data visualization presents information through charts and graphs to make patterns easier to understand."
  },
  {
    id: 202, course: "Data Visualization with Python", level: "Beginner",
    topic: "Matplotlib",
    question: "Which Python library is widely used for creating plots?",
    options: ["Matplotlib", "Requests", "Flask", "BeautifulSoup"], answer: 0,
    explanation: "Matplotlib is a popular Python library for creating static, animated, and interactive visualizations."
  },
  {
    id: 203, course: "Data Visualization with Python", level: "Beginner",
    topic: "Importing Matplotlib",
    question: "Which statement imports pyplot using the common alias plt?",
    options: ["import matplotlib as plt", "import matplotlib.pyplot as plt", "from pyplot import matplotlib", "import plt.matplotlib"], answer: 1,
    explanation: "The conventional import is import matplotlib.pyplot as plt."
  },
  {
    id: 204, course: "Data Visualization with Python", level: "Beginner",
    topic: "Line Chart",
    question: "Which chart is commonly used to show trends over time?",
    options: ["Pie chart", "Line chart", "Box plot", "Histogram"], answer: 1,
    explanation: "Line charts connect data points and are useful for showing changes over time."
  },
  {
    id: 205, course: "Data Visualization with Python", level: "Beginner",
    topic: "Bar Chart",
    question: "Which chart is suitable for comparing values across categories?",
    options: ["Bar chart", "Histogram", "Scatter plot", "Density plot"], answer: 0,
    explanation: "Bar charts compare numerical values across discrete categories."
  },
  {
    id: 206, course: "Data Visualization with Python", level: "Beginner",
    topic: "Histogram",
    question: "What does a histogram display?",
    options: ["Relationship between two categories", "Distribution of numerical data", "Geographical boundaries", "Only time-based trends"], answer: 1,
    explanation: "A histogram groups numerical observations into bins to show their frequency distribution."
  },
  {
    id: 207, course: "Data Visualization with Python", level: "Beginner",
    topic: "Scatter Plot",
    question: "What is the main use of a scatter plot?",
    options: ["Showing the relationship between two numerical variables", "Showing parts of a whole", "Displaying text paragraphs", "Comparing file sizes"], answer: 0,
    explanation: "Scatter plots show how two numerical variables are related."
  },
  {
    id: 208, course: "Data Visualization with Python", level: "Beginner",
    topic: "Pie Chart",
    question: "When is a pie chart most appropriate?",
    options: ["Showing parts of a whole", "Showing continuous time trends", "Showing correlation between two variables", "Displaying data quartiles"], answer: 0,
    explanation: "Pie charts show how categories contribute to a total."
  },
  {
    id: 209, course: "Data Visualization with Python", level: "Beginner",
    topic: "Plot Labels",
    question: "Which function adds a title to a Matplotlib plot?",
    options: ["plt.label()", "plt.title()", "plt.heading()", "plt.name()"], answer: 1,
    explanation: "plt.title() sets the title of the current plot."
  },
  {
    id: 210, course: "Data Visualization with Python", level: "Beginner",
    topic: "Axis Labels",
    question: "Which function sets the label of the x-axis?",
    options: ["plt.xlabel()", "plt.ylabel()", "plt.xtitle()", "plt.axisname()"], answer: 0,
    explanation: "plt.xlabel() assigns a descriptive label to the horizontal axis."
  },
  {
    id: 211, course: "Data Visualization with Python", level: "Beginner",
    topic: "Axis Labels",
    question: "Which function sets the label of the y-axis?",
    options: ["plt.xlabel()", "plt.ylabel()", "plt.ytitle()", "plt.axislabel()"], answer: 1,
    explanation: "plt.ylabel() assigns a descriptive label to the vertical axis."
  },
  {
    id: 212, course: "Data Visualization with Python", level: "Beginner",
    topic: "Displaying Plots",
    question: "Which function commonly displays a Matplotlib figure?",
    options: ["plt.show()", "plt.display_data()", "plt.open()", "plt.render_image()"], answer: 0,
    explanation: "plt.show() displays the created figure in supported plotting environments."
  },
  {
    id: 213, course: "Data Visualization with Python", level: "Beginner",
    topic: "Plot Legends",
    question: "Which function displays a legend in Matplotlib?",
    options: ["plt.key()", "plt.legend()", "plt.labelbox()", "plt.caption()"], answer: 1,
    explanation: "plt.legend() displays labels associated with plotted data series."
  },
  {
    id: 214, course: "Data Visualization with Python", level: "Beginner",
    topic: "Grid Lines",
    question: "Which command enables grid lines on a Matplotlib plot?",
    options: ["plt.grid(True)", "plt.lines(True)", "plt.axis_grid()", "plt.show_grid()"], answer: 0,
    explanation: "plt.grid(True) enables grid lines on the current axes."
  },
  {
    id: 215, course: "Data Visualization with Python", level: "Beginner",
    topic: "Seaborn",
    question: "Seaborn is primarily built on top of which plotting library?",
    options: ["Matplotlib", "TensorFlow", "Flask", "Django"], answer: 0,
    explanation: "Seaborn is a statistical visualization library built on top of Matplotlib."
  },

  {
    id: 216, course: "Data Visualization with Python", level: "Intermediate",
    topic: "Subplots",
    question: "Which Matplotlib function creates a figure and an array of axes?",
    options: ["plt.subplots()", "plt.subplotdata()", "plt.multiplot()", "plt.axesarray()"], answer: 0,
    explanation: "plt.subplots() creates a Figure and one or more Axes objects."
  },
  {
    id: 217, course: "Data Visualization with Python", level: "Intermediate",
    topic: "Figure and Axes",
    question: "In Matplotlib, what does a Figure represent?",
    options: ["The entire container for plots and axes", "Only the x-axis", "A single data point", "The legend text only"], answer: 0,
    explanation: "A Figure is the top-level container that can hold multiple Axes and other visual elements."
  },
  {
    id: 218, course: "Data Visualization with Python", level: "Intermediate",
    topic: "Seaborn Scatter Plot",
    question: "Which Seaborn function creates a scatter plot?",
    options: ["sns.scatterplot()", "sns.histogram()", "sns.pieplot()", "sns.linebar()"], answer: 0,
    explanation: "sns.scatterplot() creates a scatter plot and supports visual encoding with additional variables."
  },
  {
    id: 219, course: "Data Visualization with Python", level: "Intermediate",
    topic: "Seaborn Histogram",
    question: "Which Seaborn function creates a histogram?",
    options: ["sns.histplot()", "sns.barline()", "sns.boxscatter()", "sns.countline()"], answer: 0,
    explanation: "sns.histplot() visualizes the distribution of numerical data using bins."
  },
  {
    id: 220, course: "Data Visualization with Python", level: "Intermediate",
    topic: "Box Plot",
    question: "Which information can a box plot display?",
    options: ["Median, quartiles, and potential outliers", "Only the mean", "Only category names", "Only cumulative totals"], answer: 0,
    explanation: "A box plot summarizes a distribution using quartiles, median, whiskers, and potentially outlying points."
  },
  {
    id: 221, course: "Data Visualization with Python", level: "Intermediate",
    topic: "Heatmap",
    question: "What does a heatmap use to represent numerical values?",
    options: ["Color intensity", "Sound frequency", "Text size only", "Geographical distance only"], answer: 0,
    explanation: "Heatmaps encode numerical magnitudes using different colors or color intensities."
  },
  {
    id: 222, course: "Data Visualization with Python", level: "Intermediate",
    topic: "Correlation Heatmap",
    question: "Which Seaborn function is commonly used to visualize a correlation matrix?",
    options: ["sns.heatmap()", "sns.lineplot()", "sns.countplot()", "sns.violinplot()"], answer: 0,
    explanation: "sns.heatmap() displays a matrix of values using colors, making it useful for correlation matrices."
  },
  {
    id: 223, course: "Data Visualization with Python", level: "Intermediate",
    topic: "Count Plot",
    question: "Which Seaborn plot displays the count of observations in each category?",
    options: ["sns.countplot()", "sns.scatterplot()", "sns.regplot()", "sns.kdeplot()"], answer: 0,
    explanation: "sns.countplot() displays the number of observations in each categorical group."
  },
  {
    id: 224, course: "Data Visualization with Python", level: "Intermediate",
    topic: "Violin Plot",
    question: "What does a violin plot combine?",
    options: ["A box plot summary and a density representation", "A pie chart and a line chart", "A map and a table", "A histogram and a bar chart only"], answer: 0,
    explanation: "A violin plot displays a distribution's density shape, often with an internal summary such as quartiles."
  },
  {
    id: 225, course: "Data Visualization with Python", level: "Intermediate",
    topic: "Pair Plot",
    question: "What does Seaborn pairplot() help visualize?",
    options: ["Pairwise relationships among multiple numerical variables", "Only one categorical variable's counts", "Only geographical locations", "Only missing values"], answer: 0,
    explanation: "pairplot() creates pairwise plots between numerical variables and typically shows their individual distributions."
  },
  {
    id: 226, course: "Data Visualization with Python", level: "Intermediate",
    topic: "Styling",
    question: "Which Matplotlib function changes the line style of a plot?",
    options: ["plt.linestyle()", "The linestyle parameter in plotting functions", "plt.change_line()", "plt.styleline()"], answer: 1,
    explanation: "The linestyle parameter controls line appearance, such as solid, dashed, or dotted."
  },
  {
    id: 227, course: "Data Visualization with Python", level: "Intermediate",
    topic: "Color Mapping",
    question: "What is a colormap in data visualization?",
    options: ["A mapping from numerical values to colors", "A list of column names", "A method to remove rows", "A file compression format"], answer: 0,
    explanation: "A colormap maps data values to colors to communicate magnitude or categories."
  },
  {
    id: 228, course: "Data Visualization with Python", level: "Intermediate",
    topic: "Saving Figures",
    question: "Which Matplotlib function saves a figure to a file?",
    options: ["plt.save()", "plt.savefig()", "plt.export_plot()", "plt.writefigure()"], answer: 1,
    explanation: "plt.savefig() saves the current figure to a file."
  },
  {
    id: 229, course: "Data Visualization with Python", level: "Intermediate",
    topic: "Axis Limits",
    question: "Which function sets the limits of the x-axis?",
    options: ["plt.xlim()", "plt.ylim()", "plt.xlabel()", "plt.xscale_label()"], answer: 0,
    explanation: "plt.xlim() sets or retrieves the horizontal axis limits."
  },
  {
    id: 230, course: "Data Visualization with Python", level: "Intermediate",
    topic: "Logarithmic Scale",
    question: "When can a logarithmic axis scale be useful?",
    options: ["When values span several orders of magnitude", "When all values must be categorical", "When there is no numerical data", "When a chart contains only labels"], answer: 0,
    explanation: "A logarithmic scale can make data spanning several orders of magnitude easier to inspect."
  },

  {
    id: 231, course: "Data Visualization with Python", level: "Advanced",
    topic: "Visualization Design",
    question: "What is a major risk of using a truncated y-axis in a bar chart?",
    options: ["It can exaggerate apparent differences between values", "It always removes missing values", "It converts bars into lines", "It guarantees a misleading legend"], answer: 0,
    explanation: "Bar lengths are usually interpreted relative to a zero baseline, so truncation can exaggerate differences."
  },
  {
    id: 232, course: "Data Visualization with Python", level: "Advanced",
    topic: "Statistical Visualization",
    question: "What does a confidence interval error bar generally communicate?",
    options: ["Uncertainty around an estimated quantity", "The exact value of every observation", "The number of categories only", "The color of each data point"], answer: 0,
    explanation: "Confidence interval error bars show an interval expressing uncertainty around an estimate."
  },
  {
    id: 233, course: "Data Visualization with Python", level: "Advanced",
    topic: "Regression Visualization",
    question: "Which Seaborn function can visualize a relationship with a fitted regression line?",
    options: ["sns.regplot()", "sns.countplot()", "sns.heatmap()", "sns.boxplot()"], answer: 0,
    explanation: "sns.regplot() displays data points with a fitted regression model and confidence interval by default."
  },
  {
    id: 234, course: "Data Visualization with Python", level: "Advanced",
    topic: "Kernel Density Estimation",
    question: "What does Kernel Density Estimation (KDE) estimate?",
    options: ["A smooth probability density function from sample data", "The exact number of database rows", "A classification accuracy score", "The number of categorical labels"], answer: 0,
    explanation: "KDE estimates a continuous probability density from observed samples using kernel functions."
  },
  {
    id: 235, course: "Data Visualization with Python", level: "Advanced",
    topic: "Faceted Visualization",
    question: "What is the purpose of faceting in visualization?",
    options: ["Create separate panels for subsets of data", "Remove all axis labels", "Combine every category into one value", "Convert numerical data into text"], answer: 0,
    explanation: "Faceting creates multiple related plots for different subsets, making comparisons easier."
  },
  {
    id: 236, course: "Data Visualization with Python", level: "Advanced",
    topic: "Interactive Visualization",
    question: "Which Python library is commonly used to create interactive web-based visualizations?",
    options: ["Plotly", "Math", "OS", "Pathlib"], answer: 0,
    explanation: "Plotly provides interactive charts that support features such as hover information and zooming."
  },
  {
    id: 237, course: "Data Visualization with Python", level: "Advanced",
    topic: "Dashboard Development",
    question: "Which Python framework is commonly used to build interactive data applications and dashboards?",
    options: ["Streamlit", "Pip", "Pytest", "Virtualenv"], answer: 0,
    explanation: "Streamlit helps developers build interactive data applications and dashboards using Python."
  },
  {
    id: 238, course: "Data Visualization with Python", level: "Advanced",
    topic: "Visual Encoding",
    question: "Which visual channel is generally effective for comparing numerical magnitudes accurately?",
    options: ["Position along a common scale", "Decorative background texture", "Random color changes", "Font style alone"], answer: 0,
    explanation: "Position along a common scale supports accurate comparisons of numerical values."
  },
  {
    id: 239, course: "Data Visualization with Python", level: "Advanced",
    topic: "Color Accessibility",
    question: "Which practice improves chart accessibility for viewers with color vision deficiencies?",
    options: ["Use color together with labels or shapes", "Use red and green as the only distinction", "Remove all chart labels", "Use very similar colors for every category"], answer: 0,
    explanation: "Combining color with labels, shapes, or patterns ensures information is not conveyed by color alone."
  },
  {
    id: 240, course: "Data Visualization with Python", level: "Advanced",
    topic: "Visualization Best Practices",
    question: "What should guide the choice of a chart type?",
    options: ["The analytical question and structure of the data", "The number of colors available only", "The chart's decorative appearance only", "The size of the computer screen only"], answer: 0,
    explanation: "The chart should match the data type and analytical purpose so the intended message is clear."
  },

  {
    id: 241, course: "HTML and CSS Essentials", level: "Beginner",
    topic: "Introduction to HTML",
    question: "What is the primary purpose of HTML?",
    options: ["To style web pages", "To structure web page content", "To manage databases", "To run server processes"], answer: 1,
    explanation: "HTML defines the structure and semantic content of web pages."
  },
  {
    id: 242, course: "HTML and CSS Essentials", level: "Beginner",
    topic: "HTML Elements",
    question: "Which tag creates the largest standard HTML heading?",
    options: ["<h6>", "<heading>", "<h1>", "<head>"], answer: 2,
    explanation: "The h1 element represents the highest-level heading among h1 to h6."
  },
  {
    id: 243, course: "HTML and CSS Essentials", level: "Beginner",
    topic: "HTML Paragraph",
    question: "Which HTML tag defines a paragraph?",
    options: ["<p>", "<para>", "<text>", "<paragraph>"], answer: 0,
    explanation: "The p element represents a paragraph of text."
  },
  {
    id: 244, course: "HTML and CSS Essentials", level: "Beginner",
    topic: "HTML Links",
    question: "Which HTML element creates a hyperlink?",
    options: ["<link>", "<a>", "<href>", "<url>"], answer: 1,
    explanation: "The anchor element creates hyperlinks using its href attribute."
  },
  {
    id: 245, course: "HTML and CSS Essentials", level: "Beginner",
    topic: "HTML Images",
    question: "Which attribute specifies the image file location in an img element?",
    options: ["alt", "src", "href", "title"], answer: 1,
    explanation: "The src attribute specifies the URL or path of the image resource."
  },
  {
    id: 246, course: "HTML and CSS Essentials", level: "Beginner",
    topic: "HTML Lists",
    question: "Which element creates an unordered list?",
    options: ["<ol>", "<ul>", "<li>", "<list>"], answer: 1,
    explanation: "The ul element creates an unordered list, generally displayed with bullets."
  },
  {
    id: 247, course: "HTML and CSS Essentials", level: "Beginner",
    topic: "HTML Lists",
    question: "Which element defines an individual list item?",
    options: ["<item>", "<li>", "<ul>", "<listitem>"], answer: 1,
    explanation: "The li element represents an item inside an ordered or unordered list."
  },
  {
    id: 248, course: "HTML and CSS Essentials", level: "Beginner",
    topic: "HTML Tables",
    question: "Which HTML element defines a table row?",
    options: ["<td>", "<th>", "<tr>", "<table-row>"], answer: 2,
    explanation: "The tr element defines a row in an HTML table."
  },
  {
    id: 249, course: "HTML and CSS Essentials", level: "Beginner",
    topic: "HTML Forms",
    question: "Which HTML element creates a form?",
    options: ["<input>", "<form>", "<fieldset>", "<submit>"], answer: 1,
    explanation: "The form element groups controls used to submit user data."
  },
  {
    id: 250, course: "HTML and CSS Essentials", level: "Beginner",
    topic: "HTML Input",
    question: "Which input type is used to hide entered characters?",
    options: ["text", "hidden", "password", "secure"], answer: 2,
    explanation: "The password input type masks the characters entered by the user."
  },
  {
    id: 251, course: "HTML and CSS Essentials", level: "Beginner",
    topic: "HTML Document",
    question: "Which declaration identifies an HTML5 document?",
    options: ["<html5>", "<!DOCTYPE html>", "<doctype5>", "<document>"], answer: 1,
    explanation: "The DOCTYPE declaration tells the browser to use standards mode for HTML."
  },
  {
    id: 252, course: "HTML and CSS Essentials", level: "Beginner",
    topic: "HTML Metadata",
    question: "Which element contains metadata such as the page title?",
    options: ["<body>", "<main>", "<head>", "<footer>"], answer: 2,
    explanation: "The head element contains document metadata and resource references."
  },
  {
    id: 253, course: "HTML and CSS Essentials", level: "Beginner",
    topic: "CSS Introduction",
    question: "What is the main purpose of CSS?",
    options: ["Structure web content", "Style and lay out web pages", "Store application data", "Create database tables"], answer: 1,
    explanation: "CSS controls the presentation, styling, and layout of HTML documents."
  },
  {
    id: 254, course: "HTML and CSS Essentials", level: "Beginner",
    topic: "CSS Syntax",
    question: "Which symbol selects an HTML element by its ID in CSS?",
    options: [".", "#", "*", "&"], answer: 1,
    explanation: "The hash symbol selects an element by its ID."
  },
  {
    id: 255, course: "HTML and CSS Essentials", level: "Beginner",
    topic: "CSS Classes",
    question: "Which symbol selects an element by its class in CSS?",
    options: ["#", ".", "@", ":"], answer: 1,
    explanation: "A period selects elements belonging to a specified CSS class."
  },

  {
    id: 256, course: "HTML and CSS Essentials", level: "Intermediate",
    topic: "CSS Box Model",
    question: "Which four components make up the CSS box model?",
    options: ["Content, padding, border, margin", "Width, height, color, font", "Header, body, footer, section", "Grid, flex, block, inline"], answer: 0,
    explanation: "The CSS box model consists of content, padding, border, and margin."
  },
  {
    id: 257, course: "HTML and CSS Essentials", level: "Intermediate",
    topic: "CSS Margin",
    question: "What does the CSS margin property control?",
    options: ["Space inside the border", "Space outside the border", "Text size", "Border thickness only"], answer: 1,
    explanation: "Margin controls the space outside an element's border."
  },
  {
    id: 258, course: "HTML and CSS Essentials", level: "Intermediate",
    topic: "CSS Padding",
    question: "What does the CSS padding property control?",
    options: ["Space between content and border", "Space between separate elements", "Font weight", "Element opacity"], answer: 0,
    explanation: "Padding creates space between an element's content and its border."
  },
  {
    id: 259, course: "HTML and CSS Essentials", level: "Intermediate",
    topic: "CSS Display",
    question: "Which display value makes an element a block-level box?",
    options: ["inline", "block", "none", "contents"], answer: 1,
    explanation: "display: block makes an element generate a block-level box."
  },
  {
    id: 260, course: "HTML and CSS Essentials", level: "Intermediate",
    topic: "CSS Flexbox",
    question: "Which CSS property enables Flexbox layout on an element?",
    options: ["position: flex", "display: flex", "layout: flex", "flex: display"], answer: 1,
    explanation: "Setting display: flex makes an element a flex container."
  },
  {
    id: 261, course: "HTML and CSS Essentials", level: "Intermediate",
    topic: "CSS Flexbox",
    question: "Which Flexbox property aligns items along the main axis?",
    options: ["align-items", "justify-content", "align-content", "flex-wrap"], answer: 1,
    explanation: "justify-content distributes flex items along the main axis."
  },
  {
    id: 262, course: "HTML and CSS Essentials", level: "Intermediate",
    topic: "CSS Flexbox",
    question: "Which Flexbox property aligns items along the cross axis?",
    options: ["justify-content", "flex-direction", "align-items", "order"], answer: 2,
    explanation: "align-items controls alignment along the cross axis."
  },
  {
    id: 263, course: "HTML and CSS Essentials", level: "Intermediate",
    topic: "CSS Grid",
    question: "Which declaration creates a CSS Grid container?",
    options: ["display: grid", "position: grid", "grid: enabled", "layout: columns"], answer: 0,
    explanation: "display: grid establishes a grid formatting context for an element."
  },
  {
    id: 264, course: "HTML and CSS Essentials", level: "Intermediate",
    topic: "CSS Positioning",
    question: "Which position value places an element relative to its nearest positioned ancestor?",
    options: ["static", "relative", "absolute", "initial"], answer: 2,
    explanation: "An absolutely positioned element is positioned relative to its nearest positioned ancestor, if one exists."
  },
  {
    id: 265, course: "HTML and CSS Essentials", level: "Intermediate",
    topic: "CSS Positioning",
    question: "What does position: fixed generally do?",
    options: ["Positions an element relative to the viewport", "Places an element in normal document flow", "Positions an element only inside a flex container", "Hides the element"], answer: 0,
    explanation: "Fixed positioning generally anchors an element relative to the viewport."
  },
  {
    id: 266, course: "HTML and CSS Essentials", level: "Intermediate",
    topic: "CSS Specificity",
    question: "Which selector generally has the highest specificity?",
    options: ["p", ".box", "#header", "*"], answer: 2,
    explanation: "An ID selector has higher specificity than a class selector or type selector."
  },
  {
    id: 267, course: "HTML and CSS Essentials", level: "Intermediate",
    topic: "CSS Pseudo-classes",
    question: "Which pseudo-class applies styles when a user points to an element?",
    options: [":active", ":hover", ":visited", ":focus-within"], answer: 1,
    explanation: ":hover applies styles while the pointing device indicates an element."
  },
  {
    id: 268, course: "HTML and CSS Essentials", level: "Intermediate",
    topic: "CSS Media Queries",
    question: "What are CSS media queries mainly used for?",
    options: ["Apply styles based on device or viewport conditions", "Create database connections", "Validate HTML forms", "Load JavaScript modules"], answer: 0,
    explanation: "Media queries apply CSS rules when specified conditions, such as viewport width, are met."
  },
  {
    id: 269, course: "HTML and CSS Essentials", level: "Intermediate",
    topic: "Responsive Design",
    question: "Which unit is relative to the root element's font size?",
    options: ["px", "rem", "vh", "vw"], answer: 1,
    explanation: "The rem unit is relative to the computed font size of the root element."
  },
  {
    id: 270, course: "HTML and CSS Essentials", level: "Intermediate",
    topic: "HTML Semantic Elements",
    question: "Which semantic HTML element represents the main content of a document?",
    options: ["<aside>", "<main>", "<span>", "<small>"], answer: 1,
    explanation: "The main element represents the dominant content of the document body."
  },

  {
    id: 271, course: "HTML and CSS Essentials", level: "Advanced",
    topic: "CSS Specificity",
    question: "Which selector has the highest specificity among these options?",
    options: ["#app .card p", ".app .card p", "div.card p", "p"], answer: 0,
    explanation: "The selector containing an ID has higher specificity than selectors containing only classes and type selectors."
  },
  {
    id: 272, course: "HTML and CSS Essentials", level: "Advanced",
    topic: "CSS Inheritance",
    question: "Which CSS property normally inherits its value from a parent element?",
    options: ["margin", "padding", "color", "border"], answer: 2,
    explanation: "Text-related properties such as color commonly inherit, while margin, padding, and border do not normally inherit."
  },
  {
    id: 273, course: "HTML and CSS Essentials", level: "Advanced",
    topic: "CSS Box Sizing",
    question: "What does box-sizing: border-box do?",
    options: ["Includes padding and border within specified width and height", "Removes padding from every element", "Makes all elements circular", "Includes margin in the declared width"], answer: 0,
    explanation: "With border-box, declared width and height include content, padding, and border, but not margin."
  },
  {
    id: 274, course: "HTML and CSS Essentials", level: "Advanced",
    topic: "CSS Grid",
    question: "What does the CSS function repeat() help with in Grid?",
    options: ["Repeat track definitions without writing each one separately", "Repeat HTML form submissions", "Duplicate JavaScript functions", "Repeat animations indefinitely"], answer: 0,
    explanation: "repeat() provides a concise way to define repeated grid tracks."
  },
  {
    id: 275, course: "HTML and CSS Essentials", level: "Advanced",
    topic: "CSS Grid",
    question: "What does the fr unit represent in CSS Grid?",
    options: ["A fraction of available free space", "A fixed number of pixels", "A percentage of the font size", "A viewport height unit"], answer: 0,
    explanation: "The fr unit distributes available free space among grid tracks."
  },
  {
    id: 276, course: "HTML and CSS Essentials", level: "Advanced",
    topic: "CSS Stacking Context",
    question: "What does z-index control for positioned elements?",
    options: ["Their stacking order", "Their font size", "Their horizontal padding", "Their line height"], answer: 0,
    explanation: "z-index controls stacking order within the relevant stacking context."
  },
  {
    id: 277, course: "HTML and CSS Essentials", level: "Advanced",
    topic: "CSS Transitions",
    question: "Which CSS property defines the duration of a transition?",
    options: ["transition-delay", "transition-duration", "animation-iteration-count", "transform-origin"], answer: 1,
    explanation: "transition-duration specifies how long a CSS transition takes."
  },
  {
    id: 278, course: "HTML and CSS Essentials", level: "Advanced",
    topic: "CSS Animations",
    question: "Which CSS rule defines animation stages using percentage keyframes?",
    options: ["@media", "@supports", "@keyframes", "@font-face"], answer: 2,
    explanation: "@keyframes defines the intermediate stages of a CSS animation."
  },
  {
    id: 279, course: "HTML and CSS Essentials", level: "Advanced",
    topic: "HTML Accessibility",
    question: "What is the purpose of the alt attribute on an informative image?",
    options: ["Provide a text alternative describing the image", "Set the image's file size", "Control its border radius", "Automatically resize the image"], answer: 0,
    explanation: "Alternative text communicates the image's meaningful content to users who cannot see it."
  },
  {
    id: 280, course: "HTML and CSS Essentials", level: "Advanced",
    topic: "HTML Accessibility",
    question: "Why should semantic HTML elements be preferred where appropriate?",
    options: ["They communicate document structure and meaning to browsers and assistive technologies", "They automatically guarantee perfect visual design", "They eliminate the need for CSS", "They make every website load instantly"], answer: 0,
    explanation: "Semantic elements provide meaningful structure that improves accessibility and maintainability."
  },

  {
    id: 281, course: "React from Fundamentals to Projects", level: "Beginner",
    topic: "Introduction to React",
    question: "What is React primarily used for?",
    options: ["Building user interfaces", "Managing databases", "Creating operating systems", "Writing SQL queries"], answer: 0,
    explanation: "React is a JavaScript library for building component-based user interfaces."
  },
  {
    id: 282, course: "React from Fundamentals to Projects", level: "Beginner",
    topic: "Components",
    question: "What is a React component?",
    options: ["A reusable piece of UI", "A database table", "A CSS property", "A browser extension"], answer: 0,
    explanation: "Components are reusable building blocks that describe parts of a user interface."
  },
  {
    id: 283, course: "React from Fundamentals to Projects", level: "Beginner",
    topic: "JSX",
    question: "What does JSX allow developers to do?",
    options: ["Write HTML-like syntax inside JavaScript", "Write SQL inside CSS", "Create databases directly", "Replace JavaScript with Python"], answer: 0,
    explanation: "JSX is a syntax extension that lets developers describe UI using HTML-like markup in JavaScript."
  },
  {
    id: 284, course: "React from Fundamentals to Projects", level: "Beginner",
    topic: "JSX Rules",
    question: "How should multiple JSX elements be returned from one component?",
    options: ["As unrelated adjacent elements", "Inside one parent element or Fragment", "Inside a CSS file", "Inside a database query"], answer: 1,
    explanation: "A component must return one enclosing JSX element, which can be a Fragment."
  },
  {
    id: 285, course: "React from Fundamentals to Projects", level: "Beginner",
    topic: "Functional Components",
    question: "Which is a valid way to define a function component?",
    options: ["function Welcome() { return <h1>Hello</h1>; }", "component Welcome = <h1>Hello</h1>", "create Welcome() => HTML", "className Welcome()"], answer: 0,
    explanation: "A function component is a JavaScript function that returns React-renderable content."
  },
  {
    id: 286, course: "React from Fundamentals to Projects", level: "Beginner",
    topic: "Props",
    question: "What are props in React?",
    options: ["Inputs passed from a parent component to a child", "Variables used only in CSS", "Database connections", "Browser storage files"], answer: 0,
    explanation: "Props pass data and configuration from parent components to child components."
  },
  {
    id: 287, course: "React from Fundamentals to Projects", level: "Beginner",
    topic: "State",
    question: "What is state in React?",
    options: ["Data that a component manages and can update", "A fixed HTML attribute", "A CSS selector", "A server address"], answer: 0,
    explanation: "State stores component data that can change over time and trigger re-rendering."
  },
  {
    id: 288, course: "React from Fundamentals to Projects", level: "Beginner",
    topic: "useState",
    question: "Which React Hook is commonly used to add state to a function component?",
    options: ["useEffect", "useState", "useMemo", "useRef"], answer: 1,
    explanation: "useState provides a state value and a setter function."
  },
  {
    id: 289, course: "React from Fundamentals to Projects", level: "Beginner",
    topic: "Events",
    question: "How is a click event commonly handled in JSX?",
    options: ["onclick='handleClick()'", "onClick={handleClick}", "click={handleClick}", "on-click='handleClick'"], answer: 1,
    explanation: "React uses camelCase event names such as onClick and accepts a function as the handler."
  },
  {
    id: 290, course: "React from Fundamentals to Projects", level: "Beginner",
    topic: "Conditional Rendering",
    question: "Which JavaScript operator is commonly used for conditional rendering in JSX?",
    options: ["&&", "++", "typeof", "delete"], answer: 0,
    explanation: "The logical AND operator can conditionally render JSX when its left-hand condition is truthy."
  },
  {
    id: 291, course: "React from Fundamentals to Projects", level: "Beginner",
    topic: "Lists",
    question: "Which JavaScript method is commonly used to render an array of items in React?",
    options: ["map()", "push()", "pop()", "join()"], answer: 0,
    explanation: "map() transforms each array item into a React element."
  },
  {
    id: 292, course: "React from Fundamentals to Projects", level: "Beginner",
    topic: "Keys",
    question: "Why should list elements have stable keys?",
    options: ["To help React identify items between renders", "To add CSS colors automatically", "To connect to a database", "To prevent JavaScript functions"], answer: 0,
    explanation: "Keys help React match list items across renders and update the correct elements."
  },
  {
    id: 293, course: "React from Fundamentals to Projects", level: "Beginner",
    topic: "Fragments",
    question: "What is the purpose of React Fragment?",
    options: ["Group elements without adding an extra DOM node", "Create a database", "Load external CSS automatically", "Store component state permanently"], answer: 0,
    explanation: "Fragments group multiple elements without adding an extra wrapper element to the DOM."
  },
  {
    id: 294, course: "React from Fundamentals to Projects", level: "Beginner",
    topic: "CSS in React",
    question: "Which JSX attribute is used to apply a CSS class?",
    options: ["class", "className", "cssClass", "styleClass"], answer: 1,
    explanation: "React JSX uses className to assign CSS classes to elements."
  },
  {
    id: 295, course: "React from Fundamentals to Projects", level: "Beginner",
    topic: "React Rendering",
    question: "What usually happens after a state update is scheduled?",
    options: ["React may re-render the component", "The browser closes", "All CSS files are deleted", "The component becomes a database"], answer: 0,
    explanation: "A state update schedules rendering so React can reflect the updated state in the UI."
  },

  {
    id: 296, course: "React from Fundamentals to Projects", level: "Intermediate",
    topic: "useEffect",
    question: "What is useEffect commonly used for?",
    options: ["Synchronizing a component with external systems", "Declaring CSS classes", "Creating HTML tags only", "Replacing all props"], answer: 0,
    explanation: "useEffect is used for synchronization with external systems such as subscriptions, timers, and network connections."
  },
  {
    id: 297, course: "React from Fundamentals to Projects", level: "Intermediate",
    topic: "Effect Dependencies",
    question: "What does an empty dependency array in useEffect indicate?",
    options: ["The effect has no reactive dependencies and runs after the initial commit", "The effect runs after every state update", "The effect never runs", "The component is deleted"], answer: 0,
    explanation: "An empty dependency array means the effect has no reactive dependencies; it runs after the initial commit, subject to development Strict Mode behavior."
  },
  {
    id: 298, course: "React from Fundamentals to Projects", level: "Intermediate",
    topic: "Controlled Components",
    question: "What is a controlled input in React?",
    options: ["An input whose value is controlled by React state", "An input managed only by CSS", "An input that cannot receive text", "An input stored only in a database"], answer: 0,
    explanation: "A controlled input receives its value from state and updates that state through an event handler."
  },
  {
    id: 299, course: "React from Fundamentals to Projects", level: "Intermediate",
    topic: "Forms",
    question: "Which event is commonly handled when a React form is submitted?",
    options: ["onSubmit", "onLoad", "onHover", "onScroll"], answer: 0,
    explanation: "The onSubmit event handles form submission and can be used with preventDefault()."
  },
  {
    id: 300, course: "React from Fundamentals to Projects", level: "Intermediate",
    topic: "Lifting State Up",
    question: "What does lifting state up mean?",
    options: ["Moving shared state to a common parent component", "Moving CSS into HTML", "Deleting child components", "Moving all data to local storage"], answer: 0,
    explanation: "Lifting state up places shared state in the closest common ancestor of components that need it."
  },
  {
    id: 301, course: "React from Fundamentals to Projects", level: "Intermediate",
    topic: "Prop Drilling",
    question: "What is prop drilling?",
    options: ["Passing props through intermediate components to reach a deeply nested component", "Updating CSS through animations", "Removing all component props", "Creating multiple React roots"], answer: 0,
    explanation: "Prop drilling occurs when data is passed through several intermediate components that may not use it themselves."
  },
  {
    id: 302, course: "React from Fundamentals to Projects", level: "Intermediate",
    topic: "Context API",
    question: "What problem does React Context help address?",
    options: ["Sharing values across a component tree without passing props at every level", "Replacing JavaScript", "Creating SQL tables", "Compiling CSS"], answer: 0,
    explanation: "Context provides values to descendant components without explicitly passing props through every intermediate level."
  },
  {
    id: 303, course: "React from Fundamentals to Projects", level: "Intermediate",
    topic: "useContext",
    question: "Which Hook reads the value of a React context?",
    options: ["useState", "useContext", "useEffect", "useReducer"], answer: 1,
    explanation: "useContext reads and subscribes a component to a context value."
  },
  {
    id: 304, course: "React from Fundamentals to Projects", level: "Intermediate",
    topic: "useRef",
    question: "What is a common use of useRef?",
    options: ["Store a mutable value or reference a DOM element without triggering a re-render", "Replace all state variables", "Create CSS animations", "Fetch data automatically"], answer: 0,
    explanation: "useRef returns a stable ref object whose current property can hold mutable data or a DOM reference."
  },
  {
    id: 305, course: "React from Fundamentals to Projects", level: "Intermediate",
    topic: "useMemo",
    question: "What is useMemo designed to do?",
    options: ["Cache the result of a calculation between renders", "Automatically fetch API data", "Create a new DOM element", "Replace component props"], answer: 0,
    explanation: "useMemo caches a calculated value until its dependencies change."
  },
  {
    id: 306, course: "React from Fundamentals to Projects", level: "Intermediate",
    topic: "useCallback",
    question: "What does useCallback cache?",
    options: ["A function definition between renders", "An HTML document", "A CSS stylesheet", "A database table"], answer: 0,
    explanation: "useCallback caches a function definition until its dependencies change."
  },
  {
    id: 307, course: "React from Fundamentals to Projects", level: "Intermediate",
    topic: "Custom Hooks",
    question: "What is a custom Hook?",
    options: ["A reusable function that uses React Hooks", "A special HTML element", "A CSS framework", "A browser plugin"], answer: 0,
    explanation: "Custom Hooks let developers reuse stateful logic across components."
  },
  {
    id: 308, course: "React from Fundamentals to Projects", level: "Intermediate",
    topic: "React Router",
    question: "What is React Router commonly used for?",
    options: ["Client-side navigation between views", "Managing SQL databases", "Styling images", "Compiling TypeScript"], answer: 0,
    explanation: "React Router supports navigation and route matching in React applications."
  },
  {
    id: 309, course: "React from Fundamentals to Projects", level: "Intermediate",
    topic: "API Requests",
    question: "Which browser API is commonly used to make HTTP requests from a React component?",
    options: ["fetch()", "document.write()", "alert()", "prompt()"], answer: 0,
    explanation: "fetch() is a browser API for making network requests and can be used within React effects or event handlers."
  },
  {
    id: 310, course: "React from Fundamentals to Projects", level: "Intermediate",
    topic: "Error Handling",
    question: "Which React feature is commonly used to catch rendering errors in descendant components?",
    options: ["Error Boundary", "Context Provider", "Fragment", "Strict Mode"], answer: 0,
    explanation: "Error Boundaries catch errors during rendering and certain lifecycle operations in their descendant tree."
  },

  {
    id: 311, course: "React from Fundamentals to Projects", level: "Advanced",
    topic: "Reconciliation",
    question: "What is reconciliation in React?",
    options: ["The process of comparing rendered trees to determine necessary UI updates", "The process of converting CSS into HTML", "The process of connecting to SQL", "The process of deleting all components"], answer: 0,
    explanation: "Reconciliation is how React determines what changes are needed when the rendered output changes."
  },
  {
    id: 312, course: "React from Fundamentals to Projects", level: "Advanced",
    topic: "Virtual DOM",
    question: "What is the role of React's in-memory representation of UI?",
    options: ["Help React reason about UI changes before updating the DOM", "Store all files permanently", "Replace the browser engine", "Automatically optimize every network request"], answer: 0,
    explanation: "React uses an in-memory representation of the UI to determine updates to the host environment."
  },
  {
    id: 313, course: "React from Fundamentals to Projects", level: "Advanced",
    topic: "React.memo",
    question: "What does React.memo generally do?",
    options: ["Skip re-rendering a component when its props are unchanged according to its comparison", "Store component data permanently", "Replace useState", "Automatically fetch API data"], answer: 0,
    explanation: "React.memo can skip rendering when props are unchanged, subject to its comparison and other update causes."
  },
  {
    id: 314, course: "React from Fundamentals to Projects", level: "Advanced",
    topic: "State Management",
    question: "When is useReducer often useful?",
    options: ["When state transitions involve more complex update logic", "When a page contains only static text", "When CSS needs a new color", "When no component state exists"], answer: 0,
    explanation: "useReducer organizes complex state updates through a reducer function and dispatched actions."
  },
  {
    id: 315, course: "React from Fundamentals to Projects", level: "Advanced",
    topic: "Lazy Loading",
    question: "What is React.lazy() commonly used for?",
    options: ["Loading a component dynamically when it is needed", "Automatically optimizing SQL queries", "Changing CSS variables", "Creating a global state store"], answer: 0,
    explanation: "React.lazy() enables code splitting by loading a component through a dynamic import."
  },
  {
    id: 316, course: "React from Fundamentals to Projects", level: "Advanced",
    topic: "Suspense",
    question: "What does React Suspense allow a component tree to display while waiting for supported content?",
    options: ["A fallback UI", "A database schema", "A CSS reset", "An error log only"], answer: 0,
    explanation: "Suspense displays a fallback while its children are waiting for supported loading operations."
  },
  {
    id: 317, course: "React from Fundamentals to Projects", level: "Advanced",
    topic: "Performance Optimization",
    question: "Why can unnecessary state updates affect React performance?",
    options: ["They can trigger additional rendering work", "They delete all component files", "They disable JavaScript", "They always cause a network failure"], answer: 0,
    explanation: "State updates can schedule rendering work, so avoiding unnecessary updates can improve performance."
  },
  {
    id: 318, course: "React from Fundamentals to Projects", level: "Advanced",
    topic: "Portals",
    question: "What is the purpose of React portals?",
    options: ["Render children into a DOM node outside the parent DOM hierarchy", "Create a new JavaScript language", "Replace all event handlers", "Store values in local storage"], answer: 0,
    explanation: "Portals render content into another DOM node while keeping it in the React tree."
  },
  {
    id: 319, course: "React from Fundamentals to Projects", level: "Advanced",
    topic: "Server-Side Rendering",
    question: "What is server-side rendering (SSR)?",
    options: ["Generating HTML on the server before sending it to the browser", "Rendering every element only with CSS", "Running SQL inside a browser", "Saving components as image files"], answer: 0,
    explanation: "SSR generates HTML on the server, which is sent to the browser and can later be hydrated."
  },
  {
    id: 320, course: "React from Fundamentals to Projects", level: "Advanced",
    topic: "Hydration",
    question: "What does hydration mean in a server-rendered React application?",
    options: ["Attaching React behavior to existing server-rendered HTML", "Deleting the server-rendered HTML", "Converting CSS into JavaScript", "Removing all event handlers"], answer: 0,
    explanation: "Hydration attaches React's event handling and component behavior to HTML already rendered by the server."
  },

  {
    id: 321, course: "Cybersecurity Fundamentals", level: "Beginner",
    topic: "Cybersecurity Basics",
    question: "What is the primary goal of cybersecurity?",
    options: ["Protect systems, networks, and data", "Increase internet speed", "Design websites", "Create databases"],
    answer: 0,
    explanation: "Cybersecurity protects digital systems and information from unauthorized access, attacks, and damage."
  },
  {
    id: 322, course: "Cybersecurity Fundamentals", level: "Beginner",
    topic: "CIA Triad",
    question: "What does the CIA triad stand for in cybersecurity?",
    options: ["Confidentiality, Integrity, Availability", "Control, Inspection, Access", "Cybersecurity, Internet, Authentication", "Confidentiality, Inspection, Authorization"],
    answer: 0,
    explanation: "The CIA triad represents three core security principles: confidentiality, integrity, and availability."
  },
  {
    id: 323, course: "Cybersecurity Fundamentals", level: "Beginner",
    topic: "Malware",
    question: "What is malware?",
    options: ["Malicious software designed to cause harm", "A computer hardware component", "A secure backup system", "A network cable"],
    answer: 0,
    explanation: "Malware is software created to damage systems, steal information, or perform unauthorized activities."
  },
  {
    id: 324, course: "Cybersecurity Fundamentals", level: "Beginner",
    topic: "Phishing",
    question: "What is phishing?",
    options: ["Tricking users into revealing sensitive information", "Encrypting a hard drive", "Updating antivirus software", "Testing network speed"],
    answer: 0,
    explanation: "Phishing uses deceptive messages or websites to steal credentials, financial details, or other sensitive data."
  },
  {
    id: 325, course: "Cybersecurity Fundamentals", level: "Beginner",
    topic: "Passwords",
    question: "Which password is generally the strongest?",
    options: ["P@ss123", "password", "R7!mQ9#vL2@x", "12345678"],
    answer: 2,
    explanation: "A long, unique password with varied characters is generally harder to guess or crack."
  },
  {
    id: 326, course: "Cybersecurity Fundamentals", level: "Beginner",
    topic: "Authentication",
    question: "What is authentication?",
    options: ["Verifying a user's identity", "Deleting user accounts", "Compressing files", "Blocking all network traffic"],
    answer: 0,
    explanation: "Authentication verifies that a person or system is who or what it claims to be."
  },
  {
    id: 327, course: "Cybersecurity Fundamentals", level: "Beginner",
    topic: "Two-Factor Authentication",
    question: "What does two-factor authentication require?",
    options: ["Two different types of verification factors", "Two usernames", "Two email accounts", "Two antivirus programs"],
    answer: 0,
    explanation: "Two-factor authentication combines two different factors, such as a password and a one-time code."
  },
  {
    id: 328, course: "Cybersecurity Fundamentals", level: "Beginner",
    topic: "Firewall",
    question: "What is the main purpose of a firewall?",
    options: ["Monitor and control network traffic", "Create presentation slides", "Increase screen brightness", "Store passwords in plain text"],
    answer: 0,
    explanation: "A firewall filters incoming and outgoing network traffic according to configured security rules."
  },
  {
    id: 329, course: "Cybersecurity Fundamentals", level: "Beginner",
    topic: "Antivirus",
    question: "What is antivirus software designed to do?",
    options: ["Detect and help remove malicious software", "Improve monitor resolution", "Create network cables", "Manage office documents"],
    answer: 0,
    explanation: "Antivirus software detects, blocks, and may remove malware from a device."
  },
  {
    id: 330, course: "Cybersecurity Fundamentals", level: "Beginner",
    topic: "Encryption",
    question: "What is encryption?",
    options: ["Converting readable data into an encoded form", "Deleting all stored information", "Increasing processor speed", "Creating duplicate files"],
    answer: 0,
    explanation: "Encryption transforms plaintext into ciphertext so that unauthorized parties cannot easily understand it."
  },
  {
    id: 331, course: "Cybersecurity Fundamentals", level: "Beginner",
    topic: "HTTPS",
    question: "What does HTTPS provide for web communication?",
    options: ["Encrypted communication using TLS", "Guaranteed malware-free downloads", "Unlimited internet speed", "Automatic password recovery"],
    answer: 0,
    explanation: "HTTPS uses TLS to protect data exchanged between a browser and a website."
  },
  {
    id: 332, course: "Cybersecurity Fundamentals", level: "Beginner",
    topic: "Social Engineering",
    question: "What is social engineering?",
    options: ["Manipulating people to perform unsafe actions", "Building social media applications", "Designing computer hardware", "Improving database performance"],
    answer: 0,
    explanation: "Social engineering exploits human trust, emotions, or behavior to gain unauthorized access or information."
  },
  {
    id: 333, course: "Cybersecurity Fundamentals", level: "Beginner",
    topic: "Data Backup",
    question: "Why are regular data backups important?",
    options: ["They help recover data after loss or damage", "They prevent every possible cyberattack", "They replace authentication", "They eliminate the need for updates"],
    answer: 0,
    explanation: "Backups allow data recovery after accidental deletion, hardware failure, ransomware, or other incidents."
  },
  {
    id: 334, course: "Cybersecurity Fundamentals", level: "Beginner",
    topic: "Software Updates",
    question: "Why should security updates be installed regularly?",
    options: ["They fix known vulnerabilities and bugs", "They disable all security controls", "They remove the need for passwords", "They guarantee complete anonymity"],
    answer: 0,
    explanation: "Security updates often patch vulnerabilities that attackers could otherwise exploit."
  },
  {
    id: 335, course: "Cybersecurity Fundamentals", level: "Beginner",
    topic: "Access Control",
    question: "What does the principle of least privilege mean?",
    options: ["Give users only the access they need", "Give every user administrator access", "Allow unrestricted file sharing", "Disable all user accounts"],
    answer: 0,
    explanation: "Least privilege limits permissions to the minimum necessary for a user's responsibilities."
  },
  {
    id: 336, course: "Cybersecurity Fundamentals", level: "Intermediate",
    topic: "Symmetric Encryption",
    question: "What is a key characteristic of symmetric encryption?",
    options: ["The same secret key is used for encryption and decryption", "It never uses keys", "It uses only public keys", "It cannot encrypt files"],
    answer: 0,
    explanation: "Symmetric encryption uses one shared secret key for both encryption and decryption."
  },
  {
    id: 337, course: "Cybersecurity Fundamentals", level: "Intermediate",
    topic: "Asymmetric Encryption",
    question: "Which key pair is used in asymmetric cryptography?",
    options: ["Public key and private key", "Two identical secret keys", "Username and password", "Encryption key and backup file"],
    answer: 0,
    explanation: "Asymmetric cryptography uses a mathematically related public and private key pair."
  },
  {
    id: 338, course: "Cybersecurity Fundamentals", level: "Intermediate",
    topic: "Hashing",
    question: "What is a common use of cryptographic hashing?",
    options: ["Checking data integrity", "Reversibly encrypting large files", "Assigning IP addresses", "Filtering spam messages only"],
    answer: 0,
    explanation: "A cryptographic hash produces a fixed-length digest that can help detect changes to data."
  },
  {
    id: 339, course: "Cybersecurity Fundamentals", level: "Intermediate",
    topic: "Digital Signatures",
    question: "Which key is normally used to create a digital signature?",
    options: ["Signer's private key", "Recipient's public key", "A shared Wi-Fi password", "A database index"],
    answer: 0,
    explanation: "A digital signature is created using the signer's private key and verified using the corresponding public key."
  },
  {
    id: 340, course: "Cybersecurity Fundamentals", level: "Intermediate",
    topic: "Network Security",
    question: "What is the purpose of a VPN?",
    options: ["Create an encrypted tunnel over a network", "Remove every virus from a device", "Increase storage capacity", "Replace all authentication systems"],
    answer: 0,
    explanation: "A VPN can protect traffic between a device and a VPN endpoint by creating an encrypted tunnel."
  },
  {
    id: 341, course: "Cybersecurity Fundamentals", level: "Intermediate",
    topic: "IDS and IPS",
    question: "What is the main function of an Intrusion Detection System (IDS)?",
    options: ["Detect and alert about suspicious activity", "Automatically replace computer hardware", "Create user passwords", "Encrypt every stored database"],
    answer: 0,
    explanation: "An IDS monitors activity for potential threats and generates alerts when suspicious behavior is detected."
  },
  {
    id: 342, course: "Cybersecurity Fundamentals", level: "Intermediate",
    topic: "Intrusion Prevention",
    question: "How does an Intrusion Prevention System (IPS) differ from a basic IDS?",
    options: ["An IPS can actively block detected malicious traffic", "An IPS only stores backup files", "An IPS manages employee salaries", "An IPS cannot inspect network traffic"],
    answer: 0,
    explanation: "An IPS can take preventive action, such as dropping malicious packets, rather than only generating alerts."
  },
  {
    id: 343, course: "Cybersecurity Fundamentals", level: "Intermediate",
    topic: "SQL Injection",
    question: "What is SQL injection?",
    options: ["An attack that manipulates database queries through untrusted input", "A method for compressing SQL tables", "A database backup technique", "A way to improve query indexing"],
    answer: 0,
    explanation: "SQL injection occurs when unsafe input is incorporated into SQL queries, allowing attackers to alter query behavior."
  },
  {
    id: 344, course: "Cybersecurity Fundamentals", level: "Intermediate",
    topic: "Cross-Site Scripting",
    question: "What does Cross-Site Scripting (XSS) allow an attacker to do?",
    options: ["Inject malicious scripts into web content viewed by users", "Physically damage a network switch", "Change a server's power supply", "Automatically encrypt an entire hard drive"],
    answer: 0,
    explanation: "XSS can execute attacker-controlled scripts in a victim's browser in the context of a vulnerable website."
  },
  {
    id: 345, course: "Cybersecurity Fundamentals", level: "Intermediate",
    topic: "Denial of Service",
    question: "What is the objective of a Denial-of-Service (DoS) attack?",
    options: ["Make a service unavailable to legitimate users", "Improve website accessibility", "Create secure backups", "Strengthen password policies"],
    answer: 0,
    explanation: "A DoS attack attempts to exhaust resources or disrupt a service so legitimate users cannot access it."
  },
  {
    id: 346, course: "Cybersecurity Fundamentals", level: "Intermediate",
    topic: "Ransomware",
    question: "How does ransomware commonly affect a victim's files?",
    options: ["It encrypts or locks files and demands payment", "It improves file compression", "It automatically creates secure backups", "It updates the operating system"],
    answer: 0,
    explanation: "Ransomware commonly encrypts files or restricts access and demands a ransom for restoration."
  },
  {
    id: 347, course: "Cybersecurity Fundamentals", level: "Intermediate",
    topic: "Security Patching",
    question: "What is vulnerability patching?",
    options: ["Applying updates that fix security weaknesses", "Removing all user permissions", "Disabling network monitoring", "Deleting system logs"],
    answer: 0,
    explanation: "Patching applies vendor-provided fixes to software vulnerabilities and other defects."
  },
  {
    id: 348, course: "Cybersecurity Fundamentals", level: "Intermediate",
    topic: "Risk Assessment",
    question: "In basic cybersecurity risk assessment, risk is commonly considered in terms of which factors?",
    options: ["Likelihood and impact", "Screen size and resolution", "File size and format", "CPU speed and temperature"],
    answer: 0,
    explanation: "Risk assessment commonly evaluates how likely a threat is and how serious its consequences could be."
  },
  {
    id: 349, course: "Cybersecurity Fundamentals", level: "Intermediate",
    topic: "Security Logs",
    question: "Why are security logs important?",
    options: ["They help investigate events and detect suspicious activity", "They guarantee that attacks cannot occur", "They replace access control", "They prevent all software bugs"],
    answer: 0,
    explanation: "Logs record system and network events, supporting monitoring, troubleshooting, and incident investigations."
  },
  {
    id: 350, course: "Cybersecurity Fundamentals", level: "Intermediate",
    topic: "Multi-Factor Authentication",
    question: "Which combination represents two different authentication factors?",
    options: ["Password and fingerprint", "Password and another password", "Two different usernames", "Two security questions"],
    answer: 0,
    explanation: "A password is something you know, while a fingerprint is something you are."
  },
  {
    id: 351, course: "Cybersecurity Fundamentals", level: "Advanced",
    topic: "Public Key Infrastructure",
    question: "What is the role of a Certificate Authority (CA) in Public Key Infrastructure?",
    options: ["Issue and digitally sign certificates that bind identities to public keys", "Generate all users' passwords", "Monitor physical server temperatures", "Store every encrypted network packet"],
    answer: 0,
    explanation: "A CA validates certificate requests according to its policies and signs certificates to establish trust in public keys."
  },
  {
    id: 352, course: "Cybersecurity Fundamentals", level: "Advanced",
    topic: "TLS Handshake",
    question: "What is an important purpose of the TLS handshake?",
    options: ["Authenticate endpoints as configured and establish shared session keys", "Compress every file on the client device", "Assign permanent MAC addresses", "Replace the website's domain name"],
    answer: 0,
    explanation: "The TLS handshake negotiates security parameters, authenticates the server and optionally the client, and establishes keys for protected communication."
  },
  {
    id: 353, course: "Cybersecurity Fundamentals", level: "Advanced",
    topic: "Penetration Testing",
    question: "What distinguishes an authorized penetration test from an unauthorized attack?",
    options: ["Explicit permission and an agreed scope", "Use of a particular programming language", "Testing only during daytime", "Using a computer with high processing power"],
    answer: 0,
    explanation: "Authorized penetration testing is conducted with permission and within an agreed scope and rules of engagement."
  },
  {
    id: 354, course: "Cybersecurity Fundamentals", level: "Advanced",
    topic: "Buffer Overflow",
    question: "What is a buffer overflow vulnerability?",
    options: ["Writing more data into a buffer than it can hold", "Reading a file using encryption", "Creating too many database backups", "Using a weak Wi-Fi signal"],
    answer: 0,
    explanation: "A buffer overflow occurs when data exceeds a buffer's allocated capacity and may overwrite adjacent memory."
  },
  {
    id: 355, course: "Cybersecurity Fundamentals", level: "Advanced",
    topic: "Zero-Day Vulnerability",
    question: "What is a zero-day vulnerability?",
    options: ["A software flaw that is exploited before an effective fix is available", "A vulnerability that exists for exactly zero seconds", "A flaw that affects only offline printers", "A security issue already fixed in every system"],
    answer: 0,
    explanation: "A zero-day vulnerability is exploited before a patch or effective mitigation is available to affected defenders."
  },
  {
    id: 356, course: "Cybersecurity Fundamentals", level: "Advanced",
    topic: "Incident Response",
    question: "Which phase commonly follows containment in a traditional incident response lifecycle?",
    options: ["Eradication", "Preparation", "Initial detection", "Policy approval"],
    answer: 0,
    explanation: "After containing an incident, responders typically eradicate the threat before recovering affected systems."
  },
  {
    id: 357, course: "Cybersecurity Fundamentals", level: "Advanced",
    topic: "Digital Forensics",
    question: "Why is chain of custody important in digital forensics?",
    options: ["It documents evidence handling and helps establish its integrity", "It increases the speed of network connections", "It automatically decrypts all evidence", "It replaces forensic imaging"],
    answer: 0,
    explanation: "Chain of custody records who handled evidence, when, and how, helping demonstrate that evidence was properly controlled."
  },
  {
    id: 358, course: "Cybersecurity Fundamentals", level: "Advanced",
    topic: "Zero Trust Architecture",
    question: "What is a core principle of Zero Trust security?",
    options: ["Continuously verify access rather than trusting based only on network location", "Trust every device inside the corporate network", "Disable identity verification for internal users", "Allow permanent unrestricted access"],
    answer: 0,
    explanation: "Zero Trust requires explicit verification and evaluates access using identity, device, context, and policy."
  },
  {
    id: 359, course: "Cybersecurity Fundamentals", level: "Advanced",
    topic: "SIEM",
    question: "What is the primary purpose of a SIEM platform?",
    options: ["Collect, correlate, and analyze security event data", "Design website layouts", "Replace operating systems", "Manage physical office attendance"],
    answer: 0,
    explanation: "Security Information and Event Management platforms centralize logs and correlate events to help identify threats."
  },
  {
    id: 360, course: "Cybersecurity Fundamentals", level: "Advanced",
    topic: "Threat Modeling",
    question: "What is the main purpose of threat modeling?",
    options: ["Identify potential threats and prioritize security mitigations", "Increase application loading animations", "Create user interface color palettes", "Compress application source code"],
    answer: 0,
    explanation: "Threat modeling systematically identifies assets, threats, attack paths, and appropriate security controls."
  },

  {
    id: 361, course: "Deep Learning and Neural Networks", level: "Beginner",
    topic: "Deep Learning Basics",
    question: "What is deep learning?",
    options: ["A subset of machine learning using multi-layer neural networks", "A method for managing databases", "A type of computer hardware", "A programming language"],
    answer: 0,
    explanation: "Deep learning uses neural networks with multiple layers to learn patterns from data."
  },
  {
    id: 362, course: "Deep Learning and Neural Networks", level: "Beginner",
    topic: "Neural Networks",
    question: "What is the basic computational unit of an artificial neural network?",
    options: ["Neuron", "Database", "Router", "Compiler"],
    answer: 0,
    explanation: "An artificial neuron receives inputs, applies weights and an activation function, and produces an output."
  },
  {
    id: 363, course: "Deep Learning and Neural Networks", level: "Beginner",
    topic: "Network Layers",
    question: "Which layer receives the original input data in a neural network?",
    options: ["Input layer", "Output layer", "Hidden layer", "Dropout layer"],
    answer: 0,
    explanation: "The input layer receives features from the dataset and passes them into the network."
  },
  {
    id: 364, course: "Deep Learning and Neural Networks", level: "Beginner",
    topic: "Hidden Layers",
    question: "What is the primary role of hidden layers?",
    options: ["Learn intermediate representations and patterns", "Store the final prediction only", "Display training data to users", "Connect the network to the internet"],
    answer: 0,
    explanation: "Hidden layers transform inputs into increasingly useful representations for prediction."
  },
  {
    id: 365, course: "Deep Learning and Neural Networks", level: "Beginner",
    topic: "Output Layer",
    question: "What does the output layer of a neural network produce?",
    options: ["The model's final prediction", "The original training dataset", "The computer's operating system", "The network's source code"],
    answer: 0,
    explanation: "The output layer produces the model result, such as a class score or numerical prediction."
  },
  {
    id: 366, course: "Deep Learning and Neural Networks", level: "Beginner",
    topic: "Weights and Biases",
    question: "What is the purpose of weights in a neural network?",
    options: ["Control the influence of input connections", "Store image files", "Determine the screen resolution", "Replace activation functions"],
    answer: 0,
    explanation: "Weights determine how strongly each input contributes to a neuron's computation."
  },
  {
    id: 367, course: "Deep Learning and Neural Networks", level: "Beginner",
    topic: "Bias",
    question: "What does a bias term allow a neuron to do?",
    options: ["Shift its activation independently of the weighted input sum", "Remove all input features", "Increase the size of the dataset", "Prevent every possible training error"],
    answer: 0,
    explanation: "A bias provides an adjustable offset in a neuron's weighted-sum calculation."
  },
  {
    id: 368, course: "Deep Learning and Neural Networks", level: "Beginner",
    topic: "Activation Functions",
    question: "Why are activation functions used in neural networks?",
    options: ["Introduce non-linearity", "Store training examples", "Increase the number of labels", "Replace the optimizer"],
    answer: 0,
    explanation: "Non-linear activation functions allow networks to learn complex relationships beyond linear transformations."
  },
  {
    id: 369, course: "Deep Learning and Neural Networks", level: "Beginner",
    topic: "ReLU",
    question: "What is the output of ReLU when its input is -5?",
    options: ["0", "-5", "5", "1"],
    answer: 0,
    explanation: "ReLU returns the maximum of zero and its input, so ReLU(-5) equals 0."
  },
  {
    id: 370, course: "Deep Learning and Neural Networks", level: "Beginner",
    topic: "Sigmoid",
    question: "What is the output range of the sigmoid activation function?",
    options: ["Between 0 and 1", "Between -1 and 1", "All negative values", "All positive integers"],
    answer: 0,
    explanation: "The sigmoid function maps real-valued inputs to values strictly between 0 and 1."
  },
  {
    id: 371, course: "Deep Learning and Neural Networks", level: "Beginner",
    topic: "Training Data",
    question: "What is the purpose of training data in deep learning?",
    options: ["Help the model learn parameters and patterns", "Only evaluate the final model", "Replace the neural network architecture", "Set the computer's clock"],
    answer: 0,
    explanation: "Training data provides examples from which the model learns its parameters."
  },
  {
    id: 372, course: "Deep Learning and Neural Networks", level: "Beginner",
    topic: "Loss Function",
    question: "What does a loss function measure?",
    options: ["The difference between predictions and target values", "The number of computer processors", "The size of the model's source code", "The internet connection speed"],
    answer: 0,
    explanation: "A loss function quantifies prediction error and guides model optimization."
  },
  {
    id: 373, course: "Deep Learning and Neural Networks", level: "Beginner",
    topic: "Epoch",
    question: "What is one epoch in neural network training?",
    options: ["One complete pass through the training dataset", "One prediction for a single sample", "One hidden neuron", "One model deployment"],
    answer: 0,
    explanation: "An epoch means the model has processed the entire training dataset once."
  },
  {
    id: 374, course: "Deep Learning and Neural Networks", level: "Beginner",
    topic: "Batch Size",
    question: "What does batch size specify during training?",
    options: ["Number of training examples processed before a parameter update", "Number of hidden layers", "Number of output classes", "Number of datasets stored on disk"],
    answer: 0,
    explanation: "Batch size determines how many examples are used to calculate a training update."
  },
  {
    id: 375, course: "Deep Learning and Neural Networks", level: "Beginner",
    topic: "Learning Rate",
    question: "What does the learning rate control?",
    options: ["The step size used during parameter updates", "The number of input features", "The size of the training dataset", "The number of output labels"],
    answer: 0,
    explanation: "The learning rate controls how large each optimization step is when updating model parameters."
  },
  {
    id: 376, course: "Deep Learning and Neural Networks", level: "Intermediate",
    topic: "Forward Propagation",
    question: "What happens during forward propagation?",
    options: ["Inputs pass through network layers to generate predictions", "Model weights are randomly deleted", "The training dataset is permanently changed", "Gradients are calculated by moving backward through the network"],
    answer: 0,
    explanation: "Forward propagation computes activations layer by layer until the network produces an output."
  },
  {
    id: 377, course: "Deep Learning and Neural Networks", level: "Intermediate",
    topic: "Backpropagation",
    question: "What is the main purpose of backpropagation?",
    options: ["Calculate gradients of the loss with respect to model parameters", "Generate new training labels", "Increase the number of network layers automatically", "Convert images into text files"],
    answer: 0,
    explanation: "Backpropagation applies the chain rule to compute gradients used for learning."
  },
  {
    id: 378, course: "Deep Learning and Neural Networks", level: "Intermediate",
    topic: "Gradient Descent",
    question: "How does gradient descent update model parameters?",
    options: ["Move parameters in the direction opposite to the loss gradient", "Always increase every parameter", "Randomly replace all training labels", "Remove the loss function"],
    answer: 0,
    explanation: "Gradient descent uses the negative gradient direction to reduce the loss locally."
  },
  {
    id: 379, course: "Deep Learning and Neural Networks", level: "Intermediate",
    topic: "Softmax",
    question: "Where is the softmax function commonly used?",
    options: ["Output layer for multi-class classification", "Input layer for image resizing", "Database indexing", "Network cable configuration"],
    answer: 0,
    explanation: "Softmax converts class scores into a probability distribution across mutually exclusive classes."
  },
  {
    id: 380, course: "Deep Learning and Neural Networks", level: "Intermediate",
    topic: "Cross-Entropy Loss",
    question: "Which loss function is commonly used for multi-class classification?",
    options: ["Categorical cross-entropy", "Mean absolute percentage error only", "Euclidean distance between input files", "Database transaction loss"],
    answer: 0,
    explanation: "Categorical cross-entropy compares predicted class probabilities with the target class distribution."
  },
  {
    id: 381, course: "Deep Learning and Neural Networks", level: "Intermediate",
    topic: "Overfitting",
    question: "What is overfitting in deep learning?",
    options: ["The model performs well on training data but poorly on unseen data", "The model cannot learn from training data", "The model always predicts the same class", "The model has no trainable parameters"],
    answer: 0,
    explanation: "Overfitting occurs when a model learns training-specific patterns that do not generalize well."
  },
  {
    id: 382, course: "Deep Learning and Neural Networks", level: "Intermediate",
    topic: "Dropout",
    question: "How does dropout help reduce overfitting?",
    options: ["Randomly disables selected neurons during training", "Permanently removes all hidden layers", "Duplicates every training sample", "Always increases the learning rate"],
    answer: 0,
    explanation: "Dropout randomly disables units during training, reducing excessive dependence on particular neurons."
  },
  {
    id: 383, course: "Deep Learning and Neural Networks", level: "Intermediate",
    topic: "Regularization",
    question: "What is the purpose of L2 regularization?",
    options: ["Penalize large parameter values", "Increase the number of training labels", "Remove all activation functions", "Force the training loss to become zero"],
    answer: 0,
    explanation: "L2 regularization adds a penalty based on squared parameter magnitudes to discourage overly large weights."
  },
  {
    id: 384, course: "Deep Learning and Neural Networks", level: "Intermediate",
    topic: "Convolutional Neural Networks",
    question: "What is a key strength of Convolutional Neural Networks (CNNs)?",
    options: ["Learning spatial features from grid-like data such as images", "Managing relational database transactions", "Replacing all network security systems", "Sorting text alphabetically"],
    answer: 0,
    explanation: "CNNs use convolutional filters to learn local spatial patterns such as edges, textures, and shapes."
  },
  {
    id: 385, course: "Deep Learning and Neural Networks", level: "Intermediate",
    topic: "Convolution",
    question: "What does a convolutional filter do in a CNN?",
    options: ["Detect local patterns by applying learned weights across an input", "Store the complete training dataset", "Set the optimizer's learning rate", "Convert every image into a database table"],
    answer: 0,
    explanation: "A convolutional filter slides across an input and computes feature responses using shared weights."
  },
  {
    id: 386, course: "Deep Learning and Neural Networks", level: "Intermediate",
    topic: "Pooling",
    question: "What is a common purpose of max pooling in a CNN?",
    options: ["Reduce spatial dimensions while retaining strong local activations", "Increase image resolution", "Create new output classes", "Replace all convolutional filters"],
    answer: 0,
    explanation: "Max pooling selects the largest value in local regions, reducing spatial size and computation."
  },
  {
    id: 387, course: "Deep Learning and Neural Networks", level: "Intermediate",
    topic: "Recurrent Neural Networks",
    question: "What type of data are Recurrent Neural Networks (RNNs) designed to process?",
    options: ["Sequential data", "Only unordered database records", "Only static network diagrams", "Computer hardware components"],
    answer: 0,
    explanation: "RNNs maintain a hidden state that allows information from earlier sequence steps to influence later outputs."
  },
  {
    id: 388, course: "Deep Learning and Neural Networks", level: "Intermediate",
    topic: "LSTM",
    question: "What problem are LSTM networks designed to help address?",
    options: ["Difficulty learning long-term dependencies in sequences", "Low image screen brightness", "Slow database indexing", "Lack of network connectivity"],
    answer: 0,
    explanation: "LSTMs use gates and a cell state to help preserve useful information over longer sequences."
  },
  {
    id: 389, course: "Deep Learning and Neural Networks", level: "Intermediate",
    topic: "Transfer Learning",
    question: "What is transfer learning?",
    options: ["Using knowledge from a pretrained model for a related task", "Training a model without any data", "Moving files between computer folders", "Removing all learned model weights"],
    answer: 0,
    explanation: "Transfer learning reuses features or parameters learned from one task to improve learning on another task."
  },
  {
    id: 390, course: "Deep Learning and Neural Networks", level: "Intermediate",
    topic: "Validation Data",
    question: "Why is a validation dataset used during model development?",
    options: ["To evaluate generalization during tuning and model selection", "To replace all training data", "To calculate computer memory capacity", "To permanently store model predictions"],
    answer: 0,
    explanation: "Validation data helps compare models and tune hyperparameters without using the final test set."
  },
  {
    id: 391, course: "Deep Learning and Neural Networks", level: "Advanced",
    topic: "Vanishing Gradients",
    question: "What happens in the vanishing gradient problem?",
    options: ["Gradients become extremely small in earlier layers", "All gradients become infinitely large", "The training dataset disappears", "The output layer is automatically removed"],
    answer: 0,
    explanation: "Very small gradients can prevent earlier layers from learning effectively, especially in deep or recurrent networks."
  },
  {
    id: 392, course: "Deep Learning and Neural Networks", level: "Advanced",
    topic: "Exploding Gradients",
    question: "What is a common technique for controlling exploding gradients?",
    options: ["Gradient clipping", "Increasing every gradient without limit", "Removing the optimizer", "Duplicating the output layer"],
    answer: 0,
    explanation: "Gradient clipping limits gradient magnitude to reduce unstable parameter updates."
  },
  {
    id: 393, course: "Deep Learning and Neural Networks", level: "Advanced",
    topic: "Batch Normalization",
    question: "What is a common benefit of batch normalization?",
    options: ["Normalize intermediate activations and often improve training stability", "Guarantee that a model never overfits", "Replace the need for training data", "Convert a CNN into a database"],
    answer: 0,
    explanation: "Batch normalization normalizes layer activations using batch statistics during training and can make optimization more stable."
  },
  {
    id: 394, course: "Deep Learning and Neural Networks", level: "Advanced",
    topic: "Adam Optimizer",
    question: "Which feature distinguishes the Adam optimizer?",
    options: ["It uses adaptive estimates of first and second moments of gradients", "It never calculates gradients", "It updates only the output labels", "It requires all weights to remain constant"],
    answer: 0,
    explanation: "Adam combines momentum-like first-moment estimates with second-moment estimates to adapt parameter-wise learning rates."
  },
  {
    id: 395, course: "Deep Learning and Neural Networks", level: "Advanced",
    topic: "Attention Mechanism",
    question: "What is the main function of an attention mechanism?",
    options: ["Weight the importance of different input representations", "Remove the need for model parameters", "Convert every sequence into a single fixed character", "Guarantee perfect predictions"],
    answer: 0,
    explanation: "Attention computes relevance weights so a model can focus on useful parts of its input representations."
  },
  {
    id: 396, course: "Deep Learning and Neural Networks", level: "Advanced",
    topic: "Transformers",
    question: "Which mechanism is central to the Transformer architecture?",
    options: ["Self-attention", "Max pooling only", "Database normalization", "Manual feature sorting"],
    answer: 0,
    explanation: "Transformers use self-attention to model relationships among positions in a sequence."
  },
  {
    id: 397, course: "Deep Learning and Neural Networks", level: "Advanced",
    topic: "Positional Encoding",
    question: "Why do Transformer models use positional information?",
    options: ["Self-attention alone does not inherently encode sequence order", "It increases the number of output labels", "It replaces the need for token embeddings", "It encrypts the input sequence"],
    answer: 0,
    explanation: "Positional encodings or embeddings provide information about token positions and sequence order."
  },
  {
    id: 398, course: "Deep Learning and Neural Networks", level: "Advanced",
    topic: "Model Generalization",
    question: "What does generalization mean in deep learning?",
    options: ["Performing well on new, unseen examples", "Memorizing every training example", "Reducing the number of input features to zero", "Achieving zero training time"],
    answer: 0,
    explanation: "Generalization is a model's ability to make accurate predictions on data not used for training."
  },
  {
    id: 399, course: "Deep Learning and Neural Networks", level: "Advanced",
    topic: "Hyperparameter Tuning",
    question: "Which of the following is a hyperparameter in neural network training?",
    options: ["Learning rate", "A learned weight value", "A learned bias value", "A gradient calculated for one batch"],
    answer: 0,
    explanation: "The learning rate is configured before or during training, whereas weights and biases are learned from data."
  },
  {
    id: 400, course: "Deep Learning and Neural Networks", level: "Advanced",
    topic: "Model Evaluation",
    question: "Why should a final test dataset remain separate from training and validation data?",
    options: ["To provide an unbiased final evaluation on unseen data", "To increase the number of training epochs", "To select every training batch", "To calculate the model's hidden layer count"],
    answer: 0,
    explanation: "Keeping test data separate helps estimate performance on unseen examples without tuning decisions being influenced by it."
  },

  {
    id: 401, course: "Figma UI/UX Design", level: "Beginner",
    topic: "Figma Basics",
    question: "What is Figma primarily used for?",
    options: ["UI/UX design and collaborative prototyping", "Database administration", "Video editing", "Operating system development"],
    answer: 0,
    explanation: "Figma is a collaborative design tool used to create interfaces, prototypes, and design systems."
  },
  {
    id: 402, course: "Figma UI/UX Design", level: "Beginner",
    topic: "UI Design",
    question: "What does UI stand for?",
    options: ["User Interface", "Universal Internet", "User Installation", "Unified Information"],
    answer: 0,
    explanation: "UI stands for User Interface, which includes the visual and interactive elements of a digital product."
  },
  {
    id: 403, course: "Figma UI/UX Design", level: "Beginner",
    topic: "UX Design",
    question: "What does UX stand for?",
    options: ["User Experience", "Universal Extension", "User Execution", "Unified Exchange"],
    answer: 0,
    explanation: "UX stands for User Experience and focuses on how people interact with and experience a product."
  },
  {
    id: 404, course: "Figma UI/UX Design", level: "Beginner",
    topic: "Figma Files",
    question: "What is a Figma design file used for?",
    options: ["Creating and organizing design work", "Running database queries", "Compiling programming languages", "Managing computer hardware"],
    answer: 0,
    explanation: "A Figma design file contains pages, frames, components, and other design elements."
  },
  {
    id: 405, course: "Figma UI/UX Design", level: "Beginner",
    topic: "Frames",
    question: "What is a frame in Figma?",
    options: ["A container for organizing design elements", "A type of font file", "A database table", "A color conversion formula"],
    answer: 0,
    explanation: "Frames provide containers for layouts and can represent screens, sections, or components."
  },
  {
    id: 406, course: "Figma UI/UX Design", level: "Beginner",
    topic: "Shapes",
    question: "Which Figma tool is commonly used to create a rectangle?",
    options: ["Rectangle tool", "Comment tool", "Hand tool", "Text tool"],
    answer: 0,
    explanation: "The Rectangle tool creates rectangular shapes that can be styled and resized."
  },
  {
    id: 407, course: "Figma UI/UX Design", level: "Beginner",
    topic: "Text Tool",
    question: "Which tool is used to add text in Figma?",
    options: ["Text tool", "Pen tool", "Hand tool", "Slice tool"],
    answer: 0,
    explanation: "The Text tool allows designers to add headings, labels, paragraphs, and other text elements."
  },
  {
    id: 408, course: "Figma UI/UX Design", level: "Beginner",
    topic: "Color and Fill",
    question: "What does the Fill property control in Figma?",
    options: ["The color or appearance inside an object", "The object's file name", "The number of pages", "The user's account password"],
    answer: 0,
    explanation: "Fill controls the interior appearance of an object, including solid colors, gradients, and images."
  },
  {
    id: 409, course: "Figma UI/UX Design", level: "Beginner",
    topic: "Stroke",
    question: "What does Stroke control in Figma?",
    options: ["The outline of an object", "The document's page count", "The prototype's loading time", "The font's language"],
    answer: 0,
    explanation: "Stroke controls an object's border, including its color, thickness, and alignment."
  },
  {
    id: 410, course: "Figma UI/UX Design", level: "Beginner",
    topic: "Layers",
    question: "Why are layers useful in Figma?",
    options: ["They organize and control individual design elements", "They automatically write application code", "They increase internet bandwidth", "They replace all design components"],
    answer: 0,
    explanation: "Layers help designers select, organize, rename, and manage objects within a design."
  },
  {
    id: 411, course: "Figma UI/UX Design", level: "Beginner",
    topic: "Alignment",
    question: "Why is alignment important in interface design?",
    options: ["It creates visual order and consistency", "It increases image file size", "It removes the need for typography", "It makes every element identical"],
    answer: 0,
    explanation: "Consistent alignment improves visual structure, readability, and the overall appearance of an interface."
  },
  {
    id: 412, course: "Figma UI/UX Design", level: "Beginner",
    topic: "Typography",
    question: "What is typography in UI design?",
    options: ["The arrangement and styling of text", "The process of database indexing", "The creation of network protocols", "The compression of image files"],
    answer: 0,
    explanation: "Typography concerns font selection, size, weight, spacing, and text hierarchy."
  },
  {
    id: 413, course: "Figma UI/UX Design", level: "Beginner",
    topic: "Components",
    question: "What is a component in Figma?",
    options: ["A reusable design element", "A temporary comment only", "A type of image export", "A browser extension"],
    answer: 0,
    explanation: "Components are reusable elements that help maintain consistency across designs."
  },
  {
    id: 414, course: "Figma UI/UX Design", level: "Beginner",
    topic: "Prototyping",
    question: "What is the purpose of prototyping in Figma?",
    options: ["Simulate interactions and user flows", "Store database records", "Compile source code", "Manage cloud servers"],
    answer: 0,
    explanation: "Prototypes demonstrate how users navigate and interact with interface screens."
  },
  {
    id: 415, course: "Figma UI/UX Design", level: "Beginner",
    topic: "Exporting",
    question: "Why do designers export assets from Figma?",
    options: ["To use design elements in other applications or projects", "To automatically create user research reports", "To change account permissions", "To generate database schemas"],
    answer: 0,
    explanation: "Exporting allows selected assets to be saved in formats such as PNG, JPG, SVG, or PDF."
  },
  {
    id: 416, course: "Figma UI/UX Design", level: "Intermediate",
    topic: "Auto Layout",
    question: "What is the main benefit of Auto Layout in Figma?",
    options: ["Automatically arrange elements with responsive spacing and sizing", "Convert every design into a video", "Replace all components with images", "Create user accounts"],
    answer: 0,
    explanation: "Auto Layout helps elements adapt to content and maintain consistent spacing and alignment."
  },
  {
    id: 417, course: "Figma UI/UX Design", level: "Intermediate",
    topic: "Constraints",
    question: "What do constraints control in Figma?",
    options: ["How an object's position and size relate to its parent frame", "How comments are deleted", "How fonts are installed on a computer", "How users log into Figma"],
    answer: 0,
    explanation: "Constraints define how objects behave when their parent frame is resized."
  },
  {
    id: 418, course: "Figma UI/UX Design", level: "Intermediate",
    topic: "Component Instances",
    question: "What is an instance in Figma?",
    options: ["A reusable copy linked to a main component", "An unrelated image export", "A separate Figma account", "A temporary browser cache"],
    answer: 0,
    explanation: "Instances inherit properties from their main component and can support controlled overrides."
  },
  {
    id: 419, course: "Figma UI/UX Design", level: "Intermediate",
    topic: "Component Variants",
    question: "Why are component variants useful?",
    options: ["They group related component states and styles", "They permanently delete the main component", "They convert designs into spreadsheets", "They prevent component reuse"],
    answer: 0,
    explanation: "Variants organize related versions, such as button sizes, colors, and interaction states."
  },
  {
    id: 420, course: "Figma UI/UX Design", level: "Intermediate",
    topic: "Design Systems",
    question: "What is the purpose of a design system?",
    options: ["Maintain reusable styles, components, and design guidelines", "Store user passwords", "Replace usability testing", "Manage network traffic"],
    answer: 0,
    explanation: "A design system provides shared standards and reusable resources for consistent product design."
  },
  {
    id: 421, course: "Figma UI/UX Design", level: "Intermediate",
    topic: "Color Styles",
    question: "Why use shared color styles in Figma?",
    options: ["Apply consistent colors and simplify global updates", "Increase the number of design pages", "Prevent users from changing layouts", "Automatically generate animations"],
    answer: 0,
    explanation: "Shared color styles make visual consistency easier and allow centralized style changes."
  },
  {
    id: 422, course: "Figma UI/UX Design", level: "Intermediate",
    topic: "Typography Styles",
    question: "What is a benefit of creating text styles?",
    options: ["Reuse consistent typography across the design", "Automatically translate every text layer", "Remove all font dependencies", "Convert text into database fields"],
    answer: 0,
    explanation: "Text styles standardize font properties and make typography updates easier."
  },
  {
    id: 423, course: "Figma UI/UX Design", level: "Intermediate",
    topic: "Prototyping Interactions",
    question: "What is an interaction trigger in a Figma prototype?",
    options: ["An event that starts an interaction", "A font-weight setting", "A layer naming convention", "An image export format"],
    answer: 0,
    explanation: "Triggers such as clicks, taps, or hovering start prototype interactions."
  },
  {
    id: 424, course: "Figma UI/UX Design", level: "Intermediate",
    topic: "Prototype Navigation",
    question: "What does a navigation connection between frames represent?",
    options: ["A link that moves the prototype to another screen", "A connection to a database server", "A font installation process", "A permanent deletion command"],
    answer: 0,
    explanation: "Prototype connections define how users move from one frame or screen to another."
  },
  {
    id: 425, course: "Figma UI/UX Design", level: "Intermediate",
    topic: "UX Research",
    question: "What is the main purpose of user research?",
    options: ["Understand users' needs, behaviors, and problems", "Choose colors without evidence", "Increase the number of interface elements", "Replace product testing with assumptions"],
    answer: 0,
    explanation: "User research helps designers make informed decisions based on actual user needs and behavior."
  },
  {
    id: 426, course: "Figma UI/UX Design", level: "Intermediate",
    topic: "Wireframes",
    question: "What is a wireframe?",
    options: ["A simplified representation of a page's structure and layout", "A final production database", "A fully coded application", "A compressed image format"],
    answer: 0,
    explanation: "Wireframes communicate content structure and layout before detailed visual styling."
  },
  {
    id: 427, course: "Figma UI/UX Design", level: "Intermediate",
    topic: "User Personas",
    question: "What is a user persona?",
    options: ["A research-based representation of a target user group", "A list of software licenses", "A collection of exported icons", "A prototype animation"],
    answer: 0,
    explanation: "Personas summarize relevant user characteristics, goals, needs, and behaviors based on research."
  },
  {
    id: 428, course: "Figma UI/UX Design", level: "Intermediate",
    topic: "Usability Testing",
    question: "What is the main goal of usability testing?",
    options: ["Observe users completing tasks to identify usability problems", "Measure only the computer's processing speed", "Choose a logo based on personal preference", "Count the number of design layers"],
    answer: 0,
    explanation: "Usability testing reveals where users struggle while completing realistic tasks."
  },
  {
    id: 429, course: "Figma UI/UX Design", level: "Intermediate",
    topic: "Accessibility",
    question: "Why is sufficient color contrast important?",
    options: ["It improves text readability for more users", "It guarantees every user has the same monitor", "It removes the need for labels", "It increases the number of components"],
    answer: 0,
    explanation: "Adequate contrast helps users, including people with low vision, distinguish text and interface elements."
  },
  {
    id: 430, course: "Figma UI/UX Design", level: "Intermediate",
    topic: "Responsive Design",
    question: "What is responsive interface design?",
    options: ["Adapting layouts to different screen sizes and devices", "Using one fixed layout for every screen", "Removing navigation from mobile screens", "Increasing font size without considering layout"],
    answer: 0,
    explanation: "Responsive design adapts content and layout to provide a usable experience across devices."
  },
  {
    id: 431, course: "Figma UI/UX Design", level: "Advanced",
    topic: "Design Tokens",
    question: "What are design tokens?",
    options: ["Named values for reusable design decisions such as colors and spacing", "Temporary screenshots of prototypes", "User login credentials", "Unrelated image files"],
    answer: 0,
    explanation: "Design tokens store reusable design values that help maintain consistency across products and platforms."
  },
  {
    id: 432, course: "Figma UI/UX Design", level: "Advanced",
    topic: "Variables",
    question: "How can variables improve a Figma design system?",
    options: ["Store reusable values and support different modes or contexts", "Automatically write backend APIs", "Replace all user research", "Prevent designers from creating components"],
    answer: 0,
    explanation: "Variables can hold reusable values such as colors, dimensions, and text, and support modes for different contexts."
  },
  {
    id: 433, course: "Figma UI/UX Design", level: "Advanced",
    topic: "Component Architecture",
    question: "What is a key advantage of using nested components carefully?",
    options: ["Build complex interfaces from reusable smaller elements", "Make every component independent of all styles", "Prevent design changes from propagating", "Remove the need for naming conventions"],
    answer: 0,
    explanation: "Nested components support modular design and make complex interface structures easier to maintain."
  },
  {
    id: 434, course: "Figma UI/UX Design", level: "Advanced",
    topic: "Design Handoff",
    question: "What is design handoff?",
    options: ["Providing developers with specifications and assets for implementation", "Deleting the original design file", "Replacing development with a prototype", "Exporting only the background color"],
    answer: 0,
    explanation: "Design handoff communicates layouts, measurements, assets, and interaction details to developers."
  },
  {
    id: 435, course: "Figma UI/UX Design", level: "Advanced",
    topic: "Information Architecture",
    question: "What is the main purpose of information architecture?",
    options: ["Organize content so users can find information easily", "Choose animation duration", "Increase the number of colors", "Manage design file permissions"],
    answer: 0,
    explanation: "Information architecture structures and labels content to support navigation and findability."
  },
  {
    id: 436, course: "Figma UI/UX Design", level: "Advanced",
    topic: "Interaction Design",
    question: "What is a user flow?",
    options: ["A sequence of steps a user follows to complete a goal", "A list of color values", "A collection of font files", "A method for compressing images"],
    answer: 0,
    explanation: "User flows map the steps and decisions users make while completing a task."
  },
  {
    id: 437, course: "Figma UI/UX Design", level: "Advanced",
    topic: "Usability Heuristics",
    question: "Which usability principle encourages clear feedback after a user action?",
    options: ["Visibility of system status", "Aesthetic decoration only", "Hidden navigation", "Random layout placement"],
    answer: 0,
    explanation: "Visibility of system status means users should receive timely and understandable feedback about what is happening."
  },
  {
    id: 438, course: "Figma UI/UX Design", level: "Advanced",
    topic: "Accessibility Testing",
    question: "Which practice helps make an interface more accessible to keyboard users?",
    options: ["Ensure interactive elements have a logical focus order", "Remove visible focus indicators", "Require mouse-only interactions", "Use color as the only way to communicate meaning"],
    answer: 0,
    explanation: "Logical keyboard focus order helps users navigate interactive elements without a mouse."
  },
  {
    id: 439, course: "Figma UI/UX Design", level: "Advanced",
    topic: "Design Critique",
    question: "What is the purpose of a design critique?",
    options: ["Evaluate design decisions and identify opportunities for improvement", "Assign blame to individual designers", "Prevent feedback from stakeholders", "Replace user testing in every situation"],
    answer: 0,
    explanation: "A constructive critique examines design choices against user needs and project goals."
  },
  {
    id: 440, course: "Figma UI/UX Design", level: "Advanced",
    topic: "Design Evaluation",
    question: "Which metric can help evaluate the usability of a task?",
    options: ["Task completion rate", "Number of desktop wallpapers", "Designer account age", "Total number of exported file names"],
    answer: 0,
    explanation: "Task completion rate measures the proportion of users who successfully complete a defined task."
  },

  {
    id: 441, course: "Business Analytics with Excel", level: "Beginner",
    topic: "Excel Basics",
    question: "What is Microsoft Excel primarily used for?",
    options: ["Organizing, calculating, and analyzing data", "Editing videos", "Designing 3D games", "Managing computer hardware"],
    answer: 0,
    explanation: "Excel is a spreadsheet application used for data management, calculations, and analysis."
  },
  {
    id: 442, course: "Business Analytics with Excel", level: "Beginner",
    topic: "Workbooks and Worksheets",
    question: "What is an Excel workbook?",
    options: ["A file containing one or more worksheets", "A single cell", "A formula only", "A chart without data"],
    answer: 0,
    explanation: "An Excel workbook is a spreadsheet file that can contain multiple worksheets."
  },
  {
    id: 443, course: "Business Analytics with Excel", level: "Beginner",
    topic: "Cells",
    question: "What is a cell in Excel?",
    options: ["The intersection of a row and a column", "A complete workbook", "A chart title", "A type of formula"],
    answer: 0,
    explanation: "A cell is the basic unit where data is entered, located at a row-column intersection."
  },
  {
    id: 444, course: "Business Analytics with Excel", level: "Beginner",
    topic: "Cell References",
    question: "What does the cell reference B5 represent?",
    options: ["Column B and row 5", "Row B and column 5", "Workbook B and sheet 5", "The fifth formula in column B"],
    answer: 0,
    explanation: "Excel cell references use the column letter followed by the row number."
  },
  {
    id: 445, course: "Business Analytics with Excel", level: "Beginner",
    topic: "SUM Function",
    question: "Which Excel function adds numbers?",
    options: ["SUM()", "COUNT()", "MAX()", "IF()"],
    answer: 0,
    explanation: "SUM adds numbers or values in a specified range."
  },
  {
    id: 446, course: "Business Analytics with Excel", level: "Beginner",
    topic: "AVERAGE Function",
    question: "Which function calculates the arithmetic mean?",
    options: ["AVERAGE()", "MIN()", "COUNTIF()", "ROUNDUP()"],
    answer: 0,
    explanation: "AVERAGE calculates the arithmetic mean of the supplied numeric values."
  },
  {
    id: 447, course: "Business Analytics with Excel", level: "Beginner",
    topic: "COUNT Function",
    question: "What does COUNT() do in Excel?",
    options: ["Counts cells containing numbers", "Counts only blank cells", "Adds all text values", "Finds the largest value"],
    answer: 0,
    explanation: "COUNT returns the number of cells containing numeric values in the given arguments."
  },
  {
    id: 448, course: "Business Analytics with Excel", level: "Beginner",
    topic: "MAX Function",
    question: "Which function returns the largest number in a range?",
    options: ["MAX()", "MIN()", "AVERAGE()", "COUNTA()"],
    answer: 0,
    explanation: "MAX returns the largest numeric value in the specified range."
  },
  {
    id: 449, course: "Business Analytics with Excel", level: "Beginner",
    topic: "MIN Function",
    question: "Which Excel function returns the smallest number?",
    options: ["MIN()", "MAX()", "SUM()", "PRODUCT()"],
    answer: 0,
    explanation: "MIN returns the smallest numeric value from the selected values."
  },
  {
    id: 450, course: "Business Analytics with Excel", level: "Beginner",
    topic: "IF Function",
    question: "What is the primary purpose of the IF function?",
    options: ["Return results based on a logical condition", "Create a worksheet", "Insert a picture", "Sort data alphabetically"],
    answer: 0,
    explanation: "IF checks a condition and returns one result if it is true and another if it is false."
  },
  {
    id: 451, course: "Business Analytics with Excel", level: "Beginner",
    topic: "Sorting",
    question: "What does sorting data in Excel do?",
    options: ["Arranges data in a specified order", "Deletes duplicate worksheets", "Creates formulas automatically", "Changes every cell's format"],
    answer: 0,
    explanation: "Sorting organizes records based on values, such as alphabetically or from smallest to largest."
  },
  {
    id: 452, course: "Business Analytics with Excel", level: "Beginner",
    topic: "Filtering",
    question: "What is the purpose of filtering data?",
    options: ["Display records that meet specified criteria", "Permanently delete all other records", "Change the workbook's file type", "Convert numbers into formulas"],
    answer: 0,
    explanation: "Filtering temporarily displays rows that match selected conditions while hiding other rows."
  },
  {
    id: 453, course: "Business Analytics with Excel", level: "Beginner",
    topic: "Charts",
    question: "Which chart is commonly used to show trends over time?",
    options: ["Line chart", "Pie chart", "Doughnut chart", "Radar chart"],
    answer: 0,
    explanation: "Line charts are useful for displaying changes and trends across time periods."
  },
  {
    id: 454, course: "Business Analytics with Excel", level: "Beginner",
    topic: "Conditional Formatting",
    question: "What does conditional formatting do?",
    options: ["Formats cells based on specified conditions", "Deletes rows automatically", "Creates new workbooks", "Protects a computer from malware"],
    answer: 0,
    explanation: "Conditional formatting applies visual formatting when cell values meet defined rules."
  },
  {
    id: 455, course: "Business Analytics with Excel", level: "Beginner",
    topic: "Data Validation",
    question: "What is the purpose of Data Validation in Excel?",
    options: ["Restrict or control the type of data entered into cells", "Create animated charts", "Encrypt the entire workbook", "Increase worksheet dimensions"],
    answer: 0,
    explanation: "Data Validation helps control entries using rules such as number limits, dates, and dropdown lists."
  },
  {
    id: 456, course: "Business Analytics with Excel", level: "Intermediate",
    topic: "VLOOKUP",
    question: "What does VLOOKUP do?",
    options: ["Searches for a value in the first column of a table and returns a related value", "Counts blank rows only", "Creates a line chart", "Removes all duplicate records"],
    answer: 0,
    explanation: "VLOOKUP searches vertically in the first column of a table and returns a value from a specified column."
  },
  {
    id: 457, course: "Business Analytics with Excel", level: "Intermediate",
    topic: "XLOOKUP",
    question: "What is an advantage of XLOOKUP over traditional VLOOKUP?",
    options: ["It can return results from columns on either side of the lookup column", "It only searches the first worksheet", "It cannot return exact matches", "It works only with numerical data"],
    answer: 0,
    explanation: "XLOOKUP supports lookup and return arrays independently, allowing searches in either direction."
  },
  {
    id: 458, course: "Business Analytics with Excel", level: "Intermediate",
    topic: "INDEX and MATCH",
    question: "Why are INDEX and MATCH often used together?",
    options: ["To perform flexible lookups based on row and column positions", "To create password-protected accounts", "To remove all formulas", "To generate random worksheets"],
    answer: 0,
    explanation: "MATCH finds a position and INDEX returns the value at that position, enabling flexible lookups."
  },
  {
    id: 459, course: "Business Analytics with Excel", level: "Intermediate",
    topic: "COUNTIF",
    question: "What does COUNTIF calculate?",
    options: ["The number of cells meeting a specified condition", "The sum of all text values", "The average of every worksheet", "The largest date in a workbook"],
    answer: 0,
    explanation: "COUNTIF counts cells within a range that satisfy one criterion."
  },
  {
    id: 460, course: "Business Analytics with Excel", level: "Intermediate",
    topic: "SUMIF",
    question: "What is the purpose of SUMIF?",
    options: ["Add values that meet a specified condition", "Count every blank cell", "Find the median of a dataset", "Create a chart automatically"],
    answer: 0,
    explanation: "SUMIF adds values from a range when corresponding cells satisfy the given criterion."
  },
  {
    id: 461, course: "Business Analytics with Excel", level: "Intermediate",
    topic: "Text Functions",
    question: "Which function combines text from multiple cells or strings?",
    options: ["TEXTJOIN()", "COUNT()", "MAX()", "SUBTOTAL()"],
    answer: 0,
    explanation: "TEXTJOIN combines text items using a specified delimiter and can optionally ignore empty cells."
  },
  {
    id: 462, course: "Business Analytics with Excel", level: "Intermediate",
    topic: "Date Functions",
    question: "What does the TODAY() function return?",
    options: ["The current date", "The current time only", "The first day of the year", "The last date entered in a worksheet"],
    answer: 0,
    explanation: "TODAY returns the current date as recognized by Excel's date system."
  },
  {
    id: 463, course: "Business Analytics with Excel", level: "Intermediate",
    topic: "Pivot Tables",
    question: "What is a PivotTable mainly used for?",
    options: ["Summarizing and analyzing large datasets", "Creating operating system files", "Writing programming scripts", "Encrypting workbook contents"],
    answer: 0,
    explanation: "PivotTables organize and summarize data using fields, categories, and aggregation functions."
  },
  {
    id: 464, course: "Business Analytics with Excel", level: "Intermediate",
    topic: "Pivot Charts",
    question: "What is a PivotChart?",
    options: ["A chart connected to a PivotTable or its source data", "A chart that cannot be filtered", "A static image of a worksheet", "A chart used only for text"],
    answer: 0,
    explanation: "PivotCharts visualize summarized PivotTable data and can respond to related filtering."
  },
  {
    id: 465, course: "Business Analytics with Excel", level: "Intermediate",
    topic: "Remove Duplicates",
    question: "What does Remove Duplicates do in Excel?",
    options: ["Removes repeated records based on selected columns", "Removes all blank worksheets", "Deletes every formula in a workbook", "Sorts records by font color"],
    answer: 0,
    explanation: "The Remove Duplicates feature identifies repeated rows using selected columns and removes duplicate occurrences."
  },
  {
    id: 466, course: "Business Analytics with Excel", level: "Intermediate",
    topic: "What-If Analysis",
    question: "What is the purpose of What-If Analysis?",
    options: ["Explore how changing input values affects calculated results", "Automatically delete incorrect records", "Create user login credentials", "Convert every formula into plain text"],
    answer: 0,
    explanation: "What-If Analysis tools help evaluate possible outcomes under different assumptions."
  },
  {
    id: 467, course: "Business Analytics with Excel", level: "Intermediate",
    topic: "Goal Seek",
    question: "What does Goal Seek help determine?",
    options: ["The input value needed to achieve a desired formula result", "The number of worksheets in a workbook", "The font used in a chart", "The total size of an Excel installation"],
    answer: 0,
    explanation: "Goal Seek changes one input value to find the value that produces a specified result in a formula."
  },
  {
    id: 468, course: "Business Analytics with Excel", level: "Intermediate",
    topic: "Scenario Manager",
    question: "What is Scenario Manager used for?",
    options: ["Compare results under different sets of input assumptions", "Create new database tables", "Remove all formulas from a workbook", "Protect a network from cyberattacks"],
    answer: 0,
    explanation: "Scenario Manager stores and compares different groups of input values in What-If Analysis."
  },
  {
    id: 469, course: "Business Analytics with Excel", level: "Intermediate",
    topic: "Forecasting",
    question: "Which Excel feature can help forecast future values from historical data?",
    options: ["Forecast Sheet", "Remove Duplicates", "Format Painter", "Find and Replace"],
    answer: 0,
    explanation: "Forecast Sheet can create a forecast based on historical time-series data."
  },
  {
    id: 470, course: "Business Analytics with Excel", level: "Intermediate",
    topic: "Descriptive Statistics",
    question: "Which measure represents the middle value of an ordered dataset?",
    options: ["Median", "Mean", "Range", "Variance"],
    answer: 0,
    explanation: "The median is the middle value after sorting observations, or the average of the two middle values for an even-sized dataset."
  },
  {
    id: 471, course: "Business Analytics with Excel", level: "Advanced",
    topic: "Power Query",
    question: "What is Power Query primarily used for?",
    options: ["Importing, cleaning, transforming, and combining data", "Creating animated presentations", "Managing computer passwords", "Designing mobile application interfaces"],
    answer: 0,
    explanation: "Power Query supports repeatable data extraction and transformation workflows before analysis."
  },
  {
    id: 472, course: "Business Analytics with Excel", level: "Advanced",
    topic: "Power Pivot",
    question: "What is a key purpose of Power Pivot?",
    options: ["Create data models and analyze relationships across tables", "Edit photographs", "Build website animations", "Replace worksheet formulas with images"],
    answer: 0,
    explanation: "Power Pivot supports data modeling, relationships, and calculations across multiple tables."
  },
  {
    id: 473, course: "Business Analytics with Excel", level: "Advanced",
    topic: "DAX",
    question: "What does DAX stand for in Excel data modeling?",
    options: ["Data Analysis Expressions", "Database Access Exchange", "Dynamic Application XML", "Data Automation Extension"],
    answer: 0,
    explanation: "DAX is a formula language used for calculations in Power Pivot and related Microsoft data tools."
  },
  {
    id: 474, course: "Business Analytics with Excel", level: "Advanced",
    topic: "KPI Analysis",
    question: "What is a Key Performance Indicator (KPI)?",
    options: ["A measurable value used to track progress toward a business objective", "A formatting option for cells", "A type of spreadsheet password", "A method for deleting records"],
    answer: 0,
    explanation: "KPIs measure performance against defined goals and help organizations monitor progress."
  },
  {
    id: 475, course: "Business Analytics with Excel", level: "Advanced",
    topic: "Regression Analysis",
    question: "What is regression analysis commonly used for?",
    options: ["Model relationships between variables and estimate outcomes", "Sort text alphabetically", "Remove worksheet formatting", "Create password-protected files"],
    answer: 0,
    explanation: "Regression estimates relationships between dependent and independent variables and can support prediction."
  },
  {
    id: 476, course: "Business Analytics with Excel", level: "Advanced",
    topic: "Correlation",
    question: "What does a correlation coefficient close to +1 indicate?",
    options: ["A strong positive linear relationship", "A strong negative linear relationship", "No linear relationship", "A guaranteed causal relationship"],
    answer: 0,
    explanation: "A coefficient near +1 indicates that two variables tend to increase together in a strong linear pattern; it does not establish causation."
  },
  {
    id: 477, course: "Business Analytics with Excel", level: "Advanced",
    topic: "Solver",
    question: "What is the purpose of Excel Solver?",
    options: ["Find an optimal value subject to constraints", "Create automatic backups", "Format all cells identically", "Translate worksheet content"],
    answer: 0,
    explanation: "Solver optimizes an objective cell by changing variable cells while respecting specified constraints."
  },
  {
    id: 478, course: "Business Analytics with Excel", level: "Advanced",
    topic: "Sensitivity Analysis",
    question: "What does sensitivity analysis examine?",
    options: ["How changes in input assumptions affect model outputs", "How many users opened a workbook", "How quickly a computer starts", "How many fonts are installed"],
    answer: 0,
    explanation: "Sensitivity analysis studies how changes in assumptions or input variables influence outcomes."
  },
  {
    id: 479, course: "Business Analytics with Excel", level: "Advanced",
    topic: "Dashboard Design",
    question: "What is a key characteristic of an effective business dashboard?",
    options: ["Clear visual presentation of relevant metrics and trends", "Displaying every available data field at once", "Using as many colors as possible", "Avoiding labels and context"],
    answer: 0,
    explanation: "Effective dashboards present relevant information clearly so decision-makers can understand performance quickly."
  },
  {
    id: 480, course: "Business Analytics with Excel", level: "Advanced",
    topic: "Business Decision Making",
    question: "How does business analytics support decision-making?",
    options: ["Uses data and analysis to inform business decisions", "Guarantees every decision will succeed", "Eliminates the need for business objectives", "Replaces all human judgment"],
    answer: 0,
    explanation: "Business analytics provides evidence and insights that help organizations make informed decisions."
  },

  {
    id: 481,
    course: "Java Programming",
    level: "Beginner",
    topic: "Java Basics",
    question: "Who developed Java?",
    options: ["Dennis Ritchie", "James Gosling", "Bjarne Stroustrup", "Guido van Rossum"],
    answer: 1,
    explanation: "James Gosling led the development of Java at Sun Microsystems."
  },
  {
    id: 482,
    course: "Java Programming",
    level: "Beginner",
    topic: "Java Basics",
    question: "Which file extension is used for Java source files?",
    options: [".class", ".js", ".java", ".jar"],
    answer: 2,
    explanation: "Java source code files use the .java extension."
  },
  {
    id: 483,
    course: "Java Programming",
    level: "Beginner",
    topic: "JVM",
    question: "What does JVM stand for?",
    options: ["Java Variable Method", "Java Virtual Machine", "Java Verified Module", "Joint Virtual Memory"],
    answer: 1,
    explanation: "JVM stands for Java Virtual Machine and executes Java bytecode."
  },
  {
    id: 484,
    course: "Java Programming",
    level: "Beginner",
    topic: "Data Types",
    question: "Which data type stores whole numbers in Java?",
    options: ["int", "float", "boolean", "char"],
    answer: 0,
    explanation: "The int data type stores 32-bit signed integer values."
  },
  {
    id: 485,
    course: "Java Programming",
    level: "Beginner",
    topic: "Variables",
    question: "Which is a valid Java variable declaration?",
    options: ["int 2value;", "int my-value;", "int myValue;", "int class;"],
    answer: 2,
    explanation: "myValue is a valid identifier and can be used as an integer variable."
  },
  {
    id: 486,
    course: "Java Programming",
    level: "Beginner",
    topic: "Output",
    question: "Which statement prints text in Java?",
    options: ["print.text()", "System.out.println()", "console.write()", "echo()"],
    answer: 1,
    explanation: "System.out.println() prints output followed by a new line."
  },
  {
    id: 487,
    course: "Java Programming",
    level: "Beginner",
    topic: "Operators",
    question: "Which operator checks equality between primitive values?",
    options: ["=", "==", "!=", "=>"],
    answer: 1,
    explanation: "The == operator compares primitive values for equality."
  },
  {
    id: 488,
    course: "Java Programming",
    level: "Beginner",
    topic: "Conditions",
    question: "Which keyword executes code when an if condition is false?",
    options: ["for", "while", "else", "break"],
    answer: 2,
    explanation: "The else block executes when its associated if condition is false."
  },
  {
    id: 489,
    course: "Java Programming",
    level: "Beginner",
    topic: "Loops",
    question: "Which loop executes its body at least once?",
    options: ["for", "while", "do-while", "enhanced for"],
    answer: 2,
    explanation: "A do-while loop checks its condition after executing the body."
  },
  {
    id: 490,
    course: "Java Programming",
    level: "Beginner",
    topic: "Arrays",
    question: "What is the first index of a Java array?",
    options: ["1", "-1", "0", "Depends on array size"],
    answer: 2,
    explanation: "Java arrays use zero-based indexing."
  },
  {
    id: 491,
    course: "Java Programming",
    level: "Beginner",
    topic: "Strings",
    question: "Which method returns the length of a Java String?",
    options: ["size()", "length()", "count()", "getSize()"],
    answer: 1,
    explanation: "The length() method returns the number of characters in a String."
  },
  {
    id: 492,
    course: "Java Programming",
    level: "Beginner",
    topic: "Input",
    question: "Which class is commonly used to read keyboard input?",
    options: ["Scanner", "Printer", "FileWriter", "StringBuilder"],
    answer: 0,
    explanation: "Scanner can read user input from System.in."
  },
  {
    id: 493,
    course: "Java Programming",
    level: "Beginner",
    topic: "Methods",
    question: "Which keyword sends a value back from a method?",
    options: ["break", "return", "continue", "static"],
    answer: 1,
    explanation: "The return statement sends a method's result back to its caller."
  },
  {
    id: 494,
    course: "Java Programming",
    level: "Beginner",
    topic: "Comments",
    question: "Which symbol begins a single-line comment in Java?",
    options: ["##", "//", "<!--", "**"],
    answer: 1,
    explanation: "Java uses // to begin a single-line comment."
  },
  {
    id: 495,
    course: "Java Programming",
    level: "Beginner",
    topic: "Boolean",
    question: "Which two values can a boolean variable store?",
    options: ["0 and 1 only", "Yes and No", "true and false", "On and Off"],
    answer: 2,
    explanation: "Java boolean variables store either true or false."
  },

  {
    id: 496,
    course: "Java Programming",
    level: "Intermediate",
    topic: "OOP",
    question: "What is a class in Java?",
    options: ["A blueprint for objects", "A loop structure", "A package manager", "A primitive data type"],
    answer: 0,
    explanation: "A class defines the fields and methods that its objects can have."
  },
  {
    id: 497,
    course: "Java Programming",
    level: "Intermediate",
    topic: "Objects",
    question: "Which keyword creates an object in Java?",
    options: ["class", "new", "this", "object"],
    answer: 1,
    explanation: "The new keyword creates an object and allocates memory for it."
  },
  {
    id: 498,
    course: "Java Programming",
    level: "Intermediate",
    topic: "Constructors",
    question: "What is the main purpose of a constructor?",
    options: ["To initialize an object", "To destroy a class", "To import packages", "To repeat a loop"],
    answer: 0,
    explanation: "A constructor initializes an object when it is created."
  },
  {
    id: 499,
    course: "Java Programming",
    level: "Intermediate",
    topic: "Inheritance",
    question: "Which keyword allows a Java class to inherit another class?",
    options: ["implements", "extends", "inherits", "super"],
    answer: 1,
    explanation: "The extends keyword establishes class inheritance."
  },
  {
    id: 500,
    course: "Java Programming",
    level: "Intermediate",
    topic: "Interfaces",
    question: "Which keyword is used when a class implements an interface?",
    options: ["extends", "inherits", "implements", "interface"],
    answer: 2,
    explanation: "A class uses implements to provide an interface's required methods."
  },
  {
    id: 501,
    course: "Java Programming",
    level: "Intermediate",
    topic: "Encapsulation",
    question: "What is encapsulation?",
    options: ["Combining data and methods while controlling access", "Running multiple threads", "Converting code into bytecode", "Creating multiple packages"],
    answer: 0,
    explanation: "Encapsulation bundles data with methods and controls access using access modifiers."
  },
  {
    id: 502,
    course: "Java Programming",
    level: "Intermediate",
    topic: "Polymorphism",
    question: "What does polymorphism allow in Java?",
    options: ["One interface with different implementations", "Only one object per class", "Automatic database creation", "Removing all methods"],
    answer: 0,
    explanation: "Polymorphism allows the same method or reference to work with different object types."
  },
  {
    id: 503,
    course: "Java Programming",
    level: "Intermediate",
    topic: "Method Overloading",
    question: "When does method overloading occur?",
    options: ["Methods have the same name but different parameter lists", "Methods have different names only", "A method is deleted", "A class implements an interface"],
    answer: 0,
    explanation: "Overloaded methods share a name but differ in their parameter lists."
  },
  {
    id: 504,
    course: "Java Programming",
    level: "Intermediate",
    topic: "Method Overriding",
    question: "What is method overriding?",
    options: ["Defining a subclass method with a compatible signature to replace inherited behavior", "Creating two constructors", "Changing a variable's data type", "Importing a superclass"],
    answer: 0,
    explanation: "Overriding lets a subclass provide its own implementation of an inherited method."
  },
  {
    id: 505,
    course: "Java Programming",
    level: "Intermediate",
    topic: "Exception Handling",
    question: "Which block handles an exception in Java?",
    options: ["try", "catch", "throw", "import"],
    answer: 1,
    explanation: "A catch block handles a matching exception thrown from its associated try block."
  },
  {
    id: 506,
    course: "Java Programming",
    level: "Intermediate",
    topic: "Exception Handling",
    question: "Which block normally executes whether an exception occurs or not?",
    options: ["catch", "throw", "finally", "case"],
    answer: 2,
    explanation: "The finally block normally executes after try and catch, including when an exception occurs."
  },
  {
    id: 507,
    course: "Java Programming",
    level: "Intermediate",
    topic: "Collections",
    question: "Which Java collection stores unique elements?",
    options: ["ArrayList", "HashSet", "LinkedList", "Vector"],
    answer: 1,
    explanation: "HashSet stores unique elements and does not guarantee iteration order."
  },
  {
    id: 508,
    course: "Java Programming",
    level: "Intermediate",
    topic: "Collections",
    question: "Which interface represents an ordered collection that allows duplicate elements?",
    options: ["Set", "List", "Map", "Queue"],
    answer: 1,
    explanation: "The List interface maintains element order and allows duplicates."
  },
  {
    id: 509,
    course: "Java Programming",
    level: "Intermediate",
    topic: "Access Modifiers",
    question: "Which access modifier allows access from anywhere?",
    options: ["private", "protected", "public", "default"],
    answer: 2,
    explanation: "The public modifier allows access from any class, subject to module accessibility rules."
  },
  {
    id: 510,
    course: "Java Programming",
    level: "Intermediate",
    topic: "Static Keyword",
    question: "What does the static keyword indicate for a class member?",
    options: ["It belongs to the class rather than individual instances", "It can never be accessed", "It belongs only to one object", "It automatically becomes private"],
    answer: 0,
    explanation: "A static member belongs to the class and is shared rather than separately stored per instance."
  },

  {
    id: 511,
    course: "Java Programming",
    level: "Advanced",
    topic: "Generics",
    question: "What is the main benefit of Java Generics?",
    options: ["Compile-time type safety", "Automatic threading", "Faster network access", "Automatic database connection"],
    answer: 0,
    explanation: "Generics provide stronger compile-time type checking and reduce the need for explicit casting."
  },
  {
    id: 512,
    course: "Java Programming",
    level: "Advanced",
    topic: "Multithreading",
    question: "Which method starts a new thread in Java?",
    options: ["run()", "start()", "execute()", "begin()"],
    answer: 1,
    explanation: "start() schedules a new thread, which then executes its run() method."
  },
  {
    id: 513,
    course: "Java Programming",
    level: "Advanced",
    topic: "Synchronization",
    question: "What is the purpose of synchronized in Java?",
    options: ["To control concurrent access to shared resources", "To delete objects", "To import classes", "To stop compilation"],
    answer: 0,
    explanation: "synchronized provides mutual exclusion when accessing protected code or data."
  },
  {
    id: 514,
    course: "Java Programming",
    level: "Advanced",
    topic: "Lambda Expressions",
    question: "Which symbol separates parameters from the body in a lambda expression?",
    options: ["::", "->", "=>", "<-"],
    answer: 1,
    explanation: "The arrow operator -> separates lambda parameters from the expression or statement body."
  },
  {
    id: 515,
    course: "Java Programming",
    level: "Advanced",
    topic: "Stream API",
    question: "Which Stream operation transforms each element?",
    options: ["filter()", "map()", "count()", "forEach()"],
    answer: 1,
    explanation: "map() applies a function to each stream element and produces transformed elements."
  },
  {
    id: 516,
    course: "Java Programming",
    level: "Advanced",
    topic: "JDBC",
    question: "What is JDBC used for?",
    options: ["Connecting Java applications to databases", "Designing web page layouts", "Creating animations", "Managing operating system processes"],
    answer: 0,
    explanation: "JDBC provides an API for connecting to and interacting with databases."
  },
  {
    id: 517,
    course: "Java Programming",
    level: "Advanced",
    topic: "Memory Management",
    question: "What is garbage collection in Java?",
    options: ["Automatic reclamation of unreachable objects", "Manual deletion of source files", "Automatic compilation", "Database backup"],
    answer: 0,
    explanation: "The garbage collector reclaims heap memory occupied by objects that are no longer reachable."
  },
  {
    id: 518,
    course: "Java Programming",
    level: "Advanced",
    topic: "Functional Programming",
    question: "What is a functional interface?",
    options: ["An interface with exactly one abstract method", "An interface with no methods", "A class with only static fields", "An interface with only constructors"],
    answer: 0,
    explanation: "A functional interface has exactly one abstract method and can be implemented using a lambda expression."
  },
  {
    id: 519,
    course: "Java Programming",
    level: "Advanced",
    topic: "Concurrency",
    question: "Which Java class provides a thread-safe atomic integer?",
    options: ["StringBuilder", "AtomicInteger", "ArrayList", "HashMap"],
    answer: 1,
    explanation: "AtomicInteger supports atomic integer operations suitable for concurrent programming."
  },
  {
    id: 520,
    course: "Java Programming",
    level: "Advanced",
    topic: "Design Patterns",
    question: "What is the main purpose of the Singleton pattern?",
    options: ["Ensure a class has only one instance", "Create unlimited subclasses", "Prevent object creation completely", "Convert classes into interfaces"],
    answer: 0,
    explanation: "The Singleton pattern controls construction so a class has one shared instance."
  },

  {
    id: 521,
    course: "C Programming",
    level: "Beginner",
    topic: "C Basics",
    question: "Who developed the C programming language?",
    options: ["James Gosling", "Dennis Ritchie", "Bjarne Stroustrup", "Guido van Rossum"],
    answer: 1,
    explanation: "Dennis Ritchie developed C at Bell Labs."
  },
  {
    id: 522,
    course: "C Programming",
    level: "Beginner",
    topic: "C Basics",
    question: "Which file extension is commonly used for C source files?",
    options: [".cpp", ".java", ".c", ".py"],
    answer: 2,
    explanation: "C source files commonly use the .c extension."
  },
  {
    id: 523,
    course: "C Programming",
    level: "Beginner",
    topic: "Structure",
    question: "Which function is the usual entry point of a C program?",
    options: ["start()", "main()", "run()", "init()"],
    answer: 1,
    explanation: "Execution of a hosted C program begins in the main function."
  },
  {
    id: 524,
    course: "C Programming",
    level: "Beginner",
    topic: "Output",
    question: "Which function displays formatted output in C?",
    options: ["scanf()", "printf()", "input()", "display()"],
    answer: 1,
    explanation: "printf() displays formatted output on the standard output stream."
  },
  {
    id: 525,
    course: "C Programming",
    level: "Beginner",
    topic: "Input",
    question: "Which function commonly reads formatted input in C?",
    options: ["printf()", "scanf()", "puts()", "write()"],
    answer: 1,
    explanation: "scanf() reads formatted input from the standard input stream."
  },
  {
    id: 526,
    course: "C Programming",
    level: "Beginner",
    topic: "Data Types",
    question: "Which data type stores a single character in C?",
    options: ["int", "float", "char", "double"],
    answer: 2,
    explanation: "The char type is used to store character values."
  },
  {
    id: 527,
    course: "C Programming",
    level: "Beginner",
    topic: "Variables",
    question: "Which is a valid C variable declaration?",
    options: ["int 2num;", "int my-num;", "int myNum;", "int float;"],
    answer: 2,
    explanation: "myNum is a valid identifier for an integer variable."
  },
  {
    id: 528,
    course: "C Programming",
    level: "Beginner",
    topic: "Operators",
    question: "What is the result of 17 % 5 in C?",
    options: ["2", "3", "5", "12"],
    answer: 0,
    explanation: "The modulo operator returns the remainder, which is 2."
  },
  {
    id: 529,
    course: "C Programming",
    level: "Beginner",
    topic: "Conditions",
    question: "Which keyword executes an alternative block when an if condition is false?",
    options: ["for", "else", "break", "return"],
    answer: 1,
    explanation: "The else keyword defines the alternative branch of an if statement."
  },
  {
    id: 530,
    course: "C Programming",
    level: "Beginner",
    topic: "Loops",
    question: "Which loop is especially useful when the number of iterations is known?",
    options: ["for", "switch", "goto", "typedef"],
    answer: 0,
    explanation: "A for loop conveniently combines initialization, condition and update."
  },
  {
    id: 531,
    course: "C Programming",
    level: "Beginner",
    topic: "Arrays",
    question: "What is the first index of a C array?",
    options: ["1", "-1", "0", "2"],
    answer: 2,
    explanation: "C arrays use zero-based indexing."
  },
  {
    id: 532,
    course: "C Programming",
    level: "Beginner",
    topic: "Strings",
    question: "Which character marks the end of a C string?",
    options: ["\\n", "\\0", "\\t", "\\b"],
    answer: 1,
    explanation: "A C string ends with the null character, written as \\0."
  },
  {
    id: 533,
    course: "C Programming",
    level: "Beginner",
    topic: "Functions",
    question: "Which keyword sends a value back from a function?",
    options: ["break", "continue", "return", "void"],
    answer: 2,
    explanation: "The return statement ends a function and can return a value."
  },
  {
    id: 534,
    course: "C Programming",
    level: "Beginner",
    topic: "Comments",
    question: "Which symbol begins a single-line comment in C?",
    options: ["//", "##", "<!--", "**"],
    answer: 0,
    explanation: "C supports // for single-line comments."
  },
  {
    id: 535,
    course: "C Programming",
    level: "Beginner",
    topic: "Preprocessor",
    question: "Which directive includes a header file?",
    options: ["#define", "#include", "#ifdef", "#endif"],
    answer: 1,
    explanation: "The #include directive makes header file declarations available to a source file."
  },

  {
    id: 536,
    course: "C Programming",
    level: "Intermediate",
    topic: "Pointers",
    question: "What does a pointer store in C?",
    options: ["An address", "A character only", "A loop condition", "A file name"],
    answer: 0,
    explanation: "A pointer stores the memory address of an object or function."
  },
  {
    id: 537,
    course: "C Programming",
    level: "Intermediate",
    topic: "Pointers",
    question: "Which operator obtains the address of a variable?",
    options: ["*", "&", "%", "#"],
    answer: 1,
    explanation: "The & operator obtains the address of an object."
  },
  {
    id: 538,
    course: "C Programming",
    level: "Intermediate",
    topic: "Pointers",
    question: "Which operator dereferences a pointer?",
    options: ["&", "*", "->", "%"],
    answer: 1,
    explanation: "The unary * operator accesses the object pointed to by a pointer."
  },
  {
    id: 539,
    course: "C Programming",
    level: "Intermediate",
    topic: "Structures",
    question: "Which keyword defines a structure in C?",
    options: ["class", "struct", "record", "object"],
    answer: 1,
    explanation: "The struct keyword defines a structure containing related members."
  },
  {
    id: 540,
    course: "C Programming",
    level: "Intermediate",
    topic: "Structures",
    question: "Which operator accesses a structure member through a structure variable?",
    options: ["->", ".", "::", "&"],
    answer: 1,
    explanation: "The dot operator accesses a member through a structure variable."
  },
  {
    id: 541,
    course: "C Programming",
    level: "Intermediate",
    topic: "Structures",
    question: "Which operator accesses a structure member through a pointer?",
    options: [".", "->", "::", "#"],
    answer: 1,
    explanation: "The arrow operator accesses a member through a pointer to a structure."
  },
  {
    id: 542,
    course: "C Programming",
    level: "Intermediate",
    topic: "Unions",
    question: "How do union members share memory in C?",
    options: ["Each gets separate storage", "They share the same memory area", "They are stored only in registers", "They cannot store values"],
    answer: 1,
    explanation: "All union members share the same memory location."
  },
  {
    id: 543,
    course: "C Programming",
    level: "Intermediate",
    topic: "Dynamic Memory",
    question: "Which function allocates uninitialized memory dynamically?",
    options: ["malloc()", "free()", "printf()", "strlen()"],
    answer: 0,
    explanation: "malloc() allocates a block of uninitialized memory."
  },
  {
    id: 544,
    course: "C Programming",
    level: "Intermediate",
    topic: "Dynamic Memory",
    question: "Which function releases dynamically allocated memory?",
    options: ["malloc()", "calloc()", "free()", "realloc()"],
    answer: 2,
    explanation: "free() releases memory previously allocated dynamically."
  },
  {
    id: 545,
    course: "C Programming",
    level: "Intermediate",
    topic: "Dynamic Memory",
    question: "What is the purpose of calloc()?",
    options: ["Allocate memory initialized to zero", "Release allocated memory", "Print array elements", "Open a file"],
    answer: 0,
    explanation: "calloc() allocates memory for an array and initializes its bytes to zero."
  },
  {
    id: 546,
    course: "C Programming",
    level: "Intermediate",
    topic: "File Handling",
    question: "Which function opens a file in C?",
    options: ["fopen()", "fclose()", "fprintf()", "fread()"],
    answer: 0,
    explanation: "fopen() opens a file and returns a file stream pointer."
  },
  {
    id: 547,
    course: "C Programming",
    level: "Intermediate",
    topic: "File Handling",
    question: "Which function closes an opened file stream?",
    options: ["fopen()", "fclose()", "fwrite()", "fscanf()"],
    answer: 1,
    explanation: "fclose() closes a file stream and releases associated resources."
  },
  {
    id: 548,
    course: "C Programming",
    level: "Intermediate",
    topic: "Recursion",
    question: "What is essential to prevent infinite recursion?",
    options: ["A base case", "A global variable", "A file pointer", "A union"],
    answer: 0,
    explanation: "A base case provides a condition that stops recursive calls."
  },
  {
    id: 549,
    course: "C Programming",
    level: "Intermediate",
    topic: "Preprocessor",
    question: "Which directive defines a macro in C?",
    options: ["#include", "#define", "#return", "#main"],
    answer: 1,
    explanation: "#define creates a macro that the preprocessor expands."
  },
  {
    id: 550,
    course: "C Programming",
    level: "Intermediate",
    topic: "Enumerations",
    question: "Which keyword declares an enumeration in C?",
    options: ["enum", "union", "typedef", "struct"],
    answer: 0,
    explanation: "The enum keyword defines a type consisting of named integer constants."
  },

  {
    id: 551,
    course: "C Programming",
    level: "Advanced",
    topic: "Function Pointers",
    question: "What does a function pointer store?",
    options: ["Address of a function", "Address of a file", "An integer only", "A structure variable"],
    answer: 0,
    explanation: "A function pointer stores the address of a function and can be used to call it."
  },
  {
    id: 552,
    course: "C Programming",
    level: "Advanced",
    topic: "Pointer Arithmetic",
    question: "If an int pointer is incremented by one, how far does it advance?",
    options: ["One byte always", "By sizeof(int) bytes", "Two bytes always", "Four bytes always"],
    answer: 1,
    explanation: "Pointer arithmetic advances by the size of the pointed-to type."
  },
  {
    id: 553,
    course: "C Programming",
    level: "Advanced",
    topic: "Memory Management",
    question: "What is a memory leak?",
    options: ["Memory is allocated but no longer reachable for release", "A variable changes its value", "A file cannot be opened", "A pointer stores zero"],
    answer: 0,
    explanation: "A memory leak occurs when allocated memory is no longer accessible for deallocation."
  },
  {
    id: 554,
    course: "C Programming",
    level: "Advanced",
    topic: "Linked Lists",
    question: "What does each node in a singly linked list typically contain?",
    options: ["Data and a pointer to the next node", "Only an array index", "Two file handles", "Only a loop condition"],
    answer: 0,
    explanation: "A singly linked list node contains data and a link to the next node."
  },
  {
    id: 555,
    course: "C Programming",
    level: "Advanced",
    topic: "Stacks",
    question: "Which principle does a stack follow?",
    options: ["FIFO", "LIFO", "Random order", "Sorted order"],
    answer: 1,
    explanation: "A stack follows Last In, First Out order."
  },
  {
    id: 556,
    course: "C Programming",
    level: "Advanced",
    topic: "Queues",
    question: "Which principle does a standard queue follow?",
    options: ["LIFO", "FIFO", "Reverse sorting", "Random access"],
    answer: 1,
    explanation: "A standard queue follows First In, First Out order."
  },
  {
    id: 557,
    course: "C Programming",
    level: "Advanced",
    topic: "Bitwise Operations",
    question: "Which operator performs bitwise AND in C?",
    options: ["&&", "&", "||", "!"],
    answer: 1,
    explanation: "The single ampersand operator performs bitwise AND."
  },
  {
    id: 558,
    course: "C Programming",
    level: "Advanced",
    topic: "Algorithms",
    question: "What is the average time complexity of binary search on a sorted array?",
    options: ["O(n)", "O(n²)", "O(log n)", "O(1)"],
    answer: 2,
    explanation: "Binary search halves the search interval at every step."
  },
  {
    id: 559,
    course: "C Programming",
    level: "Advanced",
    topic: "Sorting",
    question: "What is the average time complexity of quicksort?",
    options: ["O(n)", "O(n log n)", "O(n²)", "O(log n)"],
    answer: 1,
    explanation: "Quicksort has average-case O(n log n) time complexity."
  },
  {
    id: 560,
    course: "C Programming",
    level: "Advanced",
    topic: "Preprocessor",
    question: "What is the purpose of include guards in header files?",
    options: ["Prevent repeated inclusion of header contents", "Allocate memory", "Create functions automatically", "Execute loops"],
    answer: 0,
    explanation: "Include guards prevent the same header contents from being processed repeatedly in one translation unit."
  },

  {
    id: 561,
    course: "C++ Programming",
    level: "Beginner",
    topic: "C++ Basics",
    question: "Who developed C++?",
    options: ["Dennis Ritchie", "James Gosling", "Bjarne Stroustrup", "Guido van Rossum"],
    answer: 2,
    explanation: "Bjarne Stroustrup developed C++ as an extension of the C programming language."
  },
  {
    id: 562,
    course: "C++ Programming",
    level: "Beginner",
    topic: "C++ Basics",
    question: "Which file extension is commonly used for C++ source files?",
    options: [".py", ".java", ".cpp", ".html"],
    answer: 2,
    explanation: ".cpp is a commonly used extension for C++ source files."
  },
  {
    id: 563,
    course: "C++ Programming",
    level: "Beginner",
    topic: "Output",
    question: "Which object is commonly used for output in C++?",
    options: ["cin", "cout", "cerrin", "input"],
    answer: 1,
    explanation: "cout is the standard output stream object."
  },
  {
    id: 564,
    course: "C++ Programming",
    level: "Beginner",
    topic: "Input",
    question: "Which operator is used with cin to read input?",
    options: ["<<", ">>", "==", "&&"],
    answer: 1,
    explanation: "The extraction operator >> reads input into variables using cin."
  },
  {
    id: 565,
    course: "C++ Programming",
    level: "Beginner",
    topic: "Data Types",
    question: "Which data type stores whole numbers?",
    options: ["float", "char", "int", "bool"],
    answer: 2,
    explanation: "The int type represents integer values."
  },
  {
    id: 566,
    course: "C++ Programming",
    level: "Beginner",
    topic: "Variables",
    question: "Which is a valid C++ variable declaration?",
    options: ["int 2value;", "int my-value;", "int myValue;", "int class;"],
    answer: 2,
    explanation: "myValue is a valid identifier for an integer variable."
  },
  {
    id: 567,
    course: "C++ Programming",
    level: "Beginner",
    topic: "Operators",
    question: "Which operator checks equality between two values?",
    options: ["=", "==", "!=", "++"],
    answer: 1,
    explanation: "The == operator compares two values for equality."
  },
  {
    id: 568,
    course: "C++ Programming",
    level: "Beginner",
    topic: "Conditions",
    question: "Which keyword provides an alternative branch after if?",
    options: ["repeat", "else", "loop", "case"],
    answer: 1,
    explanation: "The else keyword executes an alternative block when the if condition is false."
  },
  {
    id: 569,
    course: "C++ Programming",
    level: "Beginner",
    topic: "Loops",
    question: "Which loop is commonly used when the number of iterations is known?",
    options: ["for", "switch", "goto", "class"],
    answer: 0,
    explanation: "A for loop conveniently combines initialization, condition and update."
  },
  {
    id: 570,
    course: "C++ Programming",
    level: "Beginner",
    topic: "Arrays",
    question: "What is the first index of a C++ array?",
    options: ["1", "-1", "0", "2"],
    answer: 2,
    explanation: "C++ arrays use zero-based indexing."
  },
  {
    id: 571,
    course: "C++ Programming",
    level: "Beginner",
    topic: "Functions",
    question: "Which keyword specifies that a function returns no value?",
    options: ["null", "empty", "void", "static"],
    answer: 2,
    explanation: "The void return type indicates that a function does not return a value."
  },
  {
    id: 572,
    course: "C++ Programming",
    level: "Beginner",
    topic: "Strings",
    question: "Which header provides the std::string class?",
    options: ["<iostream>", "<string>", "<cmath>", "<fstream>"],
    answer: 1,
    explanation: "The <string> header provides the standard string class."
  },
  {
    id: 573,
    course: "C++ Programming",
    level: "Beginner",
    topic: "Comments",
    question: "Which symbol begins a single-line comment in C++?",
    options: ["//", "##", "<!--", "**"],
    answer: 0,
    explanation: "The // symbol begins a single-line comment."
  },
  {
    id: 574,
    course: "C++ Programming",
    level: "Beginner",
    topic: "Namespaces",
    question: "Which keyword declares a namespace?",
    options: ["package", "module", "namespace", "scope"],
    answer: 2,
    explanation: "The namespace keyword declares a named scope."
  },
  {
    id: 575,
    course: "C++ Programming",
    level: "Beginner",
    topic: "Boolean",
    question: "Which two values can a bool variable store?",
    options: ["0 and 1 only", "true and false", "Yes and No", "On and Off"],
    answer: 1,
    explanation: "The bool type represents true and false values."
  },

  {
    id: 576,
    course: "C++ Programming",
    level: "Intermediate",
    topic: "Classes and Objects",
    question: "Which keyword defines a class in C++?",
    options: ["object", "class", "structtype", "define"],
    answer: 1,
    explanation: "The class keyword defines a user-defined class in C++."
  },
  {
    id: 577,
    course: "C++ Programming",
    level: "Intermediate",
    topic: "Objects",
    question: "What is an object in C++?",
    options: ["An instance of a class", "A header file", "A loop statement", "A namespace"],
    answer: 0,
    explanation: "An object is an instance of a class."
  },
  {
    id: 578,
    course: "C++ Programming",
    level: "Intermediate",
    topic: "Constructors",
    question: "What is the main purpose of a constructor?",
    options: ["Initialize an object", "Delete a class", "Import a library", "Start a loop"],
    answer: 0,
    explanation: "A constructor initializes an object when it is created."
  },
  {
    id: 579,
    course: "C++ Programming",
    level: "Intermediate",
    topic: "Destructors",
    question: "Which symbol identifies a destructor in C++?",
    options: ["!", "~", "#", "&"],
    answer: 1,
    explanation: "A destructor has the class name preceded by the tilde symbol."
  },
  {
    id: 580,
    course: "C++ Programming",
    level: "Intermediate",
    topic: "Encapsulation",
    question: "What is encapsulation?",
    options: ["Combining data and methods while controlling access", "Creating multiple programs", "Running loops repeatedly", "Converting integers to strings"],
    answer: 0,
    explanation: "Encapsulation bundles data and related methods while controlling access."
  },
  {
    id: 581,
    course: "C++ Programming",
    level: "Intermediate",
    topic: "Inheritance",
    question: "What is inheritance in C++?",
    options: ["Creating a class based on another class", "Deleting an object", "Importing a header", "Repeating a function"],
    answer: 0,
    explanation: "Inheritance allows a derived class to reuse and extend a base class."
  },
  {
    id: 582,
    course: "C++ Programming",
    level: "Intermediate",
    topic: "Polymorphism",
    question: "Which keyword enables runtime polymorphism through a base-class pointer?",
    options: ["static", "virtual", "friend", "const"],
    answer: 1,
    explanation: "Virtual functions support runtime dispatch when called through suitable base-class references or pointers."
  },
  {
    id: 583,
    course: "C++ Programming",
    level: "Intermediate",
    topic: "Function Overloading",
    question: "When does function overloading occur?",
    options: ["Functions share a name but have different parameter lists", "Functions have different return types only", "A function is deleted", "A class inherits another class"],
    answer: 0,
    explanation: "Overloaded functions have the same name but different parameter lists."
  },
  {
    id: 584,
    course: "C++ Programming",
    level: "Intermediate",
    topic: "Operator Overloading",
    question: "What does operator overloading allow?",
    options: ["Giving operators suitable behavior for user-defined types", "Changing operator precedence", "Creating new operator symbols", "Removing built-in operators"],
    answer: 0,
    explanation: "Operator overloading defines how supported operators behave with user-defined types."
  },
  {
    id: 585,
    course: "C++ Programming",
    level: "Intermediate",
    topic: "Pointers",
    question: "Which operator obtains the address of a variable?",
    options: ["*", "&", "%", "!"],
    answer: 1,
    explanation: "The address-of operator & obtains a variable's memory address."
  },
  {
    id: 586,
    course: "C++ Programming",
    level: "Intermediate",
    topic: "References",
    question: "What is a reference in C++?",
    options: ["An alias for an existing object", "A separate copy of an object", "A header file", "A loop counter"],
    answer: 0,
    explanation: "A reference acts as another name for an existing object."
  },
  {
    id: 587,
    course: "C++ Programming",
    level: "Intermediate",
    topic: "Access Specifiers",
    question: "Which access specifier allows access from anywhere?",
    options: ["private", "protected", "public", "internal"],
    answer: 2,
    explanation: "Public members can be accessed from any code that can access the object."
  },
  {
    id: 588,
    course: "C++ Programming",
    level: "Intermediate",
    topic: "STL",
    question: "Which STL container stores elements in a dynamic array?",
    options: ["vector", "map", "set", "stack"],
    answer: 0,
    explanation: "std::vector is a dynamic array that can grow or shrink."
  },
  {
    id: 589,
    course: "C++ Programming",
    level: "Intermediate",
    topic: "File Handling",
    question: "Which class is commonly used to write data to a file?",
    options: ["ifstream", "ofstream", "istringstream", "istream"],
    answer: 1,
    explanation: "ofstream provides output file stream functionality."
  },
  {
    id: 590,
    course: "C++ Programming",
    level: "Intermediate",
    topic: "Exception Handling",
    question: "Which keyword is used to handle an exception in C++?",
    options: ["try", "catch", "throw", "All of these"],
    answer: 3,
    explanation: "C++ uses try, throw and catch together for exception handling."
  },

  {
    id: 591,
    course: "C++ Programming",
    level: "Advanced",
    topic: "Templates",
    question: "What is the main purpose of templates in C++?",
    options: ["Writing generic code for different types", "Creating database tables", "Managing operating system files", "Preventing inheritance"],
    answer: 0,
    explanation: "Templates allow functions and classes to work with different data types."
  },
  {
    id: 592,
    course: "C++ Programming",
    level: "Advanced",
    topic: "STL",
    question: "What does STL stand for?",
    options: ["Standard Template Library", "System Type Language", "Simple Testing Library", "Standard Thread Logic"],
    answer: 0,
    explanation: "STL stands for Standard Template Library."
  },
  {
    id: 593,
    course: "C++ Programming",
    level: "Advanced",
    topic: "Iterators",
    question: "What is the primary purpose of an iterator?",
    options: ["Traverse elements in a container", "Allocate operating system memory", "Create a class constructor", "Handle exceptions"],
    answer: 0,
    explanation: "Iterators provide a common way to access and traverse container elements."
  },
  {
    id: 594,
    course: "C++ Programming",
    level: "Advanced",
    topic: "Lambda Expressions",
    question: "Which syntax begins a basic C++ lambda expression?",
    options: ["{}", "[]", "()", "<>"],
    answer: 1,
    explanation: "A lambda expression begins with a capture clause written inside square brackets."
  },
  {
    id: 595,
    course: "C++ Programming",
    level: "Advanced",
    topic: "Smart Pointers",
    question: "Which smart pointer provides exclusive ownership of an object?",
    options: ["shared_ptr", "weak_ptr", "unique_ptr", "auto_ptr"],
    answer: 2,
    explanation: "std::unique_ptr provides exclusive ownership of a dynamically allocated object."
  },
  {
    id: 596,
    course: "C++ Programming",
    level: "Advanced",
    topic: "Move Semantics",
    question: "Which utility is commonly used to enable move semantics?",
    options: ["std::move", "std::copy", "std::swap", "std::size"],
    answer: 0,
    explanation: "std::move converts an expression into an rvalue reference form, enabling move operations when available."
  },
  {
    id: 597,
    course: "C++ Programming",
    level: "Advanced",
    topic: "Multithreading",
    question: "Which standard library header provides std::thread?",
    options: ["<vector>", "<thread>", "<memory>", "<fstream>"],
    answer: 1,
    explanation: "The <thread> header provides the std::thread class."
  },
  {
    id: 598,
    course: "C++ Programming",
    level: "Advanced",
    topic: "Concurrency",
    question: "What is a mutex primarily used for?",
    options: ["Protecting shared data from concurrent access", "Sorting arrays", "Creating templates", "Reading command-line arguments"],
    answer: 0,
    explanation: "A mutex helps synchronize access to shared resources between threads."
  },
  {
    id: 599,
    course: "C++ Programming",
    level: "Advanced",
    topic: "STL Algorithms",
    question: "Which STL algorithm sorts elements in a range?",
    options: ["std::find", "std::count", "std::sort", "std::reverse"],
    answer: 2,
    explanation: "std::sort orders elements in the specified range."
  },
  {
    id: 600,
    course: "C++ Programming",
    level: "Advanced",
    topic: "Data Structures",
    question: "Which data structure follows Last In, First Out?",
    options: ["Queue", "Stack", "Linked list", "Binary search tree"],
    answer: 1,
    explanation: "A stack follows the Last In, First Out principle."
  },


];
