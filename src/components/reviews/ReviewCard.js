import React from 'react';
import { Star, User } from 'lucide-react';

const ReviewCard = ({ review }) => {
  const renderStars = (rating) => {
    return [...Array(5)].map((_, index) => (
      <Star
        key={index}
        className={`h-4 w-4 ${
          index < rating
            ? 'text-yellow-400 fill-current'
            : 'text-gray-300 dark:text-gray-600'
        }`}
      />
    ));
  };

  return (
    <div className="card">
      <div className="flex items-start space-x-4">
        <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-full flex items-center justify-center flex-shrink-0">
          <User className="h-6 w-6 text-primary-600" />
        </div>
        <div className="flex-1">
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-semibold text-gray-900 dark:text-white">
              {review.reviewerName}
            </h4>
            <span className="text-sm text-gray-500 dark:text-gray-400">
              {new Date(review.date).toLocaleDateString()}
            </span>
          </div>
          <div className="flex items-center space-x-1 mb-3">
            {renderStars(review.rating)}
            <span className="text-sm text-gray-600 dark:text-gray-400 ml-2">
              {review.rating}/5
            </span>
          </div>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
            {review.comment}
          </p>
          {review.response && (
            <div className="mt-4 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div className="flex items-center space-x-2 mb-2">
                <div className="w-6 h-6 bg-primary-100 dark:bg-primary-900 rounded-full flex items-center justify-center">
                  <User className="h-3 w-3 text-primary-600" />
                </div>
                <span className="text-sm font-medium text-gray-900 dark:text-white">
                  Owner Response
                </span>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {review.response}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ReviewCard;
