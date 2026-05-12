import { Spinner } from 'react-bootstrap';
import QuestionCard from './QuestionCard.jsx';
import './QuestionList.css';

// TODO: Implement the QuestionList component.
// Props: questions (array), loading (boolean)

const QuestionList = ({ questions, loading }) => {
  if(loading) {
    return (
      <p>Loading...</p>
    );
  }
  if (questions.length===0){
    //no questions available
    return (
      <p>No questions available</p>
    );
  }
  
        //render list.

            
      const renderedQuestions = questions.map((question) => (
        <QuestionCard
            key={question._id}
            question={question}
        />

      )); //map returns a JSX array.

      return (
        <>
        {renderedQuestions}
        </>
        
      );
      
   

};

export default QuestionList;
