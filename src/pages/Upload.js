import React, { useState } from 'react';
import { API_BASE_URL } from "../config";
import firework from './fireworks/firework.gif';
import firework2 from './fireworks/firework2.gif';

function Upload() {
  const [image, setImage] = useState(null);
  const [file, setFile] = useState(null);
  const [email, setEmail] = useState('');
  const [addToCalendar, setAddToCalendar] = useState(false);
  const [eventDate, setEventDate] = useState('');
  const [uploadMessage, setUploadMessage] = useState('');
  const [messageType, setMessageType] = useState('');
  const [showFireworks, setShowFireworks] = useState(false);
  const [expiryDate, setExpiryDate] = useState('');
  const [uploading, setUploading] = useState(false);

  // Handle file input change
  const handleFileChange = (e) => {
    const userImg = e.target.files[0];

    if (userImg) {
      if (!userImg.type.startsWith('image/')) {
        setUploadMessage('Please select a valid image file.');
        setMessageType('error');
        return;
      }

      const imgUrl = URL.createObjectURL(userImg);

      setImage(imgUrl);
      setFile(userImg);
      setUploadMessage('');
      setMessageType('');
    }
  };

  // Upload image to backend
  const uploadImage = async () => {
    if (!email) {
      setUploadMessage('Please enter your email address first.');
      setMessageType('error');
      return;
    }

    if (!file) {
      setUploadMessage('Please select an image first.');
      setMessageType('error');
      return;
    }

    const formData = new FormData();

    formData.append('file', file);
    formData.append('email', email);

    if (eventDate) {
      formData.append('eventDate', eventDate);
    }

    formData.append('description', 'UPLOAD TEST');
    formData.append('notes', 'UPLOAD TEST');
    formData.append('addToCalendar', addToCalendar ? 'true' : 'false');

    if (expiryDate) {
      formData.append('expiresAt', expiryDate);
    }

    try {
      setUploading(true);
      setUploadMessage('Uploading your poster...');
      setMessageType('info');

      const response = await fetch(`${API_BASE_URL}/upload`, {
        method: 'POST',
        body: formData,
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        setUploadMessage(
          data.error || 'Your image could not be uploaded. Please try again.'
        );

        setMessageType('error');

        console.error('Upload failed:', data);
        return;
      }

      console.log('Upload successful:', data);

      // Successful upload notification
      setUploadMessage(
        'Your image was successfully uploaded! Your submission has been received and is now awaiting manual approval.'
      );

      setMessageType('success');
      setShowFireworks(true);

      // Clear form after successful upload
      setImage(null);
      setFile(null);
      setEmail('');
      setEventDate('');
      setExpiryDate('');
      setAddToCalendar(false);

      // Reset file input
      const fileInput = document.getElementById('fileInput');

      if (fileInput) {
        fileInput.value = '';
      }

      setTimeout(() => {
        setShowFireworks(false);
      }, 3000);

    } catch (error) {
      console.error('Error uploading image:', error);

      setUploadMessage(
        'A network or server error occurred. Your image may not have been uploaded. Please try again.'
      );

      setMessageType('error');

    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black py-12 px-4 sm:px-6 lg:px-8 relative">

      <div className="max-w-md mx-auto">

        <h1 className="text-red-500 text-3xl font-bold mb-4">
          Poster Submission Portal
        </h1>

        <div className="w-full max-w-md flex flex-col gap-4">

          {/* Email input */}
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full text-white bg-neutral-700 placeholder-gray-300 py-3 px-4 rounded-lg shadow"
            required
          />

          {/* Event date */}
          <div>
            <label className="text-white text-sm mb-1 block">
              Event date (optional)
            </label>

            <input
              type="date"
              value={eventDate}
              onChange={(e) => setEventDate(e.target.value)}
              className="w-full text-white bg-neutral-700 py-3 px-4 rounded-lg shadow"
            />
          </div>

          {/* Expiration date input */}
          <div>
            <label className="text-white text-sm mb-1 block">
              Expiration date (optional)
            </label>

            <input
              type="date"
              value={expiryDate}
              onChange={(e) => setExpiryDate(e.target.value)}
              className="w-full text-white bg-neutral-700 py-3 px-4 rounded-lg shadow"
            />
          </div>

          {/* Calendar checkbox */}
          <label className="flex items-center gap-3 text-white cursor-pointer">
            <input
              type="checkbox"
              checked={addToCalendar}
              onChange={(e) => setAddToCalendar(e.target.checked)}
              className="h-5 w-5 accent-red-600"
            />
            <span>Do you want this slide's event to be added to the calendar?</span>
          </label>

          {/* Choose image button */}
          <button
            onClick={() => document.getElementById('fileInput').click()}
            disabled={uploading}
            className="block text-white bg-neutral-700 hover:bg-neutral-600 py-3 px-4 rounded-lg shadow text-center transition hover:-translate-y-1 disabled:opacity-50"
          >
            Click to upload image!
          </button>

          {/* Hidden file input */}
          <input
            id="fileInput"
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleFileChange}
          />

          {/* Submission information - Collapsible FAQ */}
          <div className="bg-neutral-900 border border-neutral-700 rounded-lg p-4">

            <h2 className="text-white text-lg font-bold mb-2">
              Before Submitting Your Poster
            </h2>

            {/* Image quality */}
            <details className="border-b border-neutral-700 py-3">
              <summary className="text-red-400 font-semibold cursor-pointer">
                How can I get the best image quality?
              </summary>

              <p className="text-gray-300 text-sm mt-2">
                Upload the original, high-resolution image whenever possible.
                PNG and JPEG formats are recommended. Please keep image size
                around standard potrait size for best use and approval
              </p>
            </details>

            {/* Approval time */}
            <details className="border-b border-neutral-700 py-3">
              <summary className="text-red-400 font-semibold cursor-pointer">
                How long before my poster is on the ECaMS Billboard?
              </summary>

              <p className="text-gray-300 text-sm mt-2">
                All submissions are manually reviewed by each team, and should
                be on the billboard within the next 2-3 days. However, near end of
                semester, submission times may be longer or shorter depending on
                the transfer of team controll goes.
              </p>
            </details>

            {/* Upload confirmation */}
            <details className="py-3">
              <summary className="text-red-400 font-semibold cursor-pointer">
                Was my image uploaded correctly?
              </summary>

              <p className="text-gray-300 text-sm mt-2">
                After a successful upload, you will receive an on-screen
                confirmation stating that your poster was received and
                is awaiting approval.
              </p>
            </details>

          </div>

          {/* Display upload button after image is selected */}
          {file && (
            <div className="translate-y-2">

              <p className="text-white">
                All submissions are manually reviewed before being displayed
                on the kiosk.
              </p>

              <button
                onClick={uploadImage}
                disabled={uploading}
                className="w-full block text-white bg-red-900 hover:bg-red-800 disabled:bg-neutral-600 py-3 px-4 rounded-lg shadow text-center transition hover:-translate-y-1 mt-4"
              >
                {uploading ? 'Uploading...' : 'Upload'}
              </button>

            </div>
          )}

          {/* On-screen notification */}
          {uploadMessage && (
            <div
              role="status"
              aria-live="polite"
              className={`mt-6 p-4 rounded-lg border text-center ${
                messageType === 'success'
                  ? 'bg-green-900/30 border-green-600 text-green-300'
                  : messageType === 'error'
                  ? 'bg-red-900/30 border-red-600 text-red-300'
                  : 'bg-blue-900/30 border-blue-600 text-blue-300'
              }`}
            >

              <p className="font-semibold">
                {messageType === 'success'
                  ? 'Upload Successful!'
                  : messageType === 'error'
                  ? 'Upload Error'
                  : 'Please Wait'}
              </p>

              <p className="text-sm mt-2">
                {uploadMessage}
              </p>

            </div>
          )}

          {/* Image preview */}
          {image && (
            <div className="mt-4 translate-y-10">
              <img
                src={image}
                alt="Uploaded Poster"
                className="w-full rounded-lg shadow"
              />
            </div>
          )}

        </div>
      </div>

      {/* Fireworks popup */}
      {showFireworks && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-90 flex flex-col items-center justify-center">

          <div className="flex gap-4">

            <img
              src={firework}
              alt="firework"
              className="w-64 h-64 object-contain"
            />

            <img
              src={firework2}
              alt="firework"
              className="w-64 h-64 object-contain"
            />

          </div>

          <p className="text-red-500 font-bold text-2xl mt-4">
            Poster Submitted!
          </p>

        </div>
      )}

    </div>
  );
}

export default Upload;
