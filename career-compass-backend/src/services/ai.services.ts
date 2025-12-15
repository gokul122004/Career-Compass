import natural from 'natural';
import { AI_ANALYSIS_CONFIG } from '../utils/constant';

export class AIService {
  private tokenizer = new natural.WordTokenizer();
  private tfidf = new natural.TfIdf();

  // Analyze resume compatibility with job description
  analyzeResumeCompatibility(resumeText: string, jobDescription: string, requiredSkills: string[] = []) {
    // Extract keywords from job description
    const jobKeywords = this.extractKeywords(jobDescription);
    const resumeKeywords = this.extractKeywords(resumeText);
    
    // Calculate keyword match score
    const keywordMatch = this.calculateKeywordMatch(jobKeywords, resumeKeywords);
    
    // Calculate skill match score
    const skillMatch = this.calculateSkillMatch(requiredSkills, resumeText);
    
    // Overall compatibility score
    const compatibilityScore = Math.round(
      (keywordMatch * AI_ANALYSIS_CONFIG.keywordWeight) +
      (skillMatch * AI_ANALYSIS_CONFIG.skillWeight) +
      (this.calculateExperienceScore(resumeText) * AI_ANALYSIS_CONFIG.experienceWeight)
    );

    // Find missing keywords
    const missingKeywords = jobKeywords.filter(keyword => 
      !resumeKeywords.includes(keyword.toLowerCase())
    );

    // Find missing skills
    const missingSkills = requiredSkills.filter(skill => 
      !resumeText.toLowerCase().includes(skill.toLowerCase())
    );

    return {
      compatibilityScore: Math.min(100, compatibilityScore),
      keywordMatch,
      skillMatch,
      keywords: resumeKeywords.slice(0, 10), // Top 10 keywords
      missingKeywords: missingKeywords.slice(0, 5), // Top 5 missing
      missingSkills,
      suggestions: this.generateSuggestions(missingKeywords, missingSkills)
    };
  }

  private extractKeywords(text: string): string[] {
    const tokens = this.tokenizer.tokenize(text.toLowerCase());
    const stopwords = natural.stopwords;
    
    return tokens
      .filter(token => token.length > 2 && !stopwords.includes(token))
      .filter((token, index, self) => self.indexOf(token) === index) // Remove duplicates
      .slice(0, 20); // Return top 20 keywords
  }

  private calculateKeywordMatch(jobKeywords: string[], resumeKeywords: string[]): number {
    if (jobKeywords.length === 0) return 100;
    
    const matched = jobKeywords.filter(keyword => 
      resumeKeywords.includes(keyword.toLowerCase())
    ).length;
    
    return (matched / jobKeywords.length) * 100;
  }

  private calculateSkillMatch(requiredSkills: string[], resumeText: string): number {
    if (requiredSkills.length === 0) return 100;
    
    const lowerResume = resumeText.toLowerCase();
    const matched = requiredSkills.filter(skill => 
      lowerResume.includes(skill.toLowerCase())
    ).length;
    
    return (matched / requiredSkills.length) * 100;
  }

  private calculateExperienceScore(resumeText: string): number {
    // Simple experience detection based on keywords
    const experienceKeywords = [
      'years', 'experience', 'experienced', 'senior', 'lead', 'manager',
      'director', 'head', 'chief', 'expert', 'specialist', 'professional'
    ];
    
    const lowerResume = resumeText.toLowerCase();
    const foundKeywords = experienceKeywords.filter(keyword => 
      lowerResume.includes(keyword)
    ).length;
    
    return Math.min(100, (foundKeywords / experienceKeywords.length) * 100 * 2);
  }

  private generateSuggestions(missingKeywords: string[], missingSkills: string[]): string[] {
    const suggestions: string[] = [];
    
    if (missingKeywords.length > 0) {
      suggestions.push(`Consider adding these keywords to your resume: ${missingKeywords.slice(0, 3).join(', ')}`);
    }
    
    if (missingSkills.length > 0) {
      suggestions.push(`Develop these skills: ${missingSkills.slice(0, 3).join(', ')}`);
    }
    
    if (suggestions.length === 0) {
      suggestions.push(
        'Your resume looks strong! Consider adding quantifiable achievements.',
        'Highlight specific projects and their impact using metrics.',
        'Tailor your resume for each job application by matching keywords.'
      );
    }
    
    return suggestions.slice(0, 3);
  }

  // Generate quiz questions based on skills
  generateQuizQuestions(skills: string[], difficulty: 'easy' | 'medium' | 'hard' = 'medium') {
    const questions: any[] = [];
    
    skills.forEach(skill => {
      questions.push({
        skill,
        question: `What is the main purpose of ${skill}?`,
        options: [
          'To improve performance',
          'To enhance security',
          'To simplify development',
          'All of the above'
        ],
        correctAnswer: 3,
        difficulty,
        explanation: `${skill} serves multiple purposes including performance, security, and development efficiency.`
      });
    });
    
    return questions;
  }
}

export default new AIService();