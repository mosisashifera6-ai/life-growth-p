import { useEffect, useRef } from "react";


// =====================================================
// NOTIFICATION HOOK
// =====================================================

export function useNotifications(plans) {

  const notified =
    useRef(new Set());


  // ===================================================
  // REQUEST PERMISSION
  // ===================================================

  const requestPermission = async () => {

    if (
      !("Notification" in window)
    ) {
      return "unsupported";
    }


    if (
      Notification.permission ===
      "granted"
    ) {
      return "granted";
    }


    const permission =
      await Notification.requestPermission();

    return permission;
  };


  // ===================================================
  // SHOW NOTIFICATION
  // ===================================================

  const showNotification = (
    title,
    body
  ) => {

    if (
      !("Notification" in window)
    ) {
      return;
    }


    if (
      Notification.permission !==
      "granted"
    ) {
      return;
    }


    new Notification(title, {
      body,
      icon: "/favicon.ico",
    });
  };


  // ===================================================
  // CHECK ACTIVITIES
  // ===================================================

  useEffect(() => {

    const checkActivities = () => {

      const now =
        new Date();

      const currentHours =
        String(
          now.getHours()
        ).padStart(2, "0");

      const currentMinutes =
        String(
          now.getMinutes()
        ).padStart(2, "0");


      const currentTime =
        `${currentHours}:${currentMinutes}`;


      Object.values(plans).forEach(
        (plan) => {

          if (
            !plan?.activities
          ) {
            return;
          }


          plan.activities.forEach(
            (activity) => {

              if (
                !activity.startTime
              ) {
                return;
              }


              if (
                activity.completed
              ) {
                return;
              }


              const notificationKey =
                `${activity.id}-${currentTime}`;


              // ---------------------------------------
              // ALARM
              // ---------------------------------------

              if (
                activity.alarmEnabled &&
                activity.startTime ===
                  currentTime
              ) {

                if (
                  !notified.current.has(
                    notificationKey
                  )
                ) {

                  notified.current.add(
                    notificationKey
                  );


                  showNotification(
                    "⏰ Activity Time",
                    `${activity.title} starts now.`
                  );


                  playAlarm();
                }
              }


              // ---------------------------------------
              // REMINDER
              // ---------------------------------------

              if (
                activity.notificationEnabled
              ) {

                const [
                  hours,
                  minutes,
                ] =
                  activity.startTime
                    .split(":")
                    .map(Number);


                const start =
                  new Date();

                start.setHours(
                  hours,
                  minutes,
                  0,
                  0
                );


                const difference =
                  Math.round(
                    (
                      start.getTime() -
                      now.getTime()
                    ) /
                      60000
                  );


                const reminder =
                  activity.reminderMinutes ??
                  10;


                if (
                  difference ===
                  reminder
                ) {

                  const reminderKey =
                    `${activity.id}-reminder-${currentTime}`;


                  if (
                    !notified.current.has(
                      reminderKey
                    )
                  ) {

                    notified.current.add(
                      reminderKey
                    );


                    showNotification(
                      "🔔 Upcoming Activity",
                      `${activity.title} starts in ${reminder} minutes.`
                    );
                  }
                }
              }

            }
          );

        }
      );
    };


    checkActivities();


    const interval =
      setInterval(
        checkActivities,
        30000
      );


    return () =>
      clearInterval(interval);

  }, [plans]);


  return {
    requestPermission,
    showNotification,
  };
}


// =====================================================
// ALARM SOUND
// =====================================================

function playAlarm() {

  try {

    const AudioContext =
      window.AudioContext ||
      window.webkitAudioContext;


    if (!AudioContext) {
      return;
    }


    const context =
      new AudioContext();


    const oscillator =
      context.createOscillator();


    const gain =
      context.createGain();


    oscillator.type =
      "sine";


    oscillator.frequency.value =
      880;


    gain.gain.value =
      0.15;


    oscillator.connect(gain);

    gain.connect(
      context.destination
    );


    oscillator.start();


    setTimeout(() => {

      oscillator.stop();

      context.close();

    }, 1200);

  } catch (error) {

    console.error(
      "Alarm error:",
      error
    );

  }
}