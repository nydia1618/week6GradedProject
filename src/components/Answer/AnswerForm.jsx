import './AnswerForm.css';
import { useState } from 'react'

// TODO: Implement AnswerForm with a textarea for writing an answer and a submit button.
// Validate that the textarea is not empty before submitting.

const SetAnswerText = () => {
  <textarea
    rows={8}
    placeholder="Write your answer here..."
    value={answerText}
    onChange={(e) => setAnswerText(e.target.value)}
    />

  };

const AnswerForm = () => {
  const [answerText, setAnswerText] = useState('');

  
//this is the UI 
  return (
    <textarea />
  );
};

export default AnswerForm;