import { useEffect, useState } from "react";
import { getAllBooks, updateBook, deleteBook } from "../services/book.service";
import EditBook from "./EditBook";
import DeleteBook from "./DeleteBook";
import type { BookDto } from "../types/BookDto";

function Home() {
  const [books, setBooks] = useState<BookDto[]>([]);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [bookToEdit, setBookToEdit] = useState<BookDto | null>(null);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [bookToDelete, setBookToDelete] = useState<BookDto | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Get base URL from environment or use default
  const BASE_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:8080';

  useEffect(() => {
    getBooks();
  }, []);

  const getBooks = () => {
    setIsLoading(true);
    getAllBooks()
      .then((response) => {
        console.log("response = ", response.data);
        setBooks(response.data);
      })
      .catch((error) => {
        console.log("error = ", error);
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  // Helper function to get full image URL
  const getImageUrl = (bookCoverUrl: string | undefined) => {
    if (!bookCoverUrl) return null;
    
    // If the URL already starts with http/https, return it as is
    if (bookCoverUrl.startsWith('http://') || bookCoverUrl.startsWith('https://')) {
      return bookCoverUrl;
    }
    
    // Otherwise, prepend the base URL
    // Remove leading slash from bookCoverUrl if it exists to avoid double slashes
    const cleanPath = bookCoverUrl.startsWith('/') ? bookCoverUrl : `/${bookCoverUrl}`;
    return `${BASE_URL}${cleanPath}`;
  };

  const handleEdit = (book: BookDto) => {
    setBookToEdit(book);
    setIsEditDialogOpen(true);
  };

  const handleOnClose = () => {
    setBookToEdit(null);
    setIsEditDialogOpen(false);
  };

  const handleUpdateBook = (updatedBook: BookDto, bookCoverFile?: File) => {
    const submitData = new FormData();
    submitData.append("bookDtoJson", JSON.stringify(updatedBook));

    if (bookCoverFile) {
      submitData.append("file", bookCoverFile);
    }

    updateBook(submitData, updatedBook.isbn)
      .then((response) => {
        console.log("Update book response = ", response);
        getBooks();
        handleOnClose();
      })
      .catch((error) => {
        console.log("Error updating book : ", error);
      });
  };

  const handleDelete = (book: BookDto) => {
    setBookToDelete(book);
    setIsDeleteDialogOpen(true);
  };

  const handleDeleteClose = () => {
    setBookToDelete(null);
    setIsDeleteDialogOpen(false);
  };

  const handleConfirmDelete = (isbn: number) => {
    deleteBook(isbn)
      .then((response) => {
        console.log("Delete book response = ", response);
        getBooks();
        handleDeleteClose();
      })
      .catch((error) => {
        console.log("Error deleting book : ", error);
      });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="mt-4 text-gray-600 font-medium">Loading books...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4">
            Book Collection
          </h1>
          <p className="text-gray-600 text-lg">
            Explore our curated collection of books
          </p>
          <div className="mt-2 h-1 w-24 bg-gradient-to-r from-blue-600 to-indigo-600 mx-auto rounded-full"></div>
        </div>

        {books.length === 0 ? (
          <div className="text-center py-20">
            <div className="inline-flex items-center justify-center w-24 h-24 bg-gray-200 rounded-full mb-6">
              <svg
                className="w-12 h-12 text-gray-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              No Books Found
            </h3>
            <p className="text-gray-600 mb-6">
              Start building your collection by adding your first book
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {books.map((book) => {
              const imageUrl = getImageUrl(book.bookCoverUrl);
              
              return (
                <div
                  key={book.isbn}
                  className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
                >
                  <div className="relative h-64 bg-gradient-to-br from-blue-100 to-indigo-100 overflow-hidden">
                    {imageUrl ? (
                      <img
                        src={imageUrl}
                        alt={book.title}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          // Fallback if image fails to load
                          const target = e.target as HTMLImageElement;
                          target.style.display = 'none';
                          const parent = target.parentElement;
                          if (parent) {
                            parent.innerHTML = `
                              <div class="flex items-center justify-center h-full">
                                <svg class="w-24 h-24 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/>
                                </svg>
                              </div>
                            `;
                          }
                        }}
                      />
                    ) : (
                      <div className="flex items-center justify-center h-full">
                        <svg
                          className="w-24 h-24 text-gray-300"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={1}
                            d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                          />
                        </svg>
                      </div>
                    )}
                    <div className="absolute top-3 right-3 bg-white px-3 py-1 rounded-full shadow-md">
                      <span className="text-sm font-bold text-blue-600">
                        ${book.price}
                      </span>
                    </div>
                  </div>

                  <div className="p-5">
                    <h2 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2 min-h-[3.5rem]">
                      {book.title}
                    </h2>
                    
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center text-sm text-gray-600">
                        <svg
                          className="w-4 h-4 mr-2 text-gray-400"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                          />
                        </svg>
                        <span className="line-clamp-1">{book.author}</span>
                      </div>

                      {book.category && (
                        <div className="flex items-center text-sm text-gray-600">
                          <svg
                            className="w-4 h-4 mr-2 text-gray-400"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"
                            />
                          </svg>
                          <span className="line-clamp-1">{book.category}</span>
                        </div>
                      )}

                      <div className="flex items-center text-sm text-gray-600">
                        <svg
                          className="w-4 h-4 mr-2 text-gray-400"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
                          />
                        </svg>
                        <span>Stock: {book.quantity}</span>
                      </div>
                    </div>

                    {book.description && (
                      <p className="text-sm text-gray-500 mb-4 line-clamp-2">
                        {book.description}
                      </p>
                    )}

                    <div className="flex gap-3 pt-4 border-t border-gray-100">
                      <button
                        className="flex-1 bg-gradient-to-r from-yellow-500 to-orange-500 text-white py-2.5 px-4 rounded-lg font-medium hover:from-yellow-600 hover:to-orange-600 transition-all duration-200 shadow-md hover:shadow-lg transform hover:scale-105"
                        onClick={() => handleEdit(book)}
                      >
                        Edit
                      </button>
                      <button
                        className="flex-1 bg-gradient-to-r from-red-500 to-pink-500 text-white py-2.5 px-4 rounded-lg font-medium hover:from-red-600 hover:to-pink-600 transition-all duration-200 shadow-md hover:shadow-lg transform hover:scale-105"
                        onClick={() => handleDelete(book)}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {bookToEdit && (
        <EditBook
          book={bookToEdit}
          isOpen={isEditDialogOpen}
          onClose={handleOnClose}
          onSubmit={handleUpdateBook}
        />
      )}

      {bookToDelete && (
        <DeleteBook
          book={bookToDelete}
          isOpen={isDeleteDialogOpen}
          onClose={handleDeleteClose}
          onDelete={handleConfirmDelete}
        />
      )}
    </div>
  );
}

export default Home;