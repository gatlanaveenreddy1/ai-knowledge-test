/**
 * LearnTest - Mock Dataset & Knowledge Bank
 * Categories, Topics, Questions Bank, Roadmap Data
 */

export const CATEGORIES = [
  {
    "id": "cse-roles",
    "name": "CSE Role-Based Exams",
    "icon": "<i class=\"fa-solid fa-laptop-code\" style=\"color: #6366f1;\"></i>",
    "description": "Industry-standard technical exams for Frontend, Backend, Full Stack, DevOps, AI, Cybersecurity, Data & QA Engineers.",
    "topicCount": 8,
    "totalQuestions": 96,
    "color": "#6366f1"
  },
  {
    "id": "ece-roles",
    "name": "ECE Role-Based Exams",
    "icon": "<i class=\"fa-solid fa-microchip\" style=\"color: #f59e0b;\"></i>",
    "description": "Industry-standard technical exams for Embedded, VLSI/ASIC, IoT, RF Wireless, DSP, PCB & Robotics Engineers.",
    "topicCount": 7,
    "totalQuestions": 84,
    "color": "#f59e0b"
  },
  {
    "id": "programming",
    "name": "Programming",
    "icon": "<i class=\"fa-solid fa-code\" style=\"color: #6366f1;\"></i>",
    "description": "Core programming paradigms, syntax, and logic across popular languages.",
    "topicCount": 7,
    "totalQuestions": 140,
    "color": "#6366f1"
  },
  {
    "id": "web-dev",
    "name": "Web Development",
    "icon": "<i class=\"fa-solid fa-globe\" style=\"color: #0ea5e9;\"></i>",
    "description": "Modern frontend frameworks, responsive styling, and backend APIs.",
    "topicCount": 5,
    "totalQuestions": 95,
    "color": "#0ea5e9"
  },
  {
    "id": "ai",
    "name": "Artificial Intelligence",
    "icon": "<i class=\"fa-solid fa-robot\" style=\"color: #8b5cf6;\"></i>",
    "description": "Machine learning, neural networks, deep learning, and NLP concepts.",
    "topicCount": 4,
    "totalQuestions": 80,
    "color": "#8b5cf6"
  },
  {
    "id": "data-science",
    "name": "Data Science",
    "icon": "<i class=\"fa-solid fa-chart-pie\" style=\"color: #10b981;\"></i>",
    "description": "Data analysis, statistical modeling, data wrangling, and visualization.",
    "topicCount": 4,
    "totalQuestions": 75,
    "color": "#10b981"
  },
  {
    "id": "electronics",
    "name": "Electronics & IoT",
    "icon": "<i class=\"fa-solid fa-microchip\" style=\"color: #f59e0b;\"></i>",
    "description": "Circuits, microcontrollers, embedded systems, and smart sensor networks.",
    "topicCount": 3,
    "totalQuestions": 60,
    "color": "#f59e0b"
  },
  {
    "id": "communication",
    "name": "Communication",
    "icon": "<i class=\"fa-solid fa-tower-broadcast\" style=\"color: #ec4899;\"></i>",
    "description": "Computer networking, telecommunications, signal protocols, and security.",
    "topicCount": 3,
    "totalQuestions": 55,
    "color": "#ec4899"
  },
  {
    "id": "math",
    "name": "Mathematics",
    "icon": "<i class=\"fa-solid fa-calculator\" style=\"color: #3b82f6;\"></i>",
    "description": "Linear algebra, calculus, discrete math, and probability theory.",
    "topicCount": 4,
    "totalQuestions": 70,
    "color": "#3b82f6"
  },
  {
    "id": "science",
    "name": "Science",
    "icon": "<i class=\"fa-solid fa-flask\" style=\"color: #14b8a6;\"></i>",
    "description": "Classical physics, chemistry essentials, and scientific reasoning.",
    "topicCount": 3,
    "totalQuestions": 65,
    "color": "#14b8a6"
  },
  {
    "id": "general-knowledge",
    "name": "General Knowledge",
    "icon": "<i class=\"fa-solid fa-book-open\" style=\"color: #a855f7;\"></i>",
    "description": "History of computing, tech trivia, world geography, and inventions.",
    "topicCount": 3,
    "totalQuestions": 50,
    "color": "#a855f7"
  }
];

export const TOPICS = {
  "cse-roles": [
    {
      "id": "frontend-engineer",
      "name": "Frontend Software Engineer",
      "icon": "<i class=\"fa-brands fa-react\" style=\"color: #0ea5e9;\"></i>",
      "description": "DOM rendering, React/Next.js architecture, CSS Grid/Flexbox, state management, Webpack/Vite & Core Web Vitals.",
      "questionCount": 12,
      "difficulties": [
        "Beginner",
        "Intermediate",
        "Advanced"
      ],
      "popularity": "99% Learner Match"
    },
    {
      "id": "backend-engineer",
      "name": "Backend Software Engineer",
      "icon": "<i class=\"fa-solid fa-server\" style=\"color: #10b981;\"></i>",
      "description": "Node.js/Python/Java APIs, microservices, database indexing, caching strategies (Redis), concurrency & authentication.",
      "questionCount": 12,
      "difficulties": [
        "Beginner",
        "Intermediate",
        "Advanced"
      ],
      "popularity": "98% Learner Match"
    },
    {
      "id": "fullstack-developer",
      "name": "Full Stack Developer",
      "icon": "<i class=\"fa-solid fa-layer-group\" style=\"color: #8b5cf6;\"></i>",
      "description": "End-to-end web architectures, SSR/CSR hydration, REST/GraphQL APIs, database normalization & CI/CD deployment.",
      "questionCount": 12,
      "difficulties": [
        "Beginner",
        "Intermediate",
        "Advanced"
      ],
      "popularity": "99% Learner Match"
    },
    {
      "id": "devops-cloud-engineer",
      "name": "DevOps & Cloud Platform Engineer",
      "icon": "<i class=\"fa-solid fa-cloud\" style=\"color: #38bdf8;\"></i>",
      "description": "Docker containerization, Kubernetes orchestration, CI/CD pipelines, Terraform IaC, AWS/GCP architecture & Linux.",
      "questionCount": 12,
      "difficulties": [
        "Beginner",
        "Intermediate",
        "Advanced"
      ],
      "popularity": "96% Learner Match"
    },
    {
      "id": "data-engineer",
      "name": "Data & Big Data Engineer",
      "icon": "<i class=\"fa-solid fa-database\" style=\"color: #f59e0b;\"></i>",
      "description": "ETL/ELT pipelines, Apache Spark, Kafka event streaming, data warehousing (Snowflake), SQL optimization & data modeling.",
      "questionCount": 12,
      "difficulties": [
        "Beginner",
        "Intermediate",
        "Advanced"
      ],
      "popularity": "94% Learner Match"
    },
    {
      "id": "ml-ai-engineer",
      "name": "Machine Learning & AI Engineer",
      "icon": "<i class=\"fa-solid fa-brain\" style=\"color: #ec4899;\"></i>",
      "description": "PyTorch/TensorFlow models, gradient descent, Transformer architectures, loss functions, LLM fine-tuning & MLOps.",
      "questionCount": 12,
      "difficulties": [
        "Beginner",
        "Intermediate",
        "Advanced"
      ],
      "popularity": "97% Learner Match"
    },
    {
      "id": "cybersecurity-analyst",
      "name": "Cybersecurity & InfoSec Engineer",
      "icon": "<i class=\"fa-solid fa-shield-halved\" style=\"color: #ef4444;\"></i>",
      "description": "OWASP Top 10 vulnerabilities, asymmetric cryptography, network security, penetration testing, IAM & Zero-Trust models.",
      "questionCount": 12,
      "difficulties": [
        "Beginner",
        "Intermediate",
        "Advanced"
      ],
      "popularity": "95% Learner Match"
    },
    {
      "id": "qa-automation-engineer",
      "name": "QA & Test Automation Engineer",
      "icon": "<i class=\"fa-solid fa-vial-circle-check\" style=\"color: #14b8a6;\"></i>",
      "description": "Selenium/Cypress/Playwright test suites, unit vs integration testing, API test automation, performance & load testing.",
      "questionCount": 12,
      "difficulties": [
        "Beginner",
        "Intermediate",
        "Advanced"
      ],
      "popularity": "91% Learner Match"
    }
  ],
  "ece-roles": [
    {
      "id": "embedded-engineer",
      "name": "Embedded Systems & Firmware Engineer",
      "icon": "<i class=\"fa-solid fa-microchip\" style=\"color: #f59e0b;\"></i>",
      "description": "Embedded C/C++, ARM Cortex-M architecture, FreeRTOS, memory-mapped I/O, UART/SPI/I2C protocols & ISR handling.",
      "questionCount": 12,
      "difficulties": [
        "Beginner",
        "Intermediate",
        "Advanced"
      ],
      "popularity": "98% Learner Match"
    },
    {
      "id": "vlsi-asic-engineer",
      "name": "VLSI & Digital ASIC Design Engineer",
      "icon": "<i class=\"fa-solid fa-memory\" style=\"color: #6366f1;\"></i>",
      "description": "Verilog/VHDL RTL modeling, FSM synthesis, static timing analysis (STA), setup & hold slack, clock domain crossing & FPGA design.",
      "questionCount": 12,
      "difficulties": [
        "Beginner",
        "Intermediate",
        "Advanced"
      ],
      "popularity": "96% Learner Match"
    },
    {
      "id": "iot-hardware-engineer",
      "name": "IoT & Smart Connected Hardware Engineer",
      "icon": "<i class=\"fa-solid fa-wifi\" style=\"color: #0ea5e9;\"></i>",
      "description": "ESP32/STM32 microcontroller design, MQTT/CoAP protocols, Bluetooth Low Energy (BLE), power optimization & sensor interfacing.",
      "questionCount": 12,
      "difficulties": [
        "Beginner",
        "Intermediate",
        "Advanced"
      ],
      "popularity": "95% Learner Match"
    },
    {
      "id": "rf-wireless-engineer",
      "name": "RF & Wireless Communications Engineer",
      "icon": "<i class=\"fa-solid fa-tower-broadcast\" style=\"color: #ec4899;\"></i>",
      "description": "5G/4G PHY layer, QAM/OFDM modulation, link budget calculations, Smith chart impedance matching & RF antenna design.",
      "questionCount": 12,
      "difficulties": [
        "Beginner",
        "Intermediate",
        "Advanced"
      ],
      "popularity": "92% Learner Match"
    },
    {
      "id": "dsp-engineer",
      "name": "Digital Signal Processing (DSP) Engineer",
      "icon": "<i class=\"fa-solid fa-wave-square\" style=\"color: #8b5cf6;\"></i>",
      "description": "Nyquist-Shannon theorem, FFT/DFT algorithms, FIR vs IIR digital filter design, Z-transform & spectral analysis.",
      "questionCount": 12,
      "difficulties": [
        "Beginner",
        "Intermediate",
        "Advanced"
      ],
      "popularity": "90% Learner Match"
    },
    {
      "id": "pcb-hardware-engineer",
      "name": "PCB Design & Hardware Test Engineer",
      "icon": "<i class=\"fa-solid fa-compass-drafting\" style=\"color: #10b981;\"></i>",
      "description": "Schematic capture, Altium/KiCad layout, high-speed trace impedance, EMI/EMC shielding, layer stackups & testing.",
      "questionCount": 12,
      "difficulties": [
        "Beginner",
        "Intermediate",
        "Advanced"
      ],
      "popularity": "93% Learner Match"
    },
    {
      "id": "robotics-control-engineer",
      "name": "Robotics & Control Systems Engineer",
      "icon": "<i class=\"fa-solid fa-robot\" style=\"color: #ef4444;\"></i>",
      "description": "PID controller tuning, state-space control, forward/inverse kinematics, CAN Bus communication & actuator drivers.",
      "questionCount": 12,
      "difficulties": [
        "Beginner",
        "Intermediate",
        "Advanced"
      ],
      "popularity": "95% Learner Match"
    }
  ],
  "programming": [
    {
      "id": "javascript",
      "name": "JavaScript",
      "icon": "<i class=\"fa-brands fa-js\" style=\"color: #f59e0b;\"></i>",
      "description": "Modern ECMAScript, closures, asynchronous events, DOM, and engines.",
      "questionCount": 25,
      "difficulties": [
        "Beginner",
        "Intermediate",
        "Advanced"
      ],
      "popularity": "98% Learner Match"
    },
    {
      "id": "python",
      "name": "Python",
      "icon": "<i class=\"fa-brands fa-python\" style=\"color: #38bdf8;\"></i>",
      "description": "Pythonic idioms, generators, OOP, decorators, and built-in data types.",
      "questionCount": 25,
      "difficulties": [
        "Beginner",
        "Intermediate",
        "Advanced"
      ],
      "popularity": "96% Learner Match"
    },
    {
      "id": "java",
      "name": "Java",
      "icon": "<i class=\"fa-brands fa-java\" style=\"color: #ef4444;\"></i>",
      "description": "JVM internals, OOP encapsulation, generics, multithreading, and streams.",
      "questionCount": 20,
      "difficulties": [
        "Beginner",
        "Intermediate",
        "Advanced"
      ],
      "popularity": "90% Learner Match"
    },
    {
      "id": "c",
      "name": "C",
      "icon": "<i class=\"fa-solid fa-terminal\" style=\"color: #64748b;\"></i>",
      "description": "Pointers, direct memory allocation, compilation stages, and structs.",
      "questionCount": 18,
      "difficulties": [
        "Beginner",
        "Intermediate",
        "Advanced"
      ],
      "popularity": "85% Learner Match"
    },
    {
      "id": "cpp",
      "name": "C++",
      "icon": "<i class=\"fa-solid fa-gears\" style=\"color: #3b82f6;\"></i>",
      "description": "RAII, templates, STL containers, move semantics, and inheritance.",
      "questionCount": 18,
      "difficulties": [
        "Beginner",
        "Intermediate",
        "Advanced"
      ],
      "popularity": "88% Learner Match"
    },
    {
      "id": "data-structures",
      "name": "Data Structures",
      "icon": "<i class=\"fa-solid fa-diagram-project\" style=\"color: #10b981;\"></i>",
      "description": "Arrays, Linked Lists, Trees, Graphs, Hash Tables, and Heaps.",
      "questionCount": 20,
      "difficulties": [
        "Beginner",
        "Intermediate",
        "Advanced"
      ],
      "popularity": "99% Learner Match"
    },
    {
      "id": "algorithms",
      "name": "Algorithms",
      "icon": "<i class=\"fa-solid fa-network-wired\" style=\"color: #8b5cf6;\"></i>",
      "description": "Sorting, Searching, Dynamic Programming, Greedy approaches, and Graph traversals.",
      "questionCount": 20,
      "difficulties": [
        "Beginner",
        "Intermediate",
        "Advanced"
      ],
      "popularity": "97% Learner Match"
    }
  ],
  "web-dev": [
    {
      "id": "html-webpages",
      "name": "HTML5 Webpage Development",
      "icon": "<i class=\"fa-brands fa-html5\" style=\"color: #f97316;\"></i>",
      "description": "HTML5 documents, semantic tags, web forms, accessible layouts, and SEO structures.",
      "questionCount": 25,
      "difficulties": [
        "Beginner",
        "Intermediate",
        "Advanced"
      ],
      "popularity": "99% Learner Match"
    },
    {
      "id": "html-css",
      "name": "CSS3 & Modern Layouts",
      "icon": "<i class=\"fa-brands fa-css3-alt\" style=\"color: #38bdf8;\"></i>",
      "description": "Flexbox, CSS Grid, custom properties, animations, and responsive media queries.",
      "questionCount": 20,
      "difficulties": [
        "Beginner",
        "Intermediate",
        "Advanced"
      ],
      "popularity": "94% Learner Match"
    },
    {
      "id": "nodejs",
      "name": "Node.js",
      "icon": "<i class=\"fa-brands fa-node-js\" style=\"color: #22c55e;\"></i>",
      "description": "Event loop, streams, Express framework, and asynchronous I/O.",
      "questionCount": 18,
      "difficulties": [
        "Beginner",
        "Intermediate",
        "Advanced"
      ],
      "popularity": "89% Learner Match"
    },
    {
      "id": "typescript",
      "name": "TypeScript",
      "icon": "<i class=\"fa-solid fa-code-branch\" style=\"color: #3b82f6;\"></i>",
      "description": "Static type checking, interfaces, generics, utility types, and unions.",
      "questionCount": 18,
      "difficulties": [
        "Beginner",
        "Intermediate",
        "Advanced"
      ],
      "popularity": "94% Learner Match"
    },
    {
      "id": "web-security",
      "name": "Web Security & APIs",
      "icon": "<i class=\"fa-solid fa-shield-halved\" style=\"color: #ec4899;\"></i>",
      "description": "REST, GraphQL, CORS, CSRF, JWT authentication, and SSL/TLS fundamentals.",
      "questionCount": 15,
      "difficulties": [
        "Beginner",
        "Intermediate",
        "Advanced"
      ],
      "popularity": "86% Learner Match"
    }
  ],
  "ai": [
    {
      "id": "ml-basics",
      "name": "Machine Learning Fundamentals",
      "icon": "<i class=\"fa-solid fa-brain\" style=\"color: #8b5cf6;\"></i>",
      "description": "Supervised vs unsupervised learning, loss functions, overfitting, and bias-variance.",
      "questionCount": 22,
      "difficulties": [
        "Beginner",
        "Intermediate",
        "Advanced"
      ],
      "popularity": "95% Learner Match"
    },
    {
      "id": "deep-learning",
      "name": "Deep Learning & Neural Networks",
      "icon": "<i class=\"fa-solid fa-atom\" style=\"color: #6366f1;\"></i>",
      "description": "Backpropagation, activation functions, CNNs, RNNs, and Transformers.",
      "questionCount": 20,
      "difficulties": [
        "Beginner",
        "Intermediate",
        "Advanced"
      ],
      "popularity": "93% Learner Match"
    },
    {
      "id": "nlp",
      "name": "Natural Language Processing",
      "icon": "<i class=\"fa-solid fa-comments\" style=\"color: #0ea5e9;\"></i>",
      "description": "Tokenization, embeddings (Word2Vec), attention mechanisms, and LLMs.",
      "questionCount": 18,
      "difficulties": [
        "Beginner",
        "Intermediate",
        "Advanced"
      ],
      "popularity": "91% Learner Match"
    },
    {
      "id": "computer-vision",
      "name": "Computer Vision",
      "icon": "<i class=\"fa-solid fa-eye\" style=\"color: #14b8a6;\"></i>",
      "description": "Image kernels, edge detection, object detection, and feature extractors.",
      "questionCount": 16,
      "difficulties": [
        "Beginner",
        "Intermediate",
        "Advanced"
      ],
      "popularity": "87% Learner Match"
    }
  ],
  "data-science": [
    {
      "id": "pandas-numpy",
      "name": "Pandas & NumPy",
      "icon": "<i class=\"fa-solid fa-table\" style=\"color: #10b981;\"></i>",
      "description": "Vectorized operations, dataframes, broadcasting, grouping, and indexing.",
      "questionCount": 20,
      "difficulties": [
        "Beginner",
        "Intermediate",
        "Advanced"
      ],
      "popularity": "94% Learner Match"
    },
    {
      "id": "sql-data",
      "name": "SQL & Relational Querying",
      "icon": "<i class=\"fa-solid fa-database\" style=\"color: #f59e0b;\"></i>",
      "description": "Joins, aggregations, window functions, indexing, and subqueries.",
      "questionCount": 20,
      "difficulties": [
        "Beginner",
        "Intermediate",
        "Advanced"
      ],
      "popularity": "96% Learner Match"
    },
    {
      "id": "statistics",
      "name": "Statistics & Probability",
      "icon": "<i class=\"fa-solid fa-chart-simple\" style=\"color: #3b82f6;\"></i>",
      "description": "Distributions, hypothesis testing, p-values, Bayes theorem, and variance.",
      "questionCount": 18,
      "difficulties": [
        "Beginner",
        "Intermediate",
        "Advanced"
      ],
      "popularity": "90% Learner Match"
    },
    {
      "id": "data-viz",
      "name": "Data Visualization",
      "icon": "<i class=\"fa-solid fa-chart-area\" style=\"color: #ec4899;\"></i>",
      "description": "Chart design principles, distribution plots, heatmaps, and storytelling.",
      "questionCount": 15,
      "difficulties": [
        "Beginner",
        "Intermediate",
        "Advanced"
      ],
      "popularity": "85% Learner Match"
    }
  ],
  "electronics": [
    {
      "id": "circuits",
      "name": "Circuit Analysis",
      "icon": "<i class=\"fa-solid fa-bolt\" style=\"color: #f59e0b;\"></i>",
      "description": "Ohm's law, Kirchhoff's laws, RC filters, transistors, and diodes.",
      "questionCount": 20,
      "difficulties": [
        "Beginner",
        "Intermediate",
        "Advanced"
      ],
      "popularity": "84% Learner Match"
    },
    {
      "id": "embedded-systems",
      "name": "Microcontrollers & Embedded",
      "icon": "<i class=\"fa-solid fa-microchip\" style=\"color: #6366f1;\"></i>",
      "description": "Arduino, ESP32, GPIO interrupts, PWM, and memory architectures.",
      "questionCount": 18,
      "difficulties": [
        "Beginner",
        "Intermediate",
        "Advanced"
      ],
      "popularity": "88% Learner Match"
    },
    {
      "id": "iot-protocols",
      "name": "IoT & Sensors",
      "icon": "<i class=\"fa-solid fa-wifi\" style=\"color: #0ea5e9;\"></i>",
      "description": "MQTT, CoAP, I2C, SPI, UART, and wireless sensor meshes.",
      "questionCount": 18,
      "difficulties": [
        "Beginner",
        "Intermediate",
        "Advanced"
      ],
      "popularity": "86% Learner Match"
    }
  ],
  "communication": [
    {
      "id": "networking",
      "name": "Computer Networking",
      "icon": "<i class=\"fa-solid fa-server\" style=\"color: #8b5cf6;\"></i>",
      "description": "OSI 7-Layer model, TCP/IP handshake, UDP, DNS, routing, and subnetting.",
      "questionCount": 20,
      "difficulties": [
        "Beginner",
        "Intermediate",
        "Advanced"
      ],
      "popularity": "93% Learner Match"
    },
    {
      "id": "signals",
      "name": "Signals & Systems",
      "icon": "<i class=\"fa-solid fa-wave-square\" style=\"color: #ec4899;\"></i>",
      "description": "Fourier transform, modulation (AM/FM/QAM), bandwidth, and noise figures.",
      "questionCount": 16,
      "difficulties": [
        "Beginner",
        "Intermediate",
        "Advanced"
      ],
      "popularity": "82% Learner Match"
    },
    {
      "id": "cyber-security",
      "name": "Network Security & Cryptography",
      "icon": "<i class=\"fa-solid fa-lock\" style=\"color: #ef4444;\"></i>",
      "description": "RSA encryption, hashing, firewalls, man-in-the-middle attacks, and VPNs.",
      "questionCount": 18,
      "difficulties": [
        "Beginner",
        "Intermediate",
        "Advanced"
      ],
      "popularity": "92% Learner Match"
    }
  ],
  "math": [
    {
      "id": "linear-algebra",
      "name": "Linear Algebra",
      "icon": "<i class=\"fa-solid fa-vector-square\" style=\"color: #3b82f6;\"></i>",
      "description": "Matrix multiplication, eigenvalues, eigenvectors, determinants, and vector spaces.",
      "questionCount": 20,
      "difficulties": [
        "Beginner",
        "Intermediate",
        "Advanced"
      ],
      "popularity": "91% Learner Match"
    },
    {
      "id": "calculus",
      "name": "Calculus & Optimization",
      "icon": "<i class=\"fa-solid fa-square-root-variable\" style=\"color: #8b5cf6;\"></i>",
      "description": "Derivatives, integrals, gradient descent, partial differentiation, and Taylor series.",
      "questionCount": 18,
      "difficulties": [
        "Beginner",
        "Intermediate",
        "Advanced"
      ],
      "popularity": "89% Learner Match"
    },
    {
      "id": "discrete-math",
      "name": "Discrete Mathematics",
      "icon": "<i class=\"fa-solid fa-dice\" style=\"color: #10b981;\"></i>",
      "description": "Logic propositions, set theory, combinatorics, graph theory, and proof methods.",
      "questionCount": 18,
      "difficulties": [
        "Beginner",
        "Intermediate",
        "Advanced"
      ],
      "popularity": "88% Learner Match"
    }
  ],
  "science": [
    {
      "id": "physics",
      "name": "Classical & Quantum Physics",
      "icon": "<i class=\"fa-solid fa-atom\" style=\"color: #0ea5e9;\"></i>",
      "description": "Newtonian mechanics, electromagnetism, wave-particle duality, and thermodynamics.",
      "questionCount": 22,
      "difficulties": [
        "Beginner",
        "Intermediate",
        "Advanced"
      ],
      "popularity": "90% Learner Match"
    },
    {
      "id": "chemistry",
      "name": "Chemistry Essentials",
      "icon": "<i class=\"fa-solid fa-vial\" style=\"color: #14b8a6;\"></i>",
      "description": "Atomic structure, chemical bonding, periodic trends, and reaction kinetics.",
      "questionCount": 18,
      "difficulties": [
        "Beginner",
        "Intermediate",
        "Advanced"
      ],
      "popularity": "83% Learner Match"
    }
  ],
  "general-knowledge": [
    {
      "id": "tech-history",
      "name": "History of Computing & Tech",
      "icon": "<i class=\"fa-solid fa-floppy-disk\" style=\"color: #f59e0b;\"></i>",
      "description": "Pioneers (Turing, Lovelace), evolution of microchips, OS milestones, and Internet origins.",
      "questionCount": 20,
      "difficulties": [
        "Beginner",
        "Intermediate",
        "Advanced"
      ],
      "popularity": "92% Learner Match"
    },
    {
      "id": "general-science",
      "name": "General Science Trivia",
      "icon": "<i class=\"fa-solid fa-earth-americas\" style=\"color: #10b981;\"></i>",
      "description": "Space exploration, earth sciences, famous scientific discoveries, and inventions.",
      "questionCount": 18,
      "difficulties": [
        "Beginner",
        "Intermediate",
        "Advanced"
      ],
      "popularity": "87% Learner Match"
    }
  ]
};

export const QUESTIONS_BANK = {
  "javascript": [
    {
      "id": "js-1",
      "topicId": "javascript",
      "difficulty": "beginner",
      "subtopic": "Variables",
      "question": "Which keyword is used to declare a constant variable in JavaScript?",
      "options": [
        "var",
        "let",
        "const",
        "static"
      ],
      "correctIndex": 2,
      "explanation": "The 'const' keyword declares block-scoped variables whose values cannot be reassigned."
    },
    {
      "id": "js-2",
      "topicId": "javascript",
      "difficulty": "beginner",
      "subtopic": "Variables",
      "question": "What is the output of 'typeof null' in standard JavaScript?",
      "options": [
        "'null'",
        "'undefined'",
        "'object'",
        "'boolean'"
      ],
      "correctIndex": 2,
      "explanation": "In JavaScript, 'typeof null' historically returns 'object' due to how legacy type tags were represented."
    },
    {
      "id": "js-3",
      "topicId": "javascript",
      "difficulty": "beginner",
      "subtopic": "Functions",
      "question": "Which syntax represents a valid ES6 Arrow Function?",
      "options": [
        "function => (x) { return x * 2; }",
        "const double = (x) => x * 2;",
        "const double = function(x) => { x * 2; }",
        "let double = arrow(x) { return x * 2; }"
      ],
      "correctIndex": 1,
      "explanation": "Arrow functions use the '=>' syntax: '(param) => expression' or '(param) => { ... }'."
    },
    {
      "id": "js-4",
      "topicId": "javascript",
      "difficulty": "intermediate",
      "subtopic": "Promises",
      "question": "Which method creates a Promise that resolves when all input promises have resolved, or rejects immediately if any promise rejects?",
      "options": [
        "Promise.race()",
        "Promise.any()",
        "Promise.all()",
        "Promise.allSettled()"
      ],
      "correctIndex": 2,
      "explanation": "Promise.all() takes an iterable of promises and fulfills only when all fulfill, or rejects upon the first rejection."
    },
    {
      "id": "js-5",
      "topicId": "javascript",
      "difficulty": "intermediate",
      "subtopic": "Async/Await",
      "question": "What does an 'async' function always return in JavaScript?",
      "options": [
        "A raw value",
        "A Promise",
        "A callback function",
        "An Observable"
      ],
      "correctIndex": 1,
      "explanation": "Functions marked with 'async' always wrap their return value in a resolved Promise (or return a Promise directly)."
    },
    {
      "id": "js-6",
      "topicId": "javascript",
      "difficulty": "intermediate",
      "subtopic": "Closures",
      "question": "What is a closure in JavaScript?",
      "options": [
        "A function bundled together with references to its lexical environment",
        "A method to close browser tabs programmatically",
        "A syntax error caused by unclosed curly braces",
        "A garbage collection cleanup trigger"
      ],
      "correctIndex": 0,
      "explanation": "A closure gives you access to an outer function's scope from an inner function, preserved even after the outer function finishes executing."
    },
    {
      "id": "js-7",
      "topicId": "javascript",
      "difficulty": "advanced",
      "subtopic": "Event Loop",
      "question": "In the JavaScript Event Loop, which queue takes highest priority after the currently executing synchronous stack finishes?",
      "options": [
        "Macrotask queue (e.g., setTimeout)",
        "Microtask queue (e.g., Promise.then)",
        "I/O Poll queue",
        "UI rendering cycle"
      ],
      "correctIndex": 1,
      "explanation": "Microtasks (Promises, queueMicrotask, MutationObserver) are processed completely before the event loop advances to the next macrotask."
    },
    {
      "id": "js-8",
      "topicId": "javascript",
      "difficulty": "advanced",
      "subtopic": "Prototypes",
      "question": "What is the top-most prototype in the standard JavaScript prototype chain for ordinary objects?",
      "options": [
        "Function.prototype",
        "Object.prototype",
        "null",
        "undefined"
      ],
      "correctIndex": 2,
      "explanation": "Object.prototype.__proto__ points to null, which is the terminating end of the prototype chain."
    },
    {
      "id": "js-9",
      "topicId": "javascript",
      "difficulty": "beginner",
      "subtopic": "Arrays",
      "question": "Which array method creates a new array populated with the results of calling a provided function on every element?",
      "options": [
        "filter()",
        "map()",
        "reduce()",
        "forEach()"
      ],
      "correctIndex": 1,
      "explanation": "The Array.prototype.map() method transforms every item in an array and returns a new array with the mapped values."
    },
    {
      "id": "js-10",
      "topicId": "javascript",
      "difficulty": "intermediate",
      "subtopic": "Functions",
      "question": "What does the 'this' keyword bind to inside a standard arrow function?",
      "options": [
        "The object executing the function at runtime",
        "The lexical scope enclosing where the arrow function was defined",
        "The global window/globalThis object always",
        "The HTML DOM element triggering the event"
      ],
      "correctIndex": 1,
      "explanation": "Arrow functions do not have their own 'this'; they lexically inherit 'this' from the outer scope."
    },
    {
      "id": "js-11",
      "topicId": "javascript",
      "difficulty": "advanced",
      "subtopic": "Async/Await",
      "question": "If an error is thrown inside an async function without a try/catch block, how is it handled?",
      "options": [
        "It halts the whole browser runtime immediately",
        "It returns undefined silently",
        "It results in a rejected Promise",
        "It is converted into a console.warn message"
      ],
      "correctIndex": 2,
      "explanation": "Throwing inside an async function turns the returned Promise into a rejected Promise with that thrown value."
    },
    {
      "id": "js-12",
      "topicId": "javascript",
      "difficulty": "intermediate",
      "subtopic": "Variables",
      "question": "What is the difference between '==' and '===' in JavaScript?",
      "options": [
        "'==' performs type coercion before comparison, while '===' checks both value and type strictly",
        "'===' is only used for strings, '==' is for numbers",
        "There is no difference in ES6+",
        "'==' is faster than '==='"
      ],
      "correctIndex": 0,
      "explanation": "The loose equality operator (==) will attempt type conversion, whereas the strict equality operator (===) checks value and type without coercion."
    }
  ],
  "python": [
    {
      "id": "py-1",
      "topicId": "python",
      "difficulty": "beginner",
      "subtopic": "Data Types",
      "question": "Which of the following data types in Python is immutable?",
      "options": [
        "list",
        "dict",
        "tuple",
        "set"
      ],
      "correctIndex": 2,
      "explanation": "Tuples cannot be modified in-place after creation, making them immutable sequences."
    },
    {
      "id": "py-2",
      "topicId": "python",
      "difficulty": "beginner",
      "subtopic": "Functions",
      "question": "Which keyword is used to define a generator function in Python?",
      "options": [
        "return",
        "yield",
        "generator",
        "emit"
      ],
      "correctIndex": 1,
      "explanation": "The 'yield' keyword turns a standard function into a generator that produces values lazily."
    },
    {
      "id": "py-3",
      "topicId": "python",
      "difficulty": "intermediate",
      "subtopic": "Decorators",
      "question": "What is a Python decorator at its fundamental level?",
      "options": [
        "A class constructor",
        "A function that takes another function and extends its behavior without modifying it",
        "A special comment formatted with the '@' sign",
        "A built-in GUI widget in Tkinter"
      ],
      "correctIndex": 1,
      "explanation": "Decorators are callable objects (functions or classes) that wrap another function to augment its behavior."
    },
    {
      "id": "py-4",
      "topicId": "python",
      "difficulty": "intermediate",
      "subtopic": "Memory Management",
      "question": "How does CPython primarily perform memory management and garbage collection?",
      "options": [
        "Manual malloc/free only",
        "Reference counting combined with a cyclic garbage collector",
        "Mark-and-sweep every 5 seconds",
        "Generational copying garbage collection exclusively"
      ],
      "correctIndex": 1,
      "explanation": "CPython primarily relies on Reference Counting for instant deallocation, plus a generational cyclic GC for self-referential objects."
    },
    {
      "id": "py-5",
      "topicId": "python",
      "difficulty": "advanced",
      "subtopic": "GIL Internals",
      "question": "What is the primary role of the Python GIL (Global Interpreter Lock)?",
      "options": [
        "To speed up GPU matrix operations",
        "To prevent multiple native OS threads from executing Python bytecodes simultaneously in CPython",
        "To enforce type annotations at runtime",
        "To encrypt Python source code bytecode files"
      ],
      "correctIndex": 1,
      "explanation": "The GIL is a mutex that prevents multiple threads from executing Python bytecodes simultaneously, ensuring thread-safe memory management in CPython."
    },
    {
      "id": "py-6",
      "topicId": "python",
      "difficulty": "intermediate",
      "subtopic": "OOP",
      "question": "What does the '__init__' method do in a Python class?",
      "options": [
        "Allocates memory for a new object",
        "Initializes attributes of an instantiated object",
        "Destroys an instance from memory",
        "Converts a class to a string representation"
      ],
      "correctIndex": 1,
      "explanation": "While '__new__' creates the instance, '__init__' is the initializer that sets up instance attributes."
    },
    {
      "id": "py-7",
      "topicId": "python",
      "difficulty": "beginner",
      "subtopic": "Data Types",
      "question": "What is the time complexity of looking up a key in a standard Python dictionary on average?",
      "options": [
        "O(n)",
        "O(log n)",
        "O(1)",
        "O(n^2)"
      ],
      "correctIndex": 2,
      "explanation": "Python dictionaries are implemented using hash tables, giving average O(1) constant time lookup."
    },
    {
      "id": "py-8",
      "topicId": "python",
      "difficulty": "advanced",
      "subtopic": "Metaclasses",
      "question": "What is the default metaclass that constructs classes in Python?",
      "options": [
        "object",
        "type",
        "ClassFactory",
        "super"
      ],
      "correctIndex": 1,
      "explanation": "In Python, 'type' is the built-in metaclass that constructs class objects."
    }
  ],
  "data-structures": [
    {
      "id": "ds-1",
      "topicId": "data-structures",
      "difficulty": "beginner",
      "subtopic": "Stacks & Queues",
      "question": "Which data structure follows the LIFO (Last In, First Out) principle?",
      "options": [
        "Queue",
        "Stack",
        "Linked List",
        "Priority Queue"
      ],
      "correctIndex": 1,
      "explanation": "A Stack operates on Last In First Out (LIFO), where elements are pushed and popped from the top."
    },
    {
      "id": "ds-2",
      "topicId": "data-structures",
      "difficulty": "intermediate",
      "subtopic": "Trees",
      "question": "In a balanced Binary Search Tree (BST) with N nodes, what is the worst-case search time complexity?",
      "options": [
        "O(1)",
        "O(N)",
        "O(log N)",
        "O(N log N)"
      ],
      "correctIndex": 2,
      "explanation": "In a balanced BST (like AVL or Red-Black Tree), the height is bounded by O(log N), guaranteeing O(log N) search."
    },
    {
      "id": "ds-3",
      "topicId": "data-structures",
      "difficulty": "intermediate",
      "subtopic": "Hash Tables",
      "question": "What is a collision resolution technique where conflicting keys are stored in a linked list at the same bucket index?",
      "options": [
        "Linear Probing",
        "Quadratic Probing",
        "Separate Chaining",
        "Double Hashing"
      ],
      "correctIndex": 2,
      "explanation": "Separate Chaining stores colliding entries in a linked list or auxiliary structure at that bucket index."
    },
    {
      "id": "ds-4",
      "topicId": "data-structures",
      "difficulty": "advanced",
      "subtopic": "Heaps & Graphs",
      "question": "What is the time complexity to insert an element into a Binary Min-Heap containing N elements?",
      "options": [
        "O(1)",
        "O(log N)",
        "O(N)",
        "O(N log N)"
      ],
      "correctIndex": 1,
      "explanation": "Inserting into a binary heap involves placing the element at the end and bubbling up (heapify up), which takes O(log N) steps."
    },
    {
      "id": "ds-5",
      "topicId": "data-structures",
      "difficulty": "beginner",
      "subtopic": "Linked Lists",
      "question": "What is a main advantage of a Singly Linked List over a fixed contiguous Array?",
      "options": [
        "Faster random access by index (O(1))",
        "Dynamic size and O(1) insertion/deletion at the head without shifting elements",
        "Lower memory footprint per element",
        "Better CPU cache locality"
      ],
      "correctIndex": 1,
      "explanation": "Linked lists can grow dynamically and insert or remove items at the head in O(1) time without array resizing or shifts."
    },
    {
      "id": "ds-6",
      "topicId": "data-structures",
      "difficulty": "advanced",
      "subtopic": "Trees",
      "question": "Which of the following self-balancing binary search trees enforces that the heights of two child subtrees of any node differ by at most one?",
      "options": [
        "B-Tree",
        "AVL Tree",
        "Splay Tree",
        "Trie"
      ],
      "correctIndex": 1,
      "explanation": "AVL trees strictly maintain a balance factor between -1, 0, and +1 for every node."
    }
  ],
  "algorithms": [
    {
      "id": "algo-1",
      "topicId": "algorithms",
      "difficulty": "beginner",
      "subtopic": "Sorting",
      "question": "What is the best-case time complexity of standard Bubble Sort when optimized with a swapped flag on an already sorted array?",
      "options": [
        "O(1)",
        "O(N)",
        "O(N log N)",
        "O(N^2)"
      ],
      "correctIndex": 1,
      "explanation": "With a swap flag, an already sorted array will complete in one pass of N comparisons, giving O(N) best case."
    },
    {
      "id": "algo-2",
      "topicId": "algorithms",
      "difficulty": "intermediate",
      "subtopic": "Graph Algorithms",
      "question": "Dijkstra's algorithm is used to find the shortest path in a graph. What condition must be met for Dijkstra to guarantee correct results?",
      "options": [
        "The graph must be a tree",
        "Edge weights must be non-negative",
        "The graph must be unweighted",
        "The graph must be bipartite"
      ],
      "correctIndex": 1,
      "explanation": "Dijkstra's algorithm assumes that edge weights are non-negative; negative edge weights require Bellman-Ford or Floyd-Warshall."
    },
    {
      "id": "algo-3",
      "topicId": "algorithms",
      "difficulty": "intermediate",
      "subtopic": "Dynamic Programming",
      "question": "What are the two essential properties a problem must possess to be solvable via Dynamic Programming?",
      "options": [
        "Greedy choice property & sorted inputs",
        "Optimal substructure & overlapping subproblems",
        "Divide and conquer & infinite recursion",
        "Binary searchability & deterministic states"
      ],
      "correctIndex": 1,
      "explanation": "Dynamic programming applies when subproblems overlap and the global optimal solution can be constructed from optimal sub-solutions."
    },
    {
      "id": "algo-4",
      "topicId": "algorithms",
      "difficulty": "advanced",
      "subtopic": "Searching & Complexity",
      "question": "What is the worst-case time complexity of QuickSort when bad pivot selection occurs on already sorted data?",
      "options": [
        "O(log N)",
        "O(N log N)",
        "O(N^2)",
        "O(2^N)"
      ],
      "correctIndex": 2,
      "explanation": "Without randomized pivot selection or median-of-three, QuickSort degrades to O(N^2) on sorted/reverse-sorted partitions."
    },
    {
      "id": "algo-5",
      "topicId": "algorithms",
      "difficulty": "beginner",
      "subtopic": "Searching",
      "question": "Binary Search requires what prerequisite condition on the input array?",
      "options": [
        "Array must be sorted",
        "Array must contain only unique positive numbers",
        "Array length must be an exact power of 2",
        "Array must be stored as a linked list"
      ],
      "correctIndex": 0,
      "explanation": "Binary search halves the search space at each step by comparing with the middle element, requiring sorted elements."
    }
  ],
  "react": [
    {
      "id": "react-1",
      "topicId": "react",
      "difficulty": "beginner",
      "subtopic": "Hooks",
      "question": "Which hook is used to manage mutable local component state in functional React components?",
      "options": [
        "useEffect",
        "useState",
        "useRef",
        "useMemo"
      ],
      "correctIndex": 1,
      "explanation": "useState returns a stateful value and a dispatch function to update it."
    },
    {
      "id": "react-2",
      "topicId": "react",
      "difficulty": "intermediate",
      "subtopic": "Lifecycle & Effects",
      "question": "When does the cleanup function returned inside a useEffect hook execute?",
      "options": [
        "Only when the browser window is closed",
        "Before the component unmounts and prior to re-running the effect on dependency change",
        "Immediately after the initial DOM paint only",
        "Every 100 milliseconds"
      ],
      "correctIndex": 1,
      "explanation": "Effect cleanup functions run before unmounting and before the effect runs again when dependencies change."
    },
    {
      "id": "react-3",
      "topicId": "react",
      "difficulty": "intermediate",
      "subtopic": "Virtual DOM & Performance",
      "question": "What is the primary benefit of React's Virtual DOM diffing (reconciliation)?",
      "options": [
        "It eliminates JavaScript garbage collection completely",
        "It minimizes costly direct real DOM manipulations by batching and applying only minimal diffs",
        "It translates React code directly to C++ binaries",
        "It guarantees 120 FPS animation regardless of device"
      ],
      "correctIndex": 1,
      "explanation": "Reconciliation computes differences in lightweight JS objects (Virtual DOM) and applies only necessary mutations to the real DOM."
    },
    {
      "id": "react-4",
      "topicId": "react",
      "difficulty": "advanced",
      "subtopic": "Hooks & Memoization",
      "question": "What is the difference between useMemo and useCallback?",
      "options": [
        "useMemo memoizes a computed value, while useCallback memoizes a callback function definition",
        "useMemo is for server components, useCallback is for client components",
        "useMemo triggers re-renders, useCallback prevents them",
        "There is no difference"
      ],
      "correctIndex": 0,
      "explanation": "useMemo(() => fn(), deps) caches the result of calling fn, while useCallback(fn, deps) caches the function reference itself."
    }
  ],
  "ml-basics": [
    {
      "id": "ml-1",
      "topicId": "ml-basics",
      "difficulty": "beginner",
      "subtopic": "Learning Paradigms",
      "question": "Which of the following is an example of Unsupervised Learning?",
      "options": [
        "Email spam classification with labeled ham/spam emails",
        "K-Means Clustering on customer purchase patterns without labels",
        "Predicting house prices using square footage and past sales",
        "Handwritten digit recognition using MNIST labeled images"
      ],
      "correctIndex": 1,
      "explanation": "Unsupervised learning discovers latent patterns or groupings in datasets without predefined ground-truth labels."
    },
    {
      "id": "ml-2",
      "topicId": "ml-basics",
      "difficulty": "intermediate",
      "subtopic": "Evaluation & Overfitting",
      "question": "What happens when a machine learning model suffers from high variance (overfitting)?",
      "options": [
        "It performs poorly on both training and test data",
        "It performs exceptionally well on training data but fails to generalize to unseen test data",
        "It has zero parameters",
        "It converges in 1 epoch"
      ],
      "correctIndex": 1,
      "explanation": "Overfitting occurs when a model memorizes noise in the training set, causing high accuracy in training but poor generalization."
    },
    {
      "id": "ml-3",
      "topicId": "ml-basics",
      "difficulty": "intermediate",
      "subtopic": "Loss Functions",
      "question": "Which loss function is standard for binary classification tasks?",
      "options": [
        "Mean Squared Error (MSE)",
        "Binary Cross-Entropy (Log Loss)",
        "Hinge Loss",
        "Huber Loss"
      ],
      "correctIndex": 1,
      "explanation": "Binary Cross-Entropy measures the performance of a classification model whose output is a probability between 0 and 1."
    },
    {
      "id": "ml-4",
      "topicId": "ml-basics",
      "difficulty": "advanced",
      "subtopic": "Regularization",
      "question": "What distinguishes L1 Regularization (Lasso) from L2 Regularization (Ridge)?",
      "options": [
        "L1 regularization drives irrelevant feature weights exactly to zero, producing sparse models",
        "L1 regularization squares the weights",
        "L2 regularization can only be used with decision trees",
        "L2 regularization removes features completely"
      ],
      "correctIndex": 0,
      "explanation": "L1 penalty adds the absolute sum of weights, encouraging sparsity by forcing non-essential weights to exactly zero."
    }
  ],
  "networking": [
    {
      "id": "net-1",
      "topicId": "networking",
      "difficulty": "beginner",
      "subtopic": "OSI Model",
      "question": "At which layer of the OSI model does the HTTP/HTTPS protocol operate?",
      "options": [
        "Layer 3 (Network)",
        "Layer 4 (Transport)",
        "Layer 7 (Application)",
        "Layer 2 (Data Link)"
      ],
      "correctIndex": 2,
      "explanation": "HTTP, DNS, FTP, and SMTP are all Application Layer (Layer 7) protocols."
    },
    {
      "id": "net-2",
      "topicId": "networking",
      "difficulty": "intermediate",
      "subtopic": "TCP/IP",
      "question": "What is the three-way handshake sequence used to establish a reliable TCP connection?",
      "options": [
        "ACK -> SYN -> SYN-ACK",
        "SYN -> SYN-ACK -> ACK",
        "FIN -> ACK -> FIN-ACK",
        "PING -> PONG -> ACK"
      ],
      "correctIndex": 1,
      "explanation": "TCP initiates with SYN from client, server replies with SYN-ACK, and client sends final ACK to complete connection."
    },
    {
      "id": "net-3",
      "topicId": "networking",
      "difficulty": "advanced",
      "subtopic": "Subnetting",
      "question": "How many usable host IP addresses are available in a IPv4 subnet with a /28 mask?",
      "options": [
        "16",
        "14",
        "30",
        "12"
      ],
      "correctIndex": 1,
      "explanation": "A /28 subnet has 32 - 28 = 4 host bits (2^4 = 16 total). Subtracting network and broadcast addresses leaves 14 usable hosts."
    }
  ],
  "linear-algebra": [
    {
      "id": "math-1",
      "topicId": "linear-algebra",
      "difficulty": "beginner",
      "subtopic": "Matrices",
      "question": "If matrix A has dimensions 3x2 and matrix B has dimensions 2x4, what are the dimensions of product matrix AB?",
      "options": [
        "2x2",
        "3x4",
        "4x3",
        "Multiplication is not possible"
      ],
      "correctIndex": 1,
      "explanation": "Multiplying (M x K) by (K x N) produces an (M x N) matrix; here (3x2) * (2x4) yields a 3x4 matrix."
    },
    {
      "id": "math-2",
      "topicId": "linear-algebra",
      "difficulty": "intermediate",
      "subtopic": "Eigenvalues",
      "question": "What equation defines an eigenvalue λ and eigenvector v for a square matrix A?",
      "options": [
        "A + v = λ",
        "A v = λ v",
        "det(A) = λ",
        "A^T v = 0"
      ],
      "correctIndex": 1,
      "explanation": "The characteristic equation is Av = λv, meaning transformation by A only scales vector v by factor λ."
    },
    {
      "id": "math-3",
      "topicId": "linear-algebra",
      "difficulty": "advanced",
      "subtopic": "Determinants",
      "question": "What does a determinant of zero (det(A) = 0) indicate about a square matrix A?",
      "options": [
        "The matrix is invertible and has full rank",
        "The matrix is singular (non-invertible) and transforms space into a lower dimension",
        "The matrix is symmetric",
        "All diagonal elements are zero"
      ],
      "correctIndex": 1,
      "explanation": "A zero determinant means the matrix is singular and cannot be inverted, mapping space into zero volume."
    }
  ],
  "physics": [
    {
      "id": "phys-1",
      "topicId": "physics",
      "difficulty": "beginner",
      "subtopic": "Mechanics",
      "question": "According to Newton's Second Law of Motion, force is equal to:",
      "options": [
        "Mass × Velocity",
        "Mass × Acceleration",
        "Energy / Time",
        "Mass × Gravity^2"
      ],
      "correctIndex": 1,
      "explanation": "F = m * a (Force equals mass multiplied by acceleration)."
    },
    {
      "id": "phys-2",
      "topicId": "physics",
      "difficulty": "intermediate",
      "subtopic": "Electromagnetism",
      "question": "Which physical law states that an induced electromotive force in any closed circuit is equal to the negative time rate of change of magnetic flux?",
      "options": [
        "Ampère's Law",
        "Faraday's Law of Induction",
        "Coulomb's Law",
        "Gauss's Law"
      ],
      "correctIndex": 1,
      "explanation": "Faraday's Law of Induction describes how magnetic field variations induce electric currents."
    }
  ],
  "tech-history": [
    {
      "id": "th-1",
      "topicId": "tech-history",
      "difficulty": "beginner",
      "subtopic": "Pioneers",
      "question": "Who is widely recognized as the world's first computer programmer for writing an algorithm for the Analytical Engine?",
      "options": [
        "Ada Lovelace",
        "Alan Turing",
        "Grace Hopper",
        "Charles Babbage"
      ],
      "correctIndex": 0,
      "explanation": "Ada Lovelace published the first algorithm designed to be processed by Babbage's Analytical Engine in 1843."
    },
    {
      "id": "th-2",
      "topicId": "tech-history",
      "difficulty": "intermediate",
      "subtopic": "Languages & Systems",
      "question": "In which year and lab was the C programming language originally created by Dennis Ritchie?",
      "options": [
        "1989 at MIT",
        "1972 at Bell Labs",
        "1965 at IBM",
        "1995 at Sun Microsystems"
      ],
      "correctIndex": 1,
      "explanation": "Dennis Ritchie developed C at Bell Labs between 1969 and 1972 to implement the Unix operating system."
    }
  ],
  "html-webpages": [
    {
      "id": "html-1",
      "topicId": "html-webpages",
      "difficulty": "beginner",
      "subtopic": "Document Structure",
      "question": "What is the very first line required in a standard modern HTML5 webpage document?",
      "options": [
        "<html version=\"5.0\">",
        "<!DOCTYPE html>",
        "<?xml version=\"1.0\"?>",
        "<doctype html5>"
      ],
      "correctIndex": 1,
      "explanation": "The '<!DOCTYPE html>' declaration tells the browser to render the document in modern standard compliance mode."
    },
    {
      "id": "html-2",
      "topicId": "html-webpages",
      "difficulty": "beginner",
      "subtopic": "Semantic Elements",
      "question": "Which HTML5 semantic element should be used to enclose the primary, unique content of a webpage?",
      "options": [
        "<div id=\"content\">",
        "<main>",
        "<article>",
        "<section>"
      ],
      "correctIndex": 1,
      "explanation": "The '<main>' tag represents the dominant content of the <body> of a document, and should be unique per page."
    },
    {
      "id": "html-3",
      "topicId": "html-webpages",
      "difficulty": "beginner",
      "subtopic": "Forms & Inputs",
      "question": "Which input attribute specifies that an input field must be filled out before submitting a form?",
      "options": [
        "validate=\"true\"",
        "mandatory",
        "required",
        "checked"
      ],
      "correctIndex": 2,
      "explanation": "The boolean 'required' attribute instructs browsers to block form submission if the field is empty."
    },
    {
      "id": "html-4",
      "topicId": "html-webpages",
      "difficulty": "intermediate",
      "subtopic": "Script Loading",
      "question": "What is the difference between '<script async>' and '<script defer>' in HTML?",
      "options": [
        "'async' executes as soon as downloaded (potentially interrupting HTML parsing), while 'defer' executes in order after HTML is fully parsed",
        "'defer' executes before DOM starts parsing, 'async' waits for window.onload",
        "'defer' is only for CSS files, 'async' is for JS",
        "There is no difference in modern browsers"
      ],
      "correctIndex": 0,
      "explanation": "'defer' downloads in parallel and executes strictly in document order after HTML parsing is complete, while 'async' runs immediately once downloaded."
    },
    {
      "id": "html-5",
      "topicId": "html-webpages",
      "difficulty": "intermediate",
      "subtopic": "SEO & Meta Tags",
      "question": "Which meta tag ensures proper mobile responsive scaling across devices with different pixel densities?",
      "options": [
        "<meta name=\"responsive\" content=\"true\">",
        "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">",
        "<meta screen=\"mobile-scale\">",
        "<meta http-equiv=\"display\" content=\"scale-all\">"
      ],
      "correctIndex": 1,
      "explanation": "The viewport meta tag matches screen width in device-independent pixels and sets initial zoom to 1.0."
    },
    {
      "id": "html-6",
      "topicId": "html-webpages",
      "difficulty": "intermediate",
      "subtopic": "Media & Responsive Images",
      "question": "Which HTML element allows providing multiple alternative image sources based on media query conditions or image formats (WebP/AVIF)?",
      "options": [
        "<img srcset>",
        "<picture>",
        "<figure>",
        "<canvas>"
      ],
      "correctIndex": 1,
      "explanation": "The '<picture>' element wraps one or more '<source>' elements and an <img> fallback for responsive art direction and modern format selection."
    },
    {
      "id": "html-7",
      "topicId": "html-webpages",
      "difficulty": "intermediate",
      "subtopic": "Modern HTML5 APIs",
      "question": "Which native HTML5 element creates accessible modal dialogs and popups with built-in backdrop support via JS .showModal()?",
      "options": [
        "<modal>",
        "<popup>",
        "<dialog>",
        "<window>"
      ],
      "correctIndex": 2,
      "explanation": "The native '<dialog>' tag provides built-in focus trapping, ::backdrop styling, and keyboard Escape dismissal."
    },
    {
      "id": "html-8",
      "topicId": "html-webpages",
      "difficulty": "beginner",
      "subtopic": "Tables & Data",
      "question": "Which attribute allows a table data cell (<td>) to span across 3 horizontal columns?",
      "options": [
        "rowspan=\"3\"",
        "colspan=\"3\"",
        "width=\"3\"",
        "grid-span=\"3\""
      ],
      "correctIndex": 1,
      "explanation": "'colspan=\"3\"' instructs a table cell to span across 3 columns horizontally."
    },
    {
      "id": "html-9",
      "topicId": "html-webpages",
      "difficulty": "advanced",
      "subtopic": "Web Components",
      "question": "What is the purpose of the '<template>' element in HTML5?",
      "options": [
        "To render an immediate loading skeleton",
        "To hold client-side content that is not rendered when the page loads, but can be instantiated at runtime with JavaScript",
        "To import server-side PHP templates directly",
        "To define CSS color variables"
      ],
      "correctIndex": 1,
      "explanation": "'<template>' content is parsed by the browser but not rendered until cloned and inserted into the active DOM via JavaScript."
    },
    {
      "id": "html-10",
      "topicId": "html-webpages",
      "difficulty": "advanced",
      "subtopic": "Accessibility & ARIA",
      "question": "When should an action be coded with an '<a href=\"...\">' instead of a '<button>'?",
      "options": [
        "When changing state or submitting forms",
        "When navigating to a new URL, webpage, or page anchor",
        "Whenever you want a pointer cursor by default",
        "Buttons are deprecated in modern HTML"
      ],
      "correctIndex": 1,
      "explanation": "Links ('<a>') are for navigation to resources/URLs, while '<button>' elements are for performing in-page actions or form submissions."
    },
    {
      "id": "html-11",
      "topicId": "html-webpages",
      "difficulty": "beginner",
      "subtopic": "Hyperlinks & Navigation",
      "question": "How do you configure an anchor tag (<a>) to safely open a target link in a new browser tab?",
      "options": [
        "target=\"_blank\" rel=\"noopener noreferrer\"",
        "target=\"_new\" window=\"blank\"",
        "open=\"tab\" secure=\"true\"",
        "href=\"newtab:https://example.com\""
      ],
      "correctIndex": 0,
      "explanation": "Using target='_blank' with rel='noopener noreferrer' opens in a new tab while protecting against reverse tabnabbing and window.opener hijacking."
    },
    {
      "id": "html-12",
      "topicId": "html-webpages",
      "difficulty": "advanced",
      "subtopic": "SEO & Social Graph",
      "question": "Which Open Graph meta tag specifies the title preview when a webpage link is shared on platforms like Slack, Discord, or LinkedIn?",
      "options": [
        "<meta property=\"og:title\" content=\"...\">",
        "<meta name=\"social:title\" content=\"...\">",
        "<meta header=\"card:title\" content=\"...\">",
        "<meta share=\"title\" content=\"...\">"
      ],
      "correctIndex": 0,
      "explanation": "The Open Graph protocol standardizes metadata like '<meta property=\"og:title\" content=\"...\">' for social rich link unfurls."
    }
  ],
  "frontend-engineer": [
    {
      "id": "fe-1",
      "topicId": "frontend-engineer",
      "difficulty": "beginner",
      "subtopic": "DOM & Events",
      "question": "Which event fires when the initial HTML document has been completely parsed and the DOM is ready, without waiting for stylesheets and images to load?",
      "options": [
        "window.onload",
        "DOMContentLoaded",
        "readystatechange",
        "document.beforeunload"
      ],
      "correctIndex": 1,
      "explanation": "'DOMContentLoaded' fires as soon as the HTML DOM tree is constructed, whereas 'load' waits for all external resources like images and stylesheets."
    },
    {
      "id": "fe-2",
      "topicId": "frontend-engineer",
      "difficulty": "beginner",
      "subtopic": "CSS Layout",
      "question": "In CSS Box Sizing, what is the key difference when setting 'box-sizing: border-box'?",
      "options": [
        "Padding and border are included inside the specified width and height",
        "Margin is included inside the specified width and height",
        "The element becomes an inline flexbox container",
        "The element ignores all padding and margin values"
      ],
      "correctIndex": 0,
      "explanation": "With 'border-box', an element's total width and height includes content, padding, and borders, preventing accidental box expansion."
    },
    {
      "id": "fe-3",
      "topicId": "frontend-engineer",
      "difficulty": "beginner",
      "subtopic": "Event Handling",
      "question": "What is Event Delegation in modern JavaScript frontend development?",
      "options": [
        "Delegating event listeners to a parent element using event bubbling instead of binding to every child",
        "Spawning a Web Worker to process DOM clicks in the background",
        "Transferring event handling from the client browser to the backend server",
        "Cancelling default browser navigation on anchor clicks"
      ],
      "correctIndex": 0,
      "explanation": "Event delegation leverages DOM event bubbling by placing a single listener on a parent container to manage events triggered by existing or dynamically added child elements."
    },
    {
      "id": "fe-4",
      "topicId": "frontend-engineer",
      "difficulty": "intermediate",
      "subtopic": "React Reconciliation",
      "question": "Why is using an array index as a 'key' prop discouraged in React lists when list items can be reordered, filtered, or deleted?",
      "options": [
        "React will throw an unrecoverable runtime exception during rendering",
        "It can cause component state bugs and inefficient DOM re-renders because items preserve old state across reorders",
        "Array indices are converted to floating point numbers in WebAssembly",
        "It prevents React Server Components from being transmitted over HTTP"
      ],
      "correctIndex": 1,
      "explanation": "When list order changes, using indices as keys causes React to match items by index rather than identity, resulting in subtle component state bugs and unnecessary re-renders."
    },
    {
      "id": "fe-5",
      "topicId": "frontend-engineer",
      "difficulty": "intermediate",
      "subtopic": "Core Web Vitals",
      "question": "Which Core Web Vital metric quantifies visual stability by measuring unexpected layout shifts during page loading?",
      "options": [
        "LCP (Largest Contentful Paint)",
        "FID (First Input Delay)",
        "CLS (Cumulative Layout Shift)",
        "INP (Interaction to Next Paint)"
      ],
      "correctIndex": 2,
      "explanation": "Cumulative Layout Shift (CLS) measures visual stability. A good CLS score is below 0.1, achieved by reserving explicit width/height on images and media."
    },
    {
      "id": "fe-6",
      "topicId": "frontend-engineer",
      "difficulty": "intermediate",
      "subtopic": "Build Tooling & Bundlers",
      "question": "How does Tree Shaking work in modern bundlers like Vite, Rollup, and Webpack?",
      "options": [
        "It compresses JPEG and PNG images into WebP format",
        "It statically analyzes ES module import/export syntax (ESM) to eliminate dead/unused code from the final bundle",
        "It compiles CSS preprocessing rules into WebAssembly bytecode",
        "It automatically minifies HTML comments"
      ],
      "correctIndex": 1,
      "explanation": "Tree shaking relies on the static structure of ES6 module syntax (`import`/`export`) to trace the dependency graph and safely drop unused exports."
    },
    {
      "id": "fe-7",
      "topicId": "frontend-engineer",
      "difficulty": "intermediate",
      "subtopic": "State Management",
      "question": "In React and Redux architectures, why must state updates be treated as immutable data structures?",
      "options": [
        "Direct mutations prevent shallow reference equality comparisons (`prev === next`), which React and memoized hooks rely on for re-renders",
        "JavaScript memory engines crash if objects have more than 5 properties",
        "Immutable objects are automatically encrypted by the browser",
        "It enables browsers to render elements directly on the GPU without CPU usage"
      ],
      "correctIndex": 0,
      "explanation": "Immutability allows fast shallow comparisons (`Object.is`) to detect state changes. Direct mutation keeps the same memory reference, causing components to miss update triggers."
    },
    {
      "id": "fe-8",
      "topicId": "frontend-engineer",
      "difficulty": "advanced",
      "subtopic": "Browser Rendering Engine",
      "question": "Which CSS properties trigger only the 'Composite' stage of the browser rendering pipeline, avoiding both 'Layout' (reflow) and 'Paint' (repaint)?",
      "options": [
        "width, height, and margin",
        "color, background-color, and border-color",
        "transform and opacity",
        "top, left, right, and bottom"
      ],
      "correctIndex": 2,
      "explanation": "'transform' and 'opacity' can be handled directly by the GPU on a separate compositor thread, bypassing expensive Layout (Reflow) and Paint cycles to deliver smooth 60fps/120fps animations."
    },
    {
      "id": "fe-9",
      "topicId": "frontend-engineer",
      "difficulty": "advanced",
      "subtopic": "Next.js & SSR Hydration",
      "question": "What is Selective Hydration in React 18 and Next.js App Router?",
      "options": [
        "Hydrating only the CSS stylesheets while ignoring JavaScript code",
        "Using `<Suspense>` boundaries to stream HTML and hydrate individual interactive components independently without waiting for the entire page bundle",
        "Compressing server HTML using gzip before sending it to the client",
        "Converting React components into static WordPress shortcodes"
      ],
      "correctIndex": 1,
      "explanation": "Selective Hydration allows parts of the application wrapped in `<Suspense>` to stream HTML from the server and hydrate as soon as their JavaScript loads, prioritizing components the user interacts with."
    },
    {
      "id": "fe-10",
      "topicId": "frontend-engineer",
      "difficulty": "advanced",
      "subtopic": "Web Workers & Concurrency",
      "question": "When should a frontend engineer offload processing to a dedicated Web Worker?",
      "options": [
        "When performing direct DOM element manipulations",
        "When executing heavy computational algorithms (e.g. image processing, large dataset parsing) to avoid freezing the main UI thread",
        "When reading local CSS stylesheet rules",
        "When attaching standard click event listeners to buttons"
      ],
      "correctIndex": 1,
      "explanation": "Web Workers run on background threads isolated from the main thread. They do not have direct access to the DOM, making them ideal for heavy CPU tasks without blocking user interactions."
    },
    {
      "id": "fe-11",
      "topicId": "frontend-engineer",
      "difficulty": "advanced",
      "subtopic": "Frontend Security",
      "question": "Which HTTP response header is crucial for preventing Cross-Site Scripting (XSS) by restricting the domains from which scripts, styles, and media can be loaded?",
      "options": [
        "Content-Security-Policy (CSP)",
        "Access-Control-Allow-Origin",
        "X-Content-Type-Options",
        "Strict-Transport-Security"
      ],
      "correctIndex": 0,
      "explanation": "Content-Security-Policy (CSP) allows server operators to whitelist trusted source origins for scripts, styles, images, and fonts, effectively blocking malicious injected scripts."
    },
    {
      "id": "fe-12",
      "topicId": "frontend-engineer",
      "difficulty": "advanced",
      "subtopic": "Performance & Micro-frontends",
      "question": "What mechanism allows multiple independent frontend applications to dynamically share modules and dependencies at runtime without rebuilding each application?",
      "options": [
        "Webpack Module Federation",
        "HTML `<iframe sandbox>` isolation",
        "CSS `@import` rules",
        "Local Storage caching"
      ],
      "correctIndex": 0,
      "explanation": "Webpack Module Federation enables an application to dynamically load code and shared dependencies (like React or UI libraries) from another build at runtime, powering scalable micro-frontend architectures."
    }
  ],
  "backend-engineer": [
    {
      "id": "be-1",
      "topicId": "backend-engineer",
      "difficulty": "beginner",
      "subtopic": "HTTP & REST",
      "question": "Which HTTP methods are defined as idempotent according to RFC 7231 specifications?",
      "options": [
        "POST and PATCH",
        "GET, HEAD, PUT, and DELETE",
        "POST and CONNECT",
        "GET and POST only"
      ],
      "correctIndex": 1,
      "explanation": "An idempotent HTTP method produces the same server state regardless of whether it is executed once or multiple consecutive times (GET, HEAD, PUT, DELETE)."
    },
    {
      "id": "be-2",
      "topicId": "backend-engineer",
      "difficulty": "beginner",
      "subtopic": "HTTP Status Codes",
      "question": "What is the primary difference between HTTP 401 Unauthorized and HTTP 403 Forbidden status codes?",
      "options": [
        "401 means authentication is required or invalid; 403 means the server understands identity but the authenticated client lacks permission",
        "401 is for server database crashes; 403 is for browser timeout",
        "401 is used for payment gateways; 403 is used for static HTML files",
        "There is no difference; they are interchangeable"
      ],
      "correctIndex": 0,
      "explanation": "401 (Unauthorized / Unauthenticated) indicates missing or invalid credentials. 403 (Forbidden) means identity is confirmed, but the user does not possess authorization to access the resource."
    },
    {
      "id": "be-3",
      "topicId": "backend-engineer",
      "difficulty": "beginner",
      "subtopic": "SQL Fundamentals",
      "question": "In relational database systems, what is the difference between an INNER JOIN and a LEFT JOIN?",
      "options": [
        "INNER JOIN returns only matching rows from both tables; LEFT JOIN returns all rows from the left table plus matched rows from the right table",
        "INNER JOIN modifies table schemas; LEFT JOIN drops foreign keys",
        "LEFT JOIN only works on primary key integers; INNER JOIN works on text columns",
        "INNER JOIN sorts data alphabetically; LEFT JOIN sorts by insertion timestamp"
      ],
      "correctIndex": 0,
      "explanation": "INNER JOIN preserves rows only when there is a match in both joined tables. LEFT (OUTER) JOIN includes all rows from the left table, filling right-table columns with NULL if no match exists."
    },
    {
      "id": "be-4",
      "topicId": "backend-engineer",
      "difficulty": "intermediate",
      "subtopic": "Caching Strategies",
      "question": "How does the 'Cache-Aside' (Lazy Loading) pattern operate when a backend service queries data?",
      "options": [
        "The application first checks the cache (e.g., Redis); on a miss, it reads from the DB, writes the result back into cache, and returns it",
        "The database automatically pushes all writes to a CDN server",
        "The cache writes directly to the disk without keeping items in RAM",
        "The application flushes the entire cache before every database query"
      ],
      "correctIndex": 0,
      "explanation": "In Cache-Aside, the application inspects the cache first. If a cache miss occurs, the backend fetches from the database, populates the cache with a TTL, and responds to the client."
    },
    {
      "id": "be-5",
      "topicId": "backend-engineer",
      "difficulty": "intermediate",
      "subtopic": "Database Indexing",
      "question": "Why is creating a B-Tree index on a column with very low cardinality (e.g. a boolean 'is_active' flag) generally ineffective in relational databases?",
      "options": [
        "B-Tree indexes cannot store boolean values in SQL",
        "The query optimizer will likely perform a full table sequential scan because the index selectivity is too low to offset index lookup overhead",
        "It causes database deadlock on every transaction",
        "It doubles the memory consumed by the CPU cache"
      ],
      "correctIndex": 1,
      "explanation": "Index selectivity is crucial. If a column contains only 2 distinct values (50% matching rows), traversing the index plus fetching table rows via random I/O is slower than a sequential table scan."
    },
    {
      "id": "be-6",
      "topicId": "backend-engineer",
      "difficulty": "intermediate",
      "subtopic": "Concurrency Control",
      "question": "What is Optimistic Concurrency Control (OCC) and how is it typically implemented in database schemas?",
      "options": [
        "Holding exclusive table locks (`LOCK TABLE`) during all HTTP requests",
        "Using a `version` number or timestamp column; updates check `WHERE id = ? AND version = ?` and fail or retry if the version changed",
        "Assuming network connections never fail",
        "Running all database transactions on a single CPU thread"
      ],
      "correctIndex": 1,
      "explanation": "Optimistic Concurrency Control assumes conflicts are rare. It validates that record version has not changed between reading and writing, avoiding expensive lock contention."
    },
    {
      "id": "be-7",
      "topicId": "backend-engineer",
      "difficulty": "intermediate",
      "subtopic": "Node.js / Asynchronous I/O",
      "question": "In Node.js backend architectures, how does the libuv event loop handle blocking file system operations (`fs.readFile`)?",
      "options": [
        "It executes them directly on the main V8 JavaScript thread",
        "It delegates them to the libuv thread pool (default 4 worker threads) and queues their callbacks upon completion",
        "It compiles them into WebAssembly modules",
        "It rejects the promise immediately if under heavy load"
      ],
      "correctIndex": 1,
      "explanation": "Asynchronous file I/O, DNS lookups, and crypto functions in Node.js are delegated to the libuv background thread pool, leaving the main V8 thread unblocked for event dispatching."
    },
    {
      "id": "be-8",
      "topicId": "backend-engineer",
      "difficulty": "advanced",
      "subtopic": "Distributed Systems",
      "question": "Which pattern is recommended for maintaining data consistency across multiple microservices without relying on distributed Two-Phase Commit (2PC) locks?",
      "options": [
        "Saga Pattern (Choreography or Orchestration with Compensating Transactions)",
        "Single Master MySQL Replication",
        "Direct Shared Disk Mounting (NFS)",
        "Singleton Process Locking"
      ],
      "correctIndex": 0,
      "explanation": "The Saga Pattern breaks a distributed business transaction into a sequence of local transactions across services. If a step fails, compensating transactions are executed to undo preceding steps."
    },
    {
      "id": "be-9",
      "topicId": "backend-engineer",
      "difficulty": "advanced",
      "subtopic": "Message Brokers & Streaming",
      "question": "In Apache Kafka and distributed message queues, what does 'Consumer Lag' represent?",
      "options": [
        "The network ping between producer and consumer machines",
        "The delta between the latest offset written to a partition (Log End Offset) and the current offset processed by the consumer group",
        "The time taken to serialize JSON payloads",
        "The amount of RAM allocated to ZooKeeper or KRaft metadata"
      ],
      "correctIndex": 1,
      "explanation": "Consumer Lag is the count of unread messages waiting in a Kafka partition. High consumer lag indicates that consumers cannot keep pace with producer write throughput."
    },
    {
      "id": "be-10",
      "topicId": "backend-engineer",
      "difficulty": "advanced",
      "subtopic": "Rate Limiting Algorithms",
      "question": "How does the 'Token Bucket' rate-limiting algorithm differ from the 'Leaky Bucket' algorithm?",
      "options": [
        "Token Bucket allows controlled burst traffic up to bucket capacity, while Leaky Bucket smooths and outputs requests at a strictly constant rate",
        "Token Bucket only works with UDP packets",
        "Leaky Bucket drops all requests that arrive over HTTPS",
        "Token Bucket stores tokens on client-side cookies"
      ],
      "correctIndex": 0,
      "explanation": "Token Bucket refills tokens periodically and allows bursts of requests as long as tokens are available. Leaky Bucket enforces a constant, smoothed egress rate regardless of burst spikes."
    },
    {
      "id": "be-11",
      "topicId": "backend-engineer",
      "difficulty": "advanced",
      "subtopic": "Resilience & Circuit Breaker",
      "question": "What are the three core states of the Circuit Breaker pattern (e.g. Netflix Hystrix, Resilience4j)?",
      "options": [
        "Closed (Normal), Open (Failing - fast fail without calling downstream), and Half-Open (Testing recovery with limited traffic)",
        "Active, Passive, Standby",
        "Synchronous, Asynchronous, Parallel",
        "Read-Only, Write-Only, Read-Write"
      ],
      "correctIndex": 0,
      "explanation": "When failures exceed a threshold, the breaker moves from Closed to Open (preventing cascading timeouts). After a cooldown, Half-Open allows trial requests to verify if the dependency has recovered."
    },
    {
      "id": "be-12",
      "topicId": "backend-engineer",
      "difficulty": "advanced",
      "subtopic": "Database Isolation Levels",
      "question": "Which ANSI SQL transaction isolation level prevents Dirty Reads and Non-Repeatable Reads, but may still allow Phantom Reads (unless index-range locks are applied)?",
      "options": [
        "Read Uncommitted",
        "Read Committed",
        "Repeatable Read",
        "Serializable"
      ],
      "correctIndex": 2,
      "explanation": "'Repeatable Read' ensures any data read during a transaction cannot be modified by other transactions, preventing non-repeatable reads. 'Serializable' additionally prevents phantom rows."
    }
  ],
  "fullstack-developer": [
    {
      "id": "fs-1",
      "topicId": "fullstack-developer",
      "difficulty": "beginner",
      "subtopic": "Web Security",
      "question": "Where is the most secure place to store sensitive session authentication tokens to protect them from Cross-Site Scripting (XSS) attacks?",
      "options": [
        "Browser `localStorage`",
        "Browser `sessionStorage`",
        "An `HttpOnly, Secure, SameSite=Strict` HTTP cookie",
        "In a global JavaScript variable (`window.__TOKEN`)"
      ],
      "correctIndex": 2,
      "explanation": "Cookies marked with `HttpOnly` cannot be read or accessed by client-side JavaScript, rendering them immune to extraction via standard XSS script injection."
    },
    {
      "id": "fs-2",
      "topicId": "fullstack-developer",
      "difficulty": "beginner",
      "subtopic": "CORS Fundamentals",
      "question": "What causes a web browser to dispatch an HTTP `OPTIONS` preflight request before executing an API call?",
      "options": [
        "Any GET request to the same origin",
        "Cross-origin requests using custom headers (e.g. `Authorization`), non-simple HTTP methods (PUT, DELETE), or `application/json` Content-Type",
        "When the user is browsing in Incognito mode",
        "When static images are requested from a CDN"
      ],
      "correctIndex": 1,
      "explanation": "Browsers automatically send a CORS preflight `OPTIONS` request for cross-origin requests that use non-simple methods (PUT, DELETE, PATCH), custom request headers, or JSON payloads to check server permissions."
    },
    {
      "id": "fs-3",
      "topicId": "fullstack-developer",
      "difficulty": "beginner",
      "subtopic": "Data Formatting",
      "question": "What is JSON (JavaScript Object Notation) and why is it standard for full-stack API communication?",
      "options": [
        "A binary compiled format only readable by C++ compilers",
        "A lightweight, human-readable text format for data interchange natively supported across virtually all programming languages",
        "A proprietary database schema developed by Oracle",
        "A CSS styling preprocessor"
      ],
      "correctIndex": 1,
      "explanation": "JSON is language-independent, lightweight, human-readable, and parsed natively by web browsers and backend frameworks worldwide."
    },
    {
      "id": "fs-4",
      "topicId": "fullstack-developer",
      "difficulty": "intermediate",
      "subtopic": "Real-Time Protocols",
      "question": "When should a full-stack engineer choose Server-Sent Events (SSE) instead of WebSockets?",
      "options": [
        "When bi-directional, full-duplex communication (e.g. multiplayer games) is required",
        "When the application only requires unidirectional streaming from server to client (e.g. live AI LLM text generation, stock tickers) over standard HTTP",
        "When the client needs to stream binary video to the server",
        "When running without an active internet connection"
      ],
      "correctIndex": 1,
      "explanation": "Server-Sent Events (SSE) operate over standard HTTP, support automatic reconnection, and are much simpler for unidirectional server-to-client streaming (such as ChatGPT-style token streams)."
    },
    {
      "id": "fs-5",
      "topicId": "fullstack-developer",
      "difficulty": "intermediate",
      "subtopic": "GraphQL vs REST",
      "question": "How does GraphQL solve the classic REST 'Over-fetching' and 'Under-fetching' problems?",
      "options": [
        "Clients explicitly specify the exact shape and fields of data needed in a single query payload",
        "GraphQL automatically compresses SQL tables into zip archives",
        "GraphQL eliminates the need for backend databases",
        "It stores all data in the client's RAM"
      ],
      "correctIndex": 0,
      "explanation": "In GraphQL, the client defines the query structure. The server responds with only the requested fields in a single network round-trip, avoiding extraneous payload fields or multiple waterfall endpoints."
    },
    {
      "id": "fs-6",
      "topicId": "fullstack-developer",
      "difficulty": "intermediate",
      "subtopic": "Database Modeling",
      "question": "What is Third Normal Form (3NF) in relational database design?",
      "options": [
        "A table is in 2NF and every non-key column is non-transitively dependent on the primary key",
        "A database that has exactly 3 tables",
        "A schema where all data is stored in JSON columns",
        "A database configured across 3 server replicas"
      ],
      "correctIndex": 0,
      "explanation": "3NF requires a table to be in 2NF and ensures that no non-key attribute is transitively dependent on the primary key ('every non-key depends on the key, the whole key, and nothing but the key')."
    },
    {
      "id": "fs-7",
      "topicId": "fullstack-developer",
      "difficulty": "intermediate",
      "subtopic": "SSR Hydration",
      "question": "What causes a 'Hydration Mismatch' warning in full-stack frameworks like Next.js, Nuxt, or SvelteKit?",
      "options": [
        "When the initial HTML string rendered on the server differs from the DOM tree computed during client-side first render",
        "When the database runs out of RAM",
        "When CSS files are minified with wrong indentation",
        "When using SVG icons inside buttons"
      ],
      "correctIndex": 0,
      "explanation": "Hydration mismatch happens when server-rendered markup doesn't match client-evaluated markup (e.g. using `window`, `localStorage`, or non-deterministic values like `Date.now()` or `Math.random()` in render)."
    },
    {
      "id": "fs-8",
      "topicId": "fullstack-developer",
      "difficulty": "advanced",
      "subtopic": "JWT Token Security",
      "question": "What is 'Refresh Token Rotation with Family Revocation' designed to prevent?",
      "options": [
        "Excessive CPU usage during SSL handshake",
        "Token theft and replay attacks by issuing a single-use refresh token and invalidating the entire token family if an old token is reused",
        "Database deadlock during user login",
        "DNS spoofing attacks on localhost"
      ],
      "correctIndex": 1,
      "explanation": "When a refresh token is exchanged, a new refresh token is issued and the old one invalidated. If a compromised, previously used token is presented, the system detects a breach and revokes all active sessions in that family."
    },
    {
      "id": "fs-9",
      "topicId": "fullstack-developer",
      "difficulty": "advanced",
      "subtopic": "GraphQL Architecture",
      "question": "How does the DataLoader utility library eliminate the 'N+1 Query Problem' in GraphQL field resolvers?",
      "options": [
        "By caching responses on public CDNs",
        "By batching individual ID lookups that occur within a single tick of the event loop into a single multi-key database query (`SELECT WHERE id IN (...)`)",
        "By converting GraphQL schemas to MongoDB collections",
        "By running resolvers on separate worker threads"
      ],
      "correctIndex": 1,
      "explanation": "DataLoader coalesces separate resolver fetch requests across a single event-loop tick and executes a single batched database query, caching results for the lifecycle of that request."
    },
    {
      "id": "fs-10",
      "topicId": "fullstack-developer",
      "difficulty": "advanced",
      "subtopic": "Serverless & Edge Compute",
      "question": "What is a 'Cold Start' in serverless architecture (e.g. AWS Lambda, Cloudflare Workers, Vercel Functions)?",
      "options": [
        "Rebooting physical data center servers during winter",
        "The latency overhead incurred when a new container instance must be initialized, bootstrapped, and runtime loaded to serve an incoming request",
        "Deploying code without running unit tests",
        "A bug caused by frozen browser memory"
      ],
      "correctIndex": 1,
      "explanation": "When a serverless function receives a request after being idle, the cloud provider must allocate execution environment resources and start the runtime, adding latency known as a cold start."
    },
    {
      "id": "fs-11",
      "topicId": "fullstack-developer",
      "difficulty": "advanced",
      "subtopic": "Deployment Strategies",
      "question": "What is the primary advantage of a 'Canary Deployment' over an in-place rolling update?",
      "options": [
        "It eliminates the need for any monitoring tools",
        "It routes a small percentage of real production traffic (e.g. 5%) to the new version to validate error rates before full rollout",
        "It requires zero server capacity",
        "It converts backend code to WebAssembly automatically"
      ],
      "correctIndex": 1,
      "explanation": "Canary releases expose new code to a small, controlled subset of users first. Telemetry and error rates are monitored, allowing immediate automated rollback if regressions occur."
    },
    {
      "id": "fs-12",
      "topicId": "fullstack-developer",
      "difficulty": "advanced",
      "subtopic": "Distributed Idempotency",
      "question": "How should payment and financial transaction APIs implement idempotency to prevent duplicate charges caused by network timeouts?",
      "options": [
        "Require the client to supply a unique `Idempotency-Key` header; the server stores the initial result and returns the cached response if the same key is received again",
        "Block all requests that take longer than 100ms",
        "Disable HTTP retry headers on all routers",
        "Use random credit card CVV numbers"
      ],
      "correctIndex": 0,
      "explanation": "With an Idempotency Key, the backend records the operation in an atomic store (Redis/DB). If the client retries due to a dropped connection, the server recognizes the key and returns the original transaction result without re-billing."
    }
  ],
  "devops-cloud-engineer": [
    {
      "id": "do-1",
      "topicId": "devops-cloud-engineer",
      "difficulty": "beginner",
      "subtopic": "Containers vs VMs",
      "question": "What is the fundamental architectural difference between Docker containers and traditional Virtual Machines?",
      "options": [
        "Containers share the host OS kernel and isolate user spaces via namespaces and cgroups, while VMs run full guest operating systems on top of a hypervisor",
        "VMs are always written in Python; containers are written in C",
        "Containers cannot run web servers",
        "VMs do not use RAM or CPU"
      ],
      "correctIndex": 0,
      "explanation": "Containers share the host Linux kernel and use kernel namespaces/cgroups for lightweight isolation, whereas VMs emulate virtual hardware and boot an entire guest OS."
    },
    {
      "id": "do-2",
      "topicId": "devops-cloud-engineer",
      "difficulty": "beginner",
      "subtopic": "CI/CD Concepts",
      "question": "In continuous software delivery, what is the definition of Continuous Integration (CI)?",
      "options": [
        "Manually copying files via FTP to production once a month",
        "Frequently merging code changes into a shared repository, triggering automated builds and test suites to detect regressions early",
        "Writing all documentation before writing any code",
        "Running physical servers inside containerized cloud instances"
      ],
      "correctIndex": 1,
      "explanation": "CI is the practice of automating the integration of code changes from multiple contributors into a central repository, verifying each push with automated builds and tests."
    },
    {
      "id": "do-3",
      "topicId": "devops-cloud-engineer",
      "difficulty": "beginner",
      "subtopic": "Linux Administration",
      "question": "Which Linux command is used to inspect active listening network ports and their associated process IDs?",
      "options": [
        "ss -tulpn (or netstat -tulpn)",
        "ls -la",
        "chmod 777",
        "cat /etc/passwd"
      ],
      "correctIndex": 0,
      "explanation": "`ss -tulpn` (or `netstat -tulpn`) displays TCP/UDP listening sockets, numeric port numbers, and the process names/PIDs bound to those ports."
    },
    {
      "id": "do-4",
      "topicId": "devops-cloud-engineer",
      "difficulty": "intermediate",
      "subtopic": "Kubernetes Networking",
      "question": "In Kubernetes, what is the role of a 'ClusterIP' Service versus a 'LoadBalancer' Service?",
      "options": [
        "ClusterIP exposes the Service on an internal IP reachable only within the cluster; LoadBalancer provisions an external cloud load balancer to route public internet traffic",
        "ClusterIP routes traffic only to GPU nodes",
        "LoadBalancer can only run on local Minikube setups",
        "ClusterIP deletes pods when they exceed 100MB of RAM"
      ],
      "correctIndex": 0,
      "explanation": "ClusterIP is the default internal Kubernetes service type. LoadBalancer integrates with cloud providers (AWS ALB, GCP Cloud LB) to provision an external IP reachable from the internet."
    },
    {
      "id": "do-5",
      "topicId": "devops-cloud-engineer",
      "difficulty": "intermediate",
      "subtopic": "Infrastructure as Code",
      "question": "What is the primary function of the `terraform.tfstate` file in HashiCorp Terraform?",
      "options": [
        "It stores application logs collected from Docker containers",
        "It maps real-world provisioned cloud infrastructure resources to your configuration files and tracks metadata and resource attributes",
        "It compiles HCL code into Go binaries",
        "It acts as a firewall rule file on AWS VPCs"
      ],
      "correctIndex": 1,
      "explanation": "Terraform uses the state file to map configured resources to real-world cloud infrastructure objects, track resource metadata, and calculate necessary changes during `terraform plan`."
    },
    {
      "id": "do-6",
      "topicId": "devops-cloud-engineer",
      "difficulty": "intermediate",
      "subtopic": "Docker Best Practices",
      "question": "Why are Multi-Stage Docker builds widely used in production CI/CD pipelines?",
      "options": [
        "They allow using separate build environments (with compilers, SDKs, devDependencies) and copying only the minimal runtime artifact into a slim, secure final image",
        "They allow Docker to run on Windows 95",
        "They automatically upload images to GitHub without credentials",
        "They eliminate the need for container networking"
      ],
      "correctIndex": 0,
      "explanation": "Multi-stage builds separate build tools/compilers from runtime images, drastically reducing final image size, download times, and the security vulnerability attack surface."
    },
    {
      "id": "do-7",
      "topicId": "devops-cloud-engineer",
      "difficulty": "intermediate",
      "subtopic": "Cloud Architecture",
      "question": "In AWS and GCP networking, what is the difference between a Public Subnet and a Private Subnet?",
      "options": [
        "A Public Subnet has a direct route table entry to an Internet Gateway (IGW); a Private Subnet routes outbound internet traffic through a NAT Gateway and has no direct public ingress",
        "Public subnets cannot host databases; private subnets cannot host compute instances",
        "Private subnets are unencrypted; public subnets are encrypted",
        "Public subnets do not support IPv4"
      ],
      "correctIndex": 0,
      "explanation": "Public subnets have direct routing to an Internet Gateway. Private subnets protect backend resources (databases, application workers) by allowing outbound-only internet access via a NAT Gateway."
    },
    {
      "id": "do-8",
      "topicId": "devops-cloud-engineer",
      "difficulty": "advanced",
      "subtopic": "Observability & OpenTelemetry",
      "question": "What are the 'Three Pillars of Observability' in modern distributed cloud systems?",
      "options": [
        "Metrics, Logs, and Distributed Traces",
        "CPU, RAM, and Disk Space",
        "HTML, CSS, and JavaScript",
        "Dev, Stage, and Production"
      ],
      "correctIndex": 0,
      "explanation": "Metrics (numeric time-series telemetry), Logs (structured event records), and Distributed Traces (request path lifecycle across microservices) form the foundation of observability."
    },
    {
      "id": "do-9",
      "topicId": "devops-cloud-engineer",
      "difficulty": "advanced",
      "subtopic": "Kubernetes Autoscaling",
      "question": "How does the Kubernetes Horizontal Pod Autoscaler (HPA) scale workloads based on custom metrics (e.g. RabbitMQ queue depth or HTTP request rate)?",
      "options": [
        "By modifying the Linux kernel directly on worker nodes",
        "Via the Custom Metrics API adapter (e.g. Prometheus Adapter) which exposes application metrics to the Kubernetes metrics aggregation layer",
        "By rebooting the Kubernetes control plane every minute",
        "By changing the Dockerfile base image at runtime"
      ],
      "correctIndex": 1,
      "explanation": "HPA queries the `custom.metrics.k8s.io` API. Custom metric adapters (like Prometheus Adapter or KEDA) feed external metrics into the Kubernetes control plane for dynamic replica scaling."
    },
    {
      "id": "do-10",
      "topicId": "devops-cloud-engineer",
      "difficulty": "advanced",
      "subtopic": "GitOps Paradigm",
      "question": "How does GitOps tooling (such as ArgoCD or Flux) enforce declarative cluster configuration?",
      "options": [
        "A controller continuously compares the live cluster state with the desired state declared in a Git repository and automatically reconciles any configuration drift",
        "By sending Slack messages to developers when tests fail",
        "By blocking all git push commands to main",
        "By running manual bash scripts over SSH"
      ],
      "correctIndex": 0,
      "explanation": "GitOps uses Git as the single source of truth. Continuous reconciliation controllers detect any out-of-sync drift between cluster state and Git manifests, automatically synchronizing them."
    },
    {
      "id": "do-11",
      "topicId": "devops-cloud-engineer",
      "difficulty": "advanced",
      "subtopic": "Cloud Security & IAM",
      "question": "What is the Principle of Least Privilege (PoLP) when configuring Cloud IAM roles and Service Accounts?",
      "options": [
        "Granting full Administrator access to all developers to avoid permission errors",
        "Granting only the minimal set of specific permissions required for an entity or service to perform its intended task, and no more",
        "Disabling multi-factor authentication (MFA)",
        "Hardcoding access keys in GitHub public repositories"
      ],
      "correctIndex": 1,
      "explanation": "Least Privilege dictates that identities (users, service accounts, pods) are provisioned with only the exact permissions needed for their function, mitigating blast radius if credentials are compromised."
    },
    {
      "id": "do-12",
      "topicId": "devops-cloud-engineer",
      "difficulty": "advanced",
      "subtopic": "High Availability & Chaos Engineering",
      "question": "What is the primary goal of Chaos Engineering tools like Chaos Mesh or Gremlin?",
      "options": [
        "Intentionally corrupting database production data permanently",
        "Proactively injecting realistic infrastructure failures (e.g. network latency, node crashes, packet loss) in a controlled manner to uncover systemic resilience weaknesses",
        "Generating random passwords for server root accounts",
        "Testing CSS styles on unsupported web browsers"
      ],
      "correctIndex": 1,
      "explanation": "Chaos engineering tests systemic fault tolerance by deliberately introducing controlled chaos in production or staging, validating that circuit breakers, failovers, and autoscaling operate as designed."
    }
  ],
  "data-engineer": [
    {
      "id": "de-1",
      "topicId": "data-engineer",
      "difficulty": "beginner",
      "subtopic": "Data Storage Paradigms",
      "question": "Why are columnar storage formats like Apache Parquet and ORC preferred over row-oriented formats (CSV, JSON) for analytical data warehousing?",
      "options": [
        "They allow queries to read only the specific columns referenced in a `SELECT` statement, achieving massive I/O savings and superior compression ratios",
        "They can only be edited using Microsoft Excel",
        "They require no RAM to process",
        "They are uncompressed plain-text files"
      ],
      "correctIndex": 0,
      "explanation": "Columnar formats store values of the same column contiguously. Analytical aggregations (e.g. `SUM(revenue)`) scan only the needed column data, drastically reducing disk I/O and maximizing compression."
    },
    {
      "id": "de-2",
      "topicId": "data-engineer",
      "difficulty": "beginner",
      "subtopic": "ETL vs ELT",
      "question": "What is the core difference between traditional ETL and modern cloud ELT workflows?",
      "options": [
        "In ELT, raw data is loaded directly into the cloud data warehouse/lakehouse first, leveraging massive distributed warehouse compute (Snowflake, BigQuery) to perform transformations",
        "ETL does not use databases",
        "ELT only processes image files",
        "ETL was invented for machine learning models"
      ],
      "correctIndex": 0,
      "explanation": "Modern ELT leverages the scalable, parallel compute power of cloud data warehouses (BigQuery, Snowflake, Databricks) by loading raw data first and executing transformations in-place via SQL/dbt."
    },
    {
      "id": "de-3",
      "topicId": "data-engineer",
      "difficulty": "beginner",
      "subtopic": "SQL Window Functions",
      "question": "What is the difference between `RANK()` and `DENSE_RANK()` window functions in SQL?",
      "options": [
        "`RANK()` leaves gaps in ranking values when ties occur (e.g. 1, 2, 2, 4); `DENSE_RANK()` does not leave gaps (e.g. 1, 2, 2, 3)",
        "`DENSE_RANK()` only works on string columns",
        "`RANK()` sorts descending while `DENSE_RANK()` sorts ascending",
        "`DENSE_RANK()` deletes duplicate records"
      ],
      "correctIndex": 0,
      "explanation": "When tied values occur, `RANK()` skips subsequent ranks based on tie count, whereas `DENSE_RANK()` assigns consecutive integer ranks without skipping numbers."
    },
    {
      "id": "de-4",
      "topicId": "data-engineer",
      "difficulty": "intermediate",
      "subtopic": "Apache Spark Internals",
      "question": "What is the difference between Spark 'Transformations' and 'Actions' in Apache Spark architecture?",
      "options": [
        "Transformations are lazy evaluations that build a Directed Acyclic Graph (DAG) of operations; Actions trigger the actual computation and return results or write to storage",
        "Actions only run on worker nodes; Transformations only run on the driver node",
        "Transformations write data to disk immediately",
        "Actions cannot be executed in Python"
      ],
      "correctIndex": 0,
      "explanation": "Spark transformations (e.g. `map`, `filter`, `groupBy`) are lazily evaluated and create an execution plan (DAG). An action (e.g. `count`, `collect`, `saveAsParquet`) triggers execution."
    },
    {
      "id": "de-5",
      "topicId": "data-engineer",
      "difficulty": "intermediate",
      "subtopic": "Dimensional Data Modeling",
      "question": "In Kimball Dimensional Modeling, what differentiates a Fact table from a Dimension table?",
      "options": [
        "Fact tables contain quantitative numerical measurements/metrics of business events; Dimension tables contain contextual descriptive attributes used for filtering and slicing",
        "Dimension tables contain only primary keys; Fact tables contain no foreign keys",
        "Fact tables are always static; Dimension tables change every second",
        "Dimension tables can only have 10 rows"
      ],
      "correctIndex": 0,
      "explanation": "Fact tables record business event metrics (e.g. sales amount, quantity sold, timestamps) with foreign keys to Dimension tables (e.g. customer info, product details, store locations)."
    },
    {
      "id": "de-6",
      "topicId": "data-engineer",
      "difficulty": "intermediate",
      "subtopic": "Pipeline Idempotency",
      "question": "Why is pipeline idempotency critical in production data engineering systems?",
      "options": [
        "To ensure that rerunning a failed pipeline task with the same input data produces the exact same dataset without creating duplicate records or corrupted states",
        "To make Python scripts run without installing dependencies",
        "To encrypt database tables with 512-bit keys",
        "To convert all numbers into floating point decimals"
      ],
      "correctIndex": 0,
      "explanation": "Idempotent pipelines (using partition overwrites or UPSERT/MERGE statements) ensure that retrying a job after a network drop or crash cleanly repairs data without duplicating rows."
    },
    {
      "id": "de-7",
      "topicId": "data-engineer",
      "difficulty": "intermediate",
      "subtopic": "Slowly Changing Dimensions",
      "question": "How does a Slowly Changing Dimension Type 2 (SCD2) preserve historical changes in a dimension table?",
      "options": [
        "By overwriting the old value with the new value directly",
        "By inserting a new record with effective start date, end date, and an active/current record flag (`is_current = true`)",
        "By creating a completely new database table every day",
        "By storing all previous values in a single comma-separated text column"
      ],
      "correctIndex": 1,
      "explanation": "SCD Type 2 tracks full historical lineage by creating a new row for every update, marking previous records with closed `end_date` timestamps and maintaining an `is_current` boolean indicator."
    },
    {
      "id": "de-8",
      "topicId": "data-engineer",
      "difficulty": "advanced",
      "subtopic": "Spark Optimization & Skew",
      "question": "What is a 'Broadcast Hash Join' in Apache Spark and when should it be utilized?",
      "options": [
        "Broadcasting a small dimension table to all worker executor nodes, avoiding an expensive network shuffle of the large dataset across cluster nodes",
        "Transmitting data over satellite communication links",
        "Hashing data using SHA-256 before writing to S3",
        "Running queries across multiple relational databases concurrently"
      ],
      "correctIndex": 0,
      "explanation": "When joining a large table with a small table (typically < 10MB - 100MB), Spark copies the small table to every executor, completely eliminating wide network shuffle stages."
    },
    {
      "id": "de-9",
      "topicId": "data-engineer",
      "difficulty": "advanced",
      "subtopic": "Lakehouse Storage Layers",
      "question": "What capability do table formats like Delta Lake, Apache Iceberg, and Apache Hudi bring to cloud object storage (S3, GCS, ADLS)?",
      "options": [
        "ACID transactional guarantees, schema enforcement, time travel (data versioning), and metadata-driven concurrent writes",
        "Converting Python code into C++ machine binaries",
        "Eliminating the need for cloud networking bandwidth",
        "Direct rendering of 3D animations from parquet files"
      ],
      "correctIndex": 0,
      "explanation": "Modern open table formats maintain transactional commit logs on top of raw parquet files, providing full ACID transactions, snapshot isolation, time travel queries, and schema evolution."
    },
    {
      "id": "de-10",
      "topicId": "data-engineer",
      "difficulty": "advanced",
      "subtopic": "Stream Processing & Watermarks",
      "question": "In Apache Flink and Spark Structured Streaming, what is the purpose of a 'Watermark' in event-time window processing?",
      "options": [
        "A threshold that tells the stream engine how late an out-of-order event can arrive before the window is finalized and late records are dropped or routed to dead-letter storage",
        "A watermark embedded in PDF reports generated by the engine",
        "The maximum RAM consumption allowed per worker",
        "A metric for measuring disk write bandwidth"
      ],
      "correctIndex": 0,
      "explanation": "Watermarks track event-time progression and specify tolerance for late-arriving records, allowing streaming stateful aggregations to close windows and clean up memory state."
    },
    {
      "id": "de-11",
      "topicId": "data-engineer",
      "difficulty": "advanced",
      "subtopic": "Data Orchestration",
      "question": "In Apache Airflow, what is the difference between a Task and a TaskInstance?",
      "options": [
        "A Task defines the template of work in a DAG; a TaskInstance represents a specific run of that task for a given execution date with state (running, success, failed)",
        "A Task is written in Java; a TaskInstance is written in C#",
        "TaskInstances only run on Kubernetes master nodes",
        "There is no difference; they are synonymous"
      ],
      "correctIndex": 0,
      "explanation": "In Airflow, a Task (Operator) is the code definition. A TaskInstance is a specific execution of that task associated with a specific DAG run and execution timestamp."
    },
    {
      "id": "de-12",
      "topicId": "data-engineer",
      "difficulty": "advanced",
      "subtopic": "Data Governance & Lineage",
      "question": "What is Data Lineage in enterprise data governance architectures?",
      "options": [
        "Tracking the complete lifecycle, transformation stages, source-to-target dependencies, and movement of data across all enterprise pipelines",
        "Measuring the biological age of server hardware",
        "Calculating the electrical consumption of server racks",
        "A backup copy stored on magnetic tape"
      ],
      "correctIndex": 0,
      "explanation": "Data lineage visualizes the upstream origin, transformations, pipeline dependencies, and downstream consumption of data, crucial for compliance (GDPR/HIPAA), debugging, and root-cause analysis."
    }
  ],
  "ml-ai-engineer": [
    {
      "id": "ml-1",
      "topicId": "ml-ai-engineer",
      "difficulty": "beginner",
      "subtopic": "Learning Paradigms",
      "question": "What is the key difference between Supervised Learning and Unsupervised Learning?",
      "options": [
        "Supervised learning trains models on labeled input-output pairs; Unsupervised learning discovers underlying patterns and clusters in unlabeled data",
        "Supervised learning requires human operators to click buttons during training; Unsupervised does not",
        "Unsupervised learning only works on numerical data; Supervised only on text",
        "Supervised learning models cannot be evaluated mathematically"
      ],
      "correctIndex": 0,
      "explanation": "Supervised algorithms learn a mapping from input features $X$ to ground-truth labels $Y$. Unsupervised algorithms find structure (clusters, latent representations) in data without target labels."
    },
    {
      "id": "ml-2",
      "topicId": "ml-ai-engineer",
      "difficulty": "beginner",
      "subtopic": "Evaluation Metrics",
      "question": "When evaluating a machine learning model on a highly imbalanced dataset (e.g. 99.5% negative, 0.5% positive fraud cases), why is raw Accuracy misleading?",
      "options": [
        "A naive model that predicts 'Negative' 100% of the time achieves 99.5% accuracy while failing to detect any fraud cases",
        "Accuracy cannot be calculated on decimal values",
        "Accuracy is only defined for linear regression",
        "Imbalanced datasets make computers run out of floating point precision"
      ],
      "correctIndex": 0,
      "explanation": "In severe class imbalance, high accuracy can be achieved simply by always predicting the majority class. Metrics like Precision, Recall, F1-Score, and PR-AUC are required."
    },
    {
      "id": "ml-3",
      "topicId": "ml-ai-engineer",
      "difficulty": "beginner",
      "subtopic": "Regularization",
      "question": "What is the primary effect of L1 Regularization (Lasso) compared to L2 Regularization (Ridge) on model weights?",
      "options": [
        "L1 regularization drives irrelevant feature coefficients strictly to zero, effectively performing feature selection; L2 shrinks weights toward zero without setting them to absolute zero",
        "L1 regularization multiplies weights by 100",
        "L2 regularization only works on Decision Trees",
        "L1 regularization causes infinite gradient explosion"
      ],
      "correctIndex": 0,
      "explanation": "L1 penalty ($lambda sum |w|$) creates sparsity in weights by driving uninformative parameters to exactly zero. L2 penalty ($lambda sum w^2$) distributes weight shrinkage smoothly."
    },
    {
      "id": "ml-4",
      "topicId": "ml-ai-engineer",
      "difficulty": "intermediate",
      "subtopic": "Neural Network Activations",
      "question": "Why did the Rectified Linear Unit (ReLU: $f(x) = max(0, x)$) largely replace Sigmoid and Tanh activations in deep hidden layers?",
      "options": [
        "ReLU avoids the vanishing gradient problem for positive inputs (constant derivative of 1) and is computationally much faster to evaluate",
        "ReLU outputs values between -1 and +1",
        "Sigmoid activations cannot be computed on GPUs",
        "ReLU converts all neural network layers into decision forests"
      ],
      "correctIndex": 0,
      "explanation": "Sigmoid and Tanh saturate at extreme values where derivatives approach 0, causing vanishing gradients in deep networks. ReLU has constant derivative 1 for $x > 0$, preventing gradient attenuation."
    },
    {
      "id": "ml-5",
      "topicId": "ml-ai-engineer",
      "difficulty": "intermediate",
      "subtopic": "Optimization Algorithms",
      "question": "How does the Adam (Adaptive Moment Estimation) optimizer combine momentum and adaptive learning rates?",
      "options": [
        "By computing running exponentially decaying averages of past gradients (first moment - momentum) and past squared gradients (second moment - RMSProp)",
        "By randomly changing learning rate every 10 epochs",
        "By switching between CPU and GPU execution automatically",
        "By discarding all weights with negative values"
      ],
      "correctIndex": 0,
      "explanation": "Adam calculates adaptive learning rates for each parameter by maintaining both an exponential moving average of past gradients ($m_t$) and squared gradients ($v_t$) with bias correction."
    },
    {
      "id": "ml-6",
      "topicId": "ml-ai-engineer",
      "difficulty": "intermediate",
      "subtopic": "Transformer Architecture",
      "question": "What is the mathematical formulation of Scaled Dot-Product Attention in the original Transformer architecture?",
      "options": [
        "$\\text{Attention}(Q, K, V) = \\text{Softmax}\\left(\\frac{QK^T}{\\sqrt{d_k}}\\right)V$",
        "$\\text{Attention}(Q, K, V) = Q \\cdot K \\cdot V$",
        "$\\text{Attention}(Q, K, V) = \\text{Sigmoid}(Q + K + V)$",
        "$\\text{Attention}(Q, K, V) = \\frac{Q + K}{V^2}$"
      ],
      "correctIndex": 0,
      "explanation": "Scaled Dot-Product Attention multiplies Query and Key matrices, scales by $\\sqrt{d_k}$ to prevent gradient saturation in softmax for large vector dimensions, and multiplies by Value matrix $V$."
    },
    {
      "id": "ml-7",
      "topicId": "ml-ai-engineer",
      "difficulty": "intermediate",
      "subtopic": "Loss Functions",
      "question": "Which loss function is standard for multi-class classification problems where target classes are mutually exclusive?",
      "options": [
        "Categorical Cross-Entropy (Log Loss) with Softmax output",
        "Mean Squared Error (MSE)",
        "Mean Absolute Percentage Error (MAPE)",
        "Hinge Loss"
      ],
      "correctIndex": 0,
      "explanation": "Categorical Cross-Entropy measures the dissimilarity between predicted probability distribution from Softmax and true one-hot encoded ground truth distribution."
    },
    {
      "id": "ml-8",
      "topicId": "ml-ai-engineer",
      "difficulty": "advanced",
      "subtopic": "LLM Fine-Tuning",
      "question": "What is Low-Rank Adaptation (LoRA) and why is it preferred for fine-tuning Large Language Models (LLMs)?",
      "options": [
        "It freezes pre-trained model weights and injects trainable rank-decomposition matrices into transformer layers, reducing trainable parameters by >90% without losing quality",
        "It translates Python weights into C++ strings",
        "It deletes all attention heads to speed up training",
        "It replaces neural networks with linear regression"
      ],
      "correctIndex": 0,
      "explanation": "LoRA decomposes weight update $\\Delta W$ into two low-rank matrices $A$ and $B$ ($W + B \\times A$). The base model weights remain frozen, reducing memory footprint and compute requirements."
    },
    {
      "id": "ml-9",
      "topicId": "ml-ai-engineer",
      "difficulty": "advanced",
      "subtopic": "Model Quantization",
      "question": "How does 4-bit / 8-bit Model Quantization (e.g. QLoRA, AWQ, GPTQ) optimize LLM inference on edge and server hardware?",
      "options": [
        "It converts 16-bit/32-bit floating point weights to lower-bit representations, reducing VRAM memory requirements by up to 75% with minimal perplexity degradation",
        "It truncates context windows to 4 tokens",
        "It strips all punctuation from training prompts",
        "It forces models to output only numerical data"
      ],
      "correctIndex": 0,
      "explanation": "Quantization maps continuous float weights (FP32/FP16) to discrete integers (INT8/INT4), slashing memory bandwidth bottlenecks and GPU VRAM footprint during inference."
    },
    {
      "id": "ml-10",
      "topicId": "ml-ai-engineer",
      "difficulty": "advanced",
      "subtopic": "RAG & Vector Embeddings",
      "question": "In a Retrieval-Augmented Generation (RAG) system, what is the role of a Re-ranker model (e.g. Cross-Encoder)?",
      "options": [
        "To take the top-k retrieved chunks from high-speed bi-encoder vector similarity search and accurately re-score them using deep cross-attention before feeding them into the LLM prompt",
        "To convert documents into HTML tables",
        "To delete old vector embeddings from memory",
        "To translate English embeddings into Spanish"
      ],
      "correctIndex": 0,
      "explanation": "Vector search (Bi-Encoder) quickly retrieves candidate chunks. A Cross-Encoder Re-ranker processes query-document pairs together to evaluate precise semantic relevance, boosting precision."
    },
    {
      "id": "ml-11",
      "topicId": "ml-ai-engineer",
      "difficulty": "advanced",
      "subtopic": "MLOps & Data Drift",
      "question": "What is the difference between 'Covariate Shift' (Data Drift) and 'Concept Drift' in production ML systems?",
      "options": [
        "Covariate Shift is a change in the input feature distribution $P(X)$; Concept Drift is a change in the underlying relationship between inputs and targets $P(Y|X)$",
        "Covariate Shift only affects NLP models; Concept Drift only affects Vision models",
        "Concept Drift means the server ran out of disk space",
        "They are identical terms for software crashes"
      ],
      "correctIndex": 0,
      "explanation": "In Covariate Shift, input characteristics change ($P(X)$ shifts) while the mapping function stays constant. In Concept Drift, the statistical relationship between inputs and outputs changes ($P(Y|X)$ changes)."
    },
    {
      "id": "ml-12",
      "topicId": "ml-ai-engineer",
      "difficulty": "advanced",
      "subtopic": "Model Interpretability",
      "question": "What do SHAP (SHapley Additive exPlanations) values calculate for machine learning predictions?",
      "options": [
        "The marginal contribution of each individual feature to the model's final prediction, grounded in cooperative game theory",
        "The time taken to train each epoch in seconds",
        "The percentage of memory allocated to GPU cache",
        "The optimal learning rate for gradient descent"
      ],
      "correctIndex": 0,
      "explanation": "SHAP values leverage Shapley values from game theory to fairly distribute the 'payout' (prediction) among all input features, providing mathematically consistent local and global interpretability."
    }
  ],
  "cybersecurity-analyst": [
    {
      "id": "sec-1",
      "topicId": "cybersecurity-analyst",
      "difficulty": "beginner",
      "subtopic": "CIA Triad",
      "question": "What are the three pillars of the foundational 'CIA Triad' in information security?",
      "options": [
        "Confidentiality, Integrity, and Availability",
        "Control, Identity, and Authentication",
        "Cryptography, Inspection, and Authorization",
        "Compliance, Infrastructure, and Access"
      ],
      "correctIndex": 0,
      "explanation": "The CIA Triad stands for Confidentiality (privacy of data), Integrity (accuracy and tampering prevention), and Availability (authorized access when needed)."
    },
    {
      "id": "sec-2",
      "topicId": "cybersecurity-analyst",
      "difficulty": "beginner",
      "subtopic": "Password Hashing",
      "question": "Why should passwords never be stored using simple MD5 or SHA-256 hashes in production databases?",
      "options": [
        "They are vulnerable to rapid brute-force dictionary attacks and precomputed Rainbow Table lookups; salted, adaptive algorithms (bcrypt, Argon2, PBKDF2) must be used",
        "MD5 hashes take 10 minutes to compute per user",
        "SHA-256 cannot store alphanumeric characters",
        "Databases automatically decrypt MD5 hashes on startup"
      ],
      "correctIndex": 0,
      "explanation": "Fast cryptographic hashes like SHA-256/MD5 allow attackers to compute billions of guesses per second. Key-stretching, salted functions like bcrypt and Argon2 introduce deliberate computational cost."
    },
    {
      "id": "sec-3",
      "topicId": "cybersecurity-analyst",
      "difficulty": "beginner",
      "subtopic": "Social Engineering",
      "question": "What is the cybersecurity term for a targeted phishing attack tailored specifically against high-profile executives or decision-makers?",
      "options": [
        "Whaling",
        "Watering Hole Attack",
        "DDoS",
        "Cross-Site Scripting"
      ],
      "correctIndex": 0,
      "explanation": "Whaling is a specialized type of spear phishing aimed specifically at high-profile individuals (CEOs, CFOs, government leaders) to authorize fraudulent wire transfers or disclose executive secrets."
    },
    {
      "id": "sec-4",
      "topicId": "cybersecurity-analyst",
      "difficulty": "intermediate",
      "subtopic": "OWASP Top 10",
      "question": "What is the primary and most effective defense against SQL Injection (SQLi) vulnerabilities in web applications?",
      "options": [
        "Using Parameterized Queries (Prepared Statements) or ORMs with parameterized inputs",
        "Installing an antivirus software on the client machine",
        "Encoding all SQL queries into base64 strings",
        "Hiding database error messages using CSS"
      ],
      "correctIndex": 0,
      "explanation": "Prepared Statements ensure the database treats user input strictly as literal parameter data, preventing the SQL query interpreter from executing malicious injected SQL commands."
    },
    {
      "id": "sec-5",
      "topicId": "cybersecurity-analyst",
      "difficulty": "intermediate",
      "subtopic": "Web Vulnerabilities",
      "question": "What is Cross-Site Request Forgery (CSRF) and how does an Anti-CSRF Token mitigate it?",
      "options": [
        "An attack where an authenticated user's browser is tricked into submitting unauthorized actions to a trusted site; random unpredictable tokens validate that requests originated from authentic application forms",
        "An attack where a hacker steals physical hard drives from servers",
        "An attack that overclocks the server CPU",
        "A bug caused by missing semicolon characters in JavaScript"
      ],
      "correctIndex": 0,
      "explanation": "CSRF exploits the browser's automatic inclusion of session cookies. An unpredictable, cryptographically random Anti-CSRF token bound to the user's session ensures requests originated from the genuine application UI."
    },
    {
      "id": "sec-6",
      "topicId": "cybersecurity-analyst",
      "difficulty": "intermediate",
      "subtopic": "Cryptography",
      "question": "What is the primary architectural difference between Asymmetric Encryption (e.g. RSA, ECC) and Symmetric Encryption (e.g. AES-256)?",
      "options": [
        "Asymmetric encryption uses a mathematically paired public/private key pair; Symmetric encryption uses the same shared secret key for both encryption and decryption",
        "Symmetric encryption requires a satellite connection",
        "Asymmetric encryption only works on plain text files under 1KB",
        "Symmetric encryption does not require mathematical calculations"
      ],
      "correctIndex": 0,
      "explanation": "Symmetric algorithms (AES) use one shared key for fast bulk data encryption. Asymmetric algorithms (RSA, ECC) use public keys for encryption/signature verification and private keys for decryption/signing."
    },
    {
      "id": "sec-7",
      "topicId": "cybersecurity-analyst",
      "difficulty": "intermediate",
      "subtopic": "Network Scanning",
      "question": "In penetration testing and port scanning with Nmap, what is a TCP SYN Scan (Stealth Scan, `-sS`)?",
      "options": [
        "The scanner sends a SYN packet, waits for a SYN-ACK (indicating an open port), and immediately sends a RST packet to tear down the connection before completing the full 3-way handshake",
        "A scan that attempts to crack root SSH passwords",
        "A scan that deletes firewall log files",
        "A scan that encrypts network switches"
      ],
      "correctIndex": 0,
      "explanation": "A TCP SYN scan never completes the 3-way handshake (sending RST upon receiving SYN-ACK), making it fast and less likely to be logged by basic application services."
    },
    {
      "id": "sec-8",
      "topicId": "cybersecurity-analyst",
      "difficulty": "advanced",
      "subtopic": "Zero Trust Architecture",
      "question": "What is the fundamental guiding axiom of Zero Trust Security Architecture (NIST SP 800-207)?",
      "options": [
        "'Never Trust, Always Verify' — treat all network traffic (internal and external) as hostile and continuously authenticate, authorize, and validate every access request",
        "Block all internet access to employees permanently",
        "Trust all internal corporate LAN devices implicitly",
        "Disable firewalls to improve packet throughput"
      ],
      "correctIndex": 0,
      "explanation": "Zero Trust assumes breaches are inevitable. It eliminates implicit trust based on network perimeter location, enforcing continuous micro-segmentation, identity verification, and least-privilege access."
    },
    {
      "id": "sec-9",
      "topicId": "cybersecurity-analyst",
      "difficulty": "advanced",
      "subtopic": "Memory Exploitation Defenses",
      "question": "How does Address Space Layout Randomization (ASLR) defend against Buffer Overflow exploits?",
      "options": [
        "It randomizes the memory address locations of the stack, heap, and libraries on each program execution, making it extremely difficult for an attacker to jump to target shellcode addresses",
        "It converts C++ pointers into Python objects",
        "It deletes all variables from RAM after 5 seconds",
        "It prevents programs from using memory pointers"
      ],
      "correctIndex": 0,
      "explanation": "ASLR randomizes key memory segments (stack, heap, shared libraries) in the virtual address space, preventing attackers from predicting fixed memory addresses required for control-flow hijacking (e.g. return-to-libc)."
    },
    {
      "id": "sec-10",
      "topicId": "cybersecurity-analyst",
      "difficulty": "advanced",
      "subtopic": "Threat Intelligence & MITRE ATT&CK",
      "question": "What does the MITRE ATT&CK framework provide to cybersecurity analysts and Security Operations Centers (SOC)?",
      "options": [
        "A globally accessible knowledge base of adversary Tactics, Techniques, and Procedures (TTPs) based on real-world cyber threat observations",
        "An automated virus cleanup script for Windows",
        "A paid software license for VPN tunnels",
        "A hardware firewall appliance specification"
      ],
      "correctIndex": 0,
      "explanation": "The MITRE ATT&CK matrix categorizes cyber adversary behavior across tactical phases (Initial Access, Execution, Persistence, Privilege Escalation, Exfiltration) to structure detection and threat hunting."
    },
    {
      "id": "sec-11",
      "topicId": "cybersecurity-analyst",
      "difficulty": "advanced",
      "subtopic": "PKI & Certificate Validation",
      "question": "What is OCSP Stapling in TLS/HTTPS connection negotiation?",
      "options": [
        "The web server periodically queries the Certificate Authority (CA) for revocation status and 'staples' the signed time-stamped OCSP response into the initial TLS handshake with the client",
        "Stapling physical SSL certificates to server rack doors",
        "A method to encrypt DNS queries over port 53",
        "A protocol to download intermediate certificates via FTP"
      ],
      "correctIndex": 0,
      "explanation": "OCSP Stapling offloads certificate revocation checks from client browsers to the web server, eliminating privacy leaks and DNS/latency bottlenecks associated with direct CA OCSP lookups."
    },
    {
      "id": "sec-12",
      "topicId": "cybersecurity-analyst",
      "difficulty": "advanced",
      "subtopic": "Cloud Security & Identity Federation",
      "question": "In OAuth 2.0 and OpenID Connect (OIDC) protocols, what is the purpose of the 'PKCE' (Proof Key for Code Exchange) extension?",
      "options": [
        "To protect public clients (SPAs, mobile apps) from Authorization Code interception attacks by binding authorization codes with dynamic cryptographically verified code verifiers",
        "To encrypt database passwords in cloud buckets",
        "To disable two-factor authentication for administrators",
        "To convert SAML assertions into XML documents"
      ],
      "correctIndex": 0,
      "explanation": "PKCE mitigates authorization code interception attacks on public clients that cannot securely store client secrets by generating a secret `code_verifier` and hashed `code_challenge` verified during token exchange."
    }
  ],
  "qa-automation-engineer": [
    {
      "id": "qa-1",
      "topicId": "qa-automation-engineer",
      "difficulty": "beginner",
      "subtopic": "Test Pyramid",
      "question": "According to Martin Fowler's Test Pyramid model, which layer of tests should make up the largest percentage of a test suite?",
      "options": [
        "Unit Tests (Fast, isolated, and inexpensive to run)",
        "End-to-End (E2E) UI Tests",
        "Manual exploratory testing",
        "Performance and Load Tests"
      ],
      "correctIndex": 0,
      "explanation": "The Test Pyramid recommends a broad base of fast, reliable Unit Tests, a middle layer of Integration/API Tests, and a lean top layer of End-to-End UI tests."
    },
    {
      "id": "qa-2",
      "topicId": "qa-automation-engineer",
      "difficulty": "beginner",
      "subtopic": "Black Box Test Design",
      "question": "What is Boundary Value Analysis (BVA) in software testing?",
      "options": [
        "Testing values at the extreme edges and boundaries of input partitions (e.g. minimum, minimum+1, maximum-1, maximum)",
        "Measuring the electrical boundary of computer hardware",
        "Checking if an application runs on boundary network firewalls",
        "Deleting boundary records in SQL tables"
      ],
      "correctIndex": 0,
      "explanation": "Boundary Value Analysis focuses testing on boundary edges of equivalence partitions where defects and off-by-one errors are statistically most likely to occur."
    },
    {
      "id": "qa-3",
      "topicId": "qa-automation-engineer",
      "difficulty": "beginner",
      "subtopic": "Bug Reporting",
      "question": "What are the essential elements required in a high-quality, actionable bug report?",
      "options": [
        "Summary, Steps to Reproduce, Expected vs Actual Results, Environment details, and Severity/Priority",
        "Only a screenshot of the homepage",
        "The developer's home address",
        "A 50-page Word document with database schemas"
      ],
      "correctIndex": 0,
      "explanation": "A high-quality defect report must provide concise steps to reproduce, expected vs actual behavior, environment specs (OS/browser/version), logs/screenshots, and severity classification."
    },
    {
      "id": "qa-4",
      "topicId": "qa-automation-engineer",
      "difficulty": "intermediate",
      "subtopic": "Automation Design Patterns",
      "question": "What is the Page Object Model (POM) design pattern in test automation frameworks (Selenium, Playwright, Cypress)?",
      "options": [
        "An architectural pattern that encapsulates web pages and UI elements as object classes, separating UI locators from test logic for enhanced maintainability",
        "A pattern that downloads HTML pages as PDF files",
        "A framework that replaces web browsers with command-line tools",
        "A method to generate random CSS selectors"
      ],
      "correctIndex": 0,
      "explanation": "POM models web pages as classes with member elements and action methods. If UI selectors change, only the Page Object class requires updating rather than hundreds of individual test cases."
    },
    {
      "id": "qa-5",
      "topicId": "qa-automation-engineer",
      "difficulty": "intermediate",
      "subtopic": "Handling Flakiness & Synchronization",
      "question": "Why is using hardcoded sleep statements (`Thread.sleep()` or `time.sleep()`) strongly discouraged in UI test automation?",
      "options": [
        "They cause slow, inefficient test suites and introduce flakiness under variable network conditions; Explicit/Fluent Waits should be used instead",
        "Sleep statements cause browser memory leaks",
        "They trigger antivirus alerts on test agents",
        "They are deprecated in JavaScript"
      ],
      "correctIndex": 0,
      "explanation": "Hardcoded sleeps waste time when elements load quickly and fail when servers are slow. Dynamic Explicit/Fluent Waits poll for specific conditions (visibility, clickability) and resume immediately upon readiness."
    },
    {
      "id": "qa-6",
      "topicId": "qa-automation-engineer",
      "difficulty": "intermediate",
      "subtopic": "API Testing & Schema Validation",
      "question": "In automated API testing, what is JSON Schema validation?",
      "options": [
        "Validating that API response payloads conform to an expected structural contract (correct data types, required fields, formats, and ranges)",
        "Converting JSON responses into XML files",
        "Checking if JSON files have proper indentation",
        "Validating that JSON keys are spelled in uppercase"
      ],
      "correctIndex": 0,
      "explanation": "JSON Schema validation automatically verifies that the API response contract is maintained (e.g. checking that fields are present, types are correct, and no contract-breaking changes occurred)."
    },
    {
      "id": "qa-7",
      "topicId": "qa-automation-engineer",
      "difficulty": "intermediate",
      "subtopic": "Locator Strategies",
      "question": "Which element locator strategy is generally considered the most robust and resistant to UI refactoring?",
      "options": [
        "Dedicated test data attributes (e.g. `[data-testid='submit-btn']`)",
        "Deeply nested absolute XPath (e.g. `/html/body/div[2]/div[1]/form/div[3]/button`)",
        "Dynamic generated CSS class names (e.g. `.sc-bxivhb`)",
        "Targeting elements by their background color"
      ],
      "correctIndex": 0,
      "explanation": "Dedicated test attributes like `data-testid` decouple test automation from visual CSS styling and layout changes, ensuring locators remain stable across UI redesigns."
    },
    {
      "id": "qa-8",
      "topicId": "qa-automation-engineer",
      "difficulty": "advanced",
      "subtopic": "Performance & Load Testing",
      "question": "In performance testing (using k6, JMeter, or Locust), what does the 95th Percentile Response Time (p95) metric signify?",
      "options": [
        "95% of all executed requests received a response in that duration or faster, capturing the experience of the majority of users while filtering out extreme single outliers",
        "The average response time multiplied by 95",
        "The response time measured at 95% CPU utilization",
        "The time taken to run 95 test iterations"
      ],
      "correctIndex": 0,
      "explanation": "Percentiles are more informative than averages. A p95 response time of 200ms means 95% of users experienced latencies at or below 200ms, effectively highlighting tail latency issues."
    },
    {
      "id": "qa-9",
      "topicId": "qa-automation-engineer",
      "difficulty": "advanced",
      "subtopic": "Mutation Testing",
      "question": "What is Mutation Testing and how does it evaluate the quality of an automated test suite?",
      "options": [
        "It deliberately injects artificial faults/mutations (e.g. changing `>` to `<`, flipping booleans) into source code to verify whether the existing test suite catches and fails on the mutations",
        "It mutates operating system configurations during test runs",
        "It uses genetic algorithms to write test cases",
        "It reboots the database server during test execution"
      ],
      "correctIndex": 0,
      "explanation": "Mutation testing measures test suite efficacy beyond code coverage. If source code is mutated and all tests still pass ('surviving mutant'), the test suite has gaps in assertions or logic coverage."
    },
    {
      "id": "qa-10",
      "topicId": "qa-automation-engineer",
      "difficulty": "advanced",
      "subtopic": "Shift-Left Testing",
      "question": "What is the core principle of 'Shift-Left' testing in modern DevOps and Agile engineering?",
      "options": [
        "Moving testing activities earlier into the development lifecycle (during requirements, code reviews, unit testing, and PR builds) to detect defects when they are cheapest to fix",
        "Running tests only on machines located in the left hemisphere",
        "Moving all QA engineers into product manager roles",
        "Testing user interfaces before writing backend APIs"
      ],
      "correctIndex": 0,
      "explanation": "Shift-Left emphasizes testing early and continuously in the lifecycle (static analysis, unit tests, automated PR smoke tests) to prevent bugs from ever reaching downstream integration or staging environments."
    },
    {
      "id": "qa-11",
      "topicId": "qa-automation-engineer",
      "difficulty": "advanced",
      "subtopic": "Contract Testing",
      "question": "What is Consumer-Driven Contract Testing (e.g. using Pact) in microservice architectures?",
      "options": [
        "Consumers define the API contract expectations they require from providers; providers verify their implementations against these published contracts independently in CI before deployment",
        "Writing legal service level agreements in Word documents",
        "Testing user interfaces using browser extensions",
        "Validating that mobile apps run on 5G networks"
      ],
      "correctIndex": 0,
      "explanation": "Consumer-Driven Contract Testing allows microservices to verify compatibility without deploying all dependent services to a shared environment, eliminating brittle cross-service integration environments."
    },
    {
      "id": "qa-12",
      "topicId": "qa-automation-engineer",
      "difficulty": "advanced",
      "subtopic": "Test Parallelization & Sharding",
      "question": "How does Test Sharding work in modern CI pipelines (e.g. Playwright / Cypress / GitHub Actions)?",
      "options": [
        "Splitting a large test suite across multiple parallel virtual machines or worker containers (e.g. shard 1/4, 2/4, 3/4, 4/4) to reduce total pipeline execution duration linearly",
        "Deleting slow tests automatically from the git repository",
        "Running tests only on weekends",
        "Converting test assertions into shell scripts"
      ],
      "correctIndex": 0,
      "explanation": "Test sharding partitions the total test suite across $N$ parallel runners in CI, dividing total execution time by the number of parallel shards and speeding up developer feedback loops."
    }
  ],
  "embedded-engineer": [
    {
      "id": "emb-1",
      "topicId": "embedded-engineer",
      "difficulty": "beginner",
      "subtopic": "Embedded C",
      "question": "Why is the `volatile` keyword essential when declaring variables mapped to hardware peripheral registers in Embedded C?",
      "options": [
        "It informs the compiler optimizer that the variable value can change at any time outside the program's control (e.g. by hardware or an ISR), preventing aggressive register caching",
        "It stores the variable permanently in Flash memory",
        "It encrypts the variable in RAM",
        "It automatically allocates a 64-bit integer pointer"
      ],
      "correctIndex": 0,
      "explanation": "Without `volatile`, the compiler may optimize away repeated memory reads by caching the value in a CPU register, missing hardware state changes triggered by peripheral hardware or interrupts."
    },
    {
      "id": "emb-2",
      "topicId": "embedded-engineer",
      "difficulty": "beginner",
      "subtopic": "Microcontroller Memory",
      "question": "In embedded microcontrollers (such as ARM Cortex-M or AVR), where is the compiled program code and constant data typically stored versus global variables and the stack?",
      "options": [
        "Code and constants in non-volatile Flash memory; global variables, stack, and heap in volatile SRAM",
        "Code in SRAM; stack in Flash memory",
        "All data and code in EEPROM only",
        "Code on external SD cards; variables in CPU cache"
      ],
      "correctIndex": 0,
      "explanation": "Flash is non-volatile memory that retains executable firmware instructions across power cycles. SRAM is fast volatile memory used for runtime data, stacks, heaps, and global variables."
    },
    {
      "id": "emb-3",
      "topicId": "embedded-engineer",
      "difficulty": "beginner",
      "subtopic": "GPIO Configurations",
      "question": "What is the difference between a Push-Pull GPIO output and an Open-Drain GPIO output configuration?",
      "options": [
        "Push-Pull actively drives both HIGH (VCC) and LOW (GND); Open-Drain actively pulls LOW to GND and requires an external pull-up resistor to reach HIGH",
        "Open-Drain can only drive analog audio signals",
        "Push-Pull cannot drive LEDs",
        "Open-Drain GPIO pins operate without electrical ground"
      ],
      "correctIndex": 0,
      "explanation": "Push-Pull uses complementary transistors to actively source and sink current. Open-Drain only pulls to GND (sinking current), allowing multiple devices to share a single line with a pull-up resistor (e.g. I2C)."
    },
    {
      "id": "emb-4",
      "topicId": "embedded-engineer",
      "difficulty": "intermediate",
      "subtopic": "Serial Protocols",
      "question": "Which serial communication protocol uses 4 wires (MOSI, MISO, SCK, CS/SS), operates full-duplex, and achieves higher transfer speeds than I2C?",
      "options": [
        "SPI (Serial Peripheral Interface)",
        "I2C",
        "UART",
        "1-Wire"
      ],
      "correctIndex": 0,
      "explanation": "SPI is a synchronous, 4-wire, full-duplex protocol capable of high multi-megahertz data throughput using dedicated Chip Select (CS) lines for each peripheral device."
    },
    {
      "id": "emb-5",
      "topicId": "embedded-engineer",
      "difficulty": "intermediate",
      "subtopic": "Interrupt Handling",
      "question": "What are the core design rules for writing safe and responsive Interrupt Service Routines (ISRs)?",
      "options": [
        "Keep ISRs as short and fast as possible, avoid blocking delays (`delay_ms`) or I/O operations, and set flags for main loop / task processing",
        "Perform heavy mathematical calculations inside the ISR",
        "Print debug messages to UART using blocking functions",
        "Disable all other hardware timers permanently"
      ],
      "correctIndex": 0,
      "explanation": "ISRs execute at elevated priority. Long blocking operations inside ISRs starve other interrupts, increase interrupt latency, and cause jitter or missed hardware events."
    },
    {
      "id": "emb-6",
      "topicId": "embedded-engineer",
      "difficulty": "intermediate",
      "subtopic": "PWM & Timers",
      "question": "How does a microcontroller hardware timer generate a Pulse Width Modulated (PWM) signal for DC motor speed control or LED dimming?",
      "options": [
        "A counter increments periodically; the output pin flips state when the counter matches a configured Output Compare Register (CCR/ARR) value",
        "By switching between 5V and 220V AC power",
        "By dynamically adjusting the crystal oscillator frequency",
        "By rewriting Flash memory sectors in real time"
      ],
      "correctIndex": 0,
      "explanation": "A hardware timer counts up to an Auto-Reload value (ARR). When the counter matches the Capture/Compare Register (CCR), the hardware comparator toggles the output pin, establishing duty cycle."
    },
    {
      "id": "emb-7",
      "topicId": "embedded-engineer",
      "difficulty": "intermediate",
      "subtopic": "RTOS Concepts",
      "question": "In FreeRTOS, what is 'Priority Inversion' and how does a Mutex with Priority Inheritance resolve it?",
      "options": [
        "When a low-priority task holds a resource needed by a high-priority task, and a medium-priority task preempts the low-priority task; Priority Inheritance temporarily elevates the low-priority task's priority until the resource is released",
        "When tasks execute in reverse alphabetical order",
        "When the microcontroller runs out of heap memory",
        "When hardware interrupts are mapped to wrong GPIO pins"
      ],
      "correctIndex": 0,
      "explanation": "Priority Inversion delays high-priority tasks indefinitely behind medium-priority tasks. Mutex Priority Inheritance elevates the resource-holding lower task's priority to match the blocked high task."
    },
    {
      "id": "emb-8",
      "topicId": "embedded-engineer",
      "difficulty": "advanced",
      "subtopic": "Direct Memory Access (DMA)",
      "question": "What is the primary benefit of utilizing Direct Memory Access (DMA) controllers in high-performance embedded systems?",
      "options": [
        "It transfers high-speed data buffers directly between peripherals (e.g. ADC, SPI, UART) and SRAM without consuming CPU processing cycles",
        "It doubles the CPU clock frequency automatically",
        "It replaces the need for battery power supplies",
        "It compiles C code into assembly instructions"
      ],
      "correctIndex": 0,
      "explanation": "DMA offloads memory transfer workloads from the CPU core, allowing background data streaming (like audio or ADC samples) while the CPU processes other computations."
    },
    {
      "id": "emb-9",
      "topicId": "embedded-engineer",
      "difficulty": "advanced",
      "subtopic": "ARM Cortex-M Architecture",
      "question": "What is the difference between the Main Stack Pointer (MSP) and the Process Stack Pointer (PSP) in ARM Cortex-M processors?",
      "options": [
        "MSP is used by the OS kernel and Exception/Interrupt handlers; PSP is used by user application threads and RTOS tasks to prevent task stack overflows from crashing the kernel",
        "MSP is in ROM; PSP is in EEPROM",
        "PSP only works when the CPU is running in 8-bit mode",
        "MSP is used exclusively for floating-point calculations"
      ],
      "correctIndex": 0,
      "explanation": "Dual-stack architecture isolates thread execution stack (PSP) from interrupt/exception handling (MSP). If an RTOS task overflows its stack, the kernel and fault handlers remain protected on MSP."
    },
    {
      "id": "emb-10",
      "topicId": "embedded-engineer",
      "difficulty": "advanced",
      "subtopic": "Low-Power Architecture",
      "question": "In ultra-low-power embedded firmware (battery-operated IoT), how is sub-microampere sleep power consumption achieved?",
      "options": [
        "Putting the MCU into deep sleep/standby mode, gating internal clocks, turning off unused peripheral power domains, and waking only on RTC timer or external pin interrupts",
        "Running the CPU continuously at maximum clock frequency with empty while loops",
        "Lowering the baud rate of UART to 300 bps",
        "Replacing copper PCB traces with aluminum wire"
      ],
      "correctIndex": 0,
      "explanation": "By duty cycling the microcontroller—sleeping with clock oscillators gated and waking up for mere milliseconds to read sensors and transmit packets—average current consumption drops to microamps."
    },
    {
      "id": "emb-11",
      "topicId": "embedded-engineer",
      "difficulty": "advanced",
      "subtopic": "Bootloaders & Firmware Updates",
      "question": "In In-Application Programming (IAP) dual-bank bootloaders, how is firmware update bricking prevented if power fails mid-flash?",
      "options": [
        "Firmware is written to a secondary Flash bank and cryptographically validated (CRC/SHA); the bootloader only updates the active boot vector pointer once the entire image is verified",
        "The bootloader stores all firmware on an analog cassette tape",
        "The CPU reboots using default factory assembly code",
        "Flash memory is locked permanently after the first write"
      ],
      "correctIndex": 0,
      "explanation": "Dual-bank execution allows flashing the alternate bank while running from the active bank. If writing fails or the checksum/signature fails verification, the MCU boots safely from the untouched active bank."
    },
    {
      "id": "emb-12",
      "topicId": "embedded-engineer",
      "difficulty": "advanced",
      "subtopic": "Memory-Mapped I/O & Bit-Banding",
      "question": "What is 'Bit-Banding' in ARM Cortex-M3/M4 microcontrollers?",
      "options": [
        "A hardware memory-mapping feature that maps an entire 32-bit alias word address to a single individual bit in SRAM or peripheral registers, enabling atomic read-modify-write bit manipulation",
        "A method to compress 32-bit integers into 8-bit floats",
        "A technique to bundle 8 GPIO pins with physical wires",
        "An algorithm to encrypt SPI bus traffic"
      ],
      "correctIndex": 0,
      "explanation": "Bit-banding maps each bit of a 1MB memory region to an alias 32-bit address. Writing 1 or 0 to that alias address performs an atomic hardware bit manipulation without risking race conditions."
    }
  ],
  "vlsi-asic-engineer": [
    {
      "id": "vlsi-1",
      "topicId": "vlsi-asic-engineer",
      "difficulty": "beginner",
      "subtopic": "CMOS Fundamentals",
      "question": "How is a standard CMOS Inverter constructed at the transistor level?",
      "options": [
        "A PMOS transistor in the pull-up network connected to VDD and an NMOS transistor in the pull-down network connected to GND, with common gates connected to input",
        "Two NMOS transistors connected in series to VDD",
        "Two PMOS transistors connected in parallel to GND",
        "A single bipolar junction transistor with a pull-up resistor"
      ],
      "correctIndex": 0,
      "explanation": "CMOS uses complementary pairs. When input is HIGH (1), the NMOS conducts (pulling output to GND) and PMOS is OFF. When input is LOW (0), PMOS conducts (pulling output to VDD) and NMOS is OFF."
    },
    {
      "id": "vlsi-2",
      "topicId": "vlsi-asic-engineer",
      "difficulty": "beginner",
      "subtopic": "Verilog HDL",
      "question": "In Verilog RTL design, what is the fundamental difference between Blocking (`=`) and Non-Blocking (`<=`) assignments in `always @(posedge clk)` blocks?",
      "options": [
        "Blocking (`=`) evaluates and executes sequentially in procedural order; Non-blocking (`<=`) evaluates all RHS expressions concurrently at the clock edge before updating LHS registers",
        "Non-blocking assignments cannot be synthesized into hardware",
        "Blocking assignments only work with floating-point variables",
        "Non-blocking assignments are only used for testbenches"
      ],
      "correctIndex": 0,
      "explanation": "Sequential edge-triggered flip-flop logic must use non-blocking (`<=`) assignments to ensure all register states update simultaneously on the clock edge, preventing race conditions."
    },
    {
      "id": "vlsi-3",
      "topicId": "vlsi-asic-engineer",
      "difficulty": "beginner",
      "subtopic": "Sequential Logic",
      "question": "What is the key difference between a D-Latch and a D Flip-Flop?",
      "options": [
        "A D-Latch is level-sensitive (transparent while enable is active); a D Flip-Flop is edge-triggered (samples input only on the rising or falling clock transition)",
        "A D-Latch stores 8 bits; a D Flip-Flop stores 1 bit",
        "A D Flip-Flop is purely combinational logic with no feedback",
        "A D-Latch cannot be constructed from NAND gates"
      ],
      "correctIndex": 0,
      "explanation": "Latches are transparent whenever the enable clock level is high. Flip-flops sample and capture inputs strictly on clock edge transitions (rising or falling edges)."
    },
    {
      "id": "vlsi-4",
      "topicId": "vlsi-asic-engineer",
      "difficulty": "intermediate",
      "subtopic": "Static Timing Analysis (STA)",
      "question": "What causes a 'Setup Time Violation' in a synchronous digital circuit?",
      "options": [
        "Data arriving at the destination flip-flop's input after the required setup window before the active clock edge (data path delay is too long for the clock period)",
        "Data changing too fast after the clock edge",
        "The clock frequency being too low",
        "Power supply voltage being too high"
      ],
      "correctIndex": 0,
      "explanation": "Setup time requires data to remain stable for $T_{setup}$ before the clock edge. If combinational delay is too long ($T_{cq} + T_{comb} > T_{clk} - T_{setup} + T_{skew}$), a setup violation occurs."
    },
    {
      "id": "vlsi-5",
      "topicId": "vlsi-asic-engineer",
      "difficulty": "intermediate",
      "subtopic": "Static Timing Analysis (STA)",
      "question": "Why are 'Hold Time Violations' considered more critical and dangerous than Setup Time Violations in ASIC tape-outs?",
      "options": [
        "Setup violations can be resolved post-silicon by lowering the clock frequency, but hold violations cannot be fixed by changing clock speed and render the chip permanently non-functional",
        "Hold violations burn out physical silicon transistors",
        "Hold violations only happen in simulation and never in silicon",
        "Hold violations double the chip's power consumption"
      ],
      "correctIndex": 0,
      "explanation": "Hold time ($T_{hold}$) is frequency-independent. If data changes too quickly after the clock edge ($T_{cq} + T_{comb} < T_{hold} + T_{skew}$), the flip-flop captures invalid data regardless of how slow you run the clock."
    },
    {
      "id": "vlsi-6",
      "topicId": "vlsi-asic-engineer",
      "difficulty": "intermediate",
      "subtopic": "Clock Domain Crossing (CDC)",
      "question": "How should a single-bit control signal be safely synchronized across two asynchronous clock domains?",
      "options": [
        "Using a Two-Flip-Flop (2-FF) Synchronizer in the destination clock domain to allow potential metastable states to resolve",
        "Connecting the signal directly through an inverter",
        "Using a large pull-up resistor",
        "Multiplexing the two clocks together with an OR gate"
      ],
      "correctIndex": 0,
      "explanation": "Passing an asynchronous signal directly into a destination domain causes metastability. A 2-FF synchronizer gives the first flip-flop an entire clock period to settle to a valid digital level."
    },
    {
      "id": "vlsi-7",
      "topicId": "vlsi-asic-engineer",
      "difficulty": "intermediate",
      "subtopic": "FSM Design",
      "question": "What differentiates a Moore Finite State Machine from a Mealy Finite State Machine?",
      "options": [
        "In a Moore machine, outputs depend only on the current state; in a Mealy machine, outputs depend on both the current state and current primary inputs",
        "Moore machines do not use flip-flops",
        "Mealy machines cannot be synthesized into digital logic",
        "Moore machines can only have 2 states"
      ],
      "correctIndex": 0,
      "explanation": "Moore state outputs are purely a function of the current state register. Mealy state outputs react immediately to input changes within the clock cycle, potentially introducing combinational glitches."
    },
    {
      "id": "vlsi-8",
      "topicId": "vlsi-asic-engineer",
      "difficulty": "advanced",
      "subtopic": "Power Optimization & Clock Gating",
      "question": "How does Integrated Clock Gating (ICG) reduce dynamic power dissipation ($P = alpha C V^2 f$) in digital ASICs?",
      "options": [
        "By disabling the clock tree switching to idle register banks when their enable signals are deasserted, reducing the switching activity factor ($alpha$)",
        "By lowering the semiconductor substrate temperature to absolute zero",
        "By converting AC power to DC power on-chip",
        "By replacing all flip-flops with dynamic RAM cells"
      ],
      "correctIndex": 0,
      "explanation": "Clock distribution networks consume up to 40% of total dynamic power. Clock gating inserts ICG cells to shut off clock toggling to idle register banks, dropping switching activity $alpha$ to zero."
    },
    {
      "id": "vlsi-9",
      "topicId": "vlsi-asic-engineer",
      "difficulty": "advanced",
      "subtopic": "Design for Testability (DFT)",
      "question": "What is Scan Chain Insertion in ASIC Design for Testability (DFT)?",
      "options": [
        "Replacing functional flip-flops with scan flip-flops connected into a long serial shift register during test mode, allowing full controllability and observability of internal states via ATPG",
        "Scanning the physical silicon wafer with an optical laser for dust particles",
        "A protocol to stream video over JTAG",
        "A method to scan Verilog code for syntax errors"
      ],
      "correctIndex": 0,
      "explanation": "Scan insertion converts sequential circuits into controllable shift registers during test mode. Automatic Test Pattern Generation (ATPG) shifts test vectors in, clocks one cycle, and shifts out results to detect manufacturing faults."
    },
    {
      "id": "vlsi-10",
      "topicId": "vlsi-asic-engineer",
      "difficulty": "advanced",
      "subtopic": "Multi-Bit CDC & Asynchronous FIFOs",
      "question": "Why must Gray Code pointer encoding be used in Asynchronous Dual-Clock FIFOs?",
      "options": [
        "Gray code ensures that only one bit changes between consecutive pointer increments, eliminating multi-bit skew race conditions during cross-clock synchronization",
        "Gray code uses fewer wires than binary code",
        "Gray code automatically encrypts data packets",
        "Gray code pointers can store floating-point numbers"
      ],
      "correctIndex": 0,
      "explanation": "In binary count transitions (e.g. 011 to 100), multiple bits toggle simultaneously. If sampled during transition, destination synchronizers could read erratic values. Gray code guarantees only 1 bit transitions per step."
    },
    {
      "id": "vlsi-11",
      "topicId": "vlsi-asic-engineer",
      "difficulty": "advanced",
      "subtopic": "Physical Design (P&R)",
      "question": "What is the primary objective of Clock Tree Synthesis (CTS) during ASIC physical design placement and routing?",
      "options": [
        "Balancing clock arrival times across all sequential flip-flops to minimize clock skew and insertion delay",
        "Connecting power and ground rails to the pad ring",
        "Generating GDSII stream files for photomask creation",
        "Placing I/O pads around the periphery of the die"
      ],
      "correctIndex": 0,
      "explanation": "Clock Tree Synthesis builds balanced buffer trees (H-tree, mesh, or fishbone structures) to ensure the clock signal reaches millions of flip-flops across the die with minimal relative skew."
    },
    {
      "id": "vlsi-12",
      "topicId": "vlsi-asic-engineer",
      "difficulty": "advanced",
      "subtopic": "Semiconductor Physics",
      "question": "In sub-7nm FinFET and Gate-All-Around (GAA) nanoribbon technologies, what is the Drain-Induced Barrier Lowering (DIBL) short-channel effect?",
      "options": [
        "High drain voltage reduces the potential barrier at the source, causing threshold voltage ($V_{th}$) reduction and excessive subthreshold static leakage current",
        "The complete melting of metal layer interconnects",
        "A reduction in gate capacitance at high frequencies",
        "The accumulation of electrostatic discharge on bonding wires"
      ],
      "correctIndex": 0,
      "explanation": "In short-channel devices, high drain voltage extends its depletion region into the channel, lowering the source-channel potential barrier and increasing off-state leakage current."
    }
  ],
  "iot-hardware-engineer": [
    {
      "id": "iot-1",
      "topicId": "iot-hardware-engineer",
      "difficulty": "beginner",
      "subtopic": "Microcontroller Platforms",
      "question": "What makes the Espressif ESP32 microcontroller a dominant choice for IoT smart hardware designs?",
      "options": [
        "Integrated dual-core 32-bit Xtensa/RISC-V CPU with native 2.4 GHz Wi-Fi and Bluetooth Low Energy (BLE) at extremely low cost",
        "It runs full desktop Windows 11 natively",
        "It operates without electrical power",
        "It contains an optical microscope on-chip"
      ],
      "correctIndex": 0,
      "explanation": "ESP32 integrates high-performance dual-core processing, hardware crypto accelerators, Wi-Fi 802.11 b/g/n, and BLE 4.2/5.0 into an ultra-low-cost single silicon package."
    },
    {
      "id": "iot-2",
      "topicId": "iot-hardware-engineer",
      "difficulty": "beginner",
      "subtopic": "IoT Communication Protocols",
      "question": "Why is the MQTT (Message Queuing Telemetry Transport) protocol preferred over HTTP for constrained IoT sensor nodes?",
      "options": [
        "MQTT is a lightweight publish/subscribe protocol with minimal packet header overhead (2 bytes), low bandwidth consumption, and support for QoS levels",
        "MQTT encrypts cables physically",
        "HTTP cannot transmit numerical temperature data",
        "MQTT does not require an IP network"
      ],
      "correctIndex": 0,
      "explanation": "HTTP's verbose text headers and client-polling model waste power and bandwidth. MQTT's binary 2-byte header and pub/sub broker architecture provide efficient, battery-friendly telemetry."
    },
    {
      "id": "iot-3",
      "topicId": "iot-hardware-engineer",
      "difficulty": "beginner",
      "subtopic": "Power Regulation",
      "question": "When powering an IoT node from a Li-Ion battery (3.7V - 4.2V) down to 3.3V, why is a Buck Switching Regulator preferred over a Low Dropout Linear Regulator (LDO) in high-current applications?",
      "options": [
        "Switching regulators achieve 85%-95% power efficiency by using inductors and PWM switching, while LDOs dissipate excess voltage as wasted heat ($P_{loss} = (V_{in} - V_{out}) \\times I$)",
        "LDOs can only output AC voltages",
        "Buck regulators are always smaller than 0402 resistors",
        "Switching regulators eliminate the need for grounding"
      ],
      "correctIndex": 0,
      "explanation": "LDOs drop voltage by burning energy as heat. Buck (step-down) switching regulators convert voltage through inductor-capacitor energy storage with high efficiency, maximizing battery longevity."
    },
    {
      "id": "iot-4",
      "topicId": "iot-hardware-engineer",
      "difficulty": "intermediate",
      "subtopic": "Bluetooth Low Energy",
      "question": "In Bluetooth Low Energy (BLE) Generic Attribute Profile (GATT) architecture, what is the relationship between Services, Characteristics, and Descriptors?",
      "options": [
        "A Profile contains Services; a Service groups related Characteristics (data values); Characteristics contain Descriptors (metadata/configuration like CCCD notifications)",
        "Characteristics contain entire database tables",
        "Services are used only for Wi-Fi pairing",
        "Descriptors are physical hardware antennas"
      ],
      "correctIndex": 0,
      "explanation": "GATT structures BLE data hierarchically: a Device Profile hosts Services (e.g. Heart Rate Service), which contain Characteristics (e.g. Heart Rate Measurement value), with Descriptors for configuration."
    },
    {
      "id": "iot-5",
      "topicId": "iot-hardware-engineer",
      "difficulty": "intermediate",
      "subtopic": "LPWAN Technologies",
      "question": "What is the primary advantage of LoRaWAN over Wi-Fi for remote smart agriculture and environmental monitoring?",
      "options": [
        "Long-range communication (10-15 km in rural areas) with ultra-low power consumption, operating on sub-GHz ISM bands (868/915 MHz)",
        "Ability to stream 4K 60fps video feeds",
        "Zero latency (under 1 millisecond)",
        "Unlimited data transfer speeds"
      ],
      "correctIndex": 0,
      "explanation": "LoRaWAN utilizes Chirp Spread Spectrum (CSS) modulation on license-free sub-GHz bands to achieve long-range line-of-sight telemetry through obstacles on coin-cell battery power for years."
    },
    {
      "id": "iot-6",
      "topicId": "iot-hardware-engineer",
      "difficulty": "intermediate",
      "subtopic": "Sensor Interfacing & ADC",
      "question": "What causes non-linearity and noise when sampling high-impedance analog sensors with an integrated microcontroller ADC, and how is it fixed?",
      "options": [
        "The ADC sampling capacitor causes voltage sag; adding an operational amplifier voltage follower (buffer) provides low impedance drive to the ADC input",
        "The sensor emits magnetic radiation that flips bits",
        "The microcontroller clock frequency is too low",
        "Digital sensors cannot interface with microcontrollers"
      ],
      "correctIndex": 0,
      "explanation": "Internal sample-and-hold capacitors draw instantaneous charging current. High-impedance sources cannot charge the capacitor within the sampling window, requiring an Op-Amp buffer."
    },
    {
      "id": "iot-7",
      "topicId": "iot-hardware-engineer",
      "difficulty": "intermediate",
      "subtopic": "MQTT Quality of Service",
      "question": "What does MQTT 'QoS 1' (At least once) guarantee compared to 'QoS 0' (At most once) and 'QoS 2' (Exactly once)?",
      "options": [
        "QoS 1 guarantees the message arrives at least once using a PUBACK handshake, though duplicate messages may occur upon network retries",
        "QoS 1 drops all messages if packet loss occurs",
        "QoS 1 requires 4 network handshakes per packet",
        "QoS 1 only works over fiber optic cables"
      ],
      "correctIndex": 0,
      "explanation": "QoS 0 is fire-and-forget without acknowledgement. QoS 1 guarantees message delivery with `PUBACK` confirmations (allowing potential duplicates). QoS 2 guarantees exactly once via a 4-step handshake."
    },
    {
      "id": "iot-8",
      "topicId": "iot-hardware-engineer",
      "difficulty": "advanced",
      "subtopic": "TinyML on Edge Microcontrollers",
      "question": "How do frameworks like TensorFlow Lite for Microcontrollers (TFLM) enable deep learning model inference on low-power microcontrollers with only 256KB of RAM?",
      "options": [
        "By using post-training INT8 quantization, weight pruning, and statically allocating all tensor arena buffers to eliminate dynamic heap fragmentation",
        "By streaming neural network layers from AWS servers on every clock cycle",
        "By converting floating point weights into analog audio signals",
        "By overclocking the microcontroller crystal to 10 GHz"
      ],
      "correctIndex": 0,
      "explanation": "TinyML achieves on-device inference by quantizing weights from float32 to int8 (4x reduction) and executing models within a pre-allocated static 'Tensor Arena' buffer without dynamic memory allocation."
    },
    {
      "id": "iot-9",
      "topicId": "iot-hardware-engineer",
      "difficulty": "advanced",
      "subtopic": "Hardware Security & Secure Boot",
      "question": "How does Hardware Secure Boot protect an IoT edge device against malicious firmware tampering?",
      "options": [
        "An immutable on-chip ROM bootloader uses cryptographic public keys (stored in eFuses) to verify the digital signature of the application image in Flash before releasing execution to it",
        "By locking the device enclosure with a physical padlock",
        "By encrypting the USB programming cable",
        "By forcing developers to enter a password in the serial console"
      ],
      "correctIndex": 0,
      "explanation": "Hardware Secure Boot forms a Root of Trust (RoT). The hardware ROM bootloader verifies the RSA/ECDSA signature of the stage-2 bootloader and firmware against hashes burned into one-time-programmable eFuses."
    },
    {
      "id": "iot-10",
      "topicId": "iot-hardware-engineer",
      "difficulty": "advanced",
      "subtopic": "Fail-Safe Over-The-Air (OTA)",
      "question": "What is an A/B Dual-Partition scheme in secure IoT Over-The-Air (OTA) firmware update architectures?",
      "options": [
        "Flash memory is divided into two operational partitions (OTA_0 and OTA_1); the new image is written to the passive partition, verified, and rolled back automatically if it fails health checks upon reboot",
        "Firmware is split into two halves and sent over two separate Wi-Fi routers",
        "Partition A runs C++ and Partition B runs Java",
        "A backup copy is stored on an external magnetic tape"
      ],
      "correctIndex": 0,
      "explanation": "In A/B partitioning, the active partition remains untouched while writing the update to the passive partition. If the new firmware fails self-diagnostics after reboot, the bootloader rolls back to the known-good partition."
    },
    {
      "id": "iot-11",
      "topicId": "iot-hardware-engineer",
      "difficulty": "advanced",
      "subtopic": "RF Antenna Matching",
      "question": "Why is a Pi-network ($pi$) impedance matching circuit placed between an RF transceiver chip (e.g. 2.4 GHz) and a PCB trace antenna?",
      "options": [
        "To match the complex output impedance of the RF front-end to 50 $\\Omega$ characteristic antenna impedance, maximizing power transfer and suppressing harmonic emissions",
        "To convert digital 1s and 0s into direct current",
        "To prevent electrical shocks to users",
        "To act as a heat sink for the microcontroller"
      ],
      "correctIndex": 0,
      "explanation": "Maximum power transfer theorem dictates that source and load impedances must be complex conjugates ($50\\ \\Omega$). Pi-networks match impedances and filter out unwanted harmonic distortions."
    },
    {
      "id": "iot-12",
      "topicId": "iot-hardware-engineer",
      "difficulty": "advanced",
      "subtopic": "Energy Harvesting & Supercapacitors",
      "question": "In battery-less IoT devices powered by ambient solar or thermal energy harvesting, what is the role of a Maximum Power Point Tracking (MPPT) power management IC?",
      "options": [
        "Dynamically adjusting harvest impedance to extract maximum instantaneous electrical energy from non-linear ambient sources (e.g. PV cells) into supercapacitors",
        "Increasing the solar panel's physical surface area",
        "Converting infrared light into Wi-Fi packets directly",
        "Preventing the microcontroller from executing software loops"
      ],
      "correctIndex": 0,
      "explanation": "Solar and thermoelectric generators exhibit non-linear I-V curves. MPPT management ICs track the optimal voltage point where $P = V \\times I$ is maximized, efficiently charging storage supercapacitors."
    }
  ],
  "rf-wireless-engineer": [
    {
      "id": "rf-1",
      "topicId": "rf-wireless-engineer",
      "difficulty": "beginner",
      "subtopic": "Electromagnetic Fundamentals",
      "question": "What is the relationship between frequency ($f$), wavelength ($\\lambda$), and the speed of light in vacuum ($c \\approx 3 \\times 10^8\\text{ m/s}$)?",
      "options": [
        "$\\lambda = \\frac{c}{f}$ (Wavelength is inversely proportional to frequency)",
        "$\\lambda = c \\times f$",
        "$\\lambda = \\frac{f}{c^2}$",
        "$f = \\lambda \\times c^2$"
      ],
      "correctIndex": 0,
      "explanation": "The fundamental electromagnetic relationship is $c = f \\lambda$. As carrier frequency increases (e.g. from 2.4 GHz to 28 GHz mmWave), wavelength becomes significantly shorter."
    },
    {
      "id": "rf-2",
      "topicId": "rf-wireless-engineer",
      "difficulty": "beginner",
      "subtopic": "RF Decibel Math",
      "question": "What physical power level corresponds to $0\\text{ dBm}$ in radio frequency engineering?",
      "options": [
        "1 milliwatt (1 mW)",
        "1 watt (1 W)",
        "0 milliwatts (0 mW)",
        "10 milliwatts (10 mW)"
      ],
      "correctIndex": 0,
      "explanation": "Decibel-milliwatts (dBm) measures power relative to 1 milliwatt: $P_{\\text{dBm}} = 10 \\log_{10}\\left(\\frac{P_{\\text{mW}}}{1\\text{ mW}}\\right)$. Therefore, $10 \\log_{10}(1) = 0\\text{ dBm}$."
    },
    {
      "id": "rf-3",
      "topicId": "rf-wireless-engineer",
      "difficulty": "beginner",
      "subtopic": "Antenna Fundamentals",
      "question": "What is an Isotropic Radiator and what does $0\\text{ dBi}$ antenna gain represent?",
      "options": [
        "A theoretical ideal point source antenna that radiates electromagnetic energy equally in all 3D spherical directions with 100% efficiency",
        "A dish antenna that only transmits in one direction",
        "An antenna that receives no signal",
        "A dipole antenna mounted on a copper PCB"
      ],
      "correctIndex": 0,
      "explanation": "An isotropic radiator is a theoretical reference antenna with uniform 3D spherical radiation pattern. Real antenna gains are expressed in dBi (decibels relative to an isotropic radiator)."
    },
    {
      "id": "rf-4",
      "topicId": "rf-wireless-engineer",
      "difficulty": "intermediate",
      "subtopic": "Digital Modulation",
      "question": "How does Quadrature Amplitude Modulation (e.g. 64-QAM, 256-QAM) achieve high spectral efficiency in 4G LTE and 5G NR networks?",
      "options": [
        "By modulating both the amplitude and the phase of two orthogonal sinusoidal carrier waves (In-Phase 'I' and Quadrature 'Q') simultaneously to transmit multiple bits per symbol",
        "By transmitting pulses exclusively over fiber optic backbones",
        "By doubling the physical length of the antenna",
        "By frequency shifting between only two audio tones"
      ],
      "correctIndex": 0,
      "explanation": "QAM combines amplitude and phase modulation across I/Q carriers. 64-QAM transmits 6 bits per symbol ($2^6=64$), while 256-QAM transmits 8 bits per symbol ($2^8=256$), multiplying data throughput."
    },
    {
      "id": "rf-5",
      "topicId": "rf-wireless-engineer",
      "difficulty": "intermediate",
      "subtopic": "Transmission Lines & VSWR",
      "question": "What does a Voltage Standing Wave Ratio (VSWR) of $1.0:1$ indicate on an RF transmission line?",
      "options": [
        "A perfect impedance match ($Z_L = Z_0$) with zero reflected power and reflection coefficient $\\Gamma = 0$",
        "Total signal reflection where 100% of power is reflected back to the transmitter",
        "A short circuit to ground",
        "An open circuit with infinite resistance"
      ],
      "correctIndex": 0,
      "explanation": "A VSWR of 1.0:1 represents ideal impedance matching between source, transmission line, and load. All forward power is transferred to the antenna with zero standing wave reflections."
    },
    {
      "id": "rf-6",
      "topicId": "rf-wireless-engineer",
      "difficulty": "intermediate",
      "subtopic": "Smith Chart",
      "question": "On a standard Smith Chart used for RF circuit matching, what does the exact center point of the chart represent?",
      "options": [
        "Normalized characteristic impedance ($1.0 + j0.0$), indicating a perfect purely resistive $50\\ \\Omega$ match with zero reactance",
        "An open circuit ($Z = \\infty$)",
        "A short circuit ($Z = 0$)",
        "Pure inductive reactance ($+j\\infty$)"
      ],
      "correctIndex": 0,
      "explanation": "The center of the Smith Chart represents normalized impedance $z = 1.0 + j0.0$ ($50\\ \\Omega$). The horizontal center line represents pure resistance, while upper/lower curves represent inductive/capacitive reactance."
    },
    {
      "id": "rf-7",
      "topicId": "rf-wireless-engineer",
      "difficulty": "intermediate",
      "subtopic": "Noise Figure & Receiver Sensitivity",
      "question": "According to the Friis Formula for Noise Figure ($NF_{total} = NF_1 + \\frac{NF_2 - 1}{G_1} + \\frac{NF_3 - 1}{G_1 G_2} + \\dots$), which component in an RF receiver front-end dominates the overall system noise performance?",
      "options": [
        "The first stage Low Noise Amplifier (LNA), because its noise is amplified directly while noise from subsequent stages is divided by LNA gain ($G_1$)",
        "The digital-to-analog converter (DAC)",
        "The baseband microcontroller",
        "The power supply filtering capacitor"
      ],
      "correctIndex": 0,
      "explanation": "Friis' formula demonstrates that the noise figure and gain of the very first amplifier stage (LNA) fundamentally dictate the overall receiver noise floor and sensitivity."
    },
    {
      "id": "rf-8",
      "topicId": "rf-wireless-engineer",
      "difficulty": "advanced",
      "subtopic": "5G NR PHY & OFDM",
      "question": "Why is a Cyclic Prefix (CP) inserted into each Orthogonal Frequency Division Multiplexing (OFDM) symbol in 5G wireless links?",
      "options": [
        "To eliminate Inter-Symbol Interference (ISI) caused by multipath delay spread and convert multipath frequency-selective fading into simple flat fading channels",
        "To encrypt transmitted user voice data",
        "To boost the physical battery life of cell towers",
        "To synchronize Bluetooth clocks on the handset"
      ],
      "correctIndex": 0,
      "explanation": "Cyclic Prefix copies the tail end of an OFDM symbol to its beginning. As long as multipath delay spread is shorter than the CP length, multipath reflections from preceding symbols do not interfere."
    },
    {
      "id": "rf-9",
      "topicId": "rf-wireless-engineer",
      "difficulty": "advanced",
      "subtopic": "Beamforming & Massive MIMO",
      "question": "How does Digital Beamforming steer RF electromagnetic beams toward specific user equipment (UE) in 5G Massive MIMO base stations?",
      "options": [
        "By dynamically adjusting the relative phase and amplitude weights of signals fed to each individual element in an antenna array to construct constructive interference toward the target",
        "By physically rotating antenna motors toward moving vehicles",
        "By varying the RF cable length with mechanical switches",
        "By increasing the base station elevation height"
      ],
      "correctIndex": 0,
      "explanation": "Phased array beamforming controls the phase and amplitude of each element in an $M \\times N$ antenna array, creating constructive wavefront interference in the target direction and destructive nulls in interference directions."
    },
    {
      "id": "rf-10",
      "topicId": "rf-wireless-engineer",
      "difficulty": "advanced",
      "subtopic": "Link Budget & Path Loss",
      "question": "Using the Free Space Path Loss (FSPL) equation ($FSPL\\text{ (dB)} = 20\\log_{10}(d) + 20\\log_{10}(f) + 20\\log_{10}\\left(\\frac{4\\pi}{c}\\right)$), how much does path loss increase every time distance ($d$) doubles?",
      "options": [
        "+6 dB increase (four-fold power loss)",
        "+3 dB increase",
        "+10 dB increase",
        "+20 dB increase"
      ],
      "correctIndex": 0,
      "explanation": "Because $20 \\log_{10}(2) \\approx 6.02\\text{ dB}$, doubling link distance reduces received power by a factor of 4 (inverse-square law $1/d^2$), adding 6 dB of path loss."
    },
    {
      "id": "rf-11",
      "topicId": "rf-wireless-engineer",
      "difficulty": "advanced",
      "subtopic": "RF Non-Linearity & P1dB / IP3",
      "question": "What is the physical meaning of the '1-dB Compression Point' ($P_{1dB}$) in an RF Power Amplifier (PA)?",
      "options": [
        "The output power level at which the actual amplifier gain has dropped by 1 dB below its ideal small-signal linear gain due to transistor saturation",
        "The frequency where noise figure drops by 1 dB",
        "The point where the amplifier burns out physically",
        "The minimum input power required to turn on the amplifier"
      ],
      "correctIndex": 0,
      "explanation": "$P_{1dB}$ measures the upper boundary of linear amplifier operation. Beyond $P_{1dB}$, the amplifier enters non-linear saturation, causing severe harmonic generation and intermodulation distortion."
    },
    {
      "id": "rf-12",
      "topicId": "rf-wireless-engineer",
      "difficulty": "advanced",
      "subtopic": "RF Heterodyne Architecture",
      "question": "In Superheterodyne RF receiver architectures, what is the 'Image Frequency' problem and how is it resolved?",
      "options": [
        "A signal located at $f_{image} = f_{RF} \\pm 2 f_{IF}$ mixes with the local oscillator to produce the same intermediate frequency ($f_{IF}$); it is filtered out using an Image Reject Filter prior to mixing",
        "A visual glitch on oscilloscope display screens",
        "An echo on analog audio output lines",
        "Phase distortion caused by parabolic antenna reflections"
      ],
      "correctIndex": 0,
      "explanation": "Mixers generate sum and difference products ($|f_{RF} - f_{LO}| = f_{IF}$). An interfering signal at $f_{image}$ also produces $f_{IF}$. A pre-mixer bandpass Image Reject Filter attenuates this unwanted frequency."
    }
  ],
  "dsp-engineer": [
    {
      "id": "dsp-1",
      "topicId": "dsp-engineer",
      "difficulty": "beginner",
      "subtopic": "Sampling Theorem",
      "question": "What does the Nyquist-Shannon Sampling Theorem state regarding the minimum sampling rate ($f_s$) required to reconstruct a bandlimited analog signal without aliasing?",
      "options": [
        "$f_s \\ge 2 f_{max}$ (Sampling rate must be at least twice the maximum frequency component present in the signal)",
        "$f_s = \\frac{1}{2} f_{max}$",
        "$f_s = f_{max}^2$",
        "$f_s$ must equal the speed of light"
      ],
      "correctIndex": 0,
      "explanation": "To prevent aliasing distortion, an analog signal must be sampled at a rate strictly greater than twice its highest frequency component ($2 f_{max}$), known as the Nyquist rate."
    },
    {
      "id": "dsp-2",
      "topicId": "dsp-engineer",
      "difficulty": "beginner",
      "subtopic": "Discrete-Time Signals",
      "question": "What is the defining mathematical property of the discrete-time Unit Impulse sequence $\\delta[n]$?",
      "options": [
        "$\\delta[n] = 1$ for $n = 0$, and $\\delta[n] = 0$ for all $n \\neq 0$",
        "$\\delta[n] = 1$ for all $n \\ge 0$",
        "$\\delta[n] = n^2$",
        "$\\delta[n] = \\sin(n)$"
      ],
      "correctIndex": 0,
      "explanation": "The discrete unit impulse (Kronecker delta) $\\delta[n]$ equals 1 at $n=0$ and is 0 everywhere else. It acts as the fundamental building block for characterizing Linear Time-Invariant (LTI) systems."
    },
    {
      "id": "dsp-3",
      "topicId": "dsp-engineer",
      "difficulty": "beginner",
      "subtopic": "Convolution",
      "question": "For any Linear Time-Invariant (LTI) digital system with impulse response $h[n]$ and input signal $x[n]$, how is the system output $y[n]$ calculated?",
      "options": [
        "Via discrete convolution: $y[n] = x[n] * h[n] = \\sum_{k=-\\infty}^{\\infty} x[k] h[n - k]$",
        "By point-wise dividing $x[n]$ by $h[n]$",
        "By integrating $x[n]$ over time",
        "By taking the derivative of $h[n]$"
      ],
      "correctIndex": 0,
      "explanation": "The output of any discrete-time LTI system is mathematically given by the linear convolution sum of the input signal with the system's characteristic impulse response $h[n]$."
    },
    {
      "id": "dsp-4",
      "topicId": "dsp-engineer",
      "difficulty": "intermediate",
      "subtopic": "FFT Algorithms",
      "question": "How does the Cooley-Tukey Fast Fourier Transform (FFT) reduce the computational complexity of computing an $N$-point Discrete Fourier Transform (DFT)?",
      "options": [
        "It uses a divide-and-conquer strategy to recursively decompose an $N$-point DFT into smaller DFTs, dropping time complexity from $O(N^2)$ to $O(N \\log_2 N)$",
        "It approximates signals by dropping all odd harmonics",
        "It converts complex numbers into 8-bit integers",
        "It computes Fourier transforms using analog capacitors"
      ],
      "correctIndex": 0,
      "explanation": "Direct DFT requires $O(N^2)$ complex multiplications. The Cooley-Tukey radix-2 algorithm splits inputs into even and odd indices recursively, reducing complexity to $O(N \\log_2 N)$."
    },
    {
      "id": "dsp-5",
      "topicId": "dsp-engineer",
      "difficulty": "intermediate",
      "subtopic": "Digital Filter Architecture",
      "question": "What is the fundamental architectural and stability difference between FIR (Finite Impulse Response) and IIR (Infinite Impulse Response) digital filters?",
      "options": [
        "FIR filters have no feedback (all-zero transfer functions) and are inherently stable with exact linear phase; IIR filters use feedback (poles and zeros), achieving sharper roll-offs with fewer taps but potential instability",
        "FIR filters cannot run in real time; IIR filters can only run on GPUs",
        "IIR filters can never have poles outside the unit circle",
        "FIR filters only operate on analog signals"
      ],
      "correctIndex": 0,
      "explanation": "FIR filters contain only feedforward coefficients and are guaranteed stable ($H(z)$ has only zeros). IIR filters contain feedback poles, offering efficient steep cutoffs but requiring careful pole placement inside the unit circle."
    },
    {
      "id": "dsp-6",
      "topicId": "dsp-engineer",
      "difficulty": "intermediate",
      "subtopic": "Z-Transform & Stability",
      "question": "For a causal discrete-time LTI system, what condition must its transfer function $H(z)$ satisfy for the system to be Bounded-Input Bounded-Output (BIBO) stable?",
      "options": [
        "All poles of $H(z)$ must lie strictly inside the unit circle of the complex z-plane ($|z| < 1$)",
        "All zeros must lie at $z = 0$",
        "The system must have an equal number of poles and zeros",
        "All poles must lie on the imaginary axis"
      ],
      "correctIndex": 0,
      "explanation": "BIBO stability requires the impulse response to be absolutely summable ($\\sum |h[n]| < \\infty$), which maps to the Region of Convergence (ROC) including the unit circle $|z| = 1$. For causal systems, all poles must lie strictly inside $|z| < 1$."
    },
    {
      "id": "dsp-7",
      "topicId": "dsp-engineer",
      "difficulty": "intermediate",
      "subtopic": "Spectral Leakage & Windowing",
      "question": "Why are window functions (e.g. Hann, Hamming, Blackman) applied to finite-duration time-domain signals prior to computing the FFT?",
      "options": [
        "To taper signal endpoints smoothly to zero, minimizing abrupt boundary discontinuities and reducing spectral leakage in the frequency domain",
        "To increase the total energy of the input signal",
        "To remove DC bias from audio amplifiers",
        "To convert stereo audio into mono format"
      ],
      "correctIndex": 0,
      "explanation": "Truncating a signal creates sharp rectangular window edges, causing sidelobe spectral leakage in the FFT. Smooth windows taper the endpoints, suppressing sidelobes at the cost of slight main-lobe broadening."
    },
    {
      "id": "dsp-8",
      "topicId": "dsp-engineer",
      "difficulty": "advanced",
      "subtopic": "Multirate DSP",
      "question": "In multirate digital signal processing, why must Decimation (downsampling by factor $M$) always be preceded by an Anti-Aliasing Lowpass Filter?",
      "options": [
        "Downsampling reduces the effective sampling rate by $M$; any spectral components above $\\frac{\\pi}{M}$ would alias directly into the lower baseband band",
        "To amplify weak high-frequency signals",
        "To prevent buffer overflow in SRAM",
        "To convert 24-bit audio to 16-bit audio"
      ],
      "correctIndex": 0,
      "explanation": "Downsampling drops $M-1$ out of every $M$ samples, lowering the sampling rate to $f_s/M$. A digital anti-aliasing filter with cutoff $\\omega_c = \\pi/M$ must remove high frequencies before decimation."
    },
    {
      "id": "dsp-9",
      "topicId": "dsp-engineer",
      "difficulty": "advanced",
      "subtopic": "Adaptive Filtering",
      "question": "How does the Least Mean Squares (LMS) adaptive filter update its weight vector $w[n]$ in real-time acoustic echo cancellation?",
      "options": [
        "$w[n+1] = w[n] + mu e[n] x[n]$, adjusting weights in the direction of negative gradient to minimize the instantaneous squared error $e^2[n]$",
        "$w[n+1] = w[n] \times mu$",
        "$w[n+1] = w[n] - \frac{e[n]}{x[n]}$",
        "$w[n+1] = sum x[n]$"
      ],
      "correctIndex": 0,
      "explanation": "LMS uses stochastic gradient descent to iteratively adjust filter taps based on step size $\\mu$, error signal $e[n]$, and input vector $x[n]$, converging to the optimal Wiener solution."
    },
    {
      "id": "dsp-10",
      "topicId": "dsp-engineer",
      "difficulty": "advanced",
      "subtopic": "Fixed-Point Arithmetic & Limit Cycles",
      "question": "What causes 'Limit Cycle Oscillations' in fixed-point implementations of recursive IIR digital filters?",
      "options": [
        "Finite precision word-length quantization and roundoff nonlinearities in feedback loops sustaining periodic non-zero oscillations under zero or constant input",
        "Electromagnetic interference from power inductors",
        "Thermal fluctuations in DSP silicon cores",
        "Floating point NaN errors"
      ],
      "correctIndex": 0,
      "explanation": "In fixed-point IIR feedback loops, truncation and rounding arithmetic act as non-linearities, trapping state variables in periodic non-zero limit cycle oscillations even when input is zero."
    },
    {
      "id": "dsp-11",
      "topicId": "dsp-engineer",
      "difficulty": "advanced",
      "subtopic": "Filter Design Algorithms",
      "question": "What is the Parks-McClellan algorithm (Remez Exchange) in optimal digital filter synthesis?",
      "options": [
        "An iterative Chebyshev approximation algorithm that designs optimal linear-phase FIR filters with equiripple error across passband and stopband",
        "An algorithm to compress MP3 files",
        "A method to design analog butterworth passive LC filters",
        "A protocol to stream I2S audio over Bluetooth"
      ],
      "correctIndex": 0,
      "explanation": "Parks-McClellan applies the Remez exchange algorithm to find polynomials that minimize maximum approximation error (minimax criterion), producing optimal equiripple FIR filters."
    },
    {
      "id": "dsp-12",
      "topicId": "dsp-engineer",
      "difficulty": "advanced",
      "subtopic": "Bilinear Transformation",
      "question": "How does the Bilinear Transformation map analog continuous s-plane filters $H(s)$ to digital z-plane filters $H(z)$ while avoiding aliasing?",
      "options": [
        "Via conformal mapping $s = \\frac{2}{T} \\frac{1 - z^{-1}}{1 + z^{-1}}$, non-linearly compressing the infinite analog $j\\Omega$ axis onto the finite digital unit circle ($-\\pi \\le \\omega \\le \\pi$)",
        "By replacing all Laplace $s$ variables with $z$",
        "By multiplying analog filter poles by 1000",
        "By rounding capacitor values to the nearest integer"
      ],
      "correctIndex": 0,
      "explanation": "Bilinear transformation uniquely maps the entire left-half $s$-plane inside the unit circle $|z| < 1$, preventing aliasing through non-linear frequency warping: $\\Omega = \\frac{2}{T}\\tan\\left(\\frac{\\omega}{2}\\right)$."
    }
  ],
  "pcb-hardware-engineer": [
    {
      "id": "pcb-1",
      "topicId": "pcb-hardware-engineer",
      "difficulty": "beginner",
      "subtopic": "PCB Anatomy",
      "question": "What are the core structural layers that make up a standard 4-layer FR-4 Printed Circuit Board?",
      "options": [
        "Top Copper (Signal), Layer 2 (Ground Plane), Layer 3 (Power Plane), and Bottom Copper (Signal), separated by prepreg and core dielectric substrates with solder mask and silkscreen",
        "Four layers of plain cardboard and copper tape",
        "Two layers of aluminum and two layers of silicon",
        "Plastic sheets printed with conductive inkjet ink"
      ],
      "correctIndex": 0,
      "explanation": "A standard 4-layer board uses Top Signal, Internal Solid Ground Plane (L2), Internal Power Plane (L3), and Bottom Signal (L4), bonded with FR-4 fiberglass dielectric."
    },
    {
      "id": "pcb-2",
      "topicId": "pcb-hardware-engineer",
      "difficulty": "beginner",
      "subtopic": "Component Packages",
      "question": "What is the difference between Surface Mount Technology (SMT) and Through-Hole Technology (THT) components?",
      "options": [
        "SMT components mount and solder directly onto surface pads on the PCB; THT components have wire leads that insert through drilled plated holes and solder on the opposite side",
        "SMT components can only handle high AC mains voltages",
        "THT components are always smaller than 0201 packages",
        "SMT components cannot be soldered with reflow ovens"
      ],
      "correctIndex": 0,
      "explanation": "SMT enables compact, automated assembly with components placed directly on copper pads. THT provides high mechanical strength for connectors and large power components via through-hole pins."
    },
    {
      "id": "pcb-3",
      "topicId": "pcb-hardware-engineer",
      "difficulty": "beginner",
      "subtopic": "Trace Width & Current",
      "question": "According to IPC-2152 standards, why must high-current PCB traces be designed with greater trace width and copper thickness (e.g. 2 oz vs 1 oz copper)?",
      "options": [
        "To reduce trace electrical resistance, minimizing $I^2 R$ Joule heating losses and preventing excessive trace temperature rise or board delamination",
        "To make the PCB heavier so it won't vibrate",
        "To prevent radio signals from leaking out of the board",
        "To allow mounting larger screw holes"
      ],
      "correctIndex": 0,
      "explanation": "Trace resistance is inversely proportional to cross-sectional area ($R = \\rho \\frac{L}{A}$). Wider traces handle higher currents while maintaining acceptable temperature rise ($<10^\\circ\\text{C}$)."
    },
    {
      "id": "pcb-4",
      "topicId": "pcb-hardware-engineer",
      "difficulty": "intermediate",
      "subtopic": "Decoupling Capacitor Placement",
      "question": "Why should high-frequency ceramic decoupling capacitors ($0.1\\ \\mu\\text{F}$) be placed as physically close as possible to IC power pins with short vias to the ground plane?",
      "options": [
        "To minimize parasitic loop inductance, providing a low-impedance instantaneous current path during rapid IC transistor switching transients",
        "To keep the capacitors warm from IC heat",
        "To save space for silkscreen text logos",
        "To increase the mechanical rigidity of the corner pads"
      ],
      "correctIndex": 0,
      "explanation": "Every millimeter of PCB trace adds parasitic inductance ($~1\\text{ nH/mm}$). Placing capacitors immediately adjacent to power pins minimizes loop inductance ($V = L \\frac{di}{dt}$), suppressing power rail noise."
    },
    {
      "id": "pcb-5",
      "topicId": "pcb-hardware-engineer",
      "difficulty": "intermediate",
      "subtopic": "Controlled Impedance",
      "question": "What parameters determine the Characteristic Impedance ($Z_0$) of a microstrip transmission line on an external PCB layer?",
      "options": [
        "Trace width ($W$), dielectric height above reference plane ($H$), copper thickness ($T$), and dielectric relative permittivity ($\\epsilon_r$)",
        "The color of the solder mask",
        "The length of the PCB in meters",
        "The brand name of the soldering iron"
      ],
      "correctIndex": 0,
      "explanation": "Microstrip impedance $Z_0 \\approx \\frac{87}{\\sqrt{\\epsilon_r + 1.41}} \\ln\\left(\\frac{5.98 H}{0.8 W + T}\\right)$ is strictly controlled by trace geometry and dielectric properties to match $50\\ \\Omega$ targets."
    },
    {
      "id": "pcb-6",
      "topicId": "pcb-hardware-engineer",
      "difficulty": "intermediate",
      "subtopic": "Ground Plane Integrity",
      "question": "Why is routing high-speed signal traces across a split or gap in the underlying ground reference plane considered a severe design flaw?",
      "options": [
        "The high-frequency return current is forced to travel a large loop around the split, dramatically increasing loop inductance, radiated EMI emissions, and signal crosstalk",
        "It instantly shorts VDD to ground",
        "It causes the PCB to bend physically in the reflow oven",
        "It permanently disables all analog-to-digital converters"
      ],
      "correctIndex": 0,
      "explanation": "At high frequencies, return current follows the path of least inductance directly underneath the signal trace. Crossing a ground split creates a wide loop antenna that radiates EMI and destroys signal integrity."
    },
    {
      "id": "pcb-7",
      "topicId": "pcb-hardware-engineer",
      "difficulty": "intermediate",
      "subtopic": "Thermal Management",
      "question": "How do Thermal Vias placed under an IC exposed thermal ground pad improve thermal dissipation in dense PCB designs?",
      "options": [
        "They conduct heat vertically from the IC package through the PCB core directly into internal copper planes and bottom-side copper pours/heatsinks",
        "They allow air to blow through the PCB like a fan",
        "They convert thermal energy into radio waves",
        "They store heat in fiberglass prepreg layers"
      ],
      "correctIndex": 0,
      "explanation": "Copper has high thermal conductivity (~385 W/m-K) compared to FR-4 (~0.3 W/m-K). Arrayed thermal vias under exposed pads conduct heat away from the silicon die to larger copper planes."
    },
    {
      "id": "pcb-8",
      "topicId": "pcb-hardware-engineer",
      "difficulty": "advanced",
      "subtopic": "Differential Pair Routing & Skew",
      "question": "In high-speed differential interfaces (USB 3.0, PCIe, HDMI, Ethernet), why is tight length matching with serpentine meanders required?",
      "options": [
        "To minimize intra-pair skew (propagation delay differences between $D+$ and $D-$), preventing differential-to-common mode noise conversion and preserving eye diagram opening",
        "To make the traces look aesthetically decorative",
        "To double the voltage level of the signal",
        "To decrease the total capacitance to zero"
      ],
      "correctIndex": 0,
      "explanation": "Differential receivers detect $V_{diff} = V_+ - V_-$. Skew between the two lines shifts edge alignments, converting differential signals into common-mode noise that radiates EMI and degrades jitter."
    },
    {
      "id": "pcb-9",
      "topicId": "pcb-hardware-engineer",
      "difficulty": "advanced",
      "subtopic": "Via Stubs & Back-Drilling",
      "question": "What is Back-Drilling (Controlled-Depth Drilling) and why is it required on 10+ Gbps high-speed multi-layer backplanes?",
      "options": [
        "Drilling out the unused portion (stub) of a plated through-hole via to eliminate open-circuit resonant reflections and capacitive loading at multi-gigabit data rates",
        "Drilling holes from the back of the chassis for air cooling",
        "A method to remove defective IC chips from boards",
        "Drilling mounting holes for sheet metal screws"
      ],
      "correctIndex": 0,
      "explanation": "In multi-layer boards, via stubs act as unterminated quarter-wave transmission lines. At high frequencies (10-112 Gbps), stubs create deep resonant notches in the frequency response, resolved by back-drilling."
    },
    {
      "id": "pcb-10",
      "topicId": "pcb-hardware-engineer",
      "difficulty": "advanced",
      "subtopic": "EMI/EMC Compliance & 20H Rule",
      "question": "What is the '20H Rule' in PCB electromagnetic compatibility (EMC) design?",
      "options": [
        "Making the power plane boundary smaller than the ground plane by 20 times the dielectric thickness ($H$) to pull fringe electric field flux lines inward and reduce edge radiation",
        "Running the PCB design for 20 hours before shipping",
        "Placing 20 decoupling capacitors on every board",
        "Using 20 mil trace width for all power traces"
      ],
      "correctIndex": 0,
      "explanation": "Fringing electromagnetic fields at board edges radiate RF noise. Pulling the power plane back from the ground plane perimeter by $20 \\times H$ confines field lines inside the dielectric sandwich."
    },
    {
      "id": "pcb-11",
      "topicId": "pcb-hardware-engineer",
      "difficulty": "advanced",
      "subtopic": "Design for Manufacturing (DFM)",
      "question": "In automated Surface Mount Assembly (SMT), why are optical Fiducial Markers placed on PCB panel corners and around fine-pitch BGA/QFN components?",
      "options": [
        "To serve as precise optical alignment targets for high-speed automated Pick-and-Place machine vision cameras, compensating for board fabrication tolerances and stretching",
        "To act as test points for multimeter probes",
        "To ground the PCB during wave soldering",
        "To indicate the serial number of the panel"
      ],
      "correctIndex": 0,
      "explanation": "Fiducial markers (solid copper circles with cleared solder mask) give computer vision systems high-contrast geometric reference points to calibrate $X, Y, \\theta$ coordinates for sub-millimeter component placement."
    },
    {
      "id": "pcb-12",
      "topicId": "pcb-hardware-engineer",
      "difficulty": "advanced",
      "subtopic": "Dielectric Loss & Skin Effect",
      "question": "At microwave frequencies (>10 GHz), why do PCB designers switch from standard FR-4 to specialized low-loss substrates (e.g. Rogers RO4350B, Isola Megtron)?",
      "options": [
        "High dielectric loss tangent ($\\tan \\delta$) and surface copper roughness in FR-4 cause severe dielectric absorption and skin effect attenuation, destroying high-frequency signals",
        "FR-4 melts at temperatures above $50^\\circ\\text{C}$",
        "Rogers laminates are flexible and transparent",
        "FR-4 cannot be drilled with mechanical drill bits"
      ],
      "correctIndex": 0,
      "explanation": "FR-4 has a high loss tangent ($\\tan \\delta \\approx 0.02$), which dissipates high-frequency signal energy as dielectric heat. Advanced laminates ($\\tan \\delta < 0.003$) with smooth copper profiles maintain signal integrity."
    }
  ],
  "robotics-control-engineer": [
    {
      "id": "rob-1",
      "topicId": "robotics-control-engineer",
      "difficulty": "beginner",
      "subtopic": "Control Loop Basics",
      "question": "What is the key architectural difference between an Open-Loop control system and a Closed-Loop control system?",
      "options": [
        "A Closed-Loop system measures actual output via feedback sensors and computes an error signal to correct actions; an Open-Loop system acts purely on input commands with no feedback",
        "Open-Loop systems always use microcontrollers; Closed-Loop systems only use hydraulic valves",
        "Closed-Loop systems cannot experience instability",
        "Open-Loop systems operate without electrical power"
      ],
      "correctIndex": 0,
      "explanation": "Closed-loop control incorporates sensor feedback (encoders, IMUs, tachometers) to continuously calculate $e(t) = r(t) - y(t)$ and dynamically adjust controller output."
    },
    {
      "id": "rob-2",
      "topicId": "robotics-control-engineer",
      "difficulty": "beginner",
      "subtopic": "Actuator Types",
      "question": "Why are Stepper Motors widely used in 3D printers and CNC machines without requiring external position encoders?",
      "options": [
        "They rotate in precise, repeatable discrete angular steps (e.g. $1.8^\\circ$ per step) in response to input digital step pulses in an open-loop manner as long as torque limits are not exceeded",
        "They run at 100,000 RPM continuously",
        "They use hydraulic oil for positioning",
        "They generate their own electrical power"
      ],
      "correctIndex": 0,
      "explanation": "Stepper motors move in discrete mechanical increments per electrical pulse, providing predictable open-loop positioning without needing expensive feedback encoders unless high load stalls occur."
    },
    {
      "id": "rob-3",
      "topicId": "robotics-control-engineer",
      "difficulty": "beginner",
      "subtopic": "Robotic Sensors",
      "question": "What does an optical/magnetic Quadrature Rotary Encoder measure on a robot joint or motor shaft?",
      "options": [
        "Rotational position, speed, and direction of rotation by decoding phase-shifted Channel A and Channel B pulses (90-degree phase offset)",
        "The ambient room temperature",
        "The chemical composition of motor lubricants",
        "The wireless Wi-Fi signal strength"
      ],
      "correctIndex": 0,
      "explanation": "Quadrature encoders generate two square wave signals 90 degrees out of phase. The lead/lag phase relationship determines direction (clockwise/counter-clockwise) and pulse frequency determines velocity."
    },
    {
      "id": "rob-4",
      "topicId": "robotics-control-engineer",
      "difficulty": "intermediate",
      "subtopic": "PID Controller Tuning",
      "question": "In standard PID control ($u(t) = K_p e(t) + K_i \\int e(\\tau)d\\tau + K_d \\frac{de(t)}{dt}$), what is the primary role of the Integral term ($K_i$)?",
      "options": [
        "To accumulate past errors over time and eliminate steady-state error (offset), driving the system to the exact setpoint",
        "To predict future trajectory errors",
        "To reduce derivative kick on setpoint changes",
        "To increase steady-state error to protect motors"
      ],
      "correctIndex": 0,
      "explanation": "Proportional gain alone leaves a steady-state error offset. The Integral term integrates persistent error over time, gradually increasing control output until steady-state error reaches zero."
    },
    {
      "id": "rob-5",
      "topicId": "robotics-control-engineer",
      "difficulty": "intermediate",
      "subtopic": "Kinematics",
      "question": "What is the difference between Forward Kinematics (FK) and Inverse Kinematics (IK) in robotic manipulators?",
      "options": [
        "Forward Kinematics calculates the end-effector Cartesian pose given joint angles; Inverse Kinematics calculates the required joint angles to place the end-effector at a desired target Cartesian pose",
        "Forward Kinematics only works in 2D; Inverse Kinematics only in 3D",
        "Inverse Kinematics cannot have multiple solutions",
        "Forward Kinematics requires solving non-linear trigonometric matrices while Inverse Kinematics is always linear"
      ],
      "correctIndex": 0,
      "explanation": "Forward Kinematics maps joint space $\\theta$ directly to Cartesian space $(X, Y, Z, \\text{Roll}, \\text{Pitch}, \\text{Yaw})$. Inverse Kinematics solves the more complex problem of computing joint angles from target poses."
    },
    {
      "id": "rob-6",
      "topicId": "robotics-control-engineer",
      "difficulty": "intermediate",
      "subtopic": "Robotic Communication Buses",
      "question": "Why is the CAN Bus (Controller Area Network) the standard communication protocol in mobile robotics, automotive systems, and autonomous vehicles?",
      "options": [
        "It uses robust differential signaling (CAN_H, CAN_L) with non-destructive bitwise arbitration based on message priority (IDs), built-in CRC error checking, and fault confinement",
        "It can transmit high-definition video over a single wire",
        "It operates at 100 Gbps transfer speeds",
        "It does not require ground or power connections"
      ],
      "correctIndex": 0,
      "explanation": "CAN Bus provides high noise immunity in noisy electrical environments. Nodes arbitrate access via message IDs without collisions, ensuring high-priority messages (e.g. emergency stop) always preempt lower traffic."
    },
    {
      "id": "rob-7",
      "topicId": "robotics-control-engineer",
      "difficulty": "intermediate",
      "subtopic": "Sensor Fusion & State Estimation",
      "question": "How does an Extended Kalman Filter (EKF) combine accelerometer, gyroscope, and magnetometer readings to estimate the orientation (attitude) of an autonomous drone?",
      "options": [
        "It fuses high-rate, low-latency gyroscope integration (prone to drift) with gravity-referenced accelerometer vectors and magnetic heading using optimal linear/non-linear minimum variance estimation",
        "By averaging all three sensor numbers together with a simple mean",
        "By ignoring the gyroscope and relying only on GPS",
        "By discarding all accelerometer data during flight"
      ],
      "correctIndex": 0,
      "explanation": "Gyroscopes provide fast, noise-free angular rate tracking that drifts over time. Accelerometers and magnetometers provide noisy absolute reference vectors. The Kalman Filter optimally weights both to produce drift-free orientation."
    },
    {
      "id": "rob-8",
      "topicId": "robotics-control-engineer",
      "difficulty": "advanced",
      "subtopic": "State-Space Representation",
      "question": "In linear state-space modern control theory ($dot{x} = Ax + Bu$, $y = Cx + Du$), what matrix rank condition proves that a system is completely Controllable?",
      "options": [
        "The Controllability Matrix $mathcal{C} = [B quad AB quad A^2 B quad dots quad A^{n-1}B]$ must have full row rank equal to $n$ (the system state dimension)",
        "The $A$ matrix must contain only positive integers",
        "The determinant of matrix $D$ must equal zero",
        "Matrix $C$ must be an identity matrix"
      ],
      "correctIndex": 0,
      "explanation": "Kalman's Controllability criterion proves that an $n$-dimensional system can be steered from any initial state to any arbitrary final state in finite time if and only if rank$(mathcal{C}) = n$."
    },
    {
      "id": "rob-9",
      "topicId": "robotics-control-engineer",
      "difficulty": "advanced",
      "subtopic": "Motion Planning & Trajectory",
      "question": "Why are Quintic (5th-order) Polynomial Splines or S-Curve velocity profiles preferred over simple trapezoidal velocity profiles for smooth robotic arm motion?",
      "options": [
        "They enforce continuous acceleration and bounded jerk ($dot{a}(t)$), preventing harsh mechanical shock, motor wear, and structural resonance vibrations",
        "They make robotic arms move at the speed of sound",
        "They require zero CPU processing power to calculate",
        "They eliminate the need for joint motors"
      ],
      "correctIndex": 0,
      "explanation": "Trapezoidal profiles have instantaneous acceleration steps (infinite jerk), inducing mechanical vibrations and torque spikes. Quintic splines ensure position, velocity, and acceleration are all smooth and continuous."
    },
    {
      "id": "rob-10",
      "topicId": "robotics-control-engineer",
      "difficulty": "advanced",
      "subtopic": "Robot Operating System (ROS 2)",
      "question": "How does ROS 2 achieve deterministic, real-time communication across distributed robotic nodes compared to ROS 1?",
      "options": [
        "By replacing the central ROS Master with a decentralized Data Distribution Service (DDS) middleware standard supporting configurable Quality of Service (QoS) profiles",
        "By running all nodes in a single Python script",
        "By executing node communications over Bluetooth only",
        "By eliminating the use of topics and services"
      ],
      "correctIndex": 0,
      "explanation": "ROS 2 builds on industry-standard DDS (Data Distribution Service). It removes the single-point-of-failure master node and provides granular QoS policies (reliability, durability, liveliness, deadline) for real-time robotic systems."
    },
    {
      "id": "rob-11",
      "topicId": "robotics-control-engineer",
      "difficulty": "advanced",
      "subtopic": "Motor Drives & Field-Oriented Control",
      "question": "In Brushless DC (BLDC) and Permanent Magnet Synchronous Motor (PMSM) drives, what is the core principle of Field-Oriented Control (FOC)?",
      "options": [
        "Applying Clarke and Park mathematical transformations to decouple 3-phase stator currents into independent direct ($I_d$ flux) and quadrature ($I_q$ torque) components, controlling torque like a DC motor",
        "Running the motor directly with 3-phase AC wall power",
        "Using mechanical carbon brushes to commutate windings",
        "Limiting the motor to only rotate at 60 Hz"
      ],
      "correctIndex": 0,
      "explanation": "FOC transforms 3-phase stator currents ($i_a, i_b, i_c$) into a rotating $d-q$ rotor reference frame. Setting $I_d = 0$ maximizes instantaneous torque per ampere ($I_q$), delivering optimal efficiency and smooth low-speed control."
    },
    {
      "id": "rob-12",
      "topicId": "robotics-control-engineer",
      "difficulty": "advanced",
      "subtopic": "Model Predictive Control (MPC)",
      "question": "What makes Model Predictive Control (MPC) widely successful in autonomous driving path tracking and dynamic bipedal humanoid walking robots?",
      "options": [
        "It solves an online numerical optimization problem at every time step over a finite future prediction horizon, explicitly handling multi-variable constraints (e.g. actuator limits, obstacle boundaries)",
        "It does not require any mathematical model of the robot",
        "It replaces all sensors with GPS signals",
        "It runs exclusively on 8-bit microcontrollers without floating point math"
      ],
      "correctIndex": 0,
      "explanation": "MPC uses a dynamic model to predict robot states over a receding horizon. It optimizes control inputs while strictly respecting physical constraints (motor saturation, friction cones, road boundaries), recalculating every cycle."
    }
  ]
};

export const ROADMAP_FEATURES = [
  {
    "id": "mock-interview",
    "icon": "<i class=\"fa-solid fa-microphone-lines\" style=\"color: #eab308;\"></i>",
    "title": "Interactive Mock Interviews",
    "badge": "COMING SOON",
    "description": "Simulate real-world technical and behavioral interviews with an AI interviewer. Get real-time feedback on your answers and delivery.",
    "previewDetails": "Features voice-to-text integration, instant grading, and personalized coaching to improve interview performance.",
    "status": "In Development"
  },
  {
    "id": "ai-gen",
    "icon": "<i class=\"fa-solid fa-robot\" style=\"color: #8b5cf6;\"></i>",
    "title": "AI Question Generation",
    "badge": "COMING SOON",
    "description": "Generate fresh, contextual, and adaptive quiz questions in real-time tailored to your individual knowledge gaps and career goals.",
    "previewDetails": "Will support custom topic prompts, difficulty fine-tuning, and automated explanation synthesis via connected LLM endpoints.",
    "status": "In Research & Architecture"
  },
  {
    "id": "adaptive-diff",
    "icon": "<i class=\"fa-solid fa-bullseye\" style=\"color: #ec4899;\"></i>",
    "title": "Adaptive Dynamic Difficulty",
    "badge": "COMING SOON",
    "description": "Assessments that intelligently adjust in real-time — getting harder as you answer correctly and offering diagnostic probes when you struggle.",
    "previewDetails": "Utilizes Item Response Theory (IRT) algorithms to compute mastery probabilities on each response.",
    "status": "Design Phase"
  },
  {
    "id": "analytics",
    "icon": "<i class=\"fa-solid fa-chart-line\" style=\"color: #3b82f6;\"></i>",
    "title": "Advanced Performance Analytics",
    "badge": "COMING SOON",
    "description": "Deep-dive diagnostic radar charts, speed-versus-accuracy matrices, retention curves, and cognitive skill maps.",
    "previewDetails": "Exportable learner transcripts and skill gap recommendations for interview readiness.",
    "status": "Planned"
  },
  {
    "id": "leaderboards",
    "icon": "<i class=\"fa-solid fa-trophy\" style=\"color: #f59e0b;\"></i>",
    "title": "Global & Community Leaderboards",
    "badge": "COMING SOON",
    "description": "Compete in timed knowledge sprints, earn mastery badges, climb global leaderboards, and challenge peers.",
    "previewDetails": "Weekly category tournaments with verified knowledge milestones and streak rewards.",
    "status": "Planned"
  },
  {
    "id": "learning-paths",
    "icon": "<i class=\"fa-solid fa-route\" style=\"color: #10b981;\"></i>",
    "title": "Personalized Learning Paths",
    "badge": "COMING SOON",
    "description": "Automated custom curriculum pathways synthesized directly from your test weaknesses and target skill certifications.",
    "previewDetails": "Seamless bridge between assessment results and targeted review sprints.",
    "status": "Design Phase"
  }
];
