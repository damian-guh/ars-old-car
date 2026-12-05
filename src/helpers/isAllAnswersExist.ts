import { hasCookie } from 'cookies-next/client';

const isAllAnswersExist = (questionAmount: number, cookieName: string) => {
  for (let i = 1; i <= questionAmount; i += 1) {
    if (!hasCookie(`${cookieName}${i}`)) return false;
  }
  return true;
};

export default isAllAnswersExist;
