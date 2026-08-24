/* =========================================================
   READER STATE
========================================================= */

const [pageNumber, setPageNumber] = useState(1);
const [numPages, setNumPages] = useState(0);
const [pageWidth, setPageWidth] = useState(700);

const [showNotes, setShowNotes] = useState(false);
const [mobilePanel, setMobilePanel] = useState("focus");

const readerBodyRef = useRef(null);
const touchStartX = useRef(null);
const touchStartY = useRef(null);

/* =========================================================
   RESPONSIVE PDF WIDTH
========================================================= */

useEffect(() => {
  const updatePageWidth = () => {
    const viewportWidth = window.innerWidth;

    if (viewportWidth <= 480) {
      setPageWidth(
        Math.max(260, viewportWidth - 24)
      );
      return;
    }

    if (viewportWidth <= 768) {
      setPageWidth(
        Math.max(300, viewportWidth - 40)
      );
      return;
    }

    if (viewportWidth <= 1100) {
      setPageWidth(
        Math.min(700, viewportWidth - 360)
      );
      return;
    }

    setPageWidth(
      Math.min(850, viewportWidth - 430)
    );
  };

  updatePageWidth();

  window.addEventListener(
    "resize",
    updatePageWidth
  );

  return () => {
    window.removeEventListener(
      "resize",
      updatePageWidth
    );
  };
}, []);

/* =========================================================
   LOCK BODY WHEN READER IS OPEN
========================================================= */

useEffect(() => {
  if (!selectedBook) return;

  const previousOverflow =
    document.body.style.overflow;

  document.body.style.overflow = "hidden";

  return () => {
    document.body.style.overflow =
      previousOverflow;
  };
}, [selectedBook]);

/* =========================================================
   SYNC SELECTED BOOK
========================================================= */

useEffect(() => {
  if (!selectedBook) return;

  const savedPage = Number(
    selectedBook.currentPage || 1
  );

  setPageNumber(
    Math.max(1, savedPage)
  );

  setNumPages(
    Number(
      selectedBook.totalPages || 0
    )
  );

  setShowNotes(false);
  setMobilePanel("focus");
}, [selectedBook]);

/* =========================================================
   PDF LOADED
========================================================= */

const handlePdfLoaded = ({
  numPages: pages,
}) => {
  setNumPages(pages);

  if (!selectedBook) return;

  setTotalPages(
    selectedBook.id,
    pages
  );

  const savedPage = Number(
    selectedBook.currentPage || 1
  );

  const safePage = Math.min(
    Math.max(savedPage, 1),
    pages
  );

  setPageNumber(safePage);

  requestAnimationFrame(() => {
    if (readerBodyRef.current) {
      readerBodyRef.current.scrollTo({
        top: 0,
        behavior: "auto",
      });
    }
  });
};

/* =========================================================
   PAGE NAVIGATION
========================================================= */

const handlePageChange = (nextPage) => {
  if (!numPages) return;

  const requestedPage =
    Number(nextPage);

  if (
    Number.isNaN(requestedPage)
  ) {
    return;
  }

  const safePage = Math.min(
    Math.max(
      Math.round(requestedPage),
      1
    ),
    numPages
  );

  setPageNumber(safePage);

  if (selectedBook) {
    updatePage(
      selectedBook.id,
      safePage,
      numPages
    );
  }

  requestAnimationFrame(() => {
    if (readerBodyRef.current) {
      readerBodyRef.current.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  });
};

/* =========================================================
   PREVIOUS PAGE
========================================================= */

const goToPreviousPage = () => {
  if (pageNumber <= 1) return;

  handlePageChange(
    pageNumber - 1
  );
};

/* =========================================================
   NEXT PAGE
========================================================= */

const goToNextPage = () => {
  if (!numPages) return;

  if (pageNumber >= numPages) {
    return;
  }

  handlePageChange(
    pageNumber + 1
  );
};

/* =========================================================
   KEYBOARD NAVIGATION
========================================================= */

useEffect(() => {
  if (!selectedBook) return;

  const handleKeyboard = (event) => {
    if (
      event.key === "ArrowRight" ||
      event.key === "PageDown"
    ) {
      event.preventDefault();
      goToNextPage();
    }

    if (
      event.key === "ArrowLeft" ||
      event.key === "PageUp"
    ) {
      event.preventDefault();
      goToPreviousPage();
    }

    if (event.key === "Escape") {
      closeReader();
    }
  };

  window.addEventListener(
    "keydown",
    handleKeyboard
  );

  return () => {
    window.removeEventListener(
      "keydown",
      handleKeyboard
    );
  };
}, [
  selectedBook,
  pageNumber,
  numPages,
]);

/* =========================================================
   MOBILE SWIPE
========================================================= */

const handleTouchStart = (event) => {
  const touch =
    event.touches?.[0];

  if (!touch) return;

  touchStartX.current =
    touch.clientX;

  touchStartY.current =
    touch.clientY;
};

const handleTouchEnd = (event) => {
  if (
    touchStartX.current === null ||
    touchStartY.current === null
  ) {
    return;
  }

  const touch =
    event.changedTouches?.[0];

  if (!touch) return;

  const endX = touch.clientX;
  const endY = touch.clientY;

  const deltaX =
    endX - touchStartX.current;

  const deltaY =
    endY - touchStartY.current;

  touchStartX.current = null;
  touchStartY.current = null;

  /*
    Ignore vertical scrolling.
    Swipe must be clearly horizontal.
  */

  if (
    Math.abs(deltaX) < 60 ||
    Math.abs(deltaX) <
      Math.abs(deltaY)
  ) {
    return;
  }

  if (deltaX < 0) {
    goToNextPage();
  } else {
    goToPreviousPage();
  }
};

/* =========================================================
   POMODORO
========================================================= */

useEffect(() => {
  if (!timerRunning) return;

  const timer =
    setInterval(() => {
      setSecondsLeft(
        (current) => {
          if (current <= 1) {
            clearInterval(timer);

            setTimerRunning(false);

            if (
              selectedBook &&
              pomodoroMode === "focus"
            ) {
              addStudyMinutes(
                selectedBook.id,
                25
              );
            }

            if (
              pomodoroMode === "focus"
            ) {
              setPomodoroMode(
                "break"
              );

              return 5 * 60;
            }

            setPomodoroMode(
              "focus"
            );

            return 25 * 60;
          }

          return current - 1;
        }
      );
    }, 1000);

  return () =>
    clearInterval(timer);
}, [
  timerRunning,
  pomodoroMode,
  selectedBook,
  addStudyMinutes,
]);

/* =========================================================
   TIMER
========================================================= */

const formatTimer = () => {
  const minutes =
    Math.floor(
      secondsLeft / 60
    );

  const seconds =
    secondsLeft % 60;

  return `${String(
    minutes
  ).padStart(2, "0")}:${String(
    seconds
  ).padStart(2, "0")}`;
};

const resetTimer = () => {
  setTimerRunning(false);
  setPomodoroMode("focus");
  setSecondsLeft(25 * 60);
};

/* =========================================================
   FORMAT MINUTES
========================================================= */

const formatMinutes = (
  minutes
) => {
  const value =
    Number(minutes || 0);

  const hours =
    Math.floor(value / 60);

  const mins =
    value % 60;

  if (hours > 0) {
    return `${hours}h ${mins}m`;
  }

  return `${mins}m`;
};

/* =========================================================
   READER UI
========================================================= */

{selectedBook && readerUrl && (
  <div className="reader-overlay">

    <div className="reader-modal">

      {/* =================================================
          READER HEADER
      ================================================= */}

      <header className="reader-header">

        <div className="reader-book-info">

          <button
            type="button"
            className="reader-close"
            onClick={closeReader}
            aria-label={tr("close")}
          >
            ×
          </button>

          <div className="reader-title-wrapper">

            <span className="reader-kicker">
              {tr("reading")}
            </span>

            <h2>
              {selectedBook.title}
            </h2>

            {selectedBook.author && (
              <small>
                {selectedBook.author}
              </small>
            )}

          </div>

        </div>

        <div className="reader-header-progress">

          <strong>
            {selectedBook.progress || 0}%
          </strong>

          <span>
            {tr("page")}{" "}
            {pageNumber}
            {numPages
              ? ` / ${numPages}`
              : ""}
          </span>

        </div>

      </header>

      {/* =================================================
          READER BODY
      ================================================= */}

      <div className="reader-layout">

        {/* =================================================
            PDF
        ================================================= */}

        <main
          className="pdf-reader"
          ref={readerBodyRef}
          onTouchStart={
            handleTouchStart
          }
          onTouchEnd={
            handleTouchEnd
          }
        >

          <div className="pdf-reader-inner">

            <Document
              file={readerUrl}
              onLoadSuccess={
                handlePdfLoaded
              }
              loading={
                <div className="pdf-loading">
                  <div className="pdf-spinner" />

                  <span>
                    {tr(
                      "loadingBook"
                    )}
                  </span>
                </div>
              }
              error={
                <div className="pdf-loading pdf-error">
                  <strong>
                    {tr(
                      "couldNotLoadPdf"
                    )}
                  </strong>
                </div>
              }
            >

              <Page
                pageNumber={pageNumber}
                width={pageWidth}
                renderTextLayer
                renderAnnotationLayer
                loading={
                  <div className="pdf-page-loading">
                    <div className="pdf-spinner" />
                    <span>
                      {tr(
                        "loadingBook"
                      )}
                    </span>
                  </div>
                }
              />

            </Document>

          </div>

        </main>

        {/* =================================================
            DESKTOP SIDEBAR
        ================================================= */}

        <aside className="reader-sidebar">

          {/* PAGE NAVIGATION */}

          <div className="reader-panel">

            <p className="eyebrow">
              {tr(
                "readingPosition"
              )}
            </p>

            <h3>
              {tr(
                "continueReading"
              )}
            </h3>

            <div className="page-navigation">

              <button
                type="button"
                onClick={
                  goToPreviousPage
                }
                disabled={
                  pageNumber <= 1
                }
                aria-label={tr(
                  "previousPage"
                )}
              >
                ←
              </button>

              <input
                type="number"
                min="1"
                max={
                  numPages || undefined
                }
                value={pageNumber}
                onChange={(event) =>
                  handlePageChange(
                    event.target.value
                  )
                }
              />

              <span>
                /
              </span>

              <strong>
                {numPages || "—"}
              </strong>

              <button
                type="button"
                onClick={
                  goToNextPage
                }
                disabled={
                  !numPages ||
                  pageNumber >=
                    numPages
                }
                aria-label={tr(
                  "nextPage"
                )}
              >
                →
              </button>

            </div>

            <div className="reader-progress-bar">

              <div
                style={{
                  width: `${
                    selectedBook.progress ||
                    0
                  }%`,
                }}
              />

            </div>

            <small>
              {tr(
                "readingPositionSaved"
              )}
            </small>

          </div>

          {/* POMODORO */}

          <div className="reader-panel pomodoro-panel">

            <p className="eyebrow">
              {tr(
                "focusSession"
              )}
            </p>

            <h3>
              {tr("pomodoro")}
            </h3>

            <span className="pomodoro-mode">
              {pomodoroMode === "focus"
                ? tr("deepFocus")
                : tr("shortBreak")}
            </span>

            <div className="pomodoro-time">
              {formatTimer()}
            </div>

            <div className="pomodoro-actions">

              <button
                type="button"
                className="pomodoro-main"
                onClick={() =>
                  setTimerRunning(
                    (current) =>
                      !current
                  )
                }
              >
                {timerRunning
                  ? tr("pause")
                  : tr("start")}
              </button>

              <button
                type="button"
                onClick={
                  resetTimer
                }
              >
                {tr("reset")}
              </button>

            </div>

            <small>
              {tr(
                "completedFocusSessions"
              )}
            </small>

          </div>

          {/* NOTES */}

          <div className="reader-panel">

            <div className="notes-heading">

              <div>
                <p className="eyebrow">
                  {tr("knowledge")}
                </p>

                <h3>
                  {tr(
                    "readingNotes"
                  )}
                </h3>
              </div>

              <button
                type="button"
                onClick={() =>
                  setShowNotes(
                    (current) =>
                      !current
                  )
                }
              >
                {showNotes
                  ? tr("hide")
                  : tr("open")}
              </button>

            </div>

            {showNotes && (
              <textarea
                value={
                  selectedBook.notes ||
                  ""
                }
                onChange={(event) =>
                  updateNotes(
                    selectedBook.id,
                    event.target.value
                  )
                }
                placeholder={tr(
                  "notesPlaceholder"
                )}
                rows={8}
              />
            )}

          </div>

          {/* BOOK DETAILS */}

          <div className="reader-panel reader-info">

            <p className="eyebrow">
              {tr("bookDetails")}
            </p>

            <div>
              <span>
                {tr("category")}
              </span>

              <strong>
                {translateCategory(
                  selectedBook.category
                )}
              </strong>
            </div>

            <div>
              <span>
                {tr("priority")}
              </span>

              <strong>
                {translatePriority(
                  selectedBook.priority
                )}
              </strong>
            </div>

            <div>
              <span>
                {tr(
                  "studyTimeLabel"
                )}
              </span>

              <strong>
                {formatMinutes(
                  selectedBook.studyMinutes
                )}
              </strong>
            </div>

            <div>
              <span>
                {tr("sessions")}
              </span>

              <strong>
                {
                  selectedBook.pomodoroSessions ||
                  0
                }
              </strong>
            </div>

          </div>

        </aside>

      </div>

      {/* =================================================
          MOBILE PAGE NAVIGATION
      ================================================= */}

      <div className="mobile-reader-controls">

        <button
          type="button"
          onClick={
            goToPreviousPage
          }
          disabled={
            pageNumber <= 1
          }
          aria-label={tr(
            "previousPage"
          )}
        >
          ←
        </button>

        <div className="mobile-page-number">

          <strong>
            {pageNumber}
          </strong>

          <span>
            /
          </span>

          <span>
            {numPages || "—"}
          </span>

        </div>

        <button
          type="button"
          onClick={
            goToNextPage
          }
          disabled={
            !numPages ||
            pageNumber >=
              numPages
          }
          aria-label={tr(
            "nextPage"
          )}
        >
          →
        </button>

      </div>

      {/* =================================================
          MOBILE TOOLS
      ================================================= */}

      <div className="mobile-reader-tools">

        <button
          type="button"
          className={
            mobilePanel ===
            "focus"
              ? "active"
              : ""
          }
          onClick={() =>
            setMobilePanel(
              "focus"
            )
          }
        >
          <span>🍅</span>

          <small>
            {tr(
              "mobileFocus"
            )}
          </small>
        </button>

        <button
          type="button"
          className={
            mobilePanel ===
            "notes"
              ? "active"
              : ""
          }
          onClick={() => {
            setMobilePanel(
              "notes"
            );

            setShowNotes(true);
          }}
        >
          <span>📝</span>

          <small>
            {tr(
              "mobileNotes"
            )}
          </small>
        </button>

        <button
          type="button"
          className={
            mobilePanel ===
            "details"
              ? "active"
              : ""
          }
          onClick={() =>
            setMobilePanel(
              "details"
            )
          }
        >
          <span>ℹ️</span>

          <small>
            {tr(
              "mobileDetails"
            )}
          </small>
        </button>

      </div>

      {/* =================================================
          MOBILE TOOL PANEL
      ================================================= */}

      <div className="mobile-reader-panel">

        {mobilePanel ===
          "focus" && (
          <div className="mobile-tool-card">

            <div className="mobile-focus-info">

              <span>
                {pomodoroMode ===
                "focus"
                  ? tr(
                      "deepFocus"
                    )
                  : tr(
                      "shortBreak"
                    )}
              </span>

              <strong>
                {formatTimer()}
              </strong>

            </div>

            <div className="mobile-tool-actions">

              <button
                type="button"
                onClick={() =>
                  setTimerRunning(
                    (current) =>
                      !current
                  )
                }
              >
                {timerRunning
                  ? tr("pause")
                  : tr("start")}
              </button>

              <button
                type="button"
                onClick={
                  resetTimer
                }
              >
                {tr("reset")}
              </button>

            </div>

          </div>
        )}

        {mobilePanel ===
          "notes" && (
          <div className="mobile-tool-card notes-mobile-card">

            <textarea
              value={
                selectedBook.notes ||
                ""
              }
              onChange={(event) =>
                updateNotes(
                  selectedBook.id,
                  event.target.value
                )
              }
              placeholder={tr(
                "notesPlaceholder"
              )}
              rows={6}
              autoFocus
            />

          </div>
        )}

        {mobilePanel ===
          "details" && (
          <div className="mobile-tool-card mobile-details-card">

            <div>
              <span>
                {tr("category")}
              </span>

              <strong>
                {translateCategory(
                  selectedBook.category
                )}
              </strong>
            </div>

            <div>
              <span>
                {tr("priority")}
              </span>

              <strong>
                {translatePriority(
                  selectedBook.priority
                )}
              </strong>
            </div>

            <div>
              <span>
                {tr(
                  "studyTimeLabel"
                )}
              </span>

              <strong>
                {formatMinutes(
                  selectedBook.studyMinutes
                )}
              </strong>
            </div>

            <div>
              <span>
                {tr("sessions")}
              </span>

              <strong>
                {
                  selectedBook.pomodoroSessions ||
                  0
                }
              </strong>
            </div>

          </div>
        )}

      </div>

    </div>

  </div>
)}