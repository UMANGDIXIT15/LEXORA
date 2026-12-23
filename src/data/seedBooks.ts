import { Book } from '../types';

export const SEED_BOOKS: Book[] = [
  // --- Data Structures & Algorithms ---
  {
    id: 'clrs-intro-algorithms',
    title: 'Introduction to Algorithms',
    author: 'Thomas H. Cormen, Charles E. Leiserson, Ronald L. Rivest, Clifford Stein',
    isbn: '978-0262046305',
    publisher: 'MIT Press',
    edition: '4th Edition (2022)',
    coverImage: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80',
    coverColor: '#1e1b4b',
    accentColor: '#818cf8',
    description: 'The comprehensive global standard for university algorithms courses. Combines mathematical rigor with detailed pseudo-code implementations covering sorting, data structures, graph algorithms, dynamic programming, NP-completeness, and modern multithreaded algorithms.',
    subjects: ['Data Structures & Algorithms', 'Computer Science Theory', 'Mathematics'],
    topics: [
      'Asymptotic Notation (Big-O, Omega, Theta)',
      'Divide and Conquer',
      'Divide and Conquer Recurrences & Master Theorem',
      'Dynamic Programming & Memoization',
      'Greedy Algorithms & Matroids',
      'Binary Search Trees & Red-Black Trees',
      'Hash Tables & Universal Hashing',
      'Graph Algorithms (BFS, DFS, Dijkstra, Bellman-Ford, Floyd-Warshall)',
      'Minimum Spanning Trees (Kruskal, Prim)',
      'Flow Networks & Bipartite Matching',
      'NP-Completeness and Approximation Algorithms',
      'Amortized Analysis'
    ],
    difficultyLevel: 'Intermediate',
    purposeTags: ['Deep Understanding', 'Advanced Study', 'Exam Preparation', 'Research / Reference'],
    syllabusTopics: [
      'Asymptotic Analysis',
      'Divide and Conquer',
      'Sorting & Searching',
      'Advanced Data Structures',
      'Dynamic Programming',
      'Graph Theory & Shortest Path',
      'Network Flow',
      'NP-Completeness'
    ],
    pageCount: 1312,
    publicationYear: 2022,
    rating: 4.8,
    reviewsCount: 3840,
    practiceScore: 92,
    conceptScore: 98,
    examScore: 91,
    beginnerScore: 68,
    advancedScore: 96,
    pros: [
      'Exhaustive mathematical proofs and formal correctness guarantees',
      'Extensive exercise sets with varying difficulty tiers',
      'Covers both classical foundations and modern online/streaming algorithms'
    ],
    cons: [
      'Heavy theoretical notation can overwhelm absolute beginners without discrete math background',
      'Uses pseudo-code rather than runnable Python/C++ code snippets'
    ],
    tableOfContents: [
      'Part I: Foundations (Role of Algorithms, Growth of Functions, Divide-and-Conquer, Probabilistic Analysis)',
      'Part II: Sorting and Order Statistics (Heapsort, Quicksort, Linear Time Sorting, Medians)',
      'Part III: Data Structures (Elementary Structures, Hash Tables, Binary Search Trees, Red-Black Trees)',
      'Part IV: Advanced Design and Analysis Techniques (Dynamic Programming, Greedy Algorithms, Amortized Analysis)',
      'Part V: Advanced Data Structures (B-Trees, Fibonacci Heaps, Disjoint Sets)',
      'Part VI: Graph Algorithms (Elementary Graph Algorithms, Minimum Spanning Trees, Single-Source Shortest Paths, All-Pairs Shortest Paths, Maximum Flow)',
      'Part VII: Selected Topics (Matrix Operations, Linear Programming, Polynomials & FFT, Number-Theoretic Algorithms, String Matching, Computational Geometry, NP-Completeness, Approximation Algorithms)'
    ]
  },
  {
    id: 'grokking-algorithms',
    title: 'Grokking Algorithms: An Illustrated Guide for Programmers',
    author: 'Aditya Y. Bhargava',
    isbn: '978-1617292231',
    publisher: 'Manning Publications',
    edition: '2nd Edition (2024)',
    coverImage: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=600&q=80',
    coverColor: '#172554',
    accentColor: '#38bdf8',
    description: 'A fully illustrated, visual, friendly guide to essential algorithms. Breaks down complex computational thinking into intuitive real-world visual analogies with clear Python code snippets.',
    subjects: ['Data Structures & Algorithms', 'Programming'],
    topics: [
      'Binary Search & Big-O Notation',
      'Arrays and Linked Lists',
      'Recursion and Call Stack',
      'Quicksort and Divide & Conquer',
      'Hash Tables and Collisions',
      'Breadth-First Search and Shortest Path',
      'Trees and Binary Search Trees',
      'Dijkstra\'s Algorithm for Weighted Graphs',
      'Greedy Algorithms and Set Covering',
      'Dynamic Programming (Knapsack & Longest Common Substring)',
      'K-Nearest Neighbors & Machine Learning Basics'
    ],
    difficultyLevel: 'Beginner',
    purposeTags: ['Beginner Learning', 'Quick Revision', 'Exam Preparation'],
    syllabusTopics: [
      'Asymptotic Analysis',
      'Sorting & Searching',
      'Graph Traversal (BFS)',
      'Shortest Path (Dijkstra)',
      'Dynamic Programming Basics',
      'Greedy Algorithms'
    ],
    pageCount: 360,
    publicationYear: 2024,
    rating: 4.9,
    reviewsCount: 5210,
    practiceScore: 84,
    conceptScore: 92,
    examScore: 86,
    beginnerScore: 99,
    advancedScore: 55,
    pros: [
      'World-class visual diagrams explaining every step intuitively',
      'No intimidating math symbols; explains Big-O using simple diagrams',
      'Perfect for quick university revisions before midterms or technical interviews'
    ],
    cons: [
      'Omits formal proofs and advanced topics like Red-Black Trees or NP-Completeness proofs',
      'Not sufficient on its own for high-level graduate algorithmic analysis'
    ],
    tableOfContents: [
      '1. Introduction to Algorithms & Big O',
      '2. Selection Sort & Arrays vs Linked Lists',
      '3. Recursion & The Call Stack',
      '4. Quicksort & Divide and Conquer',
      '5. Hash Tables & Practical Applications',
      '6. Breadth-First Search',
      '7. Trees & Binary Search Trees',
      '8. Dijkstra\'s Algorithm',
      '9. Greedy Algorithms & The Knapsack Problem',
      '10. Dynamic Programming',
      '11. Next Steps: Linear Programming, MapReduce, Bloom Filters'
    ]
  },
  {
    id: 'algorithm-design-kleinberg',
    title: 'Algorithm Design',
    author: 'Jon Kleinberg, Éva Tardos',
    isbn: '978-0321295354',
    publisher: 'Pearson',
    edition: '1st Edition',
    coverImage: 'https://images.unsplash.com/photo-1532012164546-f432f2e3777a?auto=format&fit=crop&w=600&q=80',
    coverColor: '#042f2e',
    accentColor: '#2dd4bf',
    description: 'Focuses directly on algorithmic design paradigms and problem-solving strategies. Highly revered in top-tier university curricula for teaching students how to formulate real-world engineering challenges into formal algorithmic problems.',
    subjects: ['Data Structures & Algorithms', 'Computer Science Theory'],
    topics: [
      'Representative Problems & Stable Matching',
      'Basics of Algorithm Analysis',
      'Graphs & Connectivity',
      'Greedy Algorithms & Interval Scheduling',
      'Divide and Conquer Master Methods',
      'Dynamic Programming & Sequence Alignment',
      'Network Flow & Residual Graphs',
      'NP and Computational Intractability',
      'PSPACE and Beyond NP',
      'Approximation Algorithms',
      'Randomized Algorithms'
    ],
    difficultyLevel: 'Intermediate',
    purposeTags: ['Deep Understanding', 'Exam Preparation', 'Advanced Study'],
    syllabusTopics: [
      'Greedy Algorithms',
      'Divide and Conquer',
      'Dynamic Programming',
      'Network Flow',
      'NP-Completeness',
      'Approximation Algorithms'
    ],
    pageCount: 864,
    publicationYear: 2006,
    rating: 4.7,
    reviewsCount: 1820,
    practiceScore: 90,
    conceptScore: 96,
    examScore: 94,
    beginnerScore: 65,
    advancedScore: 92,
    pros: [
      'Superb explanation of intuition behind Dynamic Programming and Network Flow',
      'Excellent real-world case studies (bioinformatics, routing, airline scheduling)',
      'Outstanding problem sets that frequently appear on university exam papers'
    ],
    cons: [
      'Assumes familiarity with basic data structures (stacks, queues, binary heaps)'
    ],
    tableOfContents: [
      '1. Introduction: Some Representative Problems',
      '2. Basics of Algorithm Analysis',
      '3. Graphs',
      '4. Greedy Algorithms',
      '5. Divide and Conquer',
      '6. Dynamic Programming',
      '7. Network Flow',
      '8. NP and Computational Intractability',
      '9. PSPACE: A Class of Problems beyond NP',
      '10. Extending the Limits of Tractability',
      '11. Approximation Algorithms',
      '12. Randomized Algorithms'
    ]
  },

  // --- Operating Systems ---
  {
    id: 'silberschatz-os-concepts',
    title: 'Operating System Concepts',
    author: 'Abraham Silberschatz, Peter B. Galvin, Greg Gagne',
    isbn: '978-1119800361',
    publisher: 'Wiley',
    edition: '10th Edition (Dinosaur Book)',
    coverImage: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=600&q=80',
    coverColor: '#311042',
    accentColor: '#c084fc',
    description: 'The world-famous "Dinosaur Book" for Operating Systems. Provides clear and comprehensive coverage of core OS abstractions including process synchronization, CPU scheduling, memory management, virtual memory, file systems, distributed systems, and kernel security architecture.',
    subjects: ['Operating Systems', 'Computer Architecture', 'Software Engineering'],
    topics: [
      'Operating-System Structures & System Calls',
      'Processes, IPC, and Inter-Process Communication',
      'Threads & Concurrency (Pthreads, Java, Windows)',
      'CPU Scheduling Algorithms (FCFS, SJF, RR, Multilevel)',
      'Synchronization Tools (Semaphores, Mutex, Monitors)',
      'Deadlocks (Prevention, Avoidance, Banker\'s Algorithm)',
      'Main Memory Management & Paging',
      'Virtual Memory & Page Replacement (LRU, FIFO, Clock)',
      'Mass-Storage Structure & Disk Scheduling',
      'File System Interface & Implementation',
      'Security & Protection Mechanisms'
    ],
    difficultyLevel: 'Intermediate',
    purposeTags: ['Deep Understanding', 'Exam Preparation', 'Teaching'],
    syllabusTopics: [
      'Process Management & Threads',
      'CPU Scheduling',
      'Process Synchronization & Deadlocks',
      'Memory Management & Virtual Memory',
      'Storage & File Systems',
      'Security & Protection'
    ],
    pageCount: 1040,
    publicationYear: 2021,
    rating: 4.7,
    reviewsCount: 2940,
    practiceScore: 88,
    conceptScore: 97,
    examScore: 96,
    beginnerScore: 78,
    advancedScore: 89,
    pros: [
      'Directly matches 95%+ of standard university Operating System syllabi',
      'Great balance between theoretical principles and Linux/Windows kernel case studies',
      'Rich programming projects in C for POSIX threads, shared memory, and custom shells'
    ],
    cons: [
      'Very comprehensive and thick; students need guidance on targeted chapters for fast revision'
    ],
    tableOfContents: [
      'Part 1: Overview (Introduction, Operating-System Structures)',
      'Part 2: Process Management (Processes, Threads & Concurrency, CPU Scheduling)',
      'Part 3: Process Synchronization (Synchronization Tools, Synchronization Examples, Deadlocks)',
      'Part 4: Memory Management (Main Memory, Virtual Memory)',
      'Part 5: Storage Management (Mass-Storage Structure, I/O Systems)',
      'Part 6: File System (File-System Interface, File-System Implementation, File-System Internals)',
      'Part 7: Security and Protection (Security, Protection)',
      'Part 8: Advanced Topics (Virtual Machines, Networks and Distributed Systems)',
      'Part 9: Case Studies (The Linux System, Windows 10)'
    ]
  },
  {
    id: 'ostep-three-easy-pieces',
    title: 'Operating Systems: Three Easy Pieces (OSTEP)',
    author: 'Remzi H. Arpaci-Dusseau, Andrea C. Arpaci-Dusseau',
    isbn: '978-1985086593',
    publisher: 'Arpaci-Dusseau Books',
    edition: '1.01 (2020)',
    coverImage: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=600&q=80',
    coverColor: '#0f172a',
    accentColor: '#38bdf8',
    description: 'A revolutionary, conversational masterpiece that structures operating systems around three intuitive pillars: Virtualization (CPU & Memory), Concurrency (Threads, Locks, Semaphores), and Persistence (Disks, RAIDs, File Systems). Contains hands-on C coding exercises and simulation scripts.',
    subjects: ['Operating Systems', 'Software Engineering'],
    topics: [
      'Virtualization of the CPU & Process API (fork, exec, wait)',
      'Direct Execution & Traps',
      'CPU Scheduling Policies (Lottery, MLFQ)',
      'Virtualization of Memory & Address Translation',
      'Segmentation and Paging',
      'TLBs (Translation Lookaside Buffers)',
      'Multi-level Page Tables & Inverted Page Tables',
      'Page Replacement Algorithms & Thrashing',
      'Concurrency & Thread Synchronization',
      'Locks, Condition Variables, and Semaphores',
      'Concurrency Bugs (Deadlock, Livelock, Atomicity)',
      'Persistence, I/O Devices, and Hard Disk Drives',
      'RAID Systems (RAID 0, 1, 4, 5)',
      'Fast File System (FFS) & Crash Consistency (Journaling, LFS)'
    ],
    difficultyLevel: 'Beginner',
    purposeTags: ['Deep Understanding', 'Beginner Learning', 'Exam Preparation', 'Advanced Study'],
    syllabusTopics: [
      'CPU Virtualization & Scheduling',
      'Address Spaces & Virtual Memory',
      'Paging & TLBs',
      'Concurrency & Semaphores',
      'File Systems & Crash Consistency',
      'RAID Storage'
    ],
    pageCount: 714,
    publicationYear: 2020,
    rating: 4.95,
    reviewsCount: 4100,
    practiceScore: 96,
    conceptScore: 98,
    examScore: 93,
    beginnerScore: 92,
    advancedScore: 91,
    pros: [
      'Extraordinary conversational clarity; answers the fundamental "Why" behind every OS abstraction',
      'Includes simulation code and real C systems programming projects for every chapter',
      'Clear distinctions between hardware mechanisms and software policies'
    ],
    cons: [
      'Focuses primarily on Unix/Linux paradigm, less emphasis on Windows NT internals'
    ],
    tableOfContents: [
      'I. Virtualization (Processes, Process API, Direct Execution, CPU Scheduling, Multi-CPU Scheduling, Address Spaces, Address Translation, Segmentation, Free Space Management, Paging, TLBs, Multi-level Paging, Swapping Policies)',
      'II. Concurrency (Thread Basics, Thread API, Locks, Lock-based Data Structures, Condition Variables, Semaphores, Concurrency Bugs, Event-based Concurrency)',
      'III. Persistence (I/O Devices, Hard Disk Drives, Redundant Arrays of Inexpensive Disks, Files and Directories, File System Implementation, Fast File System, Crash Consistency: FSCK and Journaling, Log-Structured File Systems, Flash-based SSDs, Data Integrity and Protection)'
    ]
  },

  // --- Database Management Systems ---
  {
    id: 'silberschatz-dbms-concepts',
    title: 'Database System Concepts',
    author: 'Abraham Silberschatz, Henry F. Korth, S. Sudarshan',
    isbn: '978-0078022159',
    publisher: 'McGraw-Hill Education',
    edition: '7th Edition (2020)',
    coverImage: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?auto=format&fit=crop&w=600&q=80',
    coverColor: '#1c1917',
    accentColor: '#fbbf24',
    description: 'The authoritative benchmark textbook for university courses in Database Management Systems. Provides comprehensive theoretical foundation and practical implementation of relational models, SQL, ER modeling, normal forms (1NF through BCNF), indexing (B+ Trees, Hashing), query optimization, transactions, ACID properties, concurrency control, and distributed NoSQL databases.',
    subjects: ['Database Management Systems', 'Software Engineering', 'Web Development'],
    topics: [
      'Relational Model & Relational Algebra',
      'SQL: Queries, Constraints, Triggers, and Views',
      'Entity-Relationship (E-R) Modeling & Schema Design',
      'Relational Database Design & Normalization (1NF, 2NF, 3NF, BCNF, 4NF)',
      'Storage and File Structure',
      'Indexing & Hashing (B+ Tree Index Files, Static & Dynamic Hashing)',
      'Query Processing, Algorithms for Joins, and Cost Estimation',
      'Query Optimization and Heuristic Query Trees',
      'Transactions, ACID Properties, Serializability & Precedence Graphs',
      'Concurrency Control (Two-Phase Locking 2PL, Timestamp Ordering, Multiversion MVCC)',
      'Recovery System (Log-Based Recovery, ARIES Algorithm, Checkpoints)',
      'NoSQL Databases, MapReduce, and Distributed Data Storage'
    ],
    difficultyLevel: 'Intermediate',
    purposeTags: ['Exam Preparation', 'Deep Understanding', 'Teaching', 'Advanced Study'],
    syllabusTopics: [
      'Relational Algebra & Calculus',
      'SQL & Advanced SQL',
      'ER Modeling & Normalization',
      'Indexing & B+ Trees',
      'Query Processing & Optimization',
      'Transactions & Concurrency Control',
      'Database Recovery (ARIES)',
      'NoSQL & Distributed DBMS'
    ],
    pageCount: 1376,
    publicationYear: 2020,
    rating: 4.8,
    reviewsCount: 3120,
    practiceScore: 89,
    conceptScore: 97,
    examScore: 97,
    beginnerScore: 75,
    advancedScore: 90,
    pros: [
      'Exact standard for university exams, GATE, and database theory courses worldwide',
      'Unsurpassed explanations of B+ Tree insertions/deletions and BCNF normalization algorithms',
      'Includes updated 7th edition chapters on Big Data, Columnar Stores, and Blockchain databases'
    ],
    cons: [
      'Large volume requiring selective reading for time-constrained revision'
    ],
    tableOfContents: [
      'Part 1: Relational Languages (Introduction, Relational Model, SQL, Intermediate SQL, Advanced SQL)',
      'Part 2: Database Design (Database Design & E-R Model, Relational Database Design & Normalization)',
      'Part 3: Application Design and Development (Complex Data Types, Application Development)',
      'Part 4: Data Storage and Querying (Storage and File Structure, Indexing and Hashing, Query Processing, Query Optimization)',
      'Part 5: Transaction Management (Transactions, Concurrency Control, Recovery System)',
      'Part 6: Parallel and Distributed Databases (Parallel & Distributed Architectures, Distributed Storage, Distributed Transactions)',
      'Part 7: Information Retrieval and Big Data (Data Analytics, NoSQL Systems)'
    ]
  },
  {
    id: 'garcia-molina-database-complete',
    title: 'Database Systems: The Complete Book',
    author: 'Hector Garcia-Molina, Jeffrey D. Ullman, Jennifer Widom',
    isbn: '978-0131873254',
    publisher: 'Pearson',
    edition: '2nd Edition',
    coverImage: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=600&q=80',
    coverColor: '#1e293b',
    accentColor: '#60a5fa',
    description: 'Stanford University\'s classic database reference by Turing laureate Jeffrey Ullman and team. Splendid mathematical and systems engineering depth covering both client-side database design and engine internals (storage managers, cost-based optimizer engines, lock managers).',
    subjects: ['Database Management Systems', 'Computer Science Theory'],
    topics: [
      'Relational Model & Constraints',
      'High-Level Database Models (E/R and ODL)',
      'Relational Algebra & Datalog',
      'Functional Dependencies, Multivalued Dependencies, Normal Forms',
      'Secondary Storage Management, Disks, RAID, and Buffers',
      'Index Structures: B-Trees, Hash Tables, R-Trees, Bitmap Indexes',
      'Query Execution & Join Algorithms (Hash Join, Sort-Merge Join)',
      'Cost-Based Query Optimization & Dynamic Programming',
      'Failure Recovery & Undo/Redo Logging',
      'Concurrency Control & Validation-Based Protocols',
      'Information Integration & Data Warehousing'
    ],
    difficultyLevel: 'Advanced',
    purposeTags: ['Deep Understanding', 'Advanced Study', 'Research / Reference'],
    syllabusTopics: [
      'Relational Algebra & Normalization',
      'Storage Internals & Index Structures',
      'Query Optimizer Algorithms',
      'Concurrency & Locking Internals',
      'Crash Recovery Mechanics'
    ],
    pageCount: 1248,
    publicationYear: 2008,
    rating: 4.7,
    reviewsCount: 1450,
    practiceScore: 86,
    conceptScore: 98,
    examScore: 92,
    beginnerScore: 58,
    advancedScore: 97,
    pros: [
      'Incredible depth into query optimizer algorithms and storage engine mechanics',
      'Rigorous proofs of functional dependency closures and lossless join decompositions'
    ],
    cons: [
      'Advanced tone, best suited for upper-level undergraduate or graduate courses'
    ],
    tableOfContents: [
      'Part I: Relational Database Modeling',
      'Part II: Relational Database Programming',
      'Part III: Database System Implementation (Storage, Indexing, Query Processing, Optimization, Logging, Concurrency)',
      'Part IV: Modern Database Management (Information Integration, OLAP, XML)'
    ]
  },

  // --- Computer Networks ---
  {
    id: 'kurose-ross-computer-networking',
    title: 'Computer Networking: A Top-Down Approach',
    author: 'James F. Kurose, Keith W. Ross',
    isbn: '978-0136681557',
    publisher: 'Pearson',
    edition: '8th Edition (2021)',
    coverImage: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=600&q=80',
    coverColor: '#064e3b',
    accentColor: '#34d399',
    description: 'The universally acclaimed top-down pedagogical standard. Begins with application layer protocols that students use daily (HTTP/3, DNS, CDN, WebRTC) before descending through transport layer (TCP flow/congestion control), network layer (routing algorithms, BGP, OSPF, SDN), link layer (Ethernet, Wi-Fi), and network security.',
    subjects: ['Computer Networks', 'Software Engineering', 'Web Development'],
    topics: [
      'Computer Networks and the Internet: Protocol Layers, Packet Switching, Delay & Loss',
      'Application Layer: HTTP/1.1, HTTP/2, HTTP/3 (QUIC), DNS, Peer-to-Peer, Video Streaming',
      'Transport Layer: Multiplexing, UDP, Reliable Data Transfer (rdt 1.0 to 3.0), Go-Back-N, Selective Repeat',
      'TCP: Connection Management, Flow Control, Congestion Control (Tahoe, Reno, Cubic, BBR)',
      'Network Layer - Data Plane: Router Architecture, IPv4, IPv6, NAT, Generalized Forwarding & OpenFlow SDN',
      'Network Layer - Control Plane: Routing Algorithms (Link-State Dijkstra, Distance Vector Bellman-Ford), OSPF, BGP, SDN Controllers',
      'Link Layer and LANs: Error Detection/Correction (CRC, Parity), Multiple Access Protocols (CSMA/CD, CSMA/CA), Ethernet, VLANs',
      'Wireless and Mobile Networks: 802.11 Wi-Fi, 4G/5G Cellular Architectures, Mobility Management',
      'Network Security: Cryptography Principles, RSA, TLS/SSL, IPsec, Firewalls & Intrusion Detection Systems'
    ],
    difficultyLevel: 'Intermediate',
    purposeTags: ['Deep Understanding', 'Exam Preparation', 'Beginner Learning', 'Teaching'],
    syllabusTopics: [
      'Network Architectures & OSI/TCP-IP Models',
      'Application Layer Protocols (HTTP, DNS)',
      'Transport Layer (TCP, UDP, Congestion Control)',
      'Network Layer & IP Addressing',
      'Routing Algorithms (Dijkstra, Bellman-Ford, BGP)',
      'Link Layer, MAC, & Ethernet',
      'Network Security & Cryptography'
    ],
    pageCount: 848,
    publicationYear: 2021,
    rating: 4.85,
    reviewsCount: 3600,
    practiceScore: 93,
    conceptScore: 97,
    examScore: 96,
    beginnerScore: 88,
    advancedScore: 87,
    pros: [
      'Top-down approach makes networking intuitive right from chapter 1',
      'Includes interactive Wireshark lab assignments for hands-on packet analysis',
      'Modern 8th edition covers HTTP/3, QUIC, BBR congestion control, and software-defined networking'
    ],
    cons: [
      'Requires access to Wireshark software to get the maximum practical benefit'
    ],
    tableOfContents: [
      'Chapter 1: Computer Networks and the Internet',
      'Chapter 2: Application Layer',
      'Chapter 3: Transport Layer',
      'Chapter 4: The Network Layer: Data Plane',
      'Chapter 5: The Network Layer: Control Plane',
      'Chapter 6: The Link Layer and LANs',
      'Chapter 7: Wireless and Mobile Networks',
      'Chapter 8: Security in Computer Networks'
    ]
  },
  {
    id: 'tanenbaum-computer-networks',
    title: 'Computer Networks',
    author: 'Andrew S. Tanenbaum, David J. Wetherall, Nick Feamster',
    isbn: '978-0136764038',
    publisher: 'Pearson',
    edition: '6th Edition (2021)',
    coverImage: 'https://images.unsplash.com/photo-1520869562399-e772f312f722?auto=format&fit=crop&w=600&q=80',
    coverColor: '#3b0764',
    accentColor: '#a855f7',
    description: 'The monumental bottom-up reference by Andrew Tanenbaum. Starts from the physical layer (copper, fiber optic, modulation, Fourier analysis) up through data link, medium access control, routing, transport, and application layers.',
    subjects: ['Computer Networks', 'Computer Architecture'],
    topics: [
      'Physical Layer: Theoretical Basis for Data Comm, Guided Transmission, Wireless, Satellite',
      'Data Link Layer: Framing, Error Control, Sliding Window Protocols, HDLC',
      'Medium Access Control Sublayer: Channel Allocation, ALOHA, CSMA, Ethernet, Wireless LANs, Bluetooth',
      'Network Layer: Design Issues, Routing Algorithms, Congestion Control, Quality of Service, Internetworking',
      'Transport Layer: Services, Elements of Transport Protocols, Congestion Control, UDP, TCP',
      'Application Layer: DNS, Electronic Mail, World Wide Web, Streaming Audio & Video, Content Delivery',
      'Network Security: Symmetric & Asymmetric Cryptography, Digital Signatures, Management of Public Keys, IPSec'
    ],
    difficultyLevel: 'Intermediate',
    purposeTags: ['Exam Preparation', 'Deep Understanding', 'Research / Reference'],
    syllabusTopics: [
      'Physical & Data Link Layers',
      'Error Detection & Sliding Window',
      'MAC Protocols & LANs',
      'Network Routing & Congestion',
      'TCP/UDP Transport Protocols',
      'Network Security'
    ],
    pageCount: 960,
    publicationYear: 2021,
    rating: 4.75,
    reviewsCount: 2200,
    practiceScore: 87,
    conceptScore: 96,
    examScore: 95,
    beginnerScore: 72,
    advancedScore: 91,
    pros: [
      'Comprehensive bottom-up perspective explains hardware and physical signal dynamics clearly',
      'Classic standard for computer engineering and electronics & telecommunication curricula'
    ],
    cons: [
      'Bottom-up approach can feel dry in early physical transmission chapters before reaching the web'
    ],
    tableOfContents: [
      '1. Introduction',
      '2. The Physical Layer',
      '3. The Data Link Layer',
      '4. The Medium Access Control Sublayer',
      '5. The Network Layer',
      '6. The Transport Layer',
      '7. The Application Layer',
      '8. Network Security'
    ]
  },

  // --- Artificial Intelligence & Machine Learning ---
  {
    id: 'russell-norvig-aima',
    title: 'Artificial Intelligence: A Modern Approach (AIMA)',
    author: 'Stuart Russell, Peter Norvig',
    isbn: '978-0134610993',
    publisher: 'Pearson',
    edition: '4th Edition (2020)',
    coverImage: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=600&q=80',
    coverColor: '#1e1b4b',
    accentColor: '#818cf8',
    description: 'The definitive universal AI textbook used in over 1,500 universities across 135 countries. Synthesizes classical symbolic AI, search algorithms (A*, Minimax, Alpha-Beta), knowledge representation, probabilistic reasoning, Bayesian networks, Markov Decision Processes, reinforcement learning, deep learning, NLP, computer vision, and AI ethics.',
    subjects: ['Artificial Intelligence', 'Machine Learning', 'Computer Science Theory'],
    topics: [
      'Intelligent Agents & Rational Agent Paradigm',
      'Problem-Solving & Uninformed Search (BFS, DFS, Uniform Cost)',
      'Informed Search & Heuristics (A* Search, IDA*, Memory-Bounded Search)',
      'Adversarial Search & Games (Minimax, Alpha-Beta Pruning, Monte Carlo Tree Search)',
      'Constraint Satisfaction Problems (Backtracking, Forward Checking, AC-3)',
      'Knowledge Representation, First-Order Logic, and Inference Rules',
      'Probabilistic Reasoning, Bayes Rule, and Bayesian Networks',
      'Probabilistic Reasoning Over Time (Hidden Markov Models, Kalman Filters)',
      'Making Decisions Under Uncertainty & Markov Decision Processes (MDPs)',
      'Reinforcement Learning (Q-Learning, Policy Gradient, SARSA)',
      'Deep Learning for Computer Vision and Natural Language Processing',
      'Philosophy, Safety, and Ethics of Artificial Intelligence'
    ],
    difficultyLevel: 'Intermediate',
    purposeTags: ['Deep Understanding', 'Exam Preparation', 'Teaching', 'Advanced Study', 'Research / Reference'],
    syllabusTopics: [
      'Agent Architectures & Problem Solving',
      'Heuristic Search & A* Search',
      'Adversarial Search & Game Playing',
      'Constraint Satisfaction (CSP)',
      'Knowledge Representation & Logic',
      'Bayesian Networks & Probabilistic Reasoning',
      'Markov Decision Processes & RL',
      'Neural Networks & Ethics'
    ],
    pageCount: 1152,
    publicationYear: 2020,
    rating: 4.85,
    reviewsCount: 3950,
    practiceScore: 88,
    conceptScore: 99,
    examScore: 95,
    beginnerScore: 74,
    advancedScore: 96,
    pros: [
      'Comprehensive panorama of both classical symbolic AI and modern deep statistical learning',
      'Open-source companion code available in Python, Java, and JavaScript (aima-python)',
      'Clear explanations of Alpha-Beta pruning, CSP heuristics (MRV, LCV), and Bayesian inferences'
    ],
    cons: [
      'Very dense; best studied along with a targeted course syllabus'
    ],
    tableOfContents: [
      'Part I: Artificial Intelligence (Introduction, Intelligent Agents)',
      'Part II: Problem-Solving (Solving Problems by Searching, Search in Complex Environments, Adversarial Search and Games, Constraint Satisfaction Problems)',
      'Part III: Knowledge, Reasoning, and Planning (Logical Agents, First-Order Logic, Inference in First-Order Logic, Classical Planning, Knowledge Representation)',
      'Part IV: Uncertain Knowledge and Reasoning (Quantifying Uncertainty, Probabilistic Reasoning, Probabilistic Reasoning over Time, Making Simple Decisions, Making Complex Decisions, Multiagent Decision Making)',
      'Part V: Learning (Learning from Examples, Knowledge in Learning, Learning Probabilistic Models, Deep Learning, Reinforcement Learning)',
      'Part VI: Communicating, Perceiving, and Acting (Natural Language Processing, Deep Learning for NLP, Computer Vision, Robotics)',
      'Part VII: Conclusions (Philosophy, Ethics, and Safety of AI)'
    ]
  },
  {
    id: 'goodfellow-deep-learning',
    title: 'Deep Learning',
    author: 'Ian Goodfellow, Yoshua Bengio, Aaron Courville',
    isbn: '978-0262035613',
    publisher: 'MIT Press',
    edition: '1st Edition',
    coverImage: 'https://images.unsplash.com/photo-1507413245164-6160d8298b31?auto=format&fit=crop&w=600&q=80',
    coverColor: '#0f172a',
    accentColor: '#ec4899',
    description: 'The definitive "Deep Learning Bible" endorsed by Elon Musk and Yann LeCun. Covers applied math foundations (linear algebra, probability, numerical computation), deep feedforward networks, regularization, optimization (Adam, RMSProp), convolutional networks (CNNs), sequence modeling (RNNs, LSTMs, Transformers), autoencoders, and generative adversarial networks (GANs).',
    subjects: ['Machine Learning', 'Artificial Intelligence', 'Mathematics'],
    topics: [
      'Applied Math: Linear Algebra, Eigenvalues, SVD, PCA',
      'Probability, Information Theory, and Numerical Optimization',
      'Deep Feedforward Networks & Backpropagation Calculus',
      'Regularization Strategies (Dropout, L1/L2, Batch Normalization)',
      'Optimization for Deep Models (SGD, Momentum, Adam, RMSProp)',
      'Convolutional Networks (CNNs) & Computer Vision Architectures',
      'Sequence Modeling (RNNs, LSTMs, GRUs, Attention Mechanisms)',
      'Autoencoders, Representation Learning, and Manifold Learning',
      'Generative Models & Generative Adversarial Networks (GANs)',
      'Deep Reinforcement Learning & Frontier Research'
    ],
    difficultyLevel: 'Advanced',
    purposeTags: ['Deep Understanding', 'Advanced Study', 'Research / Reference'],
    syllabusTopics: [
      'Math for Deep Learning (Linear Algebra & Calculus)',
      'Neural Networks & Backpropagation',
      'Optimization & Regularization',
      'CNNs & Image Recognition',
      'RNNs, LSTMs & Sequence Models',
      'Generative Models & GANs'
    ],
    pageCount: 800,
    publicationYear: 2016,
    rating: 4.8,
    reviewsCount: 3100,
    practiceScore: 82,
    conceptScore: 99,
    examScore: 89,
    beginnerScore: 52,
    advancedScore: 98,
    pros: [
      'Unrivaled mathematical rigor for gradient derivations, loss functions, and optimization geometry',
      'Written by the creator of GANs (Ian Goodfellow) and Turing award laureate Yoshua Bengio',
      'Sets up students for top AI research labs and graduate machine learning coursework'
    ],
    cons: [
      'Does not contain code implementations (PyTorch/TensorFlow); purely mathematical/theoretical'
    ],
    tableOfContents: [
      'Part I: Applied Math and Machine Learning Basics (Linear Algebra, Probability, Numerical Computation, ML Basics)',
      'Part II: Deep Networks: Modern Practices (Deep Feedforward Networks, Regularization, Optimization, CNNs, Sequence Modeling, Practical Methodology)',
      'Part III: Deep Learning Research (Autoencoders, Representation Learning, Generative Models, GANs)'
    ]
  },
  {
    id: 'geron-hands-on-ml',
    title: 'Hands-On Machine Learning with Scikit-Learn, Keras, and TensorFlow',
    author: 'Aurélien Géron',
    isbn: '978-1098125974',
    publisher: "O'Reilly Media",
    edition: '3rd Edition (2022)',
    coverImage: 'https://images.unsplash.com/photo-1527474305487-b87b222841cc?auto=format&fit=crop&w=600&q=80',
    coverColor: '#172554',
    accentColor: '#38bdf8',
    description: 'The top practical machine learning textbook in the world. Guides students through end-to-end ML projects: data preprocessing, pipelines, classification, regression, ensemble learning (Random Forests, XGBoost), neural networks with Keras/TensorFlow, CNNs, RNNs, and Transformers with HuggingFace.',
    subjects: ['Machine Learning', 'Artificial Intelligence', 'Programming'],
    topics: [
      'The Machine Learning Landscape & End-to-End ML Pipeline',
      'Classification Metrics (Precision, Recall, F1, ROC-AUC Curves)',
      'Training Models: Linear Regression, Logistic Regression, Softmax',
      'Support Vector Machines (Linear, Non-linear, Kernels, SVR)',
      'Decision Trees, Gini Impurity, and Entropy',
      'Ensemble Learning & Random Forests (Bagging, Boosting, Gradient Boosting, XGBoost)',
      'Dimensionality Reduction (PCA, Kernel PCA, t-SNE)',
      'Unsupervised Learning (K-Means, DBSCAN, Gaussian Mixtures)',
      'Introduction to Artificial Neural Networks with Keras',
      'Training Deep Neural Networks (He Initialization, ELU, Batch Normalization)',
      'Custom Models and Training with TensorFlow',
      'Deep Computer Vision Using Convolutional Neural Networks',
      'Processing Sequences Using RNNs and CNNs',
      'Natural Language Processing with Transformers & Hugging Face'
    ],
    difficultyLevel: 'Beginner',
    purposeTags: ['Beginner Learning', 'Deep Understanding', 'Exam Preparation'],
    syllabusTopics: [
      'Supervised Learning (Regression & Classification)',
      'Ensemble Methods & Random Forests',
      'Unsupervised Learning & Clustering',
      'Neural Networks & Deep Learning with Keras',
      'Computer Vision with CNNs',
      'NLP with Transformers'
    ],
    pageCount: 856,
    publicationYear: 2022,
    rating: 4.92,
    reviewsCount: 4600,
    practiceScore: 98,
    conceptScore: 94,
    examScore: 92,
    beginnerScore: 94,
    advancedScore: 86,
    pros: [
      'Superb balance between mathematical intuition and production-ready Python code',
      'Every single algorithm has reproducible Jupyter notebooks on GitHub',
      'Includes practical chapters on deploying models with TensorFlow Serving and Google Cloud'
    ],
    cons: [
      'Focuses more on code application than heavy formal mathematical proofs'
    ],
    tableOfContents: [
      'Part I: The Fundamentals of Machine Learning (1-9: ML Projects, Classification, Training Models, SVMs, Decision Trees, Ensemble Learning, Dimensionality Reduction, Unsupervised Learning)',
      'Part II: Neural Networks and Deep Learning (10-19: Intro to ANN with Keras, Deep NN Training, Custom TensorFlow, Loading and Preprocessing Data, CNNs, RNNs, Autoencoders & GANs, Reinforcement Learning)'
    ]
  },

  // --- Computer Architecture ---
  {
    id: 'patterson-hennessy-cod',
    title: 'Computer Organization and Design: The Hardware/Software Interface',
    author: 'David A. Patterson, John L. Hennessy',
    isbn: '978-0128122754',
    publisher: 'Morgan Kaufmann',
    edition: '6th Edition (RISC-V Edition)',
    coverImage: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80',
    coverColor: '#3b0764',
    accentColor: '#c084fc',
    description: 'Co-authored by Turing Award winners David Patterson and John Hennessy. The gold standard for computer architecture and hardware/software interfacing using modern open RISC-V instruction set architecture.',
    subjects: ['Computer Architecture', 'Operating Systems'],
    topics: [
      'Computer Abstractions and Technology, Moore\'s Law, Energy Efficiency',
      'Instructions: Language of the Computer (RISC-V Operations, Operands, Formats)',
      'Arithmetic for Computers: Addition, Subtraction, ALU Design, Fast Multiplication & Division, IEEE 754 Floating Point',
      'The Processor: Logic Design, Single-Cycle Datapath & Control',
      'Pipelining: Pipelined Datapath, Control, Data Hazards, Forwarding, Branch Prediction, Exceptions',
      'Large and Fast: Exploiting Memory Hierarchy (Caches, Direct-Mapped, Set-Associative, Cache Misses, Virtual Memory)',
      'Parallel Processors from Client to Cloud: SIMD, GPUs, Multicores, Shared-Memory Multiprocessors'
    ],
    difficultyLevel: 'Intermediate',
    purposeTags: ['Deep Understanding', 'Exam Preparation', 'Teaching'],
    syllabusTopics: [
      'Instruction Set Architecture (RISC-V)',
      'Computer Arithmetic & ALU',
      'Processor Datapath & Control',
      'Pipelining & Hazard Handling',
      'Memory Hierarchy & Cache Design',
      'Multiprocessors & Parallelism'
    ],
    pageCount: 650,
    publicationYear: 2020,
    rating: 4.85,
    reviewsCount: 2100,
    practiceScore: 91,
    conceptScore: 98,
    examScore: 96,
    beginnerScore: 76,
    advancedScore: 92,
    pros: [
      'Turing award-winning pedagogical clarity on CPU datapath, pipelining, and cache hierarchies',
      'Uses clean, modern RISC-V architecture instead of archaic legacy instruction sets'
    ],
    cons: [
      'Requires foundational understanding of basic Boolean logic gates (AND, OR, flip-flops)'
    ],
    tableOfContents: [
      '1. Computer Abstractions and Technology',
      '2. Instructions: Language of the Computer',
      '3. Arithmetic for Computers',
      '4. The Processor',
      '5. Large and Fast: Exploiting Memory Hierarchy',
      '6. Parallel Processors from Client to Cloud'
    ]
  },

  // --- Software Engineering ---
  {
    id: 'sommerville-software-engineering',
    title: 'Software Engineering',
    author: 'Ian Sommerville',
    isbn: '978-0133943030',
    publisher: 'Pearson',
    edition: '10th Edition',
    coverImage: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=600&q=80',
    coverColor: '#0f2b38',
    accentColor: '#38bdf8',
    description: 'Comprehensive modern guide to software engineering principles, agile development, requirements engineering, architectural design, testing, reliability, and security management.',
    subjects: ['Software Engineering', 'Web Development'],
    topics: [
      'Software Processes & Agile Software Development (Scrum, Kanban, XP)',
      'Requirements Engineering: Functional/Non-functional, Elicitation, Specification, Validation',
      'System Modeling: Context, Interaction, Structural, and Behavioral UML Models',
      'Architectural Design: MVC, Layered, Repository, Client-Server, Microservices',
      'Design and Implementation: Object-Oriented Design, Open Source Development',
      'Software Testing: Unit Testing, Component Testing, System Testing, Test-Driven Development (TDD)',
      'Software Evolution & Legacy Systems',
      'Dependability and Security: Safety Engineering, Security Engineering, Reliability Metrics',
      'Software Management: Project Management, Project Planning, Quality Management, Configuration Management'
    ],
    difficultyLevel: 'Beginner',
    purposeTags: ['Exam Preparation', 'Beginner Learning', 'Teaching'],
    syllabusTopics: [
      'SDLC Models & Agile Methodologies',
      'Software Requirements Specification (SRS)',
      'System Modeling & UML Diagrams',
      'Software Architecture & Design Patterns',
      'Software Testing (Black-box, White-box, TDD)',
      'Project Management & Quality Assurance'
    ],
    pageCount: 816,
    publicationYear: 2016,
    rating: 4.65,
    reviewsCount: 1750,
    practiceScore: 82,
    conceptScore: 94,
    examScore: 97,
    beginnerScore: 92,
    advancedScore: 75,
    pros: [
      'Comprehensive coverage of standard university Software Engineering syllabi',
      'Realistic case studies: Insulin pump control system, Mental health care system, Wilderness weather station'
    ],
    cons: [
      'More procedural and conceptual than programming-focused'
    ],
    tableOfContents: [
      'Part 1: Introduction to Software Engineering',
      'Part 2: System Dependability and Security',
      'Part 3: Advanced Software Engineering (Component-based, Distributed, Service-oriented, Embedded)',
      'Part 4: Software Management'
    ]
  },

  // --- Mathematics & Discrete Math ---
  {
    id: 'rosen-discrete-mathematics',
    title: 'Discrete Mathematics and Its Applications',
    author: 'Kenneth H. Rosen',
    isbn: '978-1259676512',
    publisher: 'McGraw-Hill Education',
    edition: '8th Edition (2019)',
    coverImage: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=600&q=80',
    coverColor: '#1e1b4b',
    accentColor: '#a78bfa',
    description: 'The premier mathematical foundations textbook for computer science students worldwide. Provides rigorous yet accessible coverage of mathematical logic, proofs, sets, functions, algorithms, induction, combinatorics, discrete probability, relations, graphs, and trees.',
    subjects: ['Mathematics', 'Computer Science Theory', 'Data Structures & Algorithms'],
    topics: [
      'The Foundations: Logic and Proofs (Propositional Logic, Predicates, Quantifiers, Rules of Inference, Proof Methods)',
      'Basic Structures: Sets, Functions, Sequences, Sums, and Matrices',
      'Algorithms: Growth of Functions (Big-O, Big-Omega, Big-Theta), Complexity',
      'Number Theory and Cryptography: Divisibility, Modular Arithmetic, Primes, GCD, Euclidean Algorithm, RSA Cryptosystem',
      'Induction and Recursion: Mathematical Induction, Strong Induction, Structural Induction, Recursive Definitions',
      'Counting & Combinatorics: The Basics, Pigeonhole Principle, Permutations and Combinations, Binomial Coefficients',
      'Discrete Probability: Probability Theory, Bayes Theorem, Expected Value and Variance',
      'Advanced Counting Techniques: Recurrence Relations, Generating Functions, Inclusion-Exclusion',
      'Relations: Equivalence Relations, Partial Orderings, Hasse Diagrams',
      'Graphs: Graph Models, Connectivity, Euler and Hamilton Paths, Shortest-Path Problems, Graph Coloring',
      'Trees: Tree Traversal, Spanning Trees, Minimum Spanning Trees',
      'Boolean Algebra: Boolean Functions, Logic Gates, Minimization of Circuits (Karnaugh Maps)'
    ],
    difficultyLevel: 'Intermediate',
    purposeTags: ['Deep Understanding', 'Exam Preparation', 'Teaching', 'Beginner Learning'],
    syllabusTopics: [
      'Mathematical Logic & Proof Techniques',
      'Set Theory, Relations & Functions',
      'Combinatorics & Counting Principles',
      'Recurrence Relations & Generating Functions',
      'Graph Theory & Trees',
      'Boolean Algebra & Logic Simplification'
    ],
    pageCount: 1120,
    publicationYear: 2019,
    rating: 4.8,
    reviewsCount: 3400,
    practiceScore: 95,
    conceptScore: 97,
    examScore: 98,
    beginnerScore: 82,
    advancedScore: 90,
    pros: [
      'Over 4,000 carefully curated exercises directly applicable to university CS midterms and finals',
      'Essential prerequisite foundation for algorithms, databases, compiler design, and cryptography'
    ],
    cons: [
      'Substantial book size; student requires syllabus guidance to target high-yield problem sets'
    ],
    tableOfContents: [
      '1. The Foundations: Logic and Proofs',
      '2. Basic Structures: Sets, Functions, Sequences, Sums, and Matrices',
      '3. Algorithms',
      '4. Number Theory and Cryptography',
      '5. Induction and Recursion',
      '6. Counting',
      '7. Discrete Probability',
      '8. Advanced Counting Techniques',
      '9. Relations',
      '10. Graphs',
      '11. Trees',
      '12. Boolean Algebra',
      '13. Modeling Computation'
    ]
  },
  {
    id: 'strang-linear-algebra',
    title: 'Introduction to Linear Algebra',
    author: 'Gilbert Strang',
    isbn: '978-1733146678',
    publisher: 'Wellesley-Cambridge Press',
    edition: '6th Edition (2023)',
    coverImage: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=600&q=80',
    coverColor: '#052e16',
    accentColor: '#4ade80',
    description: 'MIT Professor Gilbert Strang\'s celebrated linear algebra masterpiece. The essential mathematical bedrock for Machine Learning, Computer Vision, Graphics, and Data Science. Emphasizes the Four Fundamental Subspaces, Matrix Decompositions (LU, QR, SVD), and Eigenvalues.',
    subjects: ['Mathematics', 'Machine Learning', 'Artificial Intelligence'],
    topics: [
      'Vectors and Linear Combinations',
      'Solving Linear Equations: Elimination, Matrix Operations, Inverse Matrices, LU Factorization',
      'Vector Spaces and Subspaces: The Four Fundamental Subspaces, Column Space, Nullspace, Basis and Dimension',
      'Orthogonality: Projections, Least Squares Approximations, Gram-Schmidt & QR Factorization',
      'Determinants: Properties, Formulas, Applications',
      'Eigenvalues and Eigenvectors: Diagonalization, Differential Equations, Symmetric Matrices, Positive Definite Matrices',
      'Singular Value Decomposition (SVD): Geometry of SVD, Principal Component Analysis (PCA), Low-Rank Approximations',
      'Linear Transformations and Their Matrices',
      'Applications to Deep Learning, Neural Networks, and Data Science'
    ],
    difficultyLevel: 'Intermediate',
    purposeTags: ['Deep Understanding', 'Beginner Learning', 'Exam Preparation', 'Advanced Study'],
    syllabusTopics: [
      'Vector Spaces & Subspaces',
      'Matrix Operations & LU Factorization',
      'Orthogonality & Least Squares',
      'Eigenvalues & Diagonalization',
      'Singular Value Decomposition (SVD) & PCA'
    ],
    pageCount: 600,
    publicationYear: 2023,
    rating: 4.9,
    reviewsCount: 3900,
    practiceScore: 92,
    conceptScore: 99,
    examScore: 94,
    beginnerScore: 86,
    advancedScore: 94,
    pros: [
      'Geometric intuition first rather than dry abstract definitions',
      'Directly links matrix algebra to modern AI, Neural Networks, and PCA in the new 6th edition',
      'Renowned companion video lectures freely available from MIT OpenCourseWare'
    ],
    cons: [
      'Focuses on geometric and numerical intuition rather than formal epsilon-delta algebraic proofs'
    ],
    tableOfContents: [
      '1. Introduction to Vectors',
      '2. Solving Linear Equations',
      '3. Vector Spaces and Subspaces',
      '4. Orthogonality',
      '5. Determinants',
      '6. Eigenvalues and Eigenvectors',
      '7. The Singular Value Decomposition (SVD)',
      '8. Linear Transformations',
      '9. Complex Vectors and Matrices',
      '10. Applications in Data Science and Deep Learning'
    ]
  }
];
