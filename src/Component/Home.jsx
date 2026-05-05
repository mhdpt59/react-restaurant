import React, { use, useEffect, useState } from 'react'
import { Col, Row } from 'react-bootstrap';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { Link } from 'react-router-dom';

function Home() {
    const[data,setData]=useState([])
    const fetchData=async()=>{
        const result=await fetch('/restaurent.json')
        const data=await result.json()
        console.log(data)
        setData(data.restaurants)
    }
    useEffect(()=>{
        fetchData()
    },[])
  return (
    <div style={{ backgroundColor: '#1a1a1a', padding: '20px' }}>
        <Row>
            {data.map((item)=>(
                            <Col>
                            <Link to={`/restaurant/${item.id}`}>
       <Card style={{ width: '18rem', backgroundColor: '#2d2d2d', borderColor: '#404040', color: '#ffffff' }}>
      <Card.Img variant="top" src={item.photograph} />
      <Card.Body>
        <Card.Title style={{ color: '#ffffff' }}>{item.name}</Card.Title>
        <Card.Text style={{ color: '#b0b0b0' }}>
            {item.cuisine_type}
           <h6 style={{ color: '#ffb800' }}> RS:360 large</h6>
           <h6 style={{ color: '#ffb800' }}> RS:250 medium</h6>
           <h6 style={{ color: '#ffb800' }}> RS:150 small</h6>
           <span style={{ color: '#b0b0b0' }}>{item.address}</span>
        </Card.Text>
        
      </Card.Body>
    </Card>
    </Link>
            </Col>
            
            ))}
</Row> 
        
 
    </div>
  )
}

export default Home
