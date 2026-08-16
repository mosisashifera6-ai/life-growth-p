import { useCallback, useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "lifeGrowth_learning";
const DB_NAME = "lifeGrowthLearningDB";
const DB_VERSION = 1;
const STORE_NAME = "pdfFiles";

/* =========================================================
   DEFAULT DATA
   ========================================================= */

const DEFAULT_DATA = {
  books: [],
};

/* =========================================================
   ID
   ========================================================= */

function createId() {
  if (
    typeof crypto !== "undefined" &&
    crypto.randomUUID
  ) {
    return crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random()
    .toString(36)
    .slice(2)}`;
}

/* =========================================================
   INDEXED DB
   ========================================================= */

function openDatabase() {
  return new Promise((resolve, reject) => {
    if (!("indexedDB" in window)) {
      reject(
        new Error(
          "IndexedDB is not supported by this browser."
        )
      );

      return;
    }

    const request = indexedDB.open(
      DB_NAME,
      DB_VERSION
    );

    request.onupgradeneeded = () => {
      const db = request.result;

      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };

    request.onsuccess = () => {
      resolve(request.result);
    };

    request.onerror = () => {
      reject(request.error);
    };
  });
}

/* =========================================================
   SAVE PDF FILE
   ========================================================= */

async function savePdfFile(id, file) {
  const db = await openDatabase();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(
      STORE_NAME,
      "readwrite"
    );

    const store =
      transaction.objectStore(STORE_NAME);

    store.put(file, id);

    transaction.oncomplete = () => {
      db.close();
      resolve(true);
    };

    transaction.onerror = () => {
      db.close();
      reject(transaction.error);
    };
  });
}

/* =========================================================
   GET PDF FILE
   ========================================================= */

async function getPdfFile(id) {
  const db = await openDatabase();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(
      STORE_NAME,
      "readonly"
    );

    const store =
      transaction.objectStore(STORE_NAME);

    const request = store.get(id);

    request.onsuccess = () => {
      db.close();
      resolve(request.result || null);
    };

    request.onerror = () => {
      db.close();
      reject(request.error);
    };
  });
}

/* =========================================================
   DELETE PDF FILE
   ========================================================= */

async function deletePdfFile(id) {
  const db = await openDatabase();

  return new Promise((resolve, reject) => {
    const transaction = db.transaction(
      STORE_NAME,
      "readwrite"
    );

    const store =
      transaction.objectStore(STORE_NAME);

    store.delete(id);

    transaction.oncomplete = () => {
      db.close();
      resolve(true);
    };

    transaction.onerror = () => {
      db.close();
      reject(transaction.error);
    };
  });
}

/* =========================================================
   LOAD METADATA
   ========================================================= */

function loadData() {
  try {
    const saved =
      localStorage.getItem(STORAGE_KEY);

    if (!saved) {
      return DEFAULT_DATA;
    }

    const parsed = JSON.parse(saved);

    return {
      books: Array.isArray(parsed.books)
        ? parsed.books
        : [],
    };
  } catch (error) {
    console.error(
      "Failed to load learning data:",
      error
    );

    return DEFAULT_DATA;
  }
}

/* =========================================================
   HOOK
   ========================================================= */

export function useLearning() {
  const [data, setData] = useState(loadData);

  const [selectedBookId, setSelectedBookId] =
    useState(null);

  const [readerFile, setReaderFile] =
    useState(null);

  const [readerUrl, setReaderUrl] =
    useState("");

  /* =======================================================
     SAVE METADATA
     ======================================================= */

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(data)
      );
    } catch (error) {
      console.error(
        "Failed to save learning data:",
        error
      );
    }
  }, [data]);

  /* =======================================================
     CLEAN BLOB URL
     ======================================================= */

  useEffect(() => {
    return () => {
      if (readerUrl) {
        URL.revokeObjectURL(readerUrl);
      }
    };
  }, [readerUrl]);

  /* =======================================================
     BOOKS
     ======================================================= */

  const books = data.books;

  const selectedBook = useMemo(
    () =>
      books.find(
        (book) => book.id === selectedBookId
      ) || null,
    [books, selectedBookId]
  );

  /* =======================================================
     STATISTICS
     ======================================================= */

  const stats = useMemo(() => {
    const total = books.length;

    const completed = books.filter(
      (book) =>
        book.status === "Completed"
    ).length;

    const active = books.filter(
      (book) =>
        book.status === "Reading" ||
        book.status === "Active"
    ).length;

    const progress =
      total > 0
        ? Math.round(
            books.reduce(
              (sum, book) =>
                sum +
                Number(book.progress || 0),
              0
            ) / total
          )
        : 0;

    const totalStudyMinutes =
      books.reduce(
        (sum, book) =>
          sum +
          Number(
            book.studyMinutes || 0
          ),
        0
      );

    return {
      total,
      active,
      completed,
      progress,
      totalStudyMinutes,
    };
  }, [books]);

  /* =======================================================
     ADD BOOK
     ======================================================= */

  const addBook = useCallback(
    async ({
      file,
      title,
      author,
      category,
      priority,
      description,
    }) => {
      if (!file) {
        throw new Error(
          "A PDF file is required."
        );
      }

      const id = createId();

      const book = {
        id,

        title:
          title?.trim() ||
          file.name.replace(
            /\.pdf$/i,
            ""
          ),

        author:
          author?.trim() ||
          "Unknown author",

        category:
          category || "Other",

        priority:
          priority || "Medium",

        description:
          description?.trim() || "",

        fileName: file.name,

        fileSize: file.size,

        currentPage: 1,

        totalPages: 0,

        progress: 0,

        status: "Reading",

        notes: "",

        studyMinutes: 0,

        pomodoroSessions: 0,

        lastReadAt:
          new Date().toISOString(),

        createdAt:
          new Date().toISOString(),

        updatedAt:
          new Date().toISOString(),
      };

      await savePdfFile(id, file);

      setData((current) => ({
        ...current,
        books: [
          book,
          ...current.books,
        ],
      }));

      return book;
    },
    []
  );

  /* =======================================================
     UPDATE BOOK
     ======================================================= */

  const updateBook = useCallback(
    (id, changes) => {
      setData((current) => ({
        ...current,

        books: current.books.map(
          (book) =>
            book.id === id
              ? {
                  ...book,
                  ...changes,
                  updatedAt:
                    new Date().toISOString(),
                }
              : book
        ),
      }));
    },
    []
  );

  /* =======================================================
     DELETE BOOK
     ======================================================= */

  const deleteBook = useCallback(
    async (id) => {
      await deletePdfFile(id);

      setData((current) => ({
        ...current,
        books: current.books.filter(
          (book) => book.id !== id
        ),
      }));

      if (selectedBookId === id) {
        setSelectedBookId(null);
        setReaderFile(null);
        setReaderUrl("");
      }
    },
    [selectedBookId]
  );

  /* =======================================================
     OPEN BOOK
     ======================================================= */

  const openBook = useCallback(
    async (book) => {
      try {
        const file =
          await getPdfFile(book.id);

        if (!file) {
          throw new Error(
            "PDF file could not be found."
          );
        }

        if (readerUrl) {
          URL.revokeObjectURL(
            readerUrl
          );
        }

        const url =
          URL.createObjectURL(file);

        setSelectedBookId(book.id);

        setReaderFile(file);

        setReaderUrl(url);

        updateBook(book.id, {
          status:
            book.status === "Completed"
              ? "Completed"
              : "Reading",

          lastReadAt:
            new Date().toISOString(),
        });
      } catch (error) {
        console.error(
          "Failed to open book:",
          error
        );

        alert(
          "Unable to open this PDF."
        );
      }
    },
    [readerUrl, updateBook]
  );

  /* =======================================================
     CLOSE READER
     ======================================================= */

  const closeReader = useCallback(() => {
    setSelectedBookId(null);
    setReaderFile(null);

    if (readerUrl) {
      URL.revokeObjectURL(readerUrl);
    }

    setReaderUrl("");
  }, [readerUrl]);

  /* =======================================================
     PAGE UPDATE
     ======================================================= */

  const updatePage = useCallback(
    (id, page, totalPages) => {
      const safeTotal =
        Number(totalPages) || 0;

      const safePage = Math.min(
        Math.max(
          Number(page) || 1,
          1
        ),
        safeTotal || Number.MAX_SAFE_INTEGER
      );

      const progress =
        safeTotal > 0
          ? Math.min(
              100,
              Math.round(
                (safePage /
                  safeTotal) *
                  100
              )
            )
          : 0;

      updateBook(id, {
        currentPage: safePage,
        totalPages: safeTotal,
        progress,

        status:
          progress >= 100
            ? "Completed"
            : "Reading",

        lastReadAt:
          new Date().toISOString(),
      });
    },
    [updateBook]
  );

  /* =======================================================
     SET TOTAL PAGES
     ======================================================= */

  const setTotalPages = useCallback(
    (id, totalPages) => {
      const book = books.find(
        (item) => item.id === id
      );

      if (!book) return;

      updatePage(
        id,
        book.currentPage || 1,
        totalPages
      );
    },
    [books, updatePage]
  );

  /* =======================================================
     NEXT PAGE
     ======================================================= */

  const nextPage = useCallback(() => {
    if (!selectedBook) return;

    const next =
      Number(
        selectedBook.currentPage || 1
      ) + 1;

    if (
      selectedBook.totalPages &&
      next >
        selectedBook.totalPages
    ) {
      return;
    }

    updatePage(
      selectedBook.id,
      next,
      selectedBook.totalPages
    );
  }, [selectedBook, updatePage]);

  /* =======================================================
     PREVIOUS PAGE
     ======================================================= */

  const previousPage =
    useCallback(() => {
      if (!selectedBook) return;

      const previous =
        Number(
          selectedBook.currentPage ||
            1
        ) - 1;

      updatePage(
        selectedBook.id,
        Math.max(
          previous,
          1
        ),
        selectedBook.totalPages
      );
    }, [selectedBook, updatePage]);

  /* =======================================================
     NOTES
     ======================================================= */

  const updateNotes = useCallback(
    (id, notes) => {
      updateBook(id, {
        notes,
      });
    },
    [updateBook]
  );

  /* =======================================================
     POMODORO
     ======================================================= */

  const addStudyMinutes =
    useCallback(
      (id, minutes) => {
        const book = books.find(
          (item) =>
            item.id === id
        );

        if (!book) return;

        updateBook(id, {
          studyMinutes:
            Number(
              book.studyMinutes || 0
            ) + Number(minutes || 0),

          pomodoroSessions:
            Number(
              book.pomodoroSessions ||
                0
            ) + 1,

          lastReadAt:
            new Date().toISOString(),
        });
      },
      [books, updateBook]
    );

  return {
    books,

    selectedBook,

    readerFile,

    readerUrl,

    stats,

    addBook,
    updateBook,
    deleteBook,

    openBook,
    closeReader,

    updatePage,
    setTotalPages,

    nextPage,
    previousPage,

    updateNotes,

    addStudyMinutes,
  };
}

export default useLearning;