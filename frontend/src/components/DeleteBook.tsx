import type { BookDto } from "../types/BookDto";

interface DeleteBookProps {
  book: BookDto;
  isOpen: boolean;
  onClose: () => void;
  onDelete: (isbn: number) => void;
}

function DeleteBook({ book, isOpen, onClose, onDelete }: DeleteBookProps) {
  // Get base URL from environment or use default
  const BASE_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:8080';

  // Helper function to get full image URL
  const getImageUrl = (bookCoverUrl: string | undefined) => {
    if (!bookCoverUrl) return null;
    
    // If the URL already starts with http/https, return it as is
    if (bookCoverUrl.startsWith('http://') || bookCoverUrl.startsWith('https://')) {
      return bookCoverUrl;
    }
    
    // Otherwise, prepend the base URL
    const cleanPath = bookCoverUrl.startsWith('/') ? bookCoverUrl : `/${bookCoverUrl}`;
    return `${BASE_URL}${cleanPath}`;
  };

  if (!isOpen) return null;

  const handleConfirmDelete = () => {
    onDelete(book.isbn);
  };

  const imageUrl = getImageUrl(book.bookCoverUrl);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex min-h-screen items-center justify-center px-4">
        <div
          className="fixed inset-0 bg-black opacity-50 transition-opacity"
          onClick={onClose}
        ></div>

        <div className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl transform transition-all">
          <div className="flex items-center justify-center w-16 h-16 mx-auto bg-red-100 rounded-full mb-4">
            <svg
              className="w-8 h-8 text-red-600"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
              />
            </svg>
          </div>

          <h3 className="text-2xl font-bold text-gray-900 text-center mb-3">
            Delete Book
          </h3>
          
          <p className="text-gray-600 text-center mb-6">
            Are you sure you want to delete this book? This action cannot be undone.
          </p>

          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            <div className="flex items-start space-x-3">
              {imageUrl ? (
                <img
                  src={imageUrl}
                  alt={book.title}
                  className="w-16 h-20 object-cover rounded shadow-sm"
                  onError={(e) => {
                    // Fallback if image fails to load
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                    const parent = target.parentElement;
                    if (parent) {
                      const placeholder = document.createElement('div');
                      placeholder.className = 'w-16 h-20 flex items-center justify-center bg-gray-200 rounded';
                      placeholder.innerHTML = `
                        <svg class="w-8 h-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/>
                        </svg>
                      `;
                      parent.insertBefore(placeholder, target);
                    }
                  }}
                />
              ) : (
                <div className="w-16 h-20 flex items-center justify-center bg-gray-200 rounded">
                  <svg
                    className="w-8 h-8 text-gray-400"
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
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-gray-900 truncate">
                  {book.title}
                </p>
                <p className="text-sm text-gray-600 truncate">
                  by {book.author}
                </p>
                <p className="text-sm text-gray-500">
                  ISBN: {book.isbn}
                </p>
              </div>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-3 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors duration-200"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleConfirmDelete}
              className="flex-1 px-4 py-3 text-sm font-medium text-white bg-gradient-to-r from-red-500 to-pink-500 rounded-lg hover:from-red-600 hover:to-pink-600 transition-all duration-200 shadow-md hover:shadow-lg"
            >
              Delete Book
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DeleteBook;