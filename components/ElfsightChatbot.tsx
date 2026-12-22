import React, { useEffect } from 'react';
import { loadElfsightScript } from '../utils/elfsight';

const ELFSIGHT_CHATBOT_ID = 'cfe4d55b-91d6-435a-ab0b-b42dc04ede3b';

type IdleWindow = Window & {
  requestIdleCallback?: (callback: () => void, options?: { timeout: number }) => number;
  cancelIdleCallback?: (handle: number) => void;
};

export const ElfsightChatbot: React.FC = () => {
  useEffect(() => {
    const idleWin = window as IdleWindow;

    if (typeof idleWin.requestIdleCallback === 'function') {
      const idleId = idleWin.requestIdleCallback(() => loadElfsightScript(), {
        timeout: 2000,
      });
      return () => {
        if (typeof idleWin.cancelIdleCallback === 'function') {
          idleWin.cancelIdleCallback(idleId);
        }
      };
    }

    const timerId = window.setTimeout(() => loadElfsightScript(), 1500);
    return () => window.clearTimeout(timerId);
  }, []);

  return (
    <div dir="ltr">
      <div
        className={`elfsight-app-${ELFSIGHT_CHATBOT_ID}`}
        data-elfsight-app-lazy=""
      />
    </div>
  );
};

export default ElfsightChatbot;
