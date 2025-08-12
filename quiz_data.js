// Quiz Data Structure
const quizData = {
  fillInTheBlank: [
    {
      id: 1,
      question: "Evaluation done during design to check that product continues to meet users' needs is known as __________.",
      answer: "formative evaluation",
      type: "fill-in-the-blank"
    },
    {
      id: 2,
      question: "What does HCI stand for? __________",
      answer: "Human Computer Interaction",
      type: "fill-in-the-blank"
    },
    {
      id: 3,
      question: "What is defined as the hardware and software for inputting and outputting __________.",
      answer: "interface",
      type: "fill-in-the-blank"
    },
    {
      id: 4,
      question: "The two types of Interaction Models in HCI are __________.",
      answer: "Donald Norman's model and Abowd and Beale Framework",
      type: "fill-in-the-blank"
    },
    {
      id: 5,
      question: "The discipline concerned with the design, evaluation and implementation of interactive computing systems for human use and with the study of major phenomena surrounding them is known as __________.",
      answer: "Human Computer Interaction",
      type: "fill-in-the-blank"
    },
    {
      id: 6,
      question: "What are the components of HCI? __________.",
      answer: "Human, Computer, and Interaction",
      type: "fill-in-the-blank"
    },
    {
      id: 7,
      question: "What the user is doing when interacting with a system, examples include instructing, talking, browsing can be described as __________.",
      answer: "interaction types",
      type: "fill-in-the-blank"
    },
    {
      id: 8,
      question: "State two examples of user interfaces __________.",
      answer: "GUI and command line interface",
      type: "fill-in-the-blank"
    },
    {
      id: 9,
      question: "An interaction model is sometimes called a __________.",
      answer: "task model",
      type: "fill-in-the-blank"
    },
    {
      id: 10,
      question: "The representation of a person's thoughts on how something works is known as __________.",
      answer: "mental model",
      type: "fill-in-the-blank"
    },
    {
      id: 11,
      question: "The actual model that is given to the user through the interface of the product is known as __________.",
      answer: "conceptual model",
      type: "fill-in-the-blank"
    },
    {
      id: 12,
      question: "In Donald Norman's model, when the user's formulation of the tasks required to achieve a specific goal conflict with the tasks allowed by the system, this is known as __________.",
      answer: "gulf of execution",
      type: "fill-in-the-blank"
    },
    {
      id: 13,
      question: "An analogy, e.g. a picture, an icon, trash can, symbol or concept, that we use to make interaction simpler and more intuitive is known as __________.",
      answer: "metaphor",
      type: "fill-in-the-blank"
    },
    {
      id: 14,
      question: "The descriptions of what users do with systems and how they do it is termed __________ type.",
      answer: "task model",
      type: "fill-in-the-blank"
    },
    {
      id: 15,
      question: "The belief, logical construct, or unconfirmed fact refers to a(an) __________.",
      answer: "assumption",
      type: "fill-in-the-blank"
    },
    {
      id: 16,
      question: "The process of acquiring knowledge and understanding through thought, experience, and the senses is known as __________.",
      answer: "cognition",
      type: "fill-in-the-blank"
    },
    {
      id: 17,
      question: "__________ is a state of mind in which we perceive, act, and react to events around us effectively and effortlessly.",
      answer: "Experiential cognition",
      type: "fill-in-the-blank"
    },
    {
      id: 18,
      question: "__________ involves thinking, comparing, and decision-making, leading to new ideas and creativity.",
      answer: "Reflective cognition",
      type: "fill-in-the-blank"
    },
    {
      id: 19,
      question: "The three components of cognition are encoding, storage, and __________.",
      answer: "retrieval",
      type: "fill-in-the-blank"
    },
    {
      id: 20,
      question: "HTA stands for __________.",
      answer: "Hierarchical Task Analysis",
      type: "fill-in-the-blank"
    }
  ],
  
  matching: [
    {
      id: 21,
      question: "The extent to which the system provides the right service so that users can do what they need or want to do.",
      answer: "Have good utility",
      options: ["Physical factors", "Safe to use", "Have good utility", "Interaction Model", "Efficient to use", "Cognitive factors", "Easy to remember how to use", "Easy to learn", "Effective to use"],
      type: "matching"
    },
    {
      id: 22,
      question: "How easy a system is to remember how to use, once learned.",
      answer: "Easy to remember how to use",
      options: ["Physical factors", "Safe to use", "Have good utility", "Interaction Model", "Efficient to use", "Cognitive factors", "Easy to remember how to use", "Easy to learn", "Effective to use"],
      type: "matching"
    },
    {
      id: 23,
      question: "Protecting the user from dangerous conditions and undesirable situations",
      answer: "Safe to use",
      options: ["Physical factors", "Safe to use", "Have good utility", "Interaction Model", "Efficient to use", "Cognitive factors", "Easy to remember how to use", "Easy to learn", "Effective to use"],
      type: "matching"
    },
    {
      id: 24,
      question: "How good a system is at doing what it is supposed to do",
      answer: "Effective to use",
      options: ["Physical factors", "Safe to use", "Have good utility", "Interaction Model", "Efficient to use", "Cognitive factors", "Easy to remember how to use", "Easy to learn", "Effective to use"],
      type: "matching"
    },
    {
      id: 25,
      question: "How easy a system is to learn to use",
      answer: "Easy to learn",
      options: ["Physical factors", "Safe to use", "Have good utility", "Interaction Model", "Efficient to use", "Cognitive factors", "Easy to remember how to use", "Easy to learn", "Effective to use"],
      type: "matching"
    },
    {
      id: 26,
      question: "The way a system supports users in carrying out their tasks",
      answer: "Efficient to use",
      options: ["Physical factors", "Safe to use", "Have good utility", "Interaction Model", "Efficient to use", "Cognitive factors", "Easy to remember how to use", "Easy to learn", "Effective to use"],
      type: "matching"
    },
    {
      id: 27,
      question: "These are carriers for sending or receiving information, which consist of sensory modality (such as vision, hearing, speech) and response modality (such as eyes, ears, mouth)",
      answer: "Physical factors",
      options: ["Physical factors", "Safe to use", "Have good utility", "Interaction Model", "Efficient to use", "Cognitive factors", "Easy to remember how to use", "Easy to learn", "Effective to use"],
      type: "matching"
    },
    {
      id: 28,
      question: "This include user knowledge, psychological perception, and reasoning, which are represented by learning ability, mental smartness, response ability, and so on.",
      answer: "Cognitive factors",
      options: ["Physical factors", "Safe to use", "Have good utility", "Interaction Model", "Efficient to use", "Cognitive factors", "Easy to remember how to use", "Easy to learn", "Effective to use"],
      type: "matching"
    },
    {
      id: 29,
      question: "The description of how to represent an application to users is",
      answer: "Interaction Model",
      options: ["Physical factors", "Safe to use", "Have good utility", "Interaction Model", "Efficient to use", "Cognitive factors", "Easy to remember how to use", "Easy to learn", "Effective to use"],
      type: "matching"
    },
    {
      id: 30,
      question: "A limited representation of a design that allows users to interact with it and to explore its suitability.",
      answer: "Prototype",
      options: ["Usability", "User Experience", "Interaction Design", "Human-Computer Interaction", "Conceptual Model", "Mental Model", "Direct Manipulation", "Prototype", "Formative Evaluation", "Summative Evaluation"],
      type: "matching"
    }
  ],
  
  trueFalse: [
    {
      id: 31,
      question: "A key principle of interaction design is to involve users in the design process.",
      answer: true,
      type: "true-false"
    },
    {
      id: 32,
      question: "A user-centered approach to design focuses on the technology first, then the user.",
      answer: false,
      type: "true-false"
    },
    {
      id: 33,
      question: "Heuristic evaluation is a method of usability inspection where experts evaluate an interface against a set of usability principles.",
      answer: true,
      type: "true-false"
    },
    {
      id: 34,
      question: "The gulf of execution refers to the gap between the user's goal and the actions provided by the system to achieve that goal.",
      answer: true,
      type: "true-false"
    },
    {
      id: 35,
      question: "Prototyping is an expensive and time-consuming process that should only be done at the end of the design process.",
      answer: false,
      type: "true-false"
    }
  ],
  
  multipleChoice: [
    {
      id: 36,
      question: "Which of the following is NOT a goal of Interaction Design?",
      options: ["Develop usable products", "Involve users in the design process", "Minimize user feedback", "Optimize interactions users have with a product"],
      answer: "Minimize user feedback",
      type: "multiple-choice"
    },
    {
      id: 37,
      question: "What does 'usability' primarily mean in the context of Interaction Design?",
      options: ["Cost-effectiveness and marketability", "Easy to learn, effective to use, and enjoyable experience", "Advanced technical features", "Compatibility with all operating systems"],
      answer: "Easy to learn, effective to use, and enjoyable experience",
      type: "multiple-choice"
    },
    {
      id: 38,
      question: "Which of these is a disadvantage of working in multidisciplinary teams in ID business?",
      options: ["More creative designs", "Costly", "More ideas generated", "Better communication"],
      answer: "Costly",
      type: "multiple-choice"
    },
    {
      id: 39,
      question: "What is the definition of 'User Experience' according to Nielsen and Norman (2014)?",
      options: ["Only the visual design of a product", "The technical performance of a product", "All aspects of the end-user's interaction with the company, its services, and its products", "The marketing strategy of a product"],
      answer: "All aspects of the end-user's interaction with the company, its services, and its products",
      type: "multiple-choice"
    },
    {
      id: 40,
      question: "What are the core characteristics of the interaction design process?",
      options: ["Users should be involved, specific usability goals, and iteration", "Rapid development, minimal documentation, and expert-driven design", "Focus on aesthetics, single-pass design, and limited user testing", "High-fidelity prototyping, strict adherence to initial requirements, and no user involvement"],
      answer: "Users should be involved, specific usability goals, and iteration",
      type: "multiple-choice"
    },
    {
      id: 41,
      question: "Which of the following best describes 'Accessibility' in product design?",
      options: ["The degree to which a product is affordable", "The degree to which a product is usable and easily reached by as many people as possible", "The degree to which a product is visually appealing", "The degree to which a product is technologically advanced"],
      answer: "The degree to which a product is usable and easily reached by as many people as possible",
      type: "multiple-choice"
    },
    {
      id: 42,
      question: "Which of these is a consideration for accessible design related to motor/mobility?",
      options: ["Color blindness", "Total deafness", "Problems with the use of hands and arms", "Photosensitive epilepsy"],
      answer: "Problems with the use of hands and arms",
      type: "multiple-choice"
    },
    {
      id: 43,
      question: "What is the primary purpose of 'Feedback' in interface design?",
      options: ["To make the interface visually appealing", "To restrict users from performing certain actions", "To provide users with information about what has been completed or accomplished", "To increase the system's processing speed"],
      answer: "To provide users with information about what has been completed or accomplished",
      type: "multiple-choice"
    },
    {
      id: 44,
      question: "What are 'Constraints' in interaction design primarily used for?",
      options: ["To make the interface more complex", "To restrict users from performing certain actions on the interface", "To provide more options to the user", "To speed up user interaction"],
      answer: "To restrict users from performing certain actions on the interface",
      type: "multiple-choice"
    },
    {
      id: 45,
      question: "According to Norman, which of these is NOT a category of constraints?",
      options: ["Physical constraints", "Logical constraints", "Technical constraints", "Cultural constraints"],
      answer: "Technical constraints",
      type: "multiple-choice"
    },
    {
      id: 46,
      question: "What is the main benefit of consistent interfaces?",
      options: ["They are more aesthetically pleasing", "They are easier to learn and use", "They require less processing power", "They are more expensive to develop"],
      answer: "They are easier to learn and use",
      type: "multiple-choice"
    },
    {
      id: 47,
      question: "What is 'External consistency' in interface design?",
      options: ["Designing operations to behave the same within an application", "Designing operations, interfaces, etc., to be the same across applications and devices", "Designing interfaces to be consistent with user's mental models", "Designing interfaces that are consistent with cultural norms"],
      answer: "Designing operations, interfaces, etc., to be the same across applications and devices",
      type: "multiple-choice"
    },
    {
      id: 48,
      question: "What are 'Design principles' in Interaction Design?",
      options: ["Specific rules that must be followed in all designs", "Generalizable abstractions for thinking about different aspects of design", "Guidelines for marketing interactive products", "Technical specifications for hardware development"],
      answer: "Generalizable abstractions for thinking about different aspects of design",
      type: "multiple-choice"
    },
    {
      id: 49,
      question: "What is 'Visibility' concerned with in interface design?",
      options: ["Making the interface aesthetically pleasing", "Making relevant parts of the design clear and tasks easy to see and find", "Hiding complex functionalities from the user", "Ensuring the product is visible in the market"],
      answer: "Making relevant parts of the design clear and tasks easy to see and find",
      type: "multiple-choice"
    },
    {
      id: 50,
      question: "What is the primary goal of 'Evaluation' in the design process?",
      options: ["To increase development costs", "To assess the success of a project in meeting its goals and to reflect on the lessons learned", "To delay product release", "To complicate the design process"],
      answer: "To assess the success of a project in meeting its goals and to reflect on the lessons learned",
      type: "multiple-choice"
    },
    {
      id: 51,
      question: "What is 'Formative Evaluation' primarily used for?",
      options: ["Assessing the quality of a finished product", "Checking that the product meets user needs during development", "Marketing the product to potential users", "Comparing the product with competitors"],
      answer: "Checking that the product meets user needs during development",
      type: "multiple-choice"
    },
    {
      id: 52,
      question: "What is 'Summative Evaluation' primarily used for?",
      options: ["Identifying problems early in the design process", "Assessing the quality of a finished product", "Gathering user requirements", "Iterating on design solutions"],
      answer: "Assessing the quality of a finished product",
      type: "multiple-choice"
    },
    {
      id: 53,
      question: "Which of the following is NOT a reason to evaluate a product?",
      options: ["To check that users can use the product and like it", "To determine the relevance and fulfillment of objectives", "To increase the time to market", "To fix problems before the product is shipped"],
      answer: "To increase the time to market",
      type: "multiple-choice"
    },
    {
      id: 54,
      question: "When should evaluation be conducted in the design process?",
      options: ["Only at the very end of the project", "Only at the beginning to gather requirements", "Throughout design, from first descriptions to the final product", "Only when major bugs are found"],
      answer: "Throughout design, from first descriptions to the final product",
      type: "multiple-choice"
    },
    {
      id: 55,
      question: "Which evaluation technique involves an expert 'walking through' a design to identify potential problems using psychological principles?",
      options: ["Heuristic Evaluation", "Cognitive Walkthrough", "Field Study", "Interview"],
      answer: "Cognitive Walkthrough",
      type: "multiple-choice"
    },
    {
      id: 56,
      question: "What is the main idea behind 'Heuristic Evaluation'?",
      options: ["Users test the system in a natural setting", "Experts examine the design against usability criteria", "Data is collected through questionnaires", "Physiological measurements are taken"],
      answer: "Experts examine the design against usability criteria",
      type: "multiple-choice"
    },
    {
      id: 57,
      question: "What is 'Quick and Dirty' evaluation?",
      options: ["A formal, highly structured evaluation method", "Informally getting feedback from users or consultants for fast input to design", "A method used only for finished products", "A technique that requires extensive documentation"],
      answer: "Informally getting feedback from users or consultants for fast input to design",
      type: "multiple-choice"
    },
    {
      id: 58,
      question: "What is a disadvantage of 'Laboratory studies' in evaluation?",
      options: ["Specialist equipment is unavailable", "Lack of context", "Interrupted environment", "Difficult to control variables"],
      answer: "Lack of context",
      type: "multiple-choice"
    },
    {
      id: 59,
      question: "What is the primary aim of 'Field Studies' in product design?",
      options: ["To test the system in a controlled environment", "To understand what users do naturally and how technology impacts them", "To gather quantitative data on user performance", "To compare different design alternatives"],
      answer: "To understand what users do naturally and how technology impacts them",
      type: "multiple-choice"
    },
    {
      id: 60,
      question: "In 'Think Aloud' method, what is the user asked to do?",
      options: ["Perform the task silently", "Describe what they are doing and why, and what they think is happening", "Fill out a questionnaire after the task", "Interact with the system as quickly as possible"],
      answer: "Describe what they are doing and why, and what they think is happening",
      type: "multiple-choice"
    },
    {
      id: 61,
      question: "What is a key advantage of 'Cooperative Evaluation'?",
      options: ["It is less constrained and easier to use, and the user is encouraged to criticize the system", "It provides highly objective data", "It eliminates the need for an evaluator", "It is suitable for long-running processes"],
      answer: "It is less constrained and easier to use, and the user is encouraged to criticize the system",
      type: "multiple-choice"
    },
    {
      id: 62,
      question: "Which of the following is a disadvantage of 'Protocol Analysis' using video?",
      options: ["It is cheap and easy to set up", "It is difficult to match with other protocols", "It needs special equipment and can be obtrusive", "It provides limited insights"],
      answer: "It needs special equipment and can be obtrusive",
      type: "multiple-choice"
    },
    {
      id: 63,
      question: "What is the primary difference between 'Interviews' and 'Questionnaires' as query techniques?",
      options: ["Interviews are always formal, while questionnaires are informal", "Interviews allow for more in-depth exploration, while questionnaires are better for large groups and rigorous analysis", "Interviews are quantitative, while questionnaires are qualitative", "Interviews are time-consuming, while questionnaires are quick to analyze"],
      answer: "Interviews allow for more in-depth exploration, while questionnaires are better for large groups and rigorous analysis",
      type: "multiple-choice"
    },
    {
      id: 64,
      question: "What does 'Eye tracking' primarily measure in usability evaluation?",
      options: ["User's emotional response", "The amount of cognitive processing a display requires", "User's typing speed", "User's satisfaction with the interface"],
      answer: "The amount of cognitive processing a display requires",
      type: "multiple-choice"
    },
    {
      id: 65,
      question: "What is a key feature of 'Predictive Evaluation'?",
      options: ["It requires typical users to be present", "Experts apply their knowledge to predict usability problems without users present", "It involves physiological measurements", "It is a time-consuming and expensive method"],
      answer: "Experts apply their knowledge to predict usability problems without users present",
      type: "multiple-choice"
    },
    {
      id: 66,
      question: "What is the ISO definition of Usability?",
      options: ["The extent to which a product is aesthetically pleasing.", "The extent to which a product can be used by specified users to achieve specified goals with effectiveness, efficiency and satisfaction in a specified context of use.", "The extent to which a product is technologically advanced.", "The extent to which a product is cost-effective."],
      answer: "The extent to which a product can be used by specified users to achieve specified goals with effectiveness, efficiency and satisfaction in a specified context of use.",
      type: "multiple-choice"
    },
    {
      id: 67,
      question: "What are the three types of usability evaluation methods?",
      options: ["Testing, Inspection, and Inquiry", "Interview, Survey, and Observation", "Heuristic, Cognitive, and Predictive", "Formal, Informal, and Experimental"],
      answer: "Testing, Inspection, and Inquiry",
      type: "multiple-choice"
    },
    {
      id: 68,
      question: "Which of the following is NOT a step in the 5-step process for Usability Testing?",
      options: ["Plan & Prep", "Select Participants", "Market the product", "Analyze Results"],
      answer: "Market the product",
      type: "multiple-choice"
    },
    {
      id: 69,
      question: "What is the main difference between 'Formal' and 'Informal' usability testing?",
      options: ["Formal testing is always done in a lab, informal is not.", "Formal testing uses expensive equipment, informal uses simple tools.", "Formal testing involves psychologists, informal does not.", "All of the above."],
      answer: "All of the above.",
      type: "multiple-choice"
    },
    {
      id: 70,
      question: "What is the purpose of a 'Task List' in usability testing?",
      options: ["To list all possible functionalities of the system.", "To create a list of tasks a typical user should be able to complete.", "To document all errors found during testing.", "To provide instructions to the evaluator."],
      answer: "To create a list of tasks a typical user should be able to complete.",
      type: "multiple-choice"
    },
    {
      id: 71,
      question: "What is the primary purpose of 'Interaction Model' in HCI?",
      options: ["To describe the hardware components of a system.", "To describe how to represent an application to users.", "To define the programming language used.", "To manage user authentication."],
      answer: "To describe how to represent an application to users.",
      type: "multiple-choice"
    },
    {
      id: 72,
      question: "What are the two main types of Interaction Models discussed?",
      options: ["Waterfall Model and Agile Model", "Donald Norman's Model of interaction and Abowd and Beale Framework", "User-Centered Design and System-Centered Design", "High-fidelity and Low-fidelity models"],
      answer: "Donald Norman's Model of interaction and Abowd and Beale Framework",
      type: "multiple-choice"
    },
    {
      id: 73,
      question: "What is the 'Gulf of Execution' in Norman's model?",
      options: ["When the user's formulation of tasks conflicts with tasks allowed by the system.", "When the system's output is difficult to interpret.", "When the user makes a mistake in inputting data.", "When the system crashes during execution."],
      answer: "When the user's formulation of tasks conflicts with tasks allowed by the system.",
      type: "multiple-choice"
    },
    {
      id: 74,
      question: "What is the 'Gulf of Evaluation' in Norman's model?",
      options: ["When the user's actions are not executed by the system.", "When the system's feedback is unclear or difficult for the user to interpret.", "When the user has too many options to choose from.", "When the system requires too much cognitive effort."],
      answer: "When the system's feedback is unclear or difficult for the user to interpret.",
      type: "multiple-choice"
    },
    {
      id: 75,
      question: "What are the four major components of interaction in the Abowd and Beale Framework?",
      options: ["Hardware, Software, Network, User", "User, System, Input, Output", "Design, Development, Testing, Deployment", "Goals, Tasks, Actions, Feedback"],
      answer: "User, System, Input, Output",
      type: "multiple-choice"
    },
    {
      id: 76,
      question: "What is 'Articulation' in the Abowd and Beale Framework?",
      options: ["The system presenting results in the output language.", "The user formulating the task in the input language.", "The interface translating input to the system.", "The user translating output into personal understanding."],
      answer: "The user formulating the task in the input language.",
      type: "multiple-choice"
    },
    {
      id: 77,
      question: "What is 'Observation' in the Abowd and Beale Framework?",
      options: ["The system transforming itself into a new state.", "The interface translating input to the system.", "The user translating the output language into personal understanding.", "The user formulating the task in the input language."],
      answer: "The user translating the output language into personal understanding.",
      type: "multiple-choice"
    },
    {
      id: 78,
      question: "What is the primary benefit of Interaction Models?",
      options: ["To complicate the design process.", "To understand where things go wrong in designs and identify root causes of communication failures.", "To reduce the number of features in a system.", "To automate the entire design process."],
      answer: "To understand where things go wrong in designs and identify root causes of communication failures.",
      type: "multiple-choice"
    },
    {
      id: 79,
      question: "What is the purpose of 'Conceptual Design' in the design process?",
      options: ["To finalize the visual layout of the product.", "To transform user requirements into a conceptual model.", "To write the code for the system.", "To conduct user testing."],
      answer: "To transform user requirements into a conceptual model.",
      type: "multiple-choice"
    },
    {
      id: 80,
      question: "What is a 'Conceptual Model'?",
      options: ["A detailed technical specification of a system.", "A description of the proposed system in terms of integrated ideas about what it should do, behave, and look like.", "A user's personal understanding of how a system works.", "A marketing plan for a new product."],
      answer: "A description of the proposed system in terms of integrated ideas about what it should do, behave, and look like.",
      type: "multiple-choice"
    },
    {
      id: 81,
      question: "What is the difference between a 'Conceptual Model' and a 'Mental Model'?",
      options: ["They are the same thing.", "Conceptual model is the actual model given to the user through the interface, while mental model is a person's thoughts on how something works.", "Mental models are created by designers, conceptual models by users.", "Conceptual models are always accurate, mental models are not."],
      answer: "Conceptual model is the actual model given to the user through the interface, while mental model is a person's thoughts on how something works.",
      type: "multiple-choice"
    },
    {
      id: 82,
      question: "What is the benefit of using 'Interface Metaphors'?",
      options: ["They make learning new systems harder.", "They help users understand the underlying conceptual model and make systems easier to learn.", "They limit designers' creativity.", "They always break conventional rules."],
      answer: "They help users understand the underlying conceptual model and make systems easier to learn.",
      type: "multiple-choice"
    },
    {
      id: 83,
      question: "What is a potential problem with 'Interface Metaphors'?",
      options: ["They always make systems easier to use.", "They can constrain designers and force users to understand the system only in terms of the metaphor.", "They always lead to innovative designs.", "They are only useful for expert users."],
      answer: "They can constrain designers and force users to understand the system only in terms of the metaphor.",
      type: "multiple-choice"
    },
    {
      id: 84,
      question: "Which of the following is an example of an 'Instructing' interaction type?",
      options: ["Having a conversation with a chatbot.", "Dragging and dropping files on a desktop.", "Telling a system to print a file.", "Browsing a website."],
      answer: "Telling a system to print a file.",
      type: "multiple-choice"
    },
    {
      id: 85,
      question: "What is 'Direct Manipulation' (DM) characterized by?",
      options: ["Complex syntax commands.", "Continuous representation of objects and actions of interest, and rapid reversible actions with immediate feedback.", "Limited user control.", "Delayed feedback."],
      answer: "Continuous representation of objects and actions of interest, and rapid reversible actions with immediate feedback.",
      type: "multiple-choice"
    },
    {
      id: 86,
      question: "What is a disadvantage of 'Direct Manipulation' interfaces?",
      options: ["They are always enjoyable to use.", "Not all tasks can be described by objects, and some tasks are better achieved through delegating.", "Novices cannot learn them quickly.", "They always require less screen space."],
      answer: "Not all tasks can be described by objects, and some tasks are better achieved through delegating.",
      type: "multiple-choice"
    },
    {
      id: 87,
      question: "What is the primary purpose of 'Prototyping' in the design process?",
      options: ["To create the final product directly.", "To produce a limited version of the product to answer specific questions about the design.", "To market the product to investors.", "To gather user requirements without any design."],
      answer: "To produce a limited version of the product to answer specific questions about the design.",
      type: "multiple-choice"
    },
    {
      id: 88,
      question: "What is 'Low-fidelity Prototyping' characterized by?",
      options: ["Using materials that are exactly like the final product.", "Looking very much like the final product.", "Using a medium unlike the final medium (e.g., paper, cardboard) and having limited functionality.", "Being expensive and time-consuming."],
      answer: "Using a medium unlike the final medium (e.g., paper, cardboard) and having limited functionality.",
      type: "multiple-choice"
    },
    {
      id: 89,
      question: "What is a 'Throwaway Prototyping' approach?",
      options: ["The prototype evolves into the final product.", "The prototype is used as a stepping stone to the final design and then discarded.", "The prototype is used for marketing purposes only.", "The prototype is a fully functional system."],
      answer: "The prototype is used as a stepping stone to the final design and then discarded.",
      type: "multiple-choice"
    },
    {
      id: 90,
      question: "What is 'Task Analysis' primarily used for?",
      options: ["To develop the final software code.", "To break a large and complex task into smaller and easier sub-tasks.", "To design the user interface layout.", "To test the system's performance."],
      answer: "To break a large and complex task into smaller and easier sub-tasks.",
      type: "multiple-choice"
    },
    {
      id: 91,
      question: "What is the difference between a 'Goal' and a 'Task' in Task Analysis?",
      options: ["They are interchangeable terms.", "A goal is what a human wants to accomplish, and a task is the activities required to achieve it.", "A task is the desired outcome, and a goal is the steps to get there.", "Goals are always physical actions, tasks are always logical."],
      answer: "A goal is what a human wants to accomplish, and a task is the activities required to achieve it.",
      type: "multiple-choice"
    },
    {
      id: 92,
      question: "What is 'Hierarchical Task Analysis (HTA)'?",
      options: ["A method for designing user interfaces.", "A technique that uses text and diagrams to show task hierarchy and plans to describe order.", "A tool for evaluating system performance.", "A way to gather user feedback through interviews."],
      answer: "A technique that uses text and diagrams to show task hierarchy and plans to describe order.",
      type: "multiple-choice"
    },
    {
      id: 93,
      question: "What is the purpose of 'Plans' in HTA?",
      options: ["To describe the individual actions within a subtask.", "To denote the order of subtasks.", "To define the goals of the system.", "To identify potential errors."],
      answer: "To denote the order of subtasks.",
      type: "multiple-choice"
    },
    {
      id: 94,
      question: "What is the main difference between 'Task Analysis' and 'Task Modeling'?",
      options: ["Task analysis identifies relevant tasks, while task modeling builds a model describing relationships among tasks.", "Task modeling is done before task analysis.", "Task analysis is only for existing systems, task modeling for new ones.", "They are the same process."],
      answer: "Task analysis identifies relevant tasks, while task modeling builds a model describing relationships among tasks.",
      type: "multiple-choice"
    },
    {
      id: 95,
      question: "What is the primary benefit of 'Task Models'?",
      options: ["To complicate the understanding of user intentions.", "To capture user intentions and describe activities to reach goals, improving traditional software engineering approaches.", "To limit interdisciplinary discussions.", "To reduce the need for user involvement."],
      answer: "To capture user intentions and describe activities to reach goals, improving traditional software engineering approaches.",
      type: "multiple-choice"
    },
    {
      id: 96,
      question: "Which of the following is NOT a component of HCI?",
      options: ["Human", "Computer", "Interaction", "Environment (as a separate component)"],
      answer: "Environment (as a separate component)",
      type: "multiple-choice"
    },
    {
      id: 97,
      question: "What is the main aim of HCI?",
      options: ["To produce complex and challenging systems.", "To produce Usable and Good User Experience.", "To automate all human tasks.", "To develop hardware only."],
      answer: "To produce Usable and Good User Experience.",
      type: "multiple-choice"
    },
    {
      id: 98,
      question: "Which of these is a 'Usability Goal'?",
      options: ["Emotionally fulfilling", "Motivating", "Easy to learn", "Provocative"],
      answer: "Easy to learn",
      type: "multiple-choice"
    },
    {
      id: 99,
      question: "Which of these is a 'User Experience Goal'?",
      options: ["Efficient to use", "Safe to use", "Enjoyable", "Easy to remember how to use"],
      answer: "Enjoyable",
      type: "multiple-choice"
    },
    {
      id: 100,
      question: "What is a consequence of bad interface design?",
      options: ["Increased user satisfaction", "Reduced development costs", "Frustration, wasted time, wasted money, and errors", "Improved productivity"],
      answer: "Frustration, wasted time, wasted money, and errors",
      type: "multiple-choice"
    },
    {
      id: 101,
      question: "What are 'Physical factors' in the context of the Human component of HCI?",
      options: ["User knowledge and reasoning.", "Sensory modality (vision, hearing, speech) and response modality (eyes, ears, mouth).", "Learning ability and mental smartness.", "Personality and experience."],
      answer: "Sensory modality (vision, hearing, speech) and response modality (eyes, ears, mouth).",
      type: "multiple-choice"
    },
    {
      id: 102,
      question: "What are 'Cognitive factors' in the context of the Human component of HCI?",
      options: ["Vision and hearing.", "User knowledge, psychological perception, and reasoning.", "Speech velocity.", "Physical strength."],
      answer: "User knowledge, psychological perception, and reasoning.",
      type: "multiple-choice"
    },
    {
      id: 103,
      question: "What does 'Interaction' mean in HCI?",
      options: ["Only direct communication between users and systems.", "Any direct or indirect communication between users and systems.", "Only system-to-system communication.", "Only user-to-user communication."],
      answer: "Any direct or indirect communication between users and systems.",
      type: "multiple-choice"
    },
    {
      id: 104,
      question: "What is the 'Technical environment' in the context of use for HCI?",
      options: ["The physical location where the system is used.", "Equipment and applications, including hardware, software, and information.", "The social and cultural norms.", "The organizational structure."],
      answer: "Equipment and applications, including hardware, software, and information.",
      type: "multiple-choice"
    },
    {
      id: 105,
      question: "What is the 'Development process' in the scope of HCI?",
      options: ["Only the coding phase.", "Requirement gathering, design, development, implementation, and evaluation of a product.", "Only user testing.", "Only marketing and sales."],
      answer: "Requirement gathering, design, development, implementation, and evaluation of a product.",
      type: "multiple-choice"
    },
    {
      id: 106,
      question: "Why is HCI considered 'Interdisciplinary'?",
      options: ["It only draws from computer science.", "It only draws from psychology.", "It draws from many disciplines to design interactive systems.", "It is a standalone field with no external influences."],
      answer: "It draws from many disciplines to design interactive systems.",
      type: "multiple-choice"
    },
    {
      id: 107,
      question: "What is the benefit of 'Usable Web sites' in terms of 'Conversion rate'?",
      options: ["It decreases conversion rate.", "Ease of use is the most important driver of high conversion rates.", "It has no impact on conversion rate.", "It only impacts website aesthetics."],
      answer: "Ease of use is the most important driver of high conversion rates.",
      type: "multiple-choice"
    },
    {
      id: 108,
      question: "How can usable web sites reduce 'development and maintenance costs'?",
      options: ["By implementing all possible features.", "By learning about users first, avoiding unwanted features and high costs of late changes.", "By avoiding user testing.", "By using complex coding languages."],
      answer: "By learning about users first, avoiding unwanted features and high costs of late changes.",
      type: "multiple-choice"
    },
    {
      id: 109,
      question: "What does 'Productivity' mean for a company intranet in terms of usable web sites?",
      options: ["Employees spend more time on the intranet.", "Employees become more efficient.", "The intranet has more features.", "The intranet is visually appealing."],
      answer: "Employees become more efficient.",
      type: "multiple-choice"
    },
    {
      id: 110,
      question: "How can usable web sites 'lower support costs'?",
      options: ["By increasing calls to customer support.", "By reducing calls to customer support.", "By making customer support more expensive.", "By eliminating customer support entirely."],
      answer: "By reducing calls to customer support.",
      type: "multiple-choice"
    },
    {
      id: 111,
      question: "What is 'Cognition' in the context of HCI?",
      options: ["The physical components of a computer.", "The mental process of acquiring knowledge and understanding through thought, experience, and the senses.", "The interaction between human and computer.", "The visual design of an interface."],
      answer: "The mental process of acquiring knowledge and understanding through thought, experience, and the senses.",
      type: "multiple-choice"
    },
    {
      id: 112,
      question: "Which of the following is an example of 'Experiential/Non-reflective cognition'?",
      options: ["Designing a new product.", "Writing a book.", "Driving a car.", "Solving a complex mathematical problem."],
      answer: "Driving a car.",
      type: "multiple-choice"
    },
    {
      id: 113,
      question: "Which of the following is an example of 'Reflective cognition'?",
      options: ["Playing a video game.", "Reading a book for pleasure.", "Learning a new skill.", "Having a casual conversation."],
      answer: "Learning a new skill.",
      type: "multiple-choice"
    },
    {
      id: 114,
      question: "What is 'Attention' in cognitive processes?",
      options: ["The process of storing information in memory.", "Selecting things to concentrate on from the mass of stimuli around us.", "The ability to recall information quickly.", "The process of transforming experiences into information."],
      answer: "Selecting things to concentrate on from the mass of stimuli around us.",
      type: "multiple-choice"
    },
    {
      id: 115,
      question: "What is 'Perception' in cognitive processes?",
      options: ["How information is stored in memory.", "How information is acquired from the world and transformed into experiences.", "The process of decision-making.", "The ability to solve problems."],
      answer: "How information is acquired from the world and transformed into experiences.",
      type: "multiple-choice"
    },
    {
      id: 116,
      question: "What is the primary implication of 'Memory' for interface design?",
      options: ["Users remember everything they see.", "We recognize things much better than being able to recall things, so interfaces should support recognition.", "Context is irrelevant for memory.", "Users have unlimited memory capacity."],
      answer: "We recognize things much better than being able to recall things, so interfaces should support recognition.",
      type: "multiple-choice"
    },
    {
      id: 117,
      question: "What is a 'Model' in HCI design?",
      options: ["A detailed technical blueprint for software development.", "A physical, mathematical, or logical representation of a system, entity, phenomenon, or process used to guide interface creation.", "A marketing strategy for a new product.", "A set of programming instructions."],
      answer: "A physical, mathematical, or logical representation of a system, entity, phenomenon, or process used to guide interface creation.",
      type: "multiple-choice"
    },
    {
      id: 118,
      question: "What is the purpose of 'Cognitive models' in HCI?",
      options: ["To replace human users in testing.", "To approximate cognitive processes in humans for comprehension and prediction, modeling aspects of user understanding, knowledge, intentions, and processing.", "To generate random user behaviors.", "To automate the design of user interfaces."],
      answer: "To approximate cognitive processes in humans for comprehension and prediction, modeling aspects of user understanding, knowledge, intentions, and processing.",
      type: "multiple-choice"
    },
    {
      id: 119,
      question: "What is the difference between 'Competence models' and 'Performance models' in cognitive modeling?",
      options: ["Competence models focus on routine behavior, while performance models represent expected behavior.", "Competence models represent expected behavior, while performance models focus on routine behavior and provide analytical power.", "Competence models are for experts, performance models for novices.", "They are the same."],
      answer: "Competence models represent expected behavior, while performance models focus on routine behavior and provide analytical power.",
      type: "multiple-choice"
    },
    {
      id: 120,
      question: "What is 'Granularity' in goal hierarchies?",
      options: ["The number of errors a user makes.", "The level of detail in breaking down goals and tasks.", "The speed at which a user completes a task.", "The number of users involved in a study."],
      answer: "The level of detail in breaking down goals and tasks.",
      type: "multiple-choice"
    }
  ]
};

// Shuffle function to randomize questions
function shuffleArray(array) {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

// Create shuffled quiz with all questions
function createShuffledQuiz() {
  const allQuestions = [
    ...quizData.fillInTheBlank,
    ...quizData.matching,
    ...quizData.trueFalse,
    ...quizData.multipleChoice
  ];
  
  return shuffleArray(allQuestions);
}

// Export for use in HTML
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { quizData, createShuffledQuiz };
}

