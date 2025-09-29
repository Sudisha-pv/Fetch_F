import React from 'react'
import '../Datapass/Datapass.css'
import {
  MDBCard,
  MDBCardBody,
  MDBCardTitle,
  MDBCardText,
  MDBCardImage,
  MDBBtn
} from 'mdb-react-ui-kit';

function Datapass({d}) {
   console.log(d);
   
  return (
    <div className='container'>
    <div className='row'>
      {
        d.map(item => (
          <div className='col' key={item.id}> {/* col-2 for 5 items per row */}
            <MDBCard style={{ marginBottom: '20px' }}>
              <MDBCardImage src={item.thumbnail} style={{ width: '100%' }} position='top' alt={item.title} />
              <MDBCardBody>
                <MDBCardTitle>{item.title}</MDBCardTitle>
                <MDBCardText>{item.description}</MDBCardText>
                <MDBCardText>Price: ${item.price}</MDBCardText>
                <MDBBtn href='#'>View Details</MDBBtn>
              </MDBCardBody>
            </MDBCard>
          </div>
        ))
      }
    </div>
  </div>
  )
}

export default Datapass