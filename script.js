// script.js - Core logic for the AI CV Screening Agent

// 1. Predefined skill list for the Extraction Agent
const SKILL_DATABASE = [
  "python", "javascript", "react", "node.js", "sql", "html", "css", "java", "c++", "c#",
  "swift", "kotlin", "typescript", "angular", "vue.js", "next.js", "git", "docker", 
  "kubernetes", "aws", "azure", "google cloud", "mongodb", "postgresql", "mysql", 
  "redis", "rest api", "graphql", "agile", "scrum", "project management", "communication", 
  "teamwork", "leadership", "problem solving", "analytics", "seo", "ui/ux", "figma", 
  "adobe photoshop", "machine learning", "data science", "nlp", "tensorflow", "pytorch", 
  "tableau", "power bi", "excel", "django", "flask", "spring boot", "php", "laravel", 
  "ruby", "rails", "go", "rust", "flutter", "react native", "linux", "bash", "jenkins", 
  "terraform", "ansible", "security", "cloud computing", "saas", "customer success"
];

// Helper to clean and extract words from text
function getWords(text) {
  return text.toLowerCase().match(/\b\w+[\.\#]?\w*\b/g) || [];
}

// 2. Skill Extraction Agent
function extractSkills(text) {
  const words = getWords(text);
  const foundSkills = new Set();
  
  SKILL_DATABASE.forEach(skill => {
    if (text.toLowerCase().includes(skill.toLowerCase())) {
      foundSkills.add(skill);
    }
  });
  
  return Array.from(foundSkills);
}

// 3. Matching Agent
function matchSkills(cvSkills, jobSkills) {
  const matching = cvSkills.filter(skill => jobSkills.includes(skill));
  const missing = jobSkills.filter(skill => !cvSkills.includes(skill));
  
  return { matching, missing };
}

// 4. Scoring Agent
function calculateScore(matchingCount, totalJobSkills) {
  if (totalJobSkills === 0) return 0;
  return Math.round((matchingCount / totalJobSkills) * 100);
}

// 5. Decision Agent
function classifyCandidate(score) {
  if (score >= 70) return { label: "Strong Fit", class: "strong" };
  if (score >= 40) return { label: "Moderate Fit", class: "moderate" };
  return { label: "Weak Fit", class: "weak" };
}

// 6. Interview Question Agent
function generateQuestions(matching, missing) {
  const questions = [];
  
  if (matching.length > 0) {
    questions.push(`Can you provide a specific example of a complex project where you successfully implemented ${matching[0]}?`);
    if (matching.length > 1) {
      questions.push(`How have you leveraged your experience in ${matching[1]} to overcome technical challenges in the past?`);
    }
  }
  
  if (missing.length > 0) {
    questions.push(`The role requires proficiency in ${missing[0]}. How would you approach quickly getting up to speed with this technology?`);
  } else {
    questions.push("Based on your strong match, what unique value do you believe you can bring to this specific team?");
  }
  
  return questions.slice(0, 3);
}

// Main Execution Flow
document.getElementById('analyzeBtn').addEventListener('click', () => {
  const cvText = document.getElementById('cvInput').value.trim();
  const jobText = document.getElementById('jobInput').value.trim();
  
  if (!cvText || !jobText) {
    alert("Please provide both a CV and a Job Description.");
    return;
  }
  
  // Run Agents
  const cvSkills = extractSkills(cvText);
  const jobSkills = extractSkills(jobText);
  
  const { matching, missing } = matchSkills(cvSkills, jobSkills);
  const score = calculateScore(matching.length, jobSkills.length);
  const decision = classifyCandidate(score);
  const questions = generateQuestions(matching, missing);
  
  // Update UI
  updateUI(score, decision, matching, missing, questions);
});

function updateUI(score, decision, matching, missing, questions) {
  const resultSection = document.getElementById('resultSection');
  resultSection.classList.remove('hidden');
  
  // Score
  const scoreBadge = document.getElementById('scoreBadge');
  scoreBadge.textContent = `${score}%`;
  
  // Classification
  const fitBadge = document.getElementById('fitBadge');
  fitBadge.textContent = decision.label;
  fitBadge.className = `badge classification ${decision.class}`;
  
  // Matching Skills
  const matchingList = document.getElementById('matchingSkills');
  matchingList.innerHTML = matching.map(s => `<li>${s}</li>`).join('');
  if (matching.length === 0) matchingList.innerHTML = "<li>No specific skills matched.</li>";
  
  // Missing Skills
  const missingList = document.getElementById('missingSkills');
  missingList.innerHTML = missing.map(s => `<li>${s}</li>`).join('');
  if (missing.length === 0) missingList.innerHTML = "<li>No missing skills identified!</li>";
  
  // Interview Questions
  const questionList = document.getElementById('interviewQuestions');
  questionList.innerHTML = questions.map(q => `<li>${q}</li>`).join('');
  
  // Scroll to results
  resultSection.scrollIntoView({ behavior: 'smooth' });
}
