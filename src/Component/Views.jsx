import React, { useState, useEffect } from 'react';
import Card from 'react-bootstrap/Card';
import ListGroup from 'react-bootstrap/ListGroup';
import { Link, useParams } from 'react-router-dom';
import Button from 'react-bootstrap/Button';

function Views() {
  const [restaurants, setRestaurants] = useState([]);
  const params=useParams()
  console.log(params);
  
  useEffect(() => {
    fetch('/restaurent.json')
      .then(response => response.json())
      .then(data => setRestaurants(data.restaurants));
  }, []);

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', padding: '20px', backgroundColor: '#1a1a1a' }}>
      {restaurants.map(item => (
        <Card key={item.id} style={{ width: '18rem', backgroundColor: '#2d2d2d', borderColor: '#404040', color: '#ffffff' }}>
          <Card.Img variant="top" src={item.photograph} style={{ height: '200px', objectFit: 'cover' }} />
          <Card.Body>
            <Card.Title style={{ color: '#ffffff' }}>{item.name}</Card.Title>
            <Card.Text style={{ color: '#b0b0b0' }}>
              {item.cuisine_type} - {item.neighborhood}
            </Card.Text>
          </Card.Body>
          <ListGroup className="list-group-flush">
            <ListGroup.Item style={{ backgroundColor: '#2d2d2d', borderColor: '#404040', color: '#b0b0b0' }}>{item.address}</ListGroup.Item>
            <ListGroup.Item style={{ backgroundColor: '#2d2d2d', borderColor: '#404040', color: '#b0b0b0' }}>Hours: {item.operating_hours.Monday}</ListGroup.Item>
            <ListGroup.Item style={{ backgroundColor: '#2d2d2d', borderColor: '#404040', color: '#ffb800' }}>Rating: {item.reviews[0]?.rating || 'N/A'}</ListGroup.Item>
          </ListGroup>
          <Card.Body>
            <Button as={Link} to={`/restaurant/${item.id}`} variant="primary" className="w-100">
              View Details
            </Button>
          </Card.Body>
        </Card>
      ))}
    </div>
  );
}

export default Views;