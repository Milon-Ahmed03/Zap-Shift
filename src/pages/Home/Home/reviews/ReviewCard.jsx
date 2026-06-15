import React from 'react';

const ReviewCard = ({ review }) => {
  const { userName, user_photoURL, review: cng } = review;
  return (
    <div className="card bg-gradient-to-br from-white to-gray-200 shadow-md rounded-2xl p-6 max-w-md mx-auto">
      <div className="relative mb-4">
        {/* Quotation mark */}
        <svg
          className="w-8 h-8 text-gray-300 absolute top-0 left-0"
          xmlns="http://www.w3.org/2000/svg"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M7.17 6A5 5 0 0 0 2 11v9h7v-9a2 2 0 0 1 2-2h2V6H7.17zm10 0A5 5 0 0 0 12 11v9h7v-9a2 2 0 0 1 2-2h2V6h-8.83z" />
        </svg>

        <p className="text-gray-700 text-base sm:text-lg md:text-xl pl-10">
         {cng}
        </p>
      </div>

      <div className="border-t border-dashed border-gray-300 pt-4 flex gap-3 items-center">
        <img className='w-10 rounded-full' src={user_photoURL} alt="" />
        <div>
          <h2 className="text-teal-900 font-bold text-lg">{userName}</h2>
          <p className="text-gray-600 text-sm">Senior Product Designer</p>
        </div>
      </div>
    </div>
  );
};

export default ReviewCard;