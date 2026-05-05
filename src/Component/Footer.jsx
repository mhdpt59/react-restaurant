import React from 'react'
import Card from 'react-bootstrap/Card';

function Footer() {
  return (
    <div>
       <Card style={{ backgroundColor: '#2d2d2d', borderColor: '#404040', color: '#ffffff' }}>
      <Card.Header style={{ backgroundColor: '#1a1a1a', borderBottomColor: '#404040', color: '#ffffff' }}>Quote</Card.Header>
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p>
            Good food is the foundation of genuine happiness. - Raffnaa Nasri 
          </p>
          <footer className="blockquote-footer">
            Auguste Escoffier in <cite title="French Chef">Culinary Excellence</cite>
          </footer>
        </blockquote>
      </Card.Body>
    </Card>
    </div>
  )
}

export default Footer
