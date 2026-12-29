import React from "react";
import { useBookStore } from "../store/bookStore";
import { useNavigate, useParams } from "react-router";
import { useEffect } from "react";

const BookPage = () => {
  const { fetchBook, book, isLoading } = useBookStore();
  const params = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    fetchBook(params.id);
  }, [fetchBook, params]);

  if (isLoading) {
    return <p>Loading...</p>;
  }
  console.log("Book:", book);
  return (
    <div className="min-h-screen text-[#252422] bg-[#f5f5f5] px-4 md:px-12">
      <p className="cursor-pointer py-3" onClick={() => navigate("/")}>
        &larr; Back
      </p>
    </div>
  );
};

export default BookPage;
