// import { useEffect, useState } from "react";
// import { getAppState } from "../storage/repository";
// import { scheduleDailyReminder, cancelDailyReminder } from "../lib/notifications";

// export function useAppBootstrap() {
//   const [isReady, setIsReady] = useState(false);

//   useEffect(() => {
//     const run = async () => {
//       const db = await getAppState();
//       if (db.settings.dailyReminderEnabled) {
//         await scheduleDailyReminder(db.settings.dailyReminderTime);
//       } else {
//         await cancelDailyReminder();
//       }
//       setIsReady(true);
//     };
//     run();
//   }, []);

//   return { isReady };
// }

import { useEffect, useState } from "react";
import { getAppState } from "../storage/repository";

export function useAppBootstrap() {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const run = async () => {
      await getAppState();
      setIsReady(true);
    };

    run();
  }, []);

  return { isReady };
}