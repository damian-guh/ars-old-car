import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { hasCookie } from 'cookies-next/client';

const useCheckQuizUsernameCookie = () => {
  const router = useRouter();

  useEffect(() => {
    if (!hasCookie('quiz-username')) {
      router.push('/quiz/');
    }
  }, []);
};

export default useCheckQuizUsernameCookie;
