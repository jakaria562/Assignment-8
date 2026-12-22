
"use client";

import BooksDetails from "@/component/BooksDetails";
import { Suspense } from "react";



const  BookDetailsContent = () => {


  return (
    <Suspense
      fallback={
        <div className="flex justify-center items-center py-20">
          <div className="w-12 h-12 border-4 border-purple-200 border-t-purple-600 rounded-full animate-spin"></div>
        </div>
      }
    >
    <BooksDetails/>
    </Suspense>
  );
};

export default  BookDetailsContent;
