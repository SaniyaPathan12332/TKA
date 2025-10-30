import React from 'react'
import WelcomeMenu from './WelcomeMenu';
import Footer from './Footer';

function Welcome() {
  return (
    <div>
      <WelcomeMenu/>
      <img src="Emp.jpg" alt="Management img" class="h-auto w-full" />

      <Footer/>
    </div>
  );
}

export default Welcome;
