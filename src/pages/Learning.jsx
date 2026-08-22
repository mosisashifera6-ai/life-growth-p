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
import { useLanguage } from "../context/LanguageContext";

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
   =========================================================
   IMPORTANT:
   These values remain in English internally so existing
   LocalStorage data and filtering continue to work.
   They are translated only when displayed.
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
   TRANSLATIONS
   ========================================================= */

const LEARNING_TRANSLATIONS = {
  en: {
    /* HERO */
    grow: "GROW",
    learnDeeply: "Learn deeply.",
    becomeCapable: "Become capable.",
    heroDescription:
      "Build a personal learning library, read your books, track exactly where you stopped, and turn focused study into lasting knowledge.",
    learning: "LEARNING",

    /* STATS */
    learningItems: "LEARNING ITEMS",
    booksAndSkills: "Books and skills",
    active: "ACTIVE",
    currentlyLearning: "Currently learning",
    completed: "COMPLETED",
    finishedLearning: "Finished learning",
    averageProgress: "AVERAGE PROGRESS",
    acrossYourLibrary: "Across your library",
    studyTime: "STUDY TIME",
    focusedLearning: "Focused learning",

    /* ADD BOOK */
    newLearning: "NEW LEARNING",
    addBookTitle: "Add a book to your library",
    addBookDescription:
      "Import a PDF and continue reading from exactly where you stopped.",
    pdfBook: "PDF book",
    bookTitle: "Book title",
    enterBookTitle: "Enter the book title",
    author: "Author",
    authorName: "Author name",
    category: "Category",
    priority: "Priority",
    description: "Description",
    whatLearn:
      "What do you want to learn from this book?",
    addToLibrary: "Add to Library",
    choosePdf:
      "Please choose a PDF book first.",
    couldNotSavePdf:
      "Could not save the PDF.",

    /* LIBRARY */
    knowledge: "KNOWLEDGE",
    myLearningLibrary: "My Learning Library",
    libraryDescription:
      "Your books, reading progress, notes, and study history.",
    item: "item",
    items: "items",
    searchLibrary: "Search your library...",
    all: "All",
    reading: "Reading",
    notStarted: "Not Started",
    recentlyRead: "Recently read",
    title: "Title",
    progress: "Progress",
    emptyLibraryTitle:
      "Your learning library is empty.",
    emptyLibraryDescription:
      "Add a PDF above and start building your personal knowledge system.",
    read: "Read",
    completedStatus: "✓ Completed",
    readingStatus: "● Reading",
    page: "Page",
    readingProgress: "READING PROGRESS",
    studied: "studied",

    /* DELETE */
    deleteBookConfirm:
      'Delete "{title}" from your learning library?',

    /* READER */
    reading: "READING",
    close: "Close",
    loadingBook: "Loading your book...",
    couldNotLoadPdf:
      "Could not load this PDF.",
    readingPosition: "READING POSITION",
    continueReading: "Continue reading",
    readingPositionSaved:
      "Your reading position is saved automatically.",

    /* POMODORO */
    focusSession: "FOCUS SESSION",
    pomodoro: "Pomodoro",
    deepFocus: "Deep focus",
    shortBreak: "Short break",
    pause: "Pause",
    start: "Start",
    reset: "Reset",
    completedFocusSessions:
      "Completed focus sessions are added to this book.",

    /* NOTES */
    readingNotes: "Reading Notes",
    hide: "Hide",
    open: "Open",
    notesPlaceholder:
      "Capture ideas, questions, insights, and important lessons...",

    /* BOOK DETAILS */
    bookDetails: "BOOK DETAILS",
    studyTimeLabel: "Study time",
    sessions: "Sessions",
  },

  om: {
    /* HERO */
    grow: "GUDDADHU",
    learnDeeply: "Gadifageenyaan baradhu.",
    becomeCapable: "Dandeettii qabaadhu.",
    heroDescription:
      "Kuusaa barnootaa dhuunfaa kee ijaari, kitaabota kee dubbisi, bakka itti dhaabde sirriitti hordofi, akkasumas barnoota xiyyeeffannoo qabu gara beekumsa yeroo dheeraa turutti jijjiiri.",
    learning: "BARNOOTA",

    /* STATS */
    learningItems: "WANTOOTA BARNOOTAA",
    booksAndSkills: "Kitaabota fi dandeettiilee",
    active: "HOJII IRRA JIRA",
    currentlyLearning: "Amma barachaa jirtu",
    completed: "XUMURAME",
    finishedLearning: "Barnoota xumurame",
    averageProgress: "GUDDINA GIDDU-GALEESSAA",
    acrossYourLibrary: "Kuusaa barnootaa kee hunda keessatti",
    studyTime: "YEROO BARNOOTAA",
    focusedLearning: "Barnoota xiyyeeffannoo qabu",

    /* ADD BOOK */
    newLearning: "BARNOOTA HAARAA",
    addBookTitle: "Kitaaba gara kuusaa keetti dabali",
    addBookDescription:
      "PDF galchiitii bakka itti dhaabde irraa itti fufi.",
    pdfBook: "Kitaaba PDF",
    bookTitle: "Maqaa kitaabaa",
    enterBookTitle: "Maqaa kitaabaa galchi",
    author: "Barreessaa",
    authorName: "Maqaa barreessaa",
    category: "Ramaddii",
    priority: "Dursa",
    description: "Ibsa",
    whatLearn:
      "Kitaaba kana irraa maal barachuu barbaadda?",
    addToLibrary: "Kuusaatti Dabali",
    choosePdf:
      "Mee dura kitaaba PDF filadhu.",
    couldNotSavePdf:
      "PDF kana kuusuu hin dandeenye.",

    /* LIBRARY */
    knowledge: "BEEKUMSA",
    myLearningLibrary: "Kuusaa Barnootaa Koo",
    libraryDescription:
      "Kitaabota kee, guddina dubbisaa, yaadannoo fi seenaa yeroo barnootaa kee.",
    item: "wanta",
    items: "wanta",
    searchLibrary: "Kuusaa kee keessatti barbaadi...",
    all: "Hunda",
    reading: "DUBBISAA JIRA",
    notStarted: "HIN JALQABNE",
    recentlyRead: "Dhiyeenya dubbifame",
    title: "Mata-duree",
    progress: "Guddina",
    emptyLibraryTitle:
      "Kuusaan barnootaa kee duwwaa dha.",
    emptyLibraryDescription:
      "PDF armaan olitti jiru dabaliitii sirna beekumsa dhuunfaa kee ijaaruu jalqabi.",
    read: "Dubbisi",
    completedStatus: "✓ Xumurame",
    readingStatus: "● Dubbisaa jira",
    page: "Fuula",
    readingProgress: "GUDDINA DUBBISAA",
    studied: "baratame",

    /* DELETE */
    deleteBookConfirm:
      'Kitaaba "{title}" kuusaa barnootaa kee keessaa haqhuu barbaaddaa?',

    /* READER */
    reading: "DUBBISAA JIRA",
    close: "Cufi",
    loadingBook: "Kitaaba kee fe'aa jira...",
    couldNotLoadPdf:
      "PDF kana fe'uu hin dandeenye.",
    readingPosition: "BAKKA DUBBISAA JIRTU",
    continueReading: "Dubbisa itti fufi",
    readingPositionSaved:
      "Bakka dubbisaa jirtu ofumaan ni kuufama.",

    /* POMODORO */
    focusSession: "YEROO XIYYEEFFANNAA",
    pomodoro: "Pomodoro",
    deepFocus: "Xiyyeeffannoo gadi fagoo",
    shortBreak: "Boqonnaa gabaabaa",
    pause: "Dhaabi",
    start: "Jalqabi",
    reset: "Irra Deebi'i",
    completedFocusSessions:
      "Yeroon xiyyeeffannoo xumurame kitaaba kana irratti ni dabalama.",

    /* NOTES */
    readingNotes: "Yaadannoo Dubbisaa",
    hide: "Dhoki",
    open: "Bani",
    notesPlaceholder:
      "Yaada, gaaffii, hubannoo fi barumsa barbaachisaa asitti barreessi...",

    /* BOOK DETAILS */
    bookDetails: "BAL'INA KITAABAA",
    studyTimeLabel: "Yeroo barnootaa",
    sessions: "Yeroo xiyyeeffannoo",
  },

  am: {
    /* HERO */
    grow: "እድገት",
    learnDeeply: "በጥልቀት ተማር።",
    becomeCapable: "ብቁ ሁን።",
    heroDescription:
      "የግል የመማሪያ ቤተ-መጽሐፍት ይገንቡ፣ መጽሐፍትዎን ያንብቡ፣ ያቆሙበትን ቦታ በትክክል ይከታተሉ እና በትኩረት የሚደረግ ጥናትን ወደ ዘላቂ እውቀት ይቀይሩ።",
    learning: "ትምህርት",

    /* STATS */
    learningItems: "የመማሪያ ነገሮች",
    booksAndSkills: "መጽሐፍት እና ክህሎቶች",
    active: "በመማር ላይ",
    currentlyLearning: "አሁን በመማር ላይ",
    completed: "ተጠናቋል",
    finishedLearning: "የተጠናቀቁ ትምህርቶች",
    averageProgress: "አማካይ እድገት",
    acrossYourLibrary: "በሁሉም ቤተ-መጽሐፍትዎ",
    studyTime: "የጥናት ጊዜ",
    focusedLearning: "በትኩረት የሚደረግ ትምህርት",

    /* ADD BOOK */
    newLearning: "አዲስ ትምህርት",
    addBookTitle: "መጽሐፍ ወደ ቤተ-መጽሐፍትዎ ያክሉ",
    addBookDescription:
      "PDF ያስገቡ እና ያቆሙበት ቦታ በትክክል ከዚያ ይቀጥሉ።",
    pdfBook: "PDF መጽሐፍ",
    bookTitle: "የመጽሐፉ ርዕስ",
    enterBookTitle: "የመጽሐፉን ርዕስ ያስገቡ",
    author: "ደራሲ",
    authorName: "የደራሲው ስም",
    category: "ምድብ",
    priority: "ቅድሚያ",
    description: "መግለጫ",
    whatLearn:
      "ከዚህ መጽሐፍ ምን መማር ይፈልጋሉ?",
    addToLibrary: "ወደ ቤተ-መጽሐፍት ያክሉ",
    choosePdf:
      "እባክዎ መጀመሪያ PDF መጽሐፍ ይምረጡ።",
    couldNotSavePdf:
      "PDF ማስቀመጥ አልተቻለም።",

    /* LIBRARY */
    knowledge: "እውቀት",
    myLearningLibrary: "የእኔ የመማሪያ ቤተ-መጽሐፍት",
    libraryDescription:
      "መጽሐፍትዎ፣ የንባብ እድገትዎ፣ ማስታወሻዎችዎ እና የጥናት ታሪክዎ።",
    item: "ነገር",
    items: "ነገሮች",
    searchLibrary: "በቤተ-መጽሐፍትዎ ውስጥ ይፈልጉ...",
    all: "ሁሉም",
    reading: "በማንበብ ላይ",
    notStarted: "አልተጀመረም",
    recentlyRead: "በቅርቡ የተነበበ",
    title: "ርዕስ",
    progress: "እድገት",
    emptyLibraryTitle:
      "የመማሪያ ቤተ-መጽሐፍትዎ ባዶ ነው።",
    emptyLibraryDescription:
      "ከላይ ያለውን PDF ያክሉ እና የግል የእውቀት ስርዓትዎን መገንባት ይጀምሩ።",
    read: "አንብብ",
    completedStatus: "✓ ተጠናቋል",
    readingStatus: "● በማንበብ ላይ",
    page: "ገጽ",
    readingProgress: "የንባብ እድገት",
    studied: "ተምሯል",

    /* DELETE */
    deleteBookConfirm:
      '“{title}” ከየመማሪያ ቤተ-መጽሐፍትዎ ማጥፋት ይፈልጋሉ?',

    /* READER */
    reading: "ንባብ",
    close: "ዝጋ",
    loadingBook: "መጽሐፍዎን በመጫን ላይ...",
    couldNotLoadPdf:
      "ይህን PDF መጫን አልተቻለም።",
    readingPosition: "የንባብ ቦታ",
    continueReading: "ንባብዎን ይቀጥሉ",
    readingPositionSaved:
      "የንባብ ቦታዎ በራስ-ሰር ይቀመጣል።",

    /* POMODORO */
    focusSession: "የትኩረት ክፍለ ጊዜ",
    pomodoro: "Pomodoro",
    deepFocus: "ጥልቅ ትኩረት",
    shortBreak: "አጭር እረፍት",
    pause: "አቁም",
    start: "ጀምር",
    reset: "ዳግም አስጀምር",
    completedFocusSessions:
      "የተጠናቀቁ የትኩረት ክፍለ ጊዜዎች ወደዚህ መጽሐፍ ይጨመራሉ።",

    /* NOTES */
    readingNotes: "የንባብ ማስታወሻዎች",
    hide: "ደብቅ",
    open: "ክፈት",
    notesPlaceholder:
      "ሀሳቦችን፣ ጥያቄዎችን፣ ግንዛቤዎችን እና አስፈላጊ ትምህርቶችን እዚህ ይመዝግቡ...",

    /* BOOK DETAILS */
    bookDetails: "የመጽሐፍ ዝርዝሮች",
    studyTimeLabel: "የጥናት ጊዜ",
    sessions: "ክፍለ ጊዜዎች",
  },
};

/* =========================================================
   CATEGORY TRANSLATIONS
   ========================================================= */

const CATEGORY_TRANSLATIONS = {
  en: {
    Programming: "Programming",
    Cybersecurity: "Cybersecurity",
    "Artificial Intelligence": "Artificial Intelligence",
    "Computer Science": "Computer Science",
    Business: "Business",
    Finance: "Finance",
    "Personal Development": "Personal Development",
    Communication: "Communication",
    Other: "Other",
  },

  om: {
    Programming: "Sagantaa Kompiitaraa",
    Cybersecurity: "Nageenya Saayibarii",
    "Artificial Intelligence": "Intelligence Artifishaal",
    "Computer Science": "Saayinsii Kompiitaraa",
    Business: "Daldala",
    Finance: "Faayinaansii",
    "Personal Development": "Guddina Dhuunfaa",
    Communication: "Walqunnamtii",
    Other: "Kan Biraa",
  },

  am: {
    Programming: "ፕሮግራሚንግ",
    Cybersecurity: "የሳይበር ደህንነት",
    "Artificial Intelligence": "ሰው ሰራሽ እውቀት",
    "Computer Science": "የኮምፒውተር ሳይንስ",
    Business: "ንግድ",
    Finance: "ፋይናንስ",
    "Personal Development": "የግል እድገት",
    Communication: "ግንኙነት",
    Other: "ሌላ",
  },
};

/* =========================================================
   PRIORITY TRANSLATIONS
   ========================================================= */

const PRIORITY_TRANSLATIONS = {
  en: {
    Low: "Low",
    Medium: "Medium",
    High: "High",
  },

  om: {
    Low: "Xiqqaa",
    Medium: "Giddugaleessa",
    High: "Olaanaa",
  },

  am: {
    Low: "ዝቅተኛ",
    Medium: "መካከለኛ",
    High: "ከፍተኛ",
  },
};

/* =========================================================
   FORMAT HELPERS
   ========================================================= */

const getLanguageCode = (language) => {
  if (
    language === "om" ||
    language === "am"
  ) {
    return language;
  }

  return "en";
};

/* =========================================================
   LEARNING
   ========================================================= */

function Learning() {
  const languageContext =
    useLanguage();

  /*
   * Supports the common names used by the
   * LanguageContext implementation.
   */
  const language = getLanguageCode(
    languageContext?.language ||
      languageContext?.lang ||
      languageContext?.locale ||
      "en"
  );

  const dictionary =
    LEARNING_TRANSLATIONS[
      language
    ] || LEARNING_TRANSLATIONS.en;

  const tr = (key) =>
    dictionary[key] ||
    LEARNING_TRANSLATIONS.en[key] ||
    key;

  const translateCategory = (
    value
  ) =>
    CATEGORY_TRANSLATIONS[
      language
    ]?.[value] ||
    CATEGORY_TRANSLATIONS.en[value] ||
    value;

  const translatePriority = (
    value
  ) =>
    PRIORITY_TRANSLATIONS[
      language
    ]?.[value] ||
    PRIORITY_TRANSLATIONS.en[value] ||
    value;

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
        tr("choosePdf")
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
        tr("couldNotSavePdf")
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
    const message =
      tr("deleteBookConfirm").replace(
        "{title}",
        book.title
      );

    const confirmed =
      window.confirm(message);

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
     FORMAT MINUTES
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
            {tr("grow")}
          </div>

          <h1>
            {tr("learnDeeply")}
            <span>
              {tr("becomeCapable")}
            </span>
          </h1>

          <p>
            {tr("heroDescription")}
          </p>

        </div>

        <div className="learning-hero-orb">
          <div>
            <strong>
              {stats.progress}%
            </strong>

            <span>
              {tr("learning")}
            </span>
          </div>
        </div>

      </section>


      {/* ===================================================
          STATS
          =================================================== */}

      <section className="learning-stats">

        <Stat
          label={tr("learningItems")}
          value={stats.total}
          description={tr(
            "booksAndSkills"
          )}
        />

        <Stat
          label={tr("active")}
          value={stats.active}
          description={tr(
            "currentlyLearning"
          )}
        />

        <Stat
          label={tr("completed")}
          value={stats.completed}
          description={tr(
            "finishedLearning"
          )}
        />

        <Stat
          label={tr(
            "averageProgress"
          )}
          value={`${stats.progress}%`}
          description={tr(
            "acrossYourLibrary"
          )}
        />

        <Stat
          label={tr("studyTime")}
          value={formatMinutes(
            stats.totalStudyMinutes
          )}
          description={tr(
            "focusedLearning"
          )}
        />

      </section>


      {/* ===================================================
          ADD BOOK
          =================================================== */}

      <section className="learning-builder dashboard-card">

        <div className="learning-builder-header">

          <div>

            <p className="eyebrow">
              {tr("newLearning")}
            </p>

            <h2>
              {tr("addBookTitle")}
            </h2>

            <p>
              {tr(
                "addBookDescription"
              )}
            </p>

          </div>

        </div>


        <form
          className="learning-form"
          onSubmit={handleAddBook}
        >

          <div className="form-group">

            <label>
              {tr("pdfBook")}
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
                {tr("bookTitle")}
              </label>

              <input
                type="text"
                value={title}
                onChange={(event) =>
                  setTitle(
                    event.target.value
                  )
                }
                placeholder={tr(
                  "enterBookTitle"
                )}
                maxLength={150}
              />

            </div>


            <div className="form-group">

              <label>
                {tr("author")}
              </label>

              <input
                type="text"
                value={author}
                onChange={(event) =>
                  setAuthor(
                    event.target.value
                  )
                }
                placeholder={tr(
                  "authorName"
                )}
                maxLength={100}
              />

            </div>


            <div className="form-group">

              <label>
                {tr("category")}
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
                      {translateCategory(
                        item
                      )}
                    </option>
                  )
                )}
              </select>

            </div>


            <div className="form-group">

              <label>
                {tr("priority")}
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
                      {translatePriority(
                        item
                      )}
                    </option>
                  )
                )}
              </select>

            </div>

          </div>


          <div className="form-group">

            <label>
              {tr("description")}
            </label>

            <textarea
              value={description}
              onChange={(event) =>
                setDescription(
                  event.target.value
                )
              }
              placeholder={tr(
                "whatLearn"
              )}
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
              + {tr("addToLibrary")}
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
              {tr("knowledge")}
            </p>

            <h2>
              {tr("myLearningLibrary")}
            </h2>

            <p>
              {tr(
                "libraryDescription"
              )}
            </p>

          </div>

          <span className="library-count">
            {books.length}

            <small>
              {" "}
              {books.length === 1
                ? tr("item")
                : tr("items")}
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
              placeholder={tr(
                "searchLibrary"
              )}
            />

          </div>


          <div className="learning-filter-tabs">

            {[
              {
                value: "All",
                label: tr("all"),
              },
              {
                value: "Reading",
                label: tr("reading"),
              },
              {
                value: "Completed",
                label: tr("completed"),
              },
              {
                value: "Not Started",
                label: tr("notStarted"),
              },
            ].map((item) => (
              <button
                key={item.value}
                type="button"
                className={
                  filter === item.value
                    ? "active"
                    : ""
                }
                onClick={() =>
                  setFilter(
                    item.value
                  )
                }
              >
                {item.label}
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
              {tr("recentlyRead")}
            </option>

            <option value="title">
              {tr("title")}
            </option>

            <option value="progress">
              {tr("progress")}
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
              {tr(
                "emptyLibraryTitle"
              )}
            </h3>

            <p>
              {tr(
                "emptyLibraryDescription"
              )}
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
                        {tr("read")}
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
                    {translateCategory(
                      book.category
                    )}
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
                        ? tr(
                            "completedStatus"
                          )
                        : tr(
                            "readingStatus"
                          )}
                    </span>

                    <span>
                      {tr("page")}{" "}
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
                        {tr(
                          "readingProgress"
                        )}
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
                      {tr("studied")}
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
                  aria-label={tr(
                    "close"
                  )}
                  title={tr(
                    "close"
                  )}
                >
                  ×
                </button>

                <div>

                  <span>
                    {tr("reading")}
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
                  {tr("page")}{" "}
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
                      {tr(
                        "loadingBook"
                      )}
                    </div>
                  }
                  error={
                    <div className="pdf-loading">
                      {tr(
                        "couldNotLoadPdf"
                      )}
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
                      onClick={() =>
                        handlePageChange(
                          pageNumber - 1
                        )
                      }
                      disabled={
                        pageNumber <=
                        1
                      }
                      aria-label="Previous page"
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
                      aria-label="Next page"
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
                    {pomodoroMode ===
                    "focus"
                      ? tr(
                          "deepFocus"
                        )
                      : tr(
                          "shortBreak"
                        )}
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
                        {tr(
                          "knowledge"
                        )}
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


                {/* BOOK INFO */}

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