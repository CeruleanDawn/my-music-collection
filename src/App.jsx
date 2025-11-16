import React from 'react';
import AlbumCard from './components/AlbumCard';
import './App.css';

const myAlbums = [
  { id: 1, artist: 'SEATBELTS', title: 'The Seatbelts – Cowboy Bebop (Original Series Soundtrack)', cover: 'https://img.audiomania.ru/pics/goods/big/_cowboy_bebop_limited_colour_2_lp1.jpg' },
  { id: 2, artist: 'Frank Sinatra', title: 'Greatest Hits', cover: 'https://m.media-amazon.com/images/I/A1fiPoZA9bL._UF1000,1000_QL80_.jpg' },
  { id: 3, artist: 'Nat King Cole', title: 'Unforgettable', cover: 'https://m.media-amazon.com/images/I/81AcMllg2-L._UF1000,1000_QL80_.jpg' },
  { id: 4, artist: 'Jungle', title: 'Volcano (Zoetrope)', cover: 'https://blood-records.co.uk/cdn/shop/files/Jungle72.jpg?v=1684951344' }
];

function App() {
  return (
    <div className="App">
      <header>
        <h1>My vinyl collection</h1>
      </header>
      
      {/* Это "сетка", куда мы выводим альбомы */}
      <div className="album-grid">
        {/* Мы "пробегаемся" по массиву myAlbums и для каждого
          элемента создаем компонент AlbumCard, передавая
          в него данные.
        */}
        {myAlbums.map(album => (
          <AlbumCard 
            key={album.id}
            artist={album.artist}
            title={album.title}
            cover={album.cover}
          />
        ))}
      </div>
    </div>
  );
}

export default App;