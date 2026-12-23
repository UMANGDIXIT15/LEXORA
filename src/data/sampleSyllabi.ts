import { SyllabusPreset } from '../types';

export const SAMPLE_SYLLABI: SyllabusPreset[] = [
  {
    id: 'mit-6006-algorithms',
    title: 'MIT 6.006: Introduction to Algorithms',
    subject: 'Data Structures & Algorithms',
    university: 'Massachusetts Institute of Technology (MIT)',
    courseCode: '6.006',
    level: 'Intermediate',
    topics: [
      'Asymptotic Analysis & Big-O Notation',
      'Divide and Conquer Recurrences & Master Theorem',
      'Binary Search Trees, AVL Trees, and 2-3 Trees',
      'Hash Tables, Direct Access, Universal Hashing & Chaining',
      'Sorting: Heapsort, Quicksort, Counting Sort, Radix Sort',
      'Breadth-First Search (BFS) & Depth-First Search (DFS)',
      'Shortest Paths: Dijkstra, Bellman-Ford, DAG Relaxation',
      'Dynamic Programming: Memoization, Bottom-Up, Subproblems, Knapsack, Longest Common Subsequence',
      'NP-Completeness and Reductions'
    ],
    sampleText: `MIT EECS 6.006: Introduction to Algorithms (Fall Term)
Instructor: Prof. Erik Demaine, Prof. Srini Devadas
Course Overview:
This course provides an introduction to mathematical modeling of computational problems. It covers the common algorithms, algorithmic paradigms, and data structures used to solve these problems.
Topics & Lecture Breakdown:
Unit 1: Data Structures and Dynamic Arrays, Peak Finding, Asymptotic Complexity (O, Omega, Theta).
Unit 2: Sorting and Trees. Insertion Sort, Merge Sort, Heaps and Heapsort. Binary Search Trees, Balanced BSTs (AVL Trees).
Unit 3: Hashing. Direct Access Arrays, Hash Tables, Chaining, Simple Uniform Hashing, Open Addressing.
Unit 4: Numerics & Cryptography. Fast Multiplication, Newton's Method, Modular Arithmetic, RSA Cryptosystem.
Unit 5: Graphs. Graph Representations, Breadth-First Search (BFS), Depth-First Search (DFS), Topological Sort, Strongly Connected Components.
Unit 6: Shortest Paths. Weighted Graphs, Bellman-Ford Algorithm, Dijkstra's Algorithm with Priority Queue, All-Pairs Shortest Paths (Floyd-Warshall).
Unit 7: Dynamic Programming. Memoization vs Table, Fibonacci, Shortest Paths in DAGs, Longest Common Subsequence, 0/1 Knapsack, Sequence Alignment.
Assessment: Problem Sets (40%), Midterm Exams (30%), Final Exam (30%).`
  },
  {
    id: 'berkeley-cs162-os',
    title: 'UC Berkeley CS162: Operating Systems and Systems Programming',
    subject: 'Operating Systems',
    university: 'University of California, Berkeley',
    courseCode: 'CS162',
    level: 'Intermediate',
    topics: [
      'Threads and Concurrency, POSIX Threads API',
      'Synchronization Primitives: Locks, Semaphores, Condition Variables, Monitors',
      'Deadlock Prevention, Avoidance, and Banker\'s Algorithm',
      'CPU Scheduling: FCFS, Round Robin, Multilevel Feedback Queues (MLFQ)',
      'Virtual Memory: Address Translation, Paging, Page Tables, TLBs, Inverted Tables',
      'Page Replacement Policies: FIFO, LRU, Clock Algorithm, Working Set',
      'File Systems: Inodes, Directories, Fast File System (FFS), Journaling, Crash Consistency',
      'I/O and Storage: Disk Scheduling, SSDs, Flash Translation Layer, RAID Levels 0-5',
      'Networking and Distributed Systems Basics: Sockets, RPC, Two-Phase Commit'
    ],
    sampleText: `UC Berkeley CS162: Operating Systems and System Programming
Syllabus & Lecture Schedule:
Week 1-2: Course Introduction, Operating System Structures, System Calls, Fork/Exec/Wait process lifecycle.
Week 3-4: Concurrency and Synchronization. Race conditions, Critical Sections, Mutex locks, Semaphores, Mesa vs Hoare Monitors.
Week 5: Deadlock. Four necessary conditions, Banker's algorithm, Resource allocation graphs.
Week 6-7: CPU Scheduling & Dispatching. FIFO, Shortest Job First, Round Robin, Priority-based MLFQ scheduling.
Week 8-9: Address Translation and Virtual Memory. Base and Bounds, Segmentation, Page Tables, Multi-level Paging, TLB shootdowns.
Week 10-11: Caching and Page Replacement. Demand Paging, Belady's Anomaly, LRU, Clock approximation, Thrashing.
Week 12-13: File Systems & Storage. Disks, SSD flash architecture, FAT, Unix FFS with indirect blocks, Journaling and Log-Structured File Systems (LFS).
Week 14: Network Protocol Stack, Socket programming, Distributed Systems, Two-Phase Locking.`
  },
  {
    id: 'cmu-15445-dbms',
    title: 'CMU 15-445/645: Database Systems',
    subject: 'Database Management Systems',
    university: 'Carnegie Mellon University (CMU)',
    courseCode: '15-445/645',
    level: 'Intermediate',
    topics: [
      'Relational Model & Relational Algebra Operators',
      'SQL Query Syntax, Joins, Aggregations, Window Functions',
      'Disk Storage Architecture, Slotted Pages, Tuple Storage, Buffer Pool Management',
      'Hash Tables & Extendible Hashing',
      'Tree Indexes: B+ Trees, Node Splitting, Merging, Concurrency via Latching',
      'Sorting and Aggregations (External Merge Sort)',
      'Join Algorithms: Nested Loop, Block Nested Loop, Index Nested Loop, Hash Join, Sort-Merge Join',
      'Query Execution & Cost-Based Query Optimization',
      'Concurrency Control: ACID properties, Serializability, 2-Phase Locking (2PL), Deadlock Detection',
      'Database Recovery: Write-Ahead Logging (WAL), ARIES Recovery Algorithm'
    ],
    sampleText: `Carnegie Mellon University - 15-445/645 Database Systems
Course Description:
Design and implementation of relational database management systems. Students build a high-performance storage engine and query processor (BusTub) in C++.
Syllabus:
Module 1: Relational Model & Relational Algebra.
Module 2: Database Storage Architecture. File storage, Page layouts, Slotted Pages, Columnar Storage, Buffer Pool Manager, Clock / LRU-K eviction.
Module 3: Indexing. B+ Tree node structure, search, insert, delete, latch crabbing for concurrent access.
Module 4: Query Processing. Iterator/Volcano model, Vectorized execution, External Merge Sort.
Module 5: Join Algorithms. Nested loops, Hash Joins (Grace Hash Join), Sort-Merge Joins, Cost estimation.
Module 6: Query Optimization. Logical vs Physical plans, Heuristics, Dynamic Programming Join Ordering.
Module 7: Concurrency Control. ACID guarantees, Strict Two-Phase Locking (SS2PL), Timestamp Ordering, MVCC.
Module 8: Recovery. WAL, Steal/No-Force policy, Analysis, Redo, and Undo passes (ARIES).`
  },
  {
    id: 'stanford-cs144-networks',
    title: 'Stanford CS144: Introduction to Computer Networking',
    subject: 'Computer Networks',
    university: 'Stanford University',
    courseCode: 'CS144',
    level: 'Intermediate',
    topics: [
      'Packet Switching, Layering Architecture, End-to-End Principle',
      'Application Protocols: HTTP/1.1, HTTP/2, HTTP/3 (QUIC), DNS resolution',
      'Reliable Byte Stream: Framing, Sliding Window, Sequence Numbers, Retransmissions',
      'TCP Protocol: 3-Way Handshake, Connection Teardown, Flow Control, Congestion Control (Reno, Cubic, BBR)',
      'Network Layer: IP Routing, Longest Prefix Match, CIDR, Subnetting, ARP, ICMP',
      'Intra-domain Routing: Distance-Vector (Bellman-Ford), Link-State (Dijkstra), OSPF',
      'Inter-domain Routing: Border Gateway Protocol (BGP), AS Path, Policy Routing',
      'Link Layer & Local Area Networks: Ethernet, CSMA/CD, Switches, VLANs, Wi-Fi 802.11',
      'Network Security: TLS Cryptographic Handshake, Public Key Infrastructure, Certificates'
    ],
    sampleText: `Stanford University CS144: Introduction to Computer Networking
Syllabus & Course Structure:
Overview: Understanding how the Internet works from the application down to the physical wire.
Weeks 1-2: The Big Picture. Packets, delay, bandwidth-delay product, encapsulation, Layering vs End-to-End principle.
Weeks 3-4: The Application Layer and Reliable Transport. HTTP, DNS lookup hierarchy, Sockets API. Building a reliable byte stream from unreliable datagrams.
Weeks 5-6: TCP Implementation. Sliding window protocol, state machine (SYN, ESTABLISHED, FIN_WAIT), TCP Flow Control, Retransmission Timers (RTO).
Weeks 7-8: Congestion Control & Queueing. AIMD, Slow Start, Fast Retransmit/Recovery, Bufferbloat, TCP Cubic, BBR.
Weeks 9-10: The Network Layer and Internet Routing. IPv4/IPv6 packet formats, CIDR prefix matching, Dijkstra link-state routing, BGP autonomous system peering.
Weeks 11-12: Link Layer & Security. Ethernet frames, Learning bridges, ARP, CSMA/CA Wi-Fi, TLS session keys and encryption.`
  },
  {
    id: 'mit-6036-machine-learning',
    title: 'MIT 6.036: Introduction to Machine Learning',
    subject: 'Machine Learning',
    university: 'Massachusetts Institute of Technology (MIT)',
    courseCode: '6.036',
    level: 'Beginner',
    topics: [
      'Supervised Learning: Linear Classifiers, Perceptron Algorithm, Margin & Hyperplanes',
      'Loss Functions: Mean Squared Error, Hinge Loss, Cross-Entropy / NLL',
      'Gradient Descent, Stochastic Gradient Descent (SGD), Learning Rates, Momentum',
      'Feature Representation, Polynomial Features, Kernel Trick',
      'Neural Networks: Multi-Layer Perceptrons, Activation Functions (ReLU, Sigmoid), Backpropagation',
      'Regularization: L2 Ridge, L1 Lasso, Overfitting, Cross-Validation',
      'Convolutional Neural Networks (CNNs) for Image Recognition',
      'Recurrent Neural Networks (RNNs) & Sequence Processing',
      'Unsupervised Learning: K-Means Clustering, Principal Component Analysis (PCA)',
      'Reinforcement Learning: Markov Decision Processes (MDPs), Q-Learning'
    ],
    sampleText: `MIT 6.036: Introduction to Machine Learning
Course Syllabus:
Module 1: Classification & Linear Regression. The Perceptron Algorithm, linear separators, margins, loss minimization.
Module 2: Optimization. Gradient Descent, Batch vs Stochastic Gradient Descent, Step Size, Convergence.
Module 3: Non-linear Classifiers and Feature Maps. Radial basis features, polynomial transformations, support vector machines.
Module 4: Neural Networks. Architecture of MLPs, forward pass, computing gradients with backpropagation chain rule.
Module 5: Generalization and Regularization. Training vs validation loss, L1 and L2 weight decay, hyperparameter tuning.
Module 6: Deep Learning Architectures. Convolutional layers, pooling, filters, CNNs for computer vision. Sequence modeling with RNNs.
Module 7: Unsupervised Methods. K-Means clustering algorithm, dimensionality reduction with PCA and eigen-decomposition.
Module 8: Reinforcement Learning. State-action spaces, Bellman equation, Q-Learning update rule.`
  }
];
