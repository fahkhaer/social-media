'use client';

import Menu from '../components/layouts/menu';
import Navbar from '../components/layouts/navbar';
import PostCard from '../components/layouts/postCard';

const Home = () => {
  return (
    <div>
      <Navbar />
      <div className='flex-center'>
        <PostCard />
        <Menu />
      </div>
    </div>
  );
};

export default Home;
