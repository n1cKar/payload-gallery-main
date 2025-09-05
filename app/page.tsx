"use client";
import React, { useEffect, useState } from "react";

type Payload = {
  name: string;
  url: string;
};

export default function Home() {
  const [payloads, setPayloads] = useState<Payload[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 9; // 3x3 grid per page

  useEffect(() => {
    async function fetchPayloads() {
      const res = await fetch("/api/payloads");
      const data = await res.json();
      setPayloads(data.payloads || []);
    }
    fetchPayloads();
  }, []);

  const totalPages = Math.ceil(payloads.length / itemsPerPage);

  const currentPayloads = payloads.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handlePrev = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const handleNext = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  return (
    <main className="min-h-screen bg-gray-900 p-6 md:p-10 text-green-400 font-mono overflow-x-hidden">
      {/* Warning Banner */}
      <div className="bg-red-800 border border-red-600 text-red-200 px-6 py-4 rounded mb-8 text-center font-bold">
        ⚠️ Warning: These payloads are for <strong>lab/testing purposes only</strong>.
        Do not download or execute on any machine you do not own.
      </div>

      <h1 className="text-3xl md:text-4xl font-bold text-center mb-4 md:mb-6">
        Payload Gallery
      </h1>
      <p className="text-center text-green-300 mb-8 md:mb-10">
        Download lab-safe payloads (BAT, ZIP, etc.)
      </p>

      {/* Responsive Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {currentPayloads.map((p) => (
          <div
            key={p.name}
            className="bg-gray-800 p-4 md:p-5 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 border border-green-600"
          >
            <h2 className="font-semibold text-lg truncate">{p.name}</h2>
            <p className="text-green-300 mt-2 text-sm">
              Type: {p.name.split(".").pop()?.toUpperCase()}
            </p>
            <a
              href={p.url}
              download
              className="mt-4 inline-block bg-green-600 hover:bg-green-700 text-gray-900 px-4 py-2 rounded transition-colors duration-200"
            >
              Download
            </a>
          </div>
        ))}
      </div>

      {/* Pagination Controls */}
      <div className="flex flex-col sm:flex-row justify-center items-center mt-8 space-y-2 sm:space-y-0 sm:space-x-4">
        <button
          onClick={handlePrev}
          disabled={currentPage === 1}
          className={`px-4 py-2 rounded bg-green-700 hover:bg-green-800 text-gray-900 transition-colors duration-200 ${
            currentPage === 1 ? "opacity-50 cursor-not-allowed" : ""
          }`}
        >
          Previous
        </button>
        <span className="self-center text-green-300">
          Page {currentPage} of {totalPages}
        </span>
        <button
          onClick={handleNext}
          disabled={currentPage === totalPages}
          className={`px-4 py-2 rounded bg-green-700 hover:bg-green-800 text-gray-900 transition-colors duration-200 ${
            currentPage === totalPages ? "opacity-50 cursor-not-allowed" : ""
          }`}
        >
          Next
        </button>
      </div>

      <footer className="py-10 text-center text-green-300">
        Made by Nimash Mendis
      </footer>
    </main>
  );
}
