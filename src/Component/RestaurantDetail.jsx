import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Card from 'react-bootstrap/Card';
import ListGroup from 'react-bootstrap/ListGroup';
import Button from 'react-bootstrap/Button';

function RestaurantDetail() {
  const params= useParams()
  console.log(params);
  
  const { id } = useParams();
  const [restaurant, setRestaurant] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/restaurent.json')
      .then(response => response.json())
      .then(data => {
        const foundRestaurant = data.restaurants.find(r => r.id === parseInt(id));
        setRestaurant(foundRestaurant);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error fetching restaurant:', error);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return <div className="container mt-5"><p>Loading...</p></div>;
  }

  if (!restaurant) {
    return <div className="container mt-5"><p>Restaurant not found.</p></div>;
  }

  return (
    <div className="container mt-5">
      <Link to="/" className="btn btn-secondary mb-3">Back to Restaurants</Link>
      <Card style={{ backgroundColor: '#2d2d2d', borderColor: '#404040', color: '#ffffff' }}>
        <Card.Img variant="top" src={restaurant.photograph} style={{ height: '400px', objectFit: 'cover' }} />
        <Card.Body>
          <Card.Title className="h2" style={{ color: '#ffffff' }}>{restaurant.name}</Card.Title>
          <Card.Text style={{ color: '#b0b0b0' }}>{restaurant.cuisine_type} • {restaurant.neighborhood}</Card.Text>
          <Card.Text style={{ color: '#b0b0b0' }}>{restaurant.address}</Card.Text>
        </Card.Body>
        <ListGroup className="list-group-flush">
          <ListGroup.Item style={{ backgroundColor: '#2d2d2d', borderColor: '#404040', color: '#ffffff' }}>
            <strong>Hours of Operation:</strong>
          </ListGroup.Item>
          {Object.entries(restaurant.operating_hours).map(([day, hours]) => (
            <ListGroup.Item key={day} style={{ backgroundColor: '#2d2d2d', borderColor: '#404040', color: '#ffffff' }}><strong>{day}:</strong> {hours}</ListGroup.Item>
          ))}
        </ListGroup>
        <Card.Body>
          <Card.Title className="h5" style={{ color: '#ffffff' }}>Reviews</Card.Title>
          {restaurant.reviews && restaurant.reviews.length > 0 ? (
            restaurant.reviews.map((review, index) => (
              <div key={index} className="mb-3">
                <strong style={{ color: '#ffffff' }}>{review.name}</strong> - Rating: {review.rating}/5
                <p style={{ color: '#808080' }} className="small">{review.date}</p>
                <p style={{ color: '#b0b0b0' }}>{review.comments}</p>
                <hr style={{ borderColor: '#404040' }} />
              </div>
            ))
          ) : (
            <p>No reviews available.</p>
          )}
        </Card.Body>
      </Card>
    </div>
  );
}

export default RestaurantDetail;
