import './Home.css';
import QuestionList from '../../components/Question/QuestionList.jsx'
import {questions as mockQuestions} from '../../../data/questions.js'
import {
  useState,
  useEffect
} from 'react'

// TODO: Implement the Home page to load questions from data/questions.js using useEffect
// and render them via QuestionList, with an 'Ask Question' button at the top.



const Home = () => {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
        setQuestions(mockQuestions);
        setLoading(false)
    },1000);
  },[]); //array vacio va y carga el effect una vez al montAr el componente



  return (
  <QuestionList 
    questions={questions}
    loading={loading}
    />
  );
};

export default Home;