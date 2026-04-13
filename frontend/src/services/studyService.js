const SIMULATED_DELAY = 2000;

export async function sendMessage(messages) {
  await new Promise(resolve => setTimeout(resolve, SIMULATED_DELAY));
  
  const lastUserMessage = messages.filter(m => m.role === 'user').pop()?.content || '';
  
  const aiResponse = generateAIResponse(lastUserMessage);
  
  return {
    id: Date.now().toString(),
    role: 'assistant',
    content: aiResponse,
    timestamp: new Date().toISOString()
  };
}

function generateAIResponse(userMessage) {
  const topic = userMessage.toLowerCase();
  
  if (topic.includes('hello') || topic.includes('hi') || topic.includes('hey')) {
    return `Hello! I'm StudyTrack, your AI-powered study assistant. 

I can help you learn any topic through:

📚 **Detailed Explanations** - In-depth explanations of any subject
✨ **Simplified Summaries** - Easy-to-understand summaries  
📝 **Quiz Practice** - Test your knowledge with interactive quizzes

**How to get started:**
1. Ask me about any topic you'd like to learn
2. Or upload a document and I'll help you understand it

What would you like to learn today?`;
  }
  
  if (topic.includes('how') && topic.includes('work')) {
    return `Here's how StudyTrack works:

**1. Ask a Question**
Type any topic you want to learn about - like "quantum mechanics" or "photosynthesis"

**2. Get Detailed Explanation**
I'll research and provide a comprehensive explanation of the topic

**3. Learn the Simple Way**
I create a simplified summary for easier understanding

**4. Test Yourself**
Take interactive quizzes to verify your understanding

**5. Upload Documents** (Coming Soon)
You can also upload study materials and I'll help analyze them!

You can try it now - just ask me about any topic!`;
  }
  
  if (topic.includes('photosynthesis')) {
    return `## Photosynthesis: The Miracle of Life

### What is Photosynthesis?
Photosynthesis is the process by which plants convert light energy into chemical energy. The word literally means "putting together with light."

### The Simple Equation:
\`CO₂ + H₂O + Light → Glucose + O₂\`

In words: Carbon dioxide + Water + Light energy → Sugar + Oxygen

### Key Steps:
1. **Light Absorption** - Chlorophyll in chloroplasts absorbs sunlight
2. **Water Splitting** - Water molecules are broken down
3. **Carbon Dioxide Conversion** - CO₂ is converted to glucose
4. **Oxygen Release** - Oxygen is released as a byproduct

### Why It Matters:
- Produces oxygen we breathe
- Creates food for all living things
- Stores energy from the sun
- Forms the base of most food chains

### Want to test your knowledge? I can generate a quiz for you!`;
  }
  
  if (topic.includes('python') || topic.includes('programming')) {
    return `## Python Programming

### What is Python?
Python is a high-level, interpreted programming language known for its readability and versatility. Created by Guido van Rossum in 1991.

### Why Learn Python?
- **Easy to Learn** - Simple syntax similar to English
- **Versatile** - Web, AI, Data Science, Automation
- **Large Community** - Extensive libraries and support
- **High Demand** - Popular in tech industry

### Basic Example:
\`\`\`python
# Hello World
print("Hello, World!")

# Variables
name = "Student"
print(f"Hello, {name}!")

# Function
def greet(person):
    return f"Welcome, {person}!"
\`\`\`

### Popular Frameworks:
- **Web**: Django, Flask, FastAPI
- **Data Science**: Pandas, NumPy
- **AI/ML**: TensorFlow, PyTorch, Scikit-learn

Would you like me to create a quiz on Python basics?`;
  }
  
  if (topic.includes('quiz') || topic.includes('test')) {
    return `## Python Basics Quiz

Here's a quick 3-question quiz to test your knowledge:

**Question 1:** What function is used to display output in Python?
- A) print()
- B) echo()
- C) display()
- D) show()

**Question 2:** Which operator is used for exponentiation?
- A) ^
- B) **
- C) *
- D) //

**Question 3:** What is the correct way to create a list in Python?
- A) list = {}
- B) list = ()
- C) list = []
- D) list = <>

---

Try answering! Let me know your responses and I'll check them.`;
  }
  
  return `## "${userMessage}"

That's a great topic! Let me explain this for you.

### Key Concepts:
I'll break down any complex topic into easy-to-understand sections.

### How StudyTrack Helps:
1. **Detailed Explanation** - Full deep-dive into the topic
2. **Simple Summary** - Key points in plain language
3. **Quiz Questions** - Test your understanding

### Examples of What You Can Ask:
- "Explain quantum mechanics"
- "How does the heart work?"
- "What is machine learning?"
- Or upload a document for me to analyze!

I'm here to help you learn. What would you like to explore?`;
}