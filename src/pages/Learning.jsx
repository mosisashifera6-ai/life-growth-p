import {
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  Document,
  Page,
  pdfjs,
} from "react-pdf";

import "react-pdf/dist/Page/TextLayer.css";
import "react-pdf/dist/Page/AnnotationLayer.css";

import "./Learning.css";

import useLearning from "../hooks/useLearning";

/* =========================================================
   PDF WORKER
   ========================================================= */

pdfjs.GlobalWorkerOptions.workerSrc =
  new URL(
    "pdfjs-dist/build/pdf.worker.min.mjs",
    import.meta.url
  ).toString();

/* =========================================================
   CONSTANTS
   ========================================================= */

const CATEGORIES = [
  "Programming",
  "Cybersecurity",
  "Artificial Intelligence",
  "Computer Science",
  "Business",
  "Finance",
  "Personal Development",
  "Communication",
  "Other",
];

const PRIORITIES = [
  "Low",
  "Medium",
  "High",
];

/* =========================================================
   LEARNING
   ========================================================= */

function Learning() {
  const {
    books,
    selectedBook,
    readerUrl,
    stats,

    addBook,
    updateBook,
    deleteBook,

    openBook,
    closeReader,

    updatePage,
    setTotalPages,

    updateNotes,

    addStudyMinutes,
  } = useLearning();

  /* =======================================================
     FORM
     ======================================================= */

  const [file, setFile] =
    useState(null);

  const [title, setTitle] =
    useState("");

  const [author, setAuthor] =
    useState("");

  const [description, setDescription] =
    useState("");

  const [category, setCategory] =
    useState("Programming");

  const [priority, setPriority] =
    useState("Medium");

  /* =======================================================
     SEARCH
     ======================================================= */

  const [search, setSearch] =
    useState("");

  const [filter, setFilter] =
    useState("All");

  const [sort, setSort] =
    useState("recent");

  /* =======================================================
     READER
     ======================================================= */

  const [pageNumber, setPageNumber] =
    useState(1);

  const [numPages, setNumPages] =
    useState(0);

  const [pageWidth, setPageWidth] =
    useState(720);

  const [showNotes, setShowNotes] =
    useState(false);

  /* =======================================================
     POMODORO
     ======================================================= */

  const [pomodoroMode, setPomodoroMode] =
    useState("focus");

  const [secondsLeft, setSecondsLeft] =
    useState(25 * 60);

  const [timerRunning, setTimerRunning] =
    useState(false);

  /* =======================================================
     RESPONSIVE PDF WIDTH
     ======================================================= */

  useEffect(() => {
    const updateWidth = () => {
      setPageWidth(
        Math.min(
          850,
          Math.max(
            320,
            window.innerWidth - 80
          )
        )
      );
    };

    updateWidth();

    window.addEventListener(
      "resize",
      updateWidth
    );

    return () =>
      window.removeEventListener(
        "resize",
        updateWidth
      );
  }, []);

  /* =======================================================
     SYNC READER PAGE
     ======================================================= */

  useEffect(() => {
    if (!selectedBook) return;

    setPageNumber(
      Number(
        selectedBook.currentPage || 1
      )
    );

    setNumPages(
      Number(
        selectedBook.totalPages || 0
      )
    );
  }, [selectedBook]);

  /* =======================================================
     FILTERED BOOKS
     ======================================================= */

  const filteredBooks = useMemo(() => {
    let result = [...books];

    const query =
      search.trim().toLowerCase();

    if (query) {
      result = result.filter(
        (book) =>
          book.title
            ?.toLowerCase()
            .includes(query) ||
          book.author
            ?.toLowerCase()
            .includes(query) ||
          book.category
            ?.toLowerCase()
            .includes(query)
      );
    }

    if (filter === "Reading") {
      result = result.filter(
        (book) =>
          book.status === "Reading"
      );
    }

    if (filter === "Completed") {
      result = result.filter(
        (book) =>
          book.status === "Completed"
      );
    }

    if (filter === "Not Started") {
      result = result.filter(
        (book) =>
          Number(
            book.currentPage || 1
          ) <= 1 &&
          Number(
            book.progress || 0
          ) === 0
      );
    }

    result.sort((a, b) => {
      if (sort === "title") {
        return a.title.localeCompare(
          b.title
        );
      }

      if (sort === "progress") {
        return (
          Number(
            b.progress || 0
          ) -
          Number(
            a.progress || 0
          )
        );
      }

      return (
        new Date(
          b.lastReadAt ||
            b.createdAt
        ) -
        new Date(
          a.lastReadAt ||
            a.createdAt
        )
      );
    });

    return result;
  }, [
    books,
    search,
    filter,
    sort,
  ]);

  /* =======================================================
     ADD BOOK
     ======================================================= */

  const handleAddBook = async (
    event
  ) => {
    event.preventDefault();

    if (!file) {
      alert(
        "Please choose a PDF book first."
      );

      return;
    }

    try {
      await addBook({
        file,
        title,
        author,
        category,
        priority,
        description,
      });

      setFile(null);
      setTitle("");
      setAuthor("");
      setDescription("");
      setCategory("Programming");
      setPriority("Medium");

      const input =
        document.getElementById(
          "learning-pdf"
        );

      if (input) {
        input.value = "";
      }
    } catch (error) {
      console.error(error);

      alert(
        "Could not save the PDF."
      );
    }
  };

  /* =======================================================
     OPEN
     ======================================================= */

  const handleOpenBook = async (
    book
  ) => {
    await openBook(book);
  };

  /* =======================================================
     DELETE
     ======================================================= */

  const handleDeleteBook = async (
    book
  ) => {
    const confirmed =
      window.confirm(
        `Delete "${book.title}" from your learning library?`
      );

    if (!confirmed) return;

    await deleteBook(book.id);
  };

  /* =======================================================
     PDF LOADED
     ======================================================= */

  const handlePdfLoaded = ({
    numPages: pages,
  }) => {
    setNumPages(pages);

    if (selectedBook) {
      setTotalPages(
        selectedBook.id,
        pages
      );

      const savedPage =
        Number(
          selectedBook.currentPage ||
            1
        );

      setPageNumber(
        Math.min(
          Math.max(
            savedPage,
            1
          ),
          pages
        )
      );
    }
  };

  /* =======================================================
     PAGE CHANGE
     ======================================================= */

  const handlePageChange = (
    nextPage
  ) => {
    const safePage =
      Math.min(
        Math.max(
          Number(nextPage) || 1,
          1
        ),
        numPages || 1
      );

    setPageNumber(safePage);

    if (selectedBook) {
      updatePage(
        selectedBook.id,
        safePage,
        numPages
      );
    }
  };

  /* =======================================================
     POMODORO
     ======================================================= */

  useEffect(() => {
    if (!timerRunning) return;

    const timer =
      setInterval(() => {
        setSecondsLeft(
          (current) => {
            if (current <= 1) {
              clearInterval(timer);

              setTimerRunning(
                false
              );

              if (
                selectedBook &&
                pomodoroMode ===
                  "focus"
              ) {
                addStudyMinutes(
                  selectedBook.id,
                  25
                );
              }

              if (
                pomodoroMode ===
                "focus"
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

    setSecondsLeft(
      25 * 60
    );
  };

  /* =======================================================
     FORMAT
     ======================================================= */

  const formatMinutes = (
    minutes
  ) => {
    const value =
      Number(minutes || 0);

    const hours =
      Math.floor(value / 60);

    const mins = value % 60;

    if (hours > 0) {
      return `${hours}h ${mins}m`;
    }

    return `${mins}m`;
  };

  /* =======================================================
     UI
     ======================================================= */

  return (
    <div className="learning-page">

      {/* ===================================================
          HERO
          =================================================== */}

      <section className="learning-hero">

        <div className="learning-hero-content">

          <div className="learning-kicker">
            <span />
            GROW
          </div>

          <h1>
            Learn deeply.
            <span>
              Become capable.
            </span>
          </h1>

          <p>
            Build a personal learning
            library, read your books,
            track exactly where you
            stopped, and turn focused
            study into lasting knowledge.
          </p>

        </div>

        <div className="learning-hero-orb">
          <div>
            <strong>
              {stats.progress}%
            </strong>

            <span>
              LEARNING
            </span>
          </div>
        </div>

      </section>


      {/* ===================================================
          STATS
          =================================================== */}

      <section className="learning-stats">

        <Stat
          label="LEARNING ITEMS"
          value={stats.total}
          description="Books and skills"
        />

        <Stat
          label="ACTIVE"
          value={stats.active}
          description="Currently learning"
        />

        <Stat
          label="COMPLETED"
          value={stats.completed}
          description="Finished learning"
        />

        <Stat
          label="AVERAGE PROGRESS"
          value={`${stats.progress}%`}
          description="Across your library"
        />

        <Stat
          label="STUDY TIME"
          value={formatMinutes(
            stats.totalStudyMinutes
          )}
          description="Focused learning"
        />

      </section>


      {/* ===================================================
          ADD BOOK
          =================================================== */}

      <section className="learning-builder dashboard-card">

        <div className="learning-builder-header">

          <div>

            <p className="eyebrow">
              NEW LEARNING
            </p>

            <h2>
              Add a book to your library
            </h2>

            <p>
              Import a PDF and continue
              reading from exactly where
              you stopped.
            </p>

          </div>

        </div>


        <form
          className="learning-form"
          onSubmit={handleAddBook}
        >

          <div className="form-group">

            <label>
              PDF book
            </label>

            <input
              id="learning-pdf"
              type="file"
              accept="application/pdf,.pdf"
              onChange={(event) =>
                setFile(
                  event.target.files?.[0] ||
                    null
                )
              }
            />

            {file && (
              <small className="file-selected">
                ✓ {file.name}
              </small>
            )}

          </div>


          <div className="learning-form-grid">

            <div className="form-group">

              <label>
                Book title
              </label>

              <input
                type="text"
                value={title}
                onChange={(event) =>
                  setTitle(
                    event.target.value
                  )
                }
                placeholder="Enter the book title"
                maxLength={150}
              />

            </div>


            <div className="form-group">

              <label>
                Author
              </label>

              <input
                type="text"
                value={author}
                onChange={(event) =>
                  setAuthor(
                    event.target.value
                  )
                }
                placeholder="Author name"
                maxLength={100}
              />

            </div>


            <div className="form-group">

              <label>
                Category
              </label>

              <select
                value={category}
                onChange={(event) =>
                  setCategory(
                    event.target.value
                  )
                }
              >
                {CATEGORIES.map(
                  (item) => (
                    <option
                      key={item}
                      value={item}
                    >
                      {item}
                    </option>
                  )
                )}
              </select>

            </div>


            <div className="form-group">

              <label>
                Priority
              </label>

              <select
                value={priority}
                onChange={(event) =>
                  setPriority(
                    event.target.value
                  )
                }
              >
                {PRIORITIES.map(
                  (item) => (
                    <option
                      key={item}
                      value={item}
                    >
                      {item}
                    </option>
                  )
                )}
              </select>

            </div>

          </div>


          <div className="form-group">

            <label>
              Description
            </label>

            <textarea
              value={description}
              onChange={(event) =>
                setDescription(
                  event.target.value
                )
              }
              placeholder="What do you want to learn from this book?"
              rows={3}
              maxLength={600}
            />

          </div>


          <div className="learning-form-actions">

            <button
              className="primary-button"
              type="submit"
              disabled={!file}
            >
              + Add to Library
            </button>

          </div>

        </form>

      </section>


      {/* ===================================================
          LIBRARY
          =================================================== */}

      <section className="learning-library">

        <div className="library-header">

          <div>

            <p className="eyebrow">
              KNOWLEDGE
            </p>

            <h2>
              My Learning Library
            </h2>

            <p>
              Your books, reading progress,
              notes, and study history.
            </p>

          </div>

          <span className="library-count">
            {books.length}
            <small>
              {books.length === 1
                ? " item"
                : " items"}
            </small>
          </span>

        </div>


        {/* FILTERS */}

        <div className="learning-controls">

          <div className="learning-search">

            <span>
              ⌕
            </span>

            <input
              value={search}
              onChange={(event) =>
                setSearch(
                  event.target.value
                )
              }
              placeholder="Search your library..."
            />

          </div>


          <div className="learning-filter-tabs">

            {[
              "All",
              "Reading",
              "Completed",
              "Not Started",
            ].map((item) => (
              <button
                key={item}
                type="button"
                className={
                  filter === item
                    ? "active"
                    : ""
                }
                onClick={() =>
                  setFilter(item)
                }
              >
                {item}
              </button>
            ))}

          </div>


          <select
            className="learning-sort"
            value={sort}
            onChange={(event) =>
              setSort(
                event.target.value
              )
            }
          >
            <option value="recent">
              Recently read
            </option>

            <option value="title">
              Title
            </option>

            <option value="progress">
              Progress
            </option>
          </select>

        </div>


        {/* EMPTY */}

        {filteredBooks.length === 0 ? (

          <div className="learning-empty dashboard-card">

            <div className="empty-book-icon">
              ◫
            </div>

            <h3>
              Your learning library
              is empty.
            </h3>

            <p>
              Add a PDF above and start
              building your personal
              knowledge system.
            </p>

          </div>

        ) : (

          <div className="learning-grid">

            {filteredBooks.map(
              (book) => (

                <article
                  className={`learning-card dashboard-card ${
                    book.status ===
                    "Completed"
                      ? "completed"
                      : ""
                  }`}
                  key={book.id}
                >

                  <div className="learning-card-top">

                    <div className="book-icon">
                      PDF
                    </div>

                    <div className="learning-card-actions">

                      <button
                        type="button"
                        onClick={() =>
                          handleOpenBook(
                            book
                          )
                        }
                      >
                        Read
                      </button>

                      <button
                        type="button"
                        className="danger-icon"
                        onClick={() =>
                          handleDeleteBook(
                            book
                          )
                        }
                      >
                        ×
                      </button>

                    </div>

                  </div>


                  <span className="learning-category">
                    {book.category}
                  </span>


                  <h3>
                    {book.title}
                  </h3>


                  <p className="book-author">
                    {book.author}
                  </p>


                  {book.description && (
                    <p className="book-description">
                      {book.description}
                    </p>
                  )}


                  <div className="book-status-row">

                    <span
                      className={`book-status ${
                        book.status ===
                        "Completed"
                          ? "completed"
                          : "reading"
                      }`}
                    >
                      {book.status ===
                      "Completed"
                        ? "✓ Completed"
                        : "● Reading"}
                    </span>

                    <span>
                      Page{" "}
                      {book.currentPage ||
                        1}

                      {book.totalPages
                        ? ` / ${book.totalPages}`
                        : ""}
                    </span>

                  </div>


                  <div className="book-progress">

                    <div className="book-progress-top">

                      <span>
                        READING PROGRESS
                      </span>

                      <strong>
                        {book.progress ||
                          0}
                        %
                      </strong>

                    </div>

                    <div className="book-progress-track">

                      <div
                        style={{
                          width: `${
                            book.progress ||
                            0
                          }%`,
                        }}
                      />

                    </div>

                  </div>


                  <div className="learning-card-footer">

                    <span>
                      {formatMinutes(
                        book.studyMinutes
                      )}{" "}
                      studied
                    </span>

                    <span>
                      🍅{" "}
                      {book.pomodoroSessions ||
                        0}
                    </span>

                  </div>

                </article>

              )
            )}

          </div>

        )}

      </section>


      {/* ===================================================
          READER
          =================================================== */}

      {selectedBook && readerUrl && (

        <div className="reader-overlay">

          <div className="reader-modal">

            {/* READER HEADER */}

            <header className="reader-header">

              <div className="reader-book-info">

                <button
                  type="button"
                  className="reader-close"
                  onClick={
                    closeReader
                  }
                >
                  ×
                </button>

                <div>

                  <span>
                    READING
                  </span>

                  <h2>
                    {selectedBook.title}
                  </h2>

                  <small>
                    {selectedBook.author}
                  </small>

                </div>

              </div>


              <div className="reader-header-progress">

                <strong>
                  {selectedBook.progress ||
                    0}
                  %
                </strong>

                <span>
                  Page{" "}
                  {pageNumber}
                  {numPages
                    ? ` / ${numPages}`
                    : ""}
                </span>

              </div>

            </header>


            {/* READER BODY */}

            <div className="reader-layout">

              <main className="pdf-reader">

                <Document
                  file={readerUrl}
                  onLoadSuccess={
                    handlePdfLoaded
                  }
                  loading={
                    <div className="pdf-loading">
                      Loading your book...
                    </div>
                  }
                  error={
                    <div className="pdf-loading">
                      Could not load this PDF.
                    </div>
                  }
                >

                  <Page
                    pageNumber={
                      pageNumber
                    }
                    width={
                      pageWidth
                    }
                    renderTextLayer
                    renderAnnotationLayer
                  />

                </Document>

              </main>


              {/* READER SIDEBAR */}

              <aside className="reader-sidebar">

                {/* PAGE NAVIGATION */}

                <div className="reader-panel">

                  <p className="eyebrow">
                    READING POSITION
                  </p>

                  <h3>
                    Continue reading
                  </h3>

                  <div className="page-navigation">

                    <button
                      type="button"
                      onClick={() =>
                        handlePageChange(
                          pageNumber - 1
                        )
                      }
                      disabled={
                        pageNumber <=
                        1
                      }
                    >
                      ←
                    </button>

                    <input
                      type="number"
                      min="1"
                      max={
                        numPages ||
                        undefined
                      }
                      value={
                        pageNumber
                      }
                      onChange={(
                        event
                      ) =>
                        handlePageChange(
                          event
                            .target
                            .value
                        )
                      }
                    />

                    <button
                      type="button"
                      onClick={() =>
                        handlePageChange(
                          pageNumber + 1
                        )
                      }
                      disabled={
                        numPages >
                          0 &&
                        pageNumber >=
                          numPages
                      }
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
                    Your reading position
                    is saved automatically.
                  </small>

                </div>


                {/* POMODORO */}

                <div className="reader-panel pomodoro-panel">

                  <p className="eyebrow">
                    FOCUS SESSION
                  </p>

                  <h3>
                    Pomodoro
                  </h3>

                  <span className="pomodoro-mode">
                    {pomodoroMode ===
                    "focus"
                      ? "Deep focus"
                      : "Short break"}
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
                        ? "Pause"
                        : "Start"}
                    </button>

                    <button
                      type="button"
                      onClick={
                        resetTimer
                      }
                    >
                      Reset
                    </button>

                  </div>

                  <small>
                    Completed focus
                    sessions are added
                    to this book.
                  </small>

                </div>


                {/* NOTES */}

                <div className="reader-panel">

                  <div className="notes-heading">

                    <div>

                      <p className="eyebrow">
                        KNOWLEDGE
                      </p>

                      <h3>
                        Reading Notes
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
                        ? "Hide"
                        : "Open"}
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
                      placeholder="Capture ideas, questions, insights, and important lessons..."
                      rows={8}
                    />
                  )}

                </div>


                {/* BOOK INFO */}

                <div className="reader-panel reader-info">

                  <p className="eyebrow">
                    BOOK DETAILS
                  </p>

                  <div>
                    <span>
                      Category
                    </span>

                    <strong>
                      {
                        selectedBook.category
                      }
                    </strong>
                  </div>

                  <div>
                    <span>
                      Priority
                    </span>

                    <strong>
                      {
                        selectedBook.priority
                      }
                    </strong>
                  </div>

                  <div>
                    <span>
                      Study time
                    </span>

                    <strong>
                      {formatMinutes(
                        selectedBook.studyMinutes
                      )}
                    </strong>
                  </div>

                  <div>
                    <span>
                      Sessions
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

          </div>

        </div>

      )}

    </div>
  );
}

/* =========================================================
   STAT
   ========================================================= */

function Stat({
  label,
  value,
  description,
}) {
  return (
    <div className="learning-stat">

      <span>
        {label}
      </span>

      <strong>
        {value}
      </strong>

      <small>
        {description}
      </small>

    </div>
  );
}

export default Learning;