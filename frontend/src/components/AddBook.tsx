import { useState } from "react";
import { addBook } from "../services/book.service";
import { useNavigate } from "react-router";

function AddBook() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    isbn: "",
    title: "",
    author: "",
    description: "",
    category: "",
    price: "",
    quantity: "",
  });

  const [bookCoverFile, setBookCoverFile] = useState<File | null>(null);
  const [bookCoverPreview, setBookCoverPreview] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleFormDataChange = (
    e:
      | React.ChangeEvent<HTMLInputElement>
      | React.ChangeEvent<HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      
      // Validate file size (5MB max)
      if (file.size > 5 * 1024 * 1024) {
        alert("File size must be less than 5MB");
        return;
      }

      // Validate file type
      if (!file.type.startsWith('image/')) {
        alert("Please upload an image file");
        return;
      }

      setBookCoverFile(file);

      const reader = new FileReader();
      reader.onloadend = () => {
        setBookCoverPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.isbn.trim()) {
      newErrors.isbn = "ISBN is required";
    }

    if (!formData.title.trim()) {
      newErrors.title = "Title is required";
    }

    if (!formData.author.trim()) {
      newErrors.author = "Author is required";
    }

    if (formData.price && isNaN(Number(formData.price))) {
      newErrors.price = "Price must be a valid number";
    }

    if (formData.quantity && isNaN(Number(formData.quantity))) {
      newErrors.quantity = "Quantity must be a valid number";
    }

    if (formData.quantity && Number(formData.quantity) < 0) {
      newErrors.quantity = "Quantity cannot be negative";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate form
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const submitData = new FormData();

      // Convert the form data to match backend expectations
      const bookData = {
        isbn: formData.isbn.trim(),
        title: formData.title.trim(),
        author: formData.author.trim(),
        description: formData.description.trim(),
        category: formData.category.trim(),
        price: formData.price ? Number(formData.price) : 0,
        quantity: formData.quantity ? Number(formData.quantity) : 0,
      };

      submitData.append("bookDtoJson", JSON.stringify(bookData));

      if (bookCoverFile) {
        submitData.append("file", bookCoverFile);
      }

      const response = await addBook(submitData);
      console.log("Add book response = ", response);
      
      // Show success message
      alert("Book added successfully!");
      
      // Reset form and navigate
      handleReset();
      navigate("/");
    } catch (error: any) {
      console.error("Error adding book : ", error);
      
      // Show user-friendly error message
      const errorMessage = error.response?.data?.message 
        || error.message 
        || "Failed to add book. Please try again.";
      
      alert(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormData({
      isbn: "",
      title: "",
      author: "",
      description: "",
      category: "",
      price: "",
      quantity: "",
    });

    setBookCoverFile(null);
    setBookCoverPreview("");
    setErrors({});
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-700 px-8 py-6">
            <h1 className="text-3xl font-extrabold text-white text-center">
              Add New Book
            </h1>
            <p className="text-blue-100 text-center mt-2">
              Enter the details of the new book to add to your inventory
            </p>
          </div>

          <form onSubmit={handleSubmit} className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-6">
                {/* ISBN Field */}
                <div>
                  <label className="text-sm font-semibold text-gray-700 block mb-2">
                    ISBN <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="isbn"
                    value={formData.isbn}
                    onChange={handleFormDataChange}
                    className={`w-full px-4 py-3 border rounded-xl focus:ring-2
                      focus:ring-blue-500 focus:border-transparent transition duration-200
                      ${errors.isbn ? 'border-red-500' : 'border-gray-300'}`}
                    placeholder="Enter ISBN"
                    disabled={isSubmitting}
                  />
                  {errors.isbn && (
                    <p className="mt-1 text-sm text-red-500">{errors.isbn}</p>
                  )}
                </div>

                {/* Title Field */}
                <div>
                  <label className="text-sm font-semibold text-gray-700 block mb-2">
                    Title <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleFormDataChange}
                    className={`w-full px-4 py-3 border rounded-xl focus:ring-2
                      focus:ring-blue-500 focus:border-transparent transition duration-200
                      ${errors.title ? 'border-red-500' : 'border-gray-300'}`}
                    placeholder="Enter book title"
                    disabled={isSubmitting}
                  />
                  {errors.title && (
                    <p className="mt-1 text-sm text-red-500">{errors.title}</p>
                  )}
                </div>

                {/* Author Field */}
                <div>
                  <label className="text-sm font-semibold text-gray-700 block mb-2">
                    Author <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="author"
                    value={formData.author}
                    onChange={handleFormDataChange}
                    className={`w-full px-4 py-3 border rounded-xl focus:ring-2
                      focus:ring-blue-500 focus:border-transparent transition duration-200
                      ${errors.author ? 'border-red-500' : 'border-gray-300'}`}
                    placeholder="Enter author name"
                    disabled={isSubmitting}
                  />
                  {errors.author && (
                    <p className="mt-1 text-sm text-red-500">{errors.author}</p>
                  )}
                </div>

                {/* Category Field */}
                <div>
                  <label className="text-sm font-semibold text-gray-700 block mb-2">
                    Category
                  </label>
                  <input
                    type="text"
                    name="category"
                    value={formData.category}
                    onChange={handleFormDataChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2
                      focus:ring-blue-500 focus:border-transparent transition duration-200"
                    placeholder="Enter book category"
                    disabled={isSubmitting}
                  />
                </div>
              </div>

              <div className="space-y-6">
                {/* Price and Quantity */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-semibold text-gray-700 block mb-2">
                      Price
                    </label>
                    <div className="relative rounded-xl">
                      <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-500">
                        $
                      </span>
                      <input
                        type="text"
                        name="price"
                        value={formData.price}
                        onChange={handleFormDataChange}
                        className={`w-full pl-8 pr-4 py-3 border rounded-xl focus:ring-2
                          focus:ring-blue-500 focus:border-transparent transition duration-200
                          ${errors.price ? 'border-red-500' : 'border-gray-300'}`}
                        placeholder="0.00"
                        disabled={isSubmitting}
                      />
                    </div>
                    {errors.price && (
                      <p className="mt-1 text-sm text-red-500">{errors.price}</p>
                    )}
                  </div>

                  <div>
                    <label className="text-sm font-semibold text-gray-700 block mb-2">
                      Quantity
                    </label>
                    <input
                      type="number"
                      name="quantity"
                      value={formData.quantity}
                      onChange={handleFormDataChange}
                      min="0"
                      className={`w-full px-4 py-3 border rounded-xl focus:ring-2
                        focus:ring-blue-500 focus:border-transparent transition duration-200
                        ${errors.quantity ? 'border-red-500' : 'border-gray-300'}`}
                      placeholder="0"
                      disabled={isSubmitting}
                    />
                    {errors.quantity && (
                      <p className="mt-1 text-sm text-red-500">{errors.quantity}</p>
                    )}
                  </div>
                </div>

                {/* Description Field */}
                <div>
                  <label className="text-sm font-semibold text-gray-700 block mb-2">
                    Description
                  </label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleFormDataChange}
                    rows={3}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2
                      focus:ring-blue-500 focus:border-transparent transition duration-200 resize-none"
                    placeholder="Enter book description"
                    disabled={isSubmitting}
                  ></textarea>
                </div>

                {/* File Upload Section */}
                <div>
                  <label className="text-sm font-semibold text-gray-700 block mb-2">
                    Book Cover
                  </label>
                  <div className="relative border-2 border-dashed border-gray-300 rounded-xl p-6 bg-gray-50">
                    {bookCoverPreview ? (
                      <div className="flex flex-col items-center">
                        <img
                          src={bookCoverPreview}
                          alt="Book cover preview"
                          className="h-40 w-auto object-contain mb-4 rounded"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            setBookCoverFile(null);
                            setBookCoverPreview("");
                          }}
                          className="text-sm text-red-600 hover:text-red-700 font-medium"
                          disabled={isSubmitting}
                        >
                          Remove image
                        </button>
                      </div>
                    ) : (
                      <>
                        <div className="text-center">
                          <svg
                            className="mx-auto h-12 w-12 text-gray-400"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={1}
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                            />
                          </svg>
                          <p className="mt-1 text-sm text-gray-500">
                            Click to upload book cover image
                          </p>
                          <p className="mt-1 text-xs text-gray-400">
                            PNG, JPG, or JPEG up to 5MB
                          </p>
                        </div>

                        <label className="block text-center mt-4">
                          <span
                            className="cursor-pointer inline-block px-4 py-2 bg-white border border-gray-300
                              rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50
                              disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            Browse files
                          </span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleFileChange}
                            className="hidden"
                            disabled={isSubmitting}
                          />
                        </label>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-gray-200 flex justify-end space-x-4">
              <button
                type="button"
                onClick={handleReset}
                className="px-6 py-3 border border-gray-300 rounded-xl text-gray-700 font-medium
                  hover:bg-gray-50 transition duration-200 shadow-sm disabled:opacity-50 
                  disabled:cursor-not-allowed"
                disabled={isSubmitting}
              >
                Reset Form
              </button>
              <button
                type="submit"
                className="px-8 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl text-white font-medium
                  hover:from-blue-700 hover:to-indigo-700 transition duration-200 shadow-md
                  disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Adding...
                  </>
                ) : (
                  'Add Book'
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default AddBook;