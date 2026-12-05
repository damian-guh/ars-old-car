import { useEffect, useState } from 'react';
import useQuizScore from 'hooks/useQuizScore';
import useCheckQuizUsernameCookie from 'hooks/useCheckQuizUsernameCookie';
import { Wrapper } from 'components/Quiz/Layout/Scoreboard/Scoreboard.style';
import { getCookie, hasCookie } from 'cookies-next/client';

const Scoreboard = () => {
  useCheckQuizUsernameCookie();
  const {
    childrenQuizScore,
    f1QuizScore,
    womanQuizScore,
    youthQuizScore,
    zukQuizScore,
  } = useQuizScore();
  const [username, setUsername] = useState('');

  const isAllScoresAreMax = () =>
    childrenQuizScore.score === childrenQuizScore.maxScore &&
    f1QuizScore.score === f1QuizScore.maxScore &&
    womanQuizScore.score === womanQuizScore.maxScore &&
    youthQuizScore.score === youthQuizScore.maxScore;
  const isZukScoreIsWin = zukQuizScore.score > 25;

  useEffect(() => {
    setUsername(String(getCookie('quiz-username')));
  }, []);

  return (
    <Wrapper>
      <p>Gratulacje! 🎉</p>
      <p>
        Twoje wyniki <strong>{username}</strong> to:
      </p>
      <p>
        Dla dzieci{' '}
        <strong>
          {hasCookie('quiz-children')
            ? `${childrenQuizScore.score}/${childrenQuizScore.maxScore}`
            : 'Nie rozpoczęto'}
        </strong>
      </p>
      <p>
        Dla kobiet{' '}
        <strong>
          {hasCookie('quiz-woman')
            ? `${womanQuizScore.score}/${womanQuizScore.maxScore}`
            : 'Nie rozpoczęto'}
        </strong>
      </p>
      <p>
        Dla fanów F1{' '}
        <strong>
          {hasCookie('quiz-f1')
            ? `${f1QuizScore.score}/${f1QuizScore.maxScore}`
            : 'Nie rozpoczęto'}
        </strong>
      </p>
      <p>
        Dla młodzieży{' '}
        <strong>
          {hasCookie('quiz-youth')
            ? `${youthQuizScore.score}/${youthQuizScore.maxScore}`
            : 'Nie rozpoczęto'}
        </strong>
      </p>
      {(!hasCookie('quiz-children') ||
        !hasCookie('quiz-woman') ||
        !hasCookie('quiz-f1') ||
        !hasCookie('quiz-youth')) &&
        !hasCookie('quiz-zuk') &&
        'Nie ukończono wszystkich kategorii, wróć do strony startowej i wybierz kolejną kategorię'}
      <p>
        Żuk Quiz{' '}
        <strong>
          {hasCookie('quiz-zuk')
            ? `${zukQuizScore.score}/${zukQuizScore.maxScore}`
            : 'Nie rozpoczęto'}
        </strong>
      </p>

      {isAllScoresAreMax() || isZukScoreIsWin ? (
        <p>Odbierz swoją nagrodę! 🎁</p>
      ) : null}
    </Wrapper>
  );
};

export default Scoreboard;
