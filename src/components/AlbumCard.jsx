import React from 'react';

const cardStyle = {
  border: '1px solid #333',
  borderRadius: '8px',
  padding: '10px',
  width: '220px',
  textAlign: 'center',
  backgroundColor: '#222',
  boxShadow: '0 4px 8px rgba(0, 0, 0, 0.5)',
};

const imgStyle = {
  width: '100%',
  height: 'auto',
  borderRadius: '4px',
};

function AlbumCard(props) {
  return (
    <div style={cardStyle}>
      <img 
        style={imgStyle} 
        src={props.cover || 'https://via.placeholder.com/220'} 
        alt={props.title} 
      />
      <h3 style={{margin: '10px 0 5px 0', fontSize: '1.1em'}}>{props.title}</h3>
      <p style={{margin: 0, color: '#aaa'}}>{props.artist}</p>
    </div>
  );
}

export default AlbumCard;