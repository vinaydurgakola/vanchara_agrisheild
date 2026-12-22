import React from 'react';
import ReviewQueueComponent from '../components/ReviewQueue';

export default function ReviewQueuePage() {
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-white">Review Queue</h2>
      <ReviewQueueComponent />
    </div>
  );
}
