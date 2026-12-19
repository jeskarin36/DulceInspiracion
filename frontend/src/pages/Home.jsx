import React from 'react';
import { useOutletContext } from 'react-router-dom';
import Hero from '../components/Hero';
import Postres from '../components/Postres';
import OurTestimonios from '@/components/OurTestimonios';
import OurSpecialties from '@/components/OurSpecialties';
import CategoriesSection from '@/components/CategoriesSection';
import DeliverySection from '@/components/DeliverySection';
import AboutPreview from '@/components/AboutPreview';
import MarqueeStrip from '@/components/MarqueeStrip';

export default function Home() {
  const { addToCart } = useOutletContext(); // Extraemos la función global

  return (
    <div>
      <Hero />
      <MarqueeStrip/>
     <OurSpecialties/>
     <AboutPreview/>
  

    <DeliverySection/>
     <OurTestimonios/>
    </div>
  );
}