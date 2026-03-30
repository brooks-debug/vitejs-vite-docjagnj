import React, { useState, useEffect } from 'react';

// ==========================================
// 🎓 TEACHER SETTINGS
// ==========================================
const TEST_LEVEL = 'Upper-intermediate'; 
const TEST_UNIT = '1'; 
const GOOGLE_WEBHOOK_URL = 'https://script.google.com/macros/s/AKfycbwcWwsVVKGA8m8yRP8HKfVFTjMRwl65Q0864wD0ViGKmxosQUT0iyPHMTnsbQO_hohg/exec';
// ==========================================

const IconBookOpen = ({ className }) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>;
const IconCheckCircle = ({ className }) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>;
const IconXCircle = ({ className }) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>;
const IconRotateCcw = ({ className }) => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>;

const testData = {
  sections: [
    {
      id: "grammar",
      title: "Grammar",
      instructions: "Tick (✓) A, B, or C to complete the sentences.",
      questions: [
        { id: "g1", text: "1. Does anyone know where ________?", options: ["Mark works", "does Mark work", "Mark does work"], correct: 0, explanation: "In indirect questions, we use positive statement word order (subject + verb)." },
        { id: "g2", text: "2. I don’t understand. What are you talking ________?", options: ["to", "about", "for"], correct: 1, explanation: "The verb 'talk' is followed by 'about' when discussing a topic." },
        { id: "g3", text: "3. ________ the mysterious man in the dark suit that night?", options: ["Who did see", "Who has seen", "Who saw"], correct: 2, explanation: "When 'who' is the subject, we don't use 'did'." },
        { id: "g4", text: "4. The ________ a product costs, the fewer people will buy it.", options: ["amount", "more", "better"], correct: 1, explanation: "Uses 'the + comparative, the + comparative' structure." },
        { id: "g5", text: "5. I don’t like mystery stories but my sister ________.", options: ["does", "is", "likes"], correct: 0, explanation: "Auxiliary 'does' avoids repetition." },
        { id: "g6", text: "6. A: We didn’t think the horror film was very scary.\nB: ________ did we.", options: ["So", "Neither", "No"], correct: 1, explanation: "Agreement with a negative: Neither + auxiliary + subject." },
        { id: "g7", text: "7. A: Helga got the job she wanted.\nB: ________ she? That’s fantastic.", options: ["Do", "Have", "Did"], correct: 2, explanation: "Echo question for past simple uses 'Did'." },
        { id: "g8", text: "8. ________ He sounds Australian.", options: ["From where comes he?", "Where does he come from?", "From where does he come?"], correct: 1, explanation: "Standard word order: Q-word + aux + sub + verb + prep." },
        { id: "g9", text: "9. I wonder how long ________.", options: ["will the interview last", "does the interview last", "the interview will last"], correct: 2, explanation: "Indirect questions use affirmative word order." },
        { id: "g10", text: "10. Why ________ to work in an office?", options: ["don't you want", "you don't want", "you not want"], correct: 0, explanation: "Negative question: Why don't you...?" },
        { id: "g11", text: "11. Can you remember when ________?", options: ["starts the concert", "does the concert start", "the concert starts"], correct: 2, explanation: "Indirect question order." },
        { id: "g12", text: "12. The ________ you finish this job, the sooner you can leave.", options: ["quick", "more quickly", "quicker"], correct: 2, explanation: "The + comparative (quicker)." },
        { id: "g13", text: "13. ________ you go for an interview yesterday?", options: ["Do", "Did", "Does"], correct: 1, explanation: "Past simple auxiliary 'Did'." },
        { id: "g14", text: "14. Martin’s a waiter, ________ he?", options: ["isn't", "doesn't", "is"], correct: 0, explanation: "Positive statement gets a negative tag." },
        { id: "g15", text: "15. ________ you supposed to be at work today?", options: ["Isn't", "Aren't", "Don't"], correct: 1, explanation: "Aren't for pronoun 'you'." },
        { id: "g16", text: "16. Which writer ________ the competition?", options: ["did win", "was won", "won"], correct: 2, explanation: "Subject question - no 'did'." },
        { id: "g17", text: "17. You won’t forget to lock the door, ________ you?", options: ["do", "will", "won't"], correct: 1, explanation: "Negative statement gets positive tag." },
        { id: "g18", text: "18. I really ________ you get your dream job.", options: ["do hope", "did hope", "can hope"], correct: 0, explanation: "Emphatic 'do'." },
        { id: "g19", text: "19. Could you tell us what time ________?", options: ["the library opens", "opens the library", "does the library open"], correct: 0, explanation: "Indirect question order." },
        { id: "g20", text: "20. A: I finished my homework in five minutes.\nB: ________ you really?!", options: ["Did", "Do", "Have"], correct: 0, explanation: "Echo question for past simple." }
      ]
    },
    {
      id: "vocabulary",
      title: "Vocabulary",
      instructions: "Tick (✓) the correct adjective, A, B, or C.",
      questions: [
        { id: "v1", text: "1. a person who has a very high opinion of themselves", options: ["self-centred", "big-headed", "well-behaved"], correct: 1, explanation: "Big-headed = arrogant." },
        { id: "v2", text: "2. someone who expresses one opinion to you and then the opposite to others", options: ["open-minded", "two-faced", "well-balanced"], correct: 1, explanation: "Two-faced = insincere." },
        { id: "v3", text: "3. a person who doesn’t get angry and is easy to get on with", options: ["good-natured", "self-centred", "well-balanced"], correct: 0, explanation: "Good-natured = kind/patient." },
        { id: "v4", text: "4. someone who thinks only about their own needs", options: ["bad-tempered", "big-headed", "self-centred"], correct: 2, explanation: "Self-centred = selfish." },
        { id: "v5", text: "5. someone who doesn’t like spending money", options: ["tight-fisted", "strong-willed", "bad-tempered"], correct: 0, explanation: "Tight-fisted = mean with money." },
        { id: "v6", text: "6. the kind of person who gets angry easily", options: ["easy-going", "bad-tempered", "strong-willed"], correct: 1, explanation: "Bad-tempered = gets annoyed easily." },
        { id: "v7", text: "7. someone who has a limited way of thinking", options: ["absent-minded", "strong-willed", "narrow-minded"], correct: 2, explanation: "Narrow-minded = prejudiced." },
        { id: "v8", text: "8. someone who often forgets things", options: ["easy-going", "absent-minded", "laid-back"], correct: 1, explanation: "Absent-minded = forgetful." },
        { id: "v9", text: "9. Alain is ________ big-headed - he thinks he's brilliant at everything.", options: ["extremely", "a bit", "pretty"], correct: 0, explanation: "'Extremely' emphasizes a very high degree." },
        { id: "v10", text: "10. Nick is ________ laid-back. Nothing can make him angry.", options: ["a bit", "incredibly", "quite"], correct: 1, explanation: "'Incredibly' is a strong intensifier." },
        { id: "v11", text: "11. My boss is always interested in new ideas - she's ________ open-minded.", options: ["a bit", "quite", "really"], correct: 2, explanation: "'Really' is used here to emphasize a positive trait." },
        { id: "v12", text: "12. Paul won't change his mind - he's ________ strong-willed.", options: ["quite", "extremely", "a bit"], correct: 1, explanation: "'Extremely' matches the absolute statement 'won't change his mind'." },
        { id: "v13", text: "13. Helen never ever thinks about other people's feelings. She's ________ self-centred!", options: ["rather", "incredibly", "a bit"], correct: 1, explanation: "'Never ever' requires a strong intensifier like 'incredibly'." },
        { id: "v14", text: "14. Don't worry. Dave's ________ easy-going so he'll be a great flatmate.", options: ["rather", "a bit", "very"], correct: 2, explanation: "'Very' emphasizes his positive trait." },
        { id: "v15", text: "15. Eight people were interviewed for the job but only three of them were suitable ________.", options: ["candidates", "interviewers", "geeks"], correct: 0, explanation: "People applying for a job are candidates." },
        { id: "v16", text: "16. I think you'll get the job. I just have a ________ feeling about it!", options: ["rivalry", "light-hearted", "gut"], correct: 2, explanation: "A 'gut feeling' is a strong intuition." },
        { id: "v17", text: "17. Hardly any people live around there. It's a very ________ location.", options: ["remote", "weird", "odd"], correct: 0, explanation: "Remote means far away from populated areas." },
        { id: "v18", text: "18. No-one could work out what had happened - everyone was completely ________.", options: ["bizarre", "foolproof", "baffled"], correct: 2, explanation: "Baffled means completely confused." },
        { id: "v19", text: "19. The interviewer asked some strange questions - some of them were really ________.", options: ["boring", "spooky", "bizarre"], correct: 2, explanation: "Bizarre is a synonym for very strange." },
        { id: "v20", text: "20. Make sure you're ________ when you go on the school trip!", options: ["well-behaved", "laid-back", "well-balanced"], correct: 0, explanation: "Well-behaved means showing good manners and conduct." }
      ]
    },
    {
      id: "pronunciation",
      title: "Pronunciation",
      instructions: "Tick (✓) A, B, or C.",
      questions: [
        { id: "p1", text: "1. Which word has a different sound?", options: ["geek", "job-seeker", "strange"], correct: 2, explanation: "'Strange' has the /eɪ/ sound. The others have /i:/." },
        { id: "p2", text: "2. Which word has a different sound?", options: ["strong-willed", "narrow-minded", "well-behaved"], correct: 1, explanation: "'minded' has the /aɪ/ sound. The others have /ɪ/ or /i/." },
        { id: "p3", text: "3. Which word has a different sound?", options: ["well-balanced", "coincidence", "self-centred"], correct: 1, explanation: "'coincidence' has the /ɪ/ sound, differing from the /e/ sounds." },
        { id: "p4", text: "4. Which word has a different sound?", options: ["explanation", "good-natured", "fortune"], correct: 0, explanation: "'explanation' lacks the /tʃ/ sound found in nature and fortune." },
        { id: "p5", text: "5. Which word has a different sound?", options: ["odd", "response", "remote"], correct: 2, explanation: "'Remote' has the /əʊ/ sound, unlike the short /ɒ/ in odd/response." },
        { id: "p6", text: "6. Which is the correctly stressed syllable?", options: ["per-son-al-i-ty", "per-son-al-i-ty", "per-son-AL-i-ty"], correct: 2, explanation: "The stress is on the 3rd syllable: per-son-AL-i-ty." },
        { id: "p7", text: "7. Which is the correctly stressed syllable?", options: ["O-pen-min-ded", "o-PEN-min-ded", "o-pen-MIN-ded"], correct: 0, explanation: "The stress is on the first word: O-pen-minded." },
        { id: "p8", text: "8. Which is the correctly stressed syllable?", options: ["co-in-ci-dence", "co-IN-ci-dence", "co-in-CI-dence"], correct: 1, explanation: "The stress is on the second syllable: co-IN-ci-dence." },
        { id: "p9", text: "9. Which is the correctly stressed syllable?", options: ["in-cred-i-bly", "in-CRED-i-bly", "in-cred-i-BLY"], correct: 1, explanation: "The stress is on the second syllable: in-CRED-i-bly." },
        { id: "p10", text: "10. Which is the correctly stressed syllable?", options: ["well-be-haved", "well-be-HAVED", "WELL-be-haved"], correct: 1, explanation: "The main stress is on the last word: well-be-HAVED." }
      ]
    }
  ]
};

export default function App() {
  const [view, setView] = useState('start');
  const [student, setStudent] = useState({ name: '', class: '' });
  const [answers, setAnswers] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleStart = (e) => {
    e.preventDefault();
    if (student.name.trim()) setView('test');
    window.scrollTo(0, 0);
  };

  const handleAnswerSelect = (qId, optIndex) => {
    setAnswers(prev => ({ ...prev, [qId]: optIndex }));
  };

  const calculateScore = () => {
    let score = 0;
    testData.sections.forEach(s => s.questions.forEach(q => {
      if (answers[q.id] === q.correct) score++;
    }));
    return score;
  };

  const totalQuestions = testData.sections.reduce((acc, s) => acc + s.questions.length, 0);

  const handleFinishTest = async () => {
    const score = calculateScore();
    
    // --- NEW MULTI-COLUMN ITEM ANALYSIS ---
    const detailsArray = testData.sections.flatMap(section => 
      section.questions.map(q => {
        const studentAns = answers[q.id];
        const isCorrect = studentAns === q.correct;
        const choice = studentAns !== undefined ? ['A','B','C'][studentAns] : 'Blank';
        return isCorrect ? '✓' : `X(${choice})`;
      })
    );
    // ---------------------------------

    if (GOOGLE_WEBHOOK_URL && GOOGLE_WEBHOOK_URL !== '') {
      setIsSubmitting(true);
      const formData = new FormData();
      formData.append('name', student.name);
      formData.append('className', student.class || 'N/A');
      formData.append('level', TEST_LEVEL);
      formData.append('unit', TEST_UNIT);
      formData.append('score', score);
      formData.append('total', totalQuestions);
      formData.append('percentage', ((score / totalQuestions) * 100).toFixed(0) + '%');
      formData.append('details', JSON.stringify(detailsArray)); // Sending Array as JSON
      
      try {
        await fetch(GOOGLE_WEBHOOK_URL, { method: 'POST', mode: 'no-cors', body: formData });
        setSubmitStatus('success');
      } catch (e) {
        console.error("Submission failed", e);
        setSubmitStatus('error');
      }
      setIsSubmitting(false);
    }
    setView('results');
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen bg-slate-100 font-sans pb-20 text-slate-800 selection:bg-indigo-200">
      <header className="bg-indigo-700 text-white shadow-md sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 py-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <IconBookOpen className="w-8 h-8 text-indigo-200" />
            <h1 className="text-2xl font-bold tracking-tight">English File <span className="font-light">{TEST_LEVEL}</span></h1>
          </div>
          {view === 'test' && (
            <div className="w-full sm:w-auto flex items-center gap-4 bg-indigo-800/50 py-2 px-4 rounded-full">
              <div className="text-sm font-medium">Progress: {Object.keys(answers).length} / {totalQuestions}</div>
            </div>
          )}
        </div>
      </header>

      <main className="max-w-3xl mx-auto p-4 mt-12">
        {view === 'start' && (
          <div className="bg-white p-10 rounded-2xl shadow-xl max-w-md mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-2xl font-black mb-8 text-center text-slate-800 uppercase tracking-tight">Quick Test Unit {TEST_UNIT}</h2>
            <form onSubmit={handleStart} className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-slate-600 mb-2 px-1">Full Name</label>
                <input placeholder="Enter your name" className="w-full p-4 border-2 border-slate-100 rounded-xl focus:border-indigo-500 bg-slate-50 focus:bg-white outline-none transition-all" required onChange={e => setStudent({...student, name: e.target.value})} />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-600 mb-2 px-1">Class</label>
                <input placeholder="e.g. Sonaca 3" className="w-full p-4 border-2 border-slate-100 rounded-xl focus:border-indigo-500 bg-slate-50 focus:bg-white outline-none transition-all" onChange={e => setStudent({...student, class: e.target.value})} />
              </div>
              <button className="w-full bg-indigo-600 text-white font-bold py-4 rounded-xl hover:bg-indigo-700 active:scale-[0.98] transition-all uppercase tracking-widest shadow-lg shadow-indigo-200">Start Test</button>
            </form>
          </div>
        )}

        {view === 'test' && (
          <div className="space-y-6">
            {testData.sections.map((section) => (
              <div key={section.id} className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="bg-slate-50 border-b border-slate-200 px-6 py-4">
                  <h3 className="text-xl font-bold text-indigo-900 uppercase tracking-wide">{section.title}</h3>
                  <p className="text-sm text-slate-500 italic mt-1">{section.instructions}</p>
                </div>
                <div className="divide-y divide-slate-100">
                  {section.questions.map((q) => (
                    <div key={q.id} className="p-6 transition-all">
                      <p className="font-bold text-slate-800 mb-4 whitespace-pre-wrap">{q.text}</p>
                      <div className="space-y-3">
                        {q.options.map((option, optIndex) => (
                          <label 
                            key={optIndex} 
                            className={`flex items-center p-4 rounded-xl cursor-pointer border-2 transition-all ${answers[q.id] === optIndex ? 'border-indigo-500 bg-indigo-50 shadow-sm' : 'border-slate-100 hover:bg-slate-50'}`}
                          >
                            <input 
                              type="radio" 
                              checked={answers[q.id] === optIndex} 
                              onChange={() => handleAnswerSelect(q.id, optIndex)} 
                              className="mr-4 w-5 h-5 accent-indigo-600" 
                            />
                            <span className="font-semibold text-slate-400 mr-2">{['A','B','C'][optIndex]}.</span> 
                            <span className="font-medium text-slate-700">{option}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
            <button onClick={handleFinishTest} disabled={isSubmitting} className="w-full mt-8 bg-emerald-600 text-white font-black py-5 rounded-2xl shadow-lg hover:bg-emerald-700 hover:scale-[1.01] active:scale-[0.99] transition-all uppercase tracking-widest">
              {isSubmitting ? 'Saving Results...' : 'Finish & Submit'}
            </button>
          </div>
        )}

        {view === 'results' && (
          <div className="max-w-3xl mx-auto space-y-8 animate-in zoom-in-95 duration-500">
            {/* Score Header */}
            <div className="bg-white p-12 rounded-[3rem] shadow-xl border-4 border-indigo-100 relative text-center">
              <div className="absolute top-0 left-0 w-full h-2 bg-indigo-600 rounded-t-[3rem]"></div>
              <h2 className="text-slate-400 font-bold uppercase tracking-widest">Final Result</h2>
              <div className="text-8xl font-black text-indigo-600 my-6">{calculateScore()} <span className="text-3xl text-slate-300">/ {totalQuestions}</span></div>
              <p className="text-2xl font-bold text-slate-700 tracking-tight uppercase">{student.name}</p>
              <div className="mt-8 flex justify-center">
                {submitStatus === 'success' && (
                  <div className="bg-emerald-100 text-emerald-700 px-6 py-3 rounded-full font-bold flex items-center gap-2 shadow-sm">
                    <IconCheckCircle className="w-5 h-5" /> Saved to Gradebook
                  </div>
                )}
                {submitStatus === 'error' && (
                  <div className="bg-red-100 text-red-700 px-6 py-3 rounded-full font-bold flex items-center gap-2 shadow-sm">
                    <IconXCircle className="w-5 h-5" /> Error Saving Results
                  </div>
                )}
              </div>
              <button onClick={() => window.location.reload()} className="mt-8 flex items-center gap-2 mx-auto text-indigo-600 font-bold hover:underline py-2">
                <IconRotateCcw className="w-5 h-5" /> Restart Test
              </button>
            </div>

            {/* Test Review & Explanations */}
            <div className="bg-white rounded-3xl shadow-lg p-8 border border-slate-200">
              <h3 className="text-2xl font-black text-slate-800 border-b-2 border-slate-100 pb-4 mb-8">Test Review</h3>
              
              <div className="space-y-12">
                {testData.sections.map((section) => (
                  <div key={section.id} className="space-y-6">
                    <h4 className="text-xl font-bold text-indigo-900 bg-indigo-50 inline-block px-4 py-1 rounded-lg uppercase tracking-wider">{section.title}</h4>
                    
                    <div className="space-y-6">
                      {section.questions.map((q) => {
                        const studentAnswer = answers[q.id];
                        const isCorrect = studentAnswer === q.correct;

                        return (
                          <div key={q.id} className={`p-6 rounded-2xl border-2 ${isCorrect ? 'border-emerald-200 bg-emerald-50/30' : 'border-red-200 bg-red-50/30'}`}>
                            <p className="font-bold text-slate-800 mb-4">{q.text}</p>
                            
                            <div className="space-y-2 mb-4">
                              {q.options.map((opt, i) => {
                                const isThisCorrect = i === q.correct;
                                const isThisSelected = i === studentAnswer;
                                
                                let style = "border-slate-200 text-slate-500 opacity-60";
                                if (isThisCorrect) style = "bg-emerald-100 border-emerald-500 text-emerald-900 font-semibold shadow-sm";
                                else if (isThisSelected) style = "bg-red-100 border-red-500 text-red-900 font-semibold";

                                return (
                                  <div key={i} className={`p-4 rounded-xl border flex justify-between items-center ${style}`}>
                                    <span><span className="mr-2 font-bold">{['A','B','C'][i]}.</span> {opt}</span>
                                    {isThisCorrect && <IconCheckCircle className="w-6 h-6 text-emerald-600 flex-shrink-0" />}
                                    {isThisSelected && !isThisCorrect && <IconXCircle className="w-6 h-6 text-red-600 flex-shrink-0" />}
                                  </div>
                                );
                              })}
                            </div>
                            
                            <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-sm text-sm text-slate-700">
                              <span className="font-black text-indigo-900 uppercase text-xs tracking-wider">Explanation:</span> 
                              <p className="mt-1 font-medium">{q.explanation}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}