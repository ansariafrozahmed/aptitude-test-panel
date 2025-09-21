export interface Question {
  id: string
  question: string
  options: string[]
  correctAnswer: string
  difficulty: "easy" | "medium" | "hard"
  category: string
}

// JavaScript Questions
const javascriptQuestions: Question[] = [
  {
    id: "js-1",
    question: "What is the output of: console.log(typeof null)?",
    options: ["null", "undefined", "object", "boolean"],
    correctAnswer: "object",
    difficulty: "medium",
    category: "Data Types",
  },
  {
    id: "js-2",
    question: "Which method is used to add an element to the end of an array?",
    options: ["push()", "pop()", "shift()", "unshift()"],
    correctAnswer: "push()",
    difficulty: "easy",
    category: "Arrays",
  },
  {
    id: "js-3",
    question: "What does the '===' operator do in JavaScript?",
    options: ["Compares values only", "Compares types only", "Compares both value and type", "Assigns a value"],
    correctAnswer: "Compares both value and type",
    difficulty: "easy",
    category: "Operators",
  },
  {
    id: "js-4",
    question: "What is a closure in JavaScript?",
    options: [
      "A function that has access to variables in its outer scope",
      "A way to close a program",
      "A method to hide variables",
      "A type of loop",
    ],
    correctAnswer: "A function that has access to variables in its outer scope",
    difficulty: "hard",
    category: "Functions",
  },
  {
    id: "js-5",
    question: "Which of the following is NOT a JavaScript data type?",
    options: ["string", "boolean", "integer", "undefined"],
    correctAnswer: "integer",
    difficulty: "medium",
    category: "Data Types",
  },
  {
    id: "js-6",
    question: "What is the purpose of the 'use strict' directive?",
    options: [
      "To enable strict mode for better error checking",
      "To make code run faster",
      "To enable ES6 features",
      "To compress the code",
    ],
    correctAnswer: "To enable strict mode for better error checking",
    difficulty: "medium",
    category: "Best Practices",
  },
  {
    id: "js-7",
    question: "What does the 'this' keyword refer to in JavaScript?",
    options: [
      "The current function",
      "The global object",
      "The object that owns the method being executed",
      "The previous object",
    ],
    correctAnswer: "The object that owns the method being executed",
    difficulty: "hard",
    category: "Objects",
  },
  {
    id: "js-8",
    question: "Which method is used to convert a JSON string to a JavaScript object?",
    options: ["JSON.parse()", "JSON.stringify()", "JSON.convert()", "JSON.object()"],
    correctAnswer: "JSON.parse()",
    difficulty: "easy",
    category: "JSON",
  },
  {
    id: "js-9",
    question: "What is the difference between 'let' and 'var'?",
    options: [
      "No difference",
      "'let' has block scope, 'var' has function scope",
      "'var' has block scope, 'let' has function scope",
      "'let' is faster than 'var'",
    ],
    correctAnswer: "'let' has block scope, 'var' has function scope",
    difficulty: "medium",
    category: "Variables",
  },
  {
    id: "js-10",
    question: "What is an IIFE in JavaScript?",
    options: [
      "Immediately Invoked Function Expression",
      "Internal Interface Function Expression",
      "Integrated Input Function Expression",
      "Independent Instance Function Expression",
    ],
    correctAnswer: "Immediately Invoked Function Expression",
    difficulty: "hard",
    category: "Functions",
  },
]

// CSS Questions
const cssQuestions: Question[] = [
  {
    id: "css-1",
    question: "Which CSS property is used to change the text color?",
    options: ["color", "text-color", "font-color", "text-style"],
    correctAnswer: "color",
    difficulty: "easy",
    category: "Text Styling",
  },
  {
    id: "css-2",
    question: "What does the 'box-sizing: border-box' property do?",
    options: [
      "Includes padding and border in the element's total width and height",
      "Excludes padding and border from the element's total width and height",
      "Only includes border in the total width and height",
      "Only includes padding in the total width and height",
    ],
    correctAnswer: "Includes padding and border in the element's total width and height",
    difficulty: "medium",
    category: "Box Model",
  },
  {
    id: "css-3",
    question: "Which CSS property is used to create space between elements?",
    options: ["margin", "padding", "spacing", "gap"],
    correctAnswer: "margin",
    difficulty: "easy",
    category: "Layout",
  },
  {
    id: "css-4",
    question: "What is the CSS specificity order from highest to lowest?",
    options: [
      "Inline styles, IDs, Classes, Elements",
      "IDs, Inline styles, Classes, Elements",
      "Classes, IDs, Inline styles, Elements",
      "Elements, Classes, IDs, Inline styles",
    ],
    correctAnswer: "Inline styles, IDs, Classes, Elements",
    difficulty: "hard",
    category: "Specificity",
  },
  {
    id: "css-5",
    question:
      "Which display value makes an element behave like a block element but allows other elements to sit beside it?",
    options: ["inline", "block", "inline-block", "flex"],
    correctAnswer: "inline-block",
    difficulty: "medium",
    category: "Display",
  },
  {
    id: "css-6",
    question: "What is the default position value for HTML elements?",
    options: ["static", "relative", "absolute", "fixed"],
    correctAnswer: "static",
    difficulty: "easy",
    category: "Positioning",
  },
  {
    id: "css-7",
    question: "Which CSS property is used to create rounded corners?",
    options: ["border-radius", "corner-radius", "border-corner", "round-border"],
    correctAnswer: "border-radius",
    difficulty: "easy",
    category: "Borders",
  },
  {
    id: "css-8",
    question: "What does the 'z-index' property control?",
    options: [
      "The stacking order of elements",
      "The zoom level of elements",
      "The z-axis rotation",
      "The depth of shadows",
    ],
    correctAnswer: "The stacking order of elements",
    difficulty: "medium",
    category: "Positioning",
  },
  {
    id: "css-9",
    question: "Which CSS unit is relative to the font-size of the root element?",
    options: ["em", "rem", "px", "%"],
    correctAnswer: "rem",
    difficulty: "medium",
    category: "Units",
  },
  {
    id: "css-10",
    question: "What is the purpose of CSS Grid?",
    options: [
      "To create two-dimensional layouts",
      "To create one-dimensional layouts",
      "To style text",
      "To add animations",
    ],
    correctAnswer: "To create two-dimensional layouts",
    difficulty: "hard",
    category: "Layout",
  },
]

// HTML Questions
const htmlQuestions: Question[] = [
  {
    id: "html-1",
    question: "What does HTML stand for?",
    options: [
      "HyperText Markup Language",
      "High Tech Modern Language",
      "Home Tool Markup Language",
      "Hyperlink and Text Markup Language",
    ],
    correctAnswer: "HyperText Markup Language",
    difficulty: "easy",
    category: "Basics",
  },
  {
    id: "html-2",
    question: "Which HTML element is used for the largest heading?",
    options: ["<h1>", "<h6>", "<heading>", "<header>"],
    correctAnswer: "<h1>",
    difficulty: "easy",
    category: "Elements",
  },
  {
    id: "html-3",
    question: "What is the correct HTML element for inserting a line break?",
    options: ["<br>", "<lb>", "<break>", "<newline>"],
    correctAnswer: "<br>",
    difficulty: "easy",
    category: "Elements",
  },
  {
    id: "html-4",
    question: "Which attribute specifies the URL of the page the link goes to?",
    options: ["href", "src", "link", "url"],
    correctAnswer: "href",
    difficulty: "easy",
    category: "Attributes",
  },
  {
    id: "html-5",
    question: "What is the purpose of the <meta> tag?",
    options: [
      "To provide metadata about the HTML document",
      "To create metadata variables",
      "To style the document",
      "To add scripts to the document",
    ],
    correctAnswer: "To provide metadata about the HTML document",
    difficulty: "medium",
    category: "Document Structure",
  },
  {
    id: "html-6",
    question: "Which HTML element is used to define important text?",
    options: ["<strong>", "<important>", "<b>", "<emphasis>"],
    correctAnswer: "<strong>",
    difficulty: "medium",
    category: "Semantic Elements",
  },
  {
    id: "html-7",
    question: "What is the correct HTML for creating a hyperlink?",
    options: [
      '<a href="http://www.example.com">Example</a>',
      '<link href="http://www.example.com">Example</link>',
      "<hyperlink>http://www.example.com</hyperlink>",
      "<url>http://www.example.com</url>",
    ],
    correctAnswer: '<a href="http://www.example.com">Example</a>',
    difficulty: "easy",
    category: "Links",
  },
  {
    id: "html-8",
    question: "Which HTML element is used to specify a footer for a document or section?",
    options: ["<footer>", "<bottom>", "<section>", "<end>"],
    correctAnswer: "<footer>",
    difficulty: "medium",
    category: "Semantic Elements",
  },
  {
    id: "html-9",
    question: "What is the purpose of the 'alt' attribute in an <img> tag?",
    options: [
      "To provide alternative text for screen readers",
      "To set the image alignment",
      "To specify the image format",
      "To set the image size",
    ],
    correctAnswer: "To provide alternative text for screen readers",
    difficulty: "medium",
    category: "Accessibility",
  },
  {
    id: "html-10",
    question: "Which HTML5 element is used to define navigation links?",
    options: ["<nav>", "<navigation>", "<menu>", "<links>"],
    correctAnswer: "<nav>",
    difficulty: "medium",
    category: "HTML5 Elements",
  },
]

// React Questions
const reactQuestions: Question[] = [
  {
    id: "react-1",
    question: "What is JSX in React?",
    options: [
      "A syntax extension for JavaScript",
      "A new programming language",
      "A CSS framework",
      "A database query language",
    ],
    correctAnswer: "A syntax extension for JavaScript",
    difficulty: "easy",
    category: "JSX",
  },
  {
    id: "react-2",
    question: "Which method is used to update state in a React class component?",
    options: ["setState()", "updateState()", "changeState()", "modifyState()"],
    correctAnswer: "setState()",
    difficulty: "easy",
    category: "State Management",
  },
  {
    id: "react-3",
    question: "What is the purpose of useEffect hook?",
    options: [
      "To perform side effects in functional components",
      "To create state variables",
      "To handle form submissions",
      "To style components",
    ],
    correctAnswer: "To perform side effects in functional components",
    difficulty: "medium",
    category: "Hooks",
  },
  {
    id: "react-4",
    question: "What is the virtual DOM in React?",
    options: [
      "A JavaScript representation of the real DOM",
      "A new type of HTML",
      "A CSS framework",
      "A database structure",
    ],
    correctAnswer: "A JavaScript representation of the real DOM",
    difficulty: "medium",
    category: "Virtual DOM",
  },
  {
    id: "react-5",
    question: "Which hook is used to manage state in functional components?",
    options: ["useState", "useEffect", "useContext", "useReducer"],
    correctAnswer: "useState",
    difficulty: "easy",
    category: "Hooks",
  },
  {
    id: "react-6",
    question: "What is prop drilling in React?",
    options: [
      "Passing props through multiple component levels",
      "Creating holes in components",
      "Optimizing component performance",
      "Debugging component props",
    ],
    correctAnswer: "Passing props through multiple component levels",
    difficulty: "hard",
    category: "Props",
  },
  {
    id: "react-7",
    question: "What is the purpose of React.memo()?",
    options: [
      "To memoize functional components for performance optimization",
      "To create memory leaks",
      "To store component data",
      "To handle component errors",
    ],
    correctAnswer: "To memoize functional components for performance optimization",
    difficulty: "hard",
    category: "Performance",
  },
  {
    id: "react-8",
    question: "Which lifecycle method is called after a component is mounted?",
    options: ["componentDidMount", "componentWillMount", "componentDidUpdate", "componentWillUnmount"],
    correctAnswer: "componentDidMount",
    difficulty: "medium",
    category: "Lifecycle Methods",
  },
  {
    id: "react-9",
    question: "What is the Context API used for?",
    options: [
      "To share data between components without prop drilling",
      "To create component contexts",
      "To handle API calls",
      "To manage component styling",
    ],
    correctAnswer: "To share data between components without prop drilling",
    difficulty: "hard",
    category: "Context API",
  },
  {
    id: "react-10",
    question: "What is the difference between controlled and uncontrolled components?",
    options: [
      "Controlled components have their state managed by React, uncontrolled by DOM",
      "Controlled components are faster than uncontrolled",
      "Uncontrolled components have their state managed by React",
      "There is no difference",
    ],
    correctAnswer: "Controlled components have their state managed by React, uncontrolled by DOM",
    difficulty: "hard",
    category: "Forms",
  },
]

// Question database
const questionDatabase = {
  javascript: javascriptQuestions,
  css: cssQuestions,
  html: htmlQuestions,
  react: reactQuestions,
}

export function getQuestionsByRole(role: string): Question[] {
  const questions = questionDatabase[role as keyof typeof questionDatabase]
  if (!questions) {
    console.warn(`No questions found for role: ${role}`)
    return []
  }

  // Shuffle questions to randomize order
  return [...questions].sort(() => Math.random() - 0.5)
}

export function getAllQuestions(): Question[] {
  return Object.values(questionDatabase).flat()
}

export function getQuestionsByDifficulty(difficulty: Question["difficulty"]): Question[] {
  return getAllQuestions().filter((q) => q.difficulty === difficulty)
}

export function getQuestionsByCategory(category: string): Question[] {
  return getAllQuestions().filter((q) => q.category === category)
}

export function getQuestionStats() {
  const allQuestions = getAllQuestions()
  const stats = {
    total: allQuestions.length,
    byRole: {
      javascript: javascriptQuestions.length,
      css: cssQuestions.length,
      html: htmlQuestions.length,
      react: reactQuestions.length,
    },
    byDifficulty: {
      easy: allQuestions.filter((q) => q.difficulty === "easy").length,
      medium: allQuestions.filter((q) => q.difficulty === "medium").length,
      hard: allQuestions.filter((q) => q.difficulty === "hard").length,
    },
  }
  return stats
}
