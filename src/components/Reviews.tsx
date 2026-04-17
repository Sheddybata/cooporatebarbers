import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Star } from 'lucide-react';

interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
}

const Reviews: React.FC = () => {
  const [reviews] = useState<Review[]>([
    {
      id: '1',
      name: 'Jadu Ibrahim',
      rating: 5,
      comment: 'Exceptional service! The attention to detail is amazing.',
      date: '2024-01-15'
    },
    {
      id: '2',
      name: 'Namirhyel Adams',
      rating: 5,
      comment: 'Best barber experience in the city. Highly recommended!',
      date: '2024-01-10'
    },
    {
      id: '3',
      name: 'Madi Dibal',
      rating: 4,
      comment: 'Great cuts and professional service. Will come back.',
      date: '2024-01-05'
    }
  ]);

  const [newReview, setNewReview] = useState({
    name: '',
    rating: 5,
    comment: ''
  });

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('New review:', newReview);
    setNewReview({ name: '', rating: 5, comment: '' });
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${i < rating ? 'fill-current text-brand-accent' : 'text-gray-300'}`}
      />
    ));
  };

  return (
    <section id="reviews" className="scroll-mt-20 bg-gray-50 py-12 md:py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Cooperate Barbers Reviews</h2>
          <p className="text-xl text-gray-600">What our clients say about us</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {reviews.map((review) => (
            <Card key={review.id}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">{review.name}</CardTitle>
                  <div className="flex">{renderStars(review.rating)}</div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-2">{review.comment}</p>
                <p className="text-sm text-gray-400">{new Date(review.date).toLocaleDateString()}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="max-w-2xl mx-auto">
          <CardHeader>
            <CardTitle>Leave a Review</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmitReview} className="space-y-4">
              <div>
                <Input
                  placeholder="Your Name"
                  value={newReview.name}
                  onChange={(e) => setNewReview({...newReview, name: e.target.value})}
                  required
                />
              </div>
              <div className="flex items-center space-x-2">
                <span>Rating:</span>
                {Array.from({ length: 5 }, (_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setNewReview({...newReview, rating: i + 1})}
                  >
                    <Star
                      className={`h-6 w-6 ${i < newReview.rating ? 'fill-current text-brand-accent' : 'text-gray-300'}`}
                    />
                  </button>
                ))}
              </div>
              <Textarea
                placeholder="Your review..."
                value={newReview.comment}
                onChange={(e) => setNewReview({...newReview, comment: e.target.value})}
                required
              />
              <Button
                type="submit"
                className="bg-brand-accent font-semibold text-neutral-900 hover:bg-brand-accent-hover"
              >
                Submit Review
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default Reviews;